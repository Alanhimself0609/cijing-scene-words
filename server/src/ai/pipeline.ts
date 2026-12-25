import { prisma } from "../db.js";
import { anyColumn } from "../db-compat.js";
import { AiError, asAiError } from "./errors.js";
import { concurrencyOf, visualHints } from "./live.js";
import { getImageProvider, getTextProvider, getVisionProvider, providerStatus } from "./providers.js";
import { isComplete, requireCapability, type AiRuntime } from "./runtime.js";
import { recommendWords, replaceWord } from "../services/recommend.js";
import { getWordById } from "../services/wordbank.js";
import * as store from "./store.js";
import type {
  AiDraft,
  AiJob,
  AiScene,
  AiStage,
  AiWord,
  Difficulty,
  Hotspot,
  Rect,
  SceneHint,
  SceneSpec,
  StageKey,
  StyleSlug,
} from "./types.js";
import { STYLE_SLUGS } from "./types.js";

const TAG_CN: Record<string, string> = { kaoyan: "考研", cet4: "四级", cet6: "六级", ielts: "雅思" };
const GOAL_SLUG: Record<string, string> = { 考研: "kaoyan", 四级: "cet4", 六级: "cet6", 雅思: "ielts" };
const GOAL_DIFF: Record<string, Difficulty> = { 考研: "kaoyan", 四级: "cet4", 六级: "cet6", 雅思: "ielts" };

const now = () => new Date().toISOString();

/** 场景卡上的名字：模型给了更具体的标题就用它，否则「场景 + 描述片段」，避免多张卡同名 */
function sceneDisplayName(draft: AiDraft): string {
  const clean = (s: string) => s.replace(/[，,。.；;、！!？?：:…\s]+$/g, "").trim();
  const title = clean(draft.spec.titleZh ?? "");
  if (title && title !== draft.sceneNameZh) return title;
  const clause = draft.description
    .replace(/（兴趣：.*?）$/, "")
    .split(/[，,。；;、\n]/)
    .map((s) => s.trim())
    .filter(Boolean)[0] ?? "";
  const snippet = clause.slice(0, 10);
  return snippet ? `${draft.sceneNameZh} · ${snippet}` : draft.sceneNameZh;
}

const STAGE_LABELS: Record<StageKey, string> = {
  understand: "读懂你的描述",
  words: "挑词（真实词库）",
  enrich: "补全例句与联想",
  panorama: "画场景全景图",
  atlas: "绘制 2×2 单词图集",
  hotspots: "定位每个词的位置",
  audio: "发音（浏览器）",
  finalize: "保存场景",
};

function newStages(): AiStage[] {
  return (Object.keys(STAGE_LABELS) as StageKey[]).map((key) => ({
    key,
    label: STAGE_LABELS[key],
    state: key === "understand" || key === "words" ? "passed" : key === "audio" ? "skipped" : "pending",
    message:
      key === "understand" || key === "words"
        ? "在创建草案阶段完成，生成任务里不重复调用"
        : key === "audio"
          ? "未接入语音模型：学习页使用浏览器发音（speechSynthesis）"
          : undefined,
  }));
}

export function goalsToExamSlugs(goals: string[]): string[] {
  return [...new Set(goals.map((g) => GOAL_SLUG[g]).filter(Boolean))];
}

export function difficultyFromGoals(goals: string[]): Difficulty {
  for (const g of goals) if (GOAL_DIFF[g]) return GOAL_DIFF[g];
  return "cet4";
}

export async function getSceneHints(): Promise<SceneHint[]> {
  const rows = await prisma.sceneCategory.findMany({
    select: { slug: true, nameZh: true, nameEn: true, keywords: true, description: true, groupNameZh: true },
    orderBy: [{ sortOrder: "asc" }, { slug: "asc" }],
  });
  return rows.map((r) => ({
    slug: r.slug,
    nameZh: r.nameZh,
    nameEn: r.nameEn,
    keywords: Array.isArray(r.keywords) ? r.keywords.filter((k): k is string => typeof k === "string") : [],
    description: r.description,
    groupNameZh: r.groupNameZh,
  }));
}

function rankScenes(hints: SceneHint[], text: string): SceneHint[] {
  const t = text.toLowerCase();
  const scored = hints.map((s) => {
    let score = 0;
    for (const k of s.keywords) if (k && t.includes(k.toLowerCase())) score += 3;
    for (const ch of s.nameZh) if (text.includes(ch)) score += 0.1;
    return { s, score };
  });
  scored.sort((a, b) => b.score - a.score || a.s.slug.localeCompare(b.s.slug));
  return scored.map((x) => x.s);
}

/** 主题标签兜底：模型没给 tags 就用「场景名 + 前 3 个道具」，保证草案页永远有 3–5 个真实标签 */
function cleanTopicTags(tags: string[] | undefined, sceneName: string, props: string[]): string[] {
  const cleaned = [...new Set((tags ?? []).map((t) => t.trim().slice(0, 6)).filter(Boolean))].slice(0, 5);
  if (cleaned.length) return cleaned;
  return [...new Set([sceneName, ...props.slice(0, 3)].map((t) => t.trim().slice(0, 6)).filter(Boolean))].slice(0, 5);
}

function matchSceneBySpec(spec: SceneSpec, hints: SceneHint[]): SceneHint | undefined {
  const text = [spec.titleZh, spec.setting, spec.domain, ...spec.props].join(" ").toLowerCase();
  let best: { s: SceneHint; score: number } | undefined;
  for (const s of hints) {
    let score = s.slug.toLowerCase() === spec.domain.toLowerCase() ? 6 : 0;
    for (const k of s.keywords) if (k && text.includes(k.toLowerCase())) score += 2;
    if (text.includes(s.nameZh.toLowerCase())) score += 3;
    if (!best || score > best.score) best = { s, score };
  }
  return best && best.score > 0 ? best.s : undefined;
}

type SenseLike = { glossZh: string | null; definitionEn: string | null };

type WordLike = {
  id?: string;
  lemma: string;
  primaryPos?: string | null;
  posList?: string[];
  phoneticUk?: string | null;
  phoneticUs?: string | null;
  examTags: { slug: string }[];
  glossZh?: string | null;
  extendedZh?: string | null;
  senses: SenseLike[];
  sceneGloss?: { glossZh: string | null } | null;
};

function toAiWord(item: WordLike, index: number): AiWord {
  const lifeZh = item.sceneGloss?.glossZh ?? item.glossZh ?? item.senses[0]?.glossZh ?? "";
  const lifeEn = item.senses[0]?.definitionEn ?? null;
  const examSense = item.senses.slice(1).find((s) => s.glossZh) ?? null;
  const examZh = item.extendedZh ?? examSense?.glossZh ?? null;
  const examEn = examSense?.definitionEn ?? null;
  const bridge = examZh
    ? `生活里指「${lifeZh}」，考试里指「${examZh}」——同一个词，换一个语境。`
    : null;
  return {
    wordId: item.id ?? "",
    index,
    lemma: item.lemma,
    pos: item.primaryPos ?? item.posList?.[0] ?? "n.",
    phoneticUk: item.phoneticUk ?? null,
    phoneticUs: item.phoneticUs ?? null,
    examTags: item.examTags.map((t) => TAG_CN[t.slug]).filter(Boolean),
    life: { zh: lifeZh, en: lifeEn },
    exam: examZh ? { zh: examZh, en: examEn } : null,
    bridge,
    imageHint: lifeZh ? `画面里画：${lifeZh.slice(0, 18)}` : `画面里画：${item.lemma}`,
    locked: false,
  };
}

/** 词全部来自真实词库；词数由模型按场景丰富度决定（10–20），优先双义词，不编造没有的义项 */
async function buildWords(scene: SceneHint, goals: string[], targetCount = 12) {
  const want = Number.isFinite(targetCount) ? Math.min(20, Math.max(10, Math.round(targetCount))) : 12;
  const rec = await recommendWords({
    scene: scene.slug,
    exams: goalsToExamSlugs(goals),
    limit: Math.max(36, want + 16),
    logRecommendation: false,
  });
  if ("error" in rec) return { words: [] as AiWord[], total: 0, target: want };
  const rows = rec.items as unknown as WordLike[];
  const mapped = rows.map((r, i) => toAiWord(r, i + 1)).filter((w) => w.life.zh);
  const dual = mapped.filter((w) => w.exam);
  const single = mapped.filter((w) => !w.exam);
  const picked = [...dual, ...single].slice(0, want).map((w, i) => ({ ...w, index: i + 1 }));
  return { words: picked, total: rec.meta.sceneCandidateTotal, target: want };
}

export type UnderstandOutcome =
  | { status: "ok"; draft: AiDraft; notices: string[] }
  | { status: "need_clarify"; message: string; sceneOptions: SceneHint[] };

export async function understandScene(
  input: {
    description: string;
    goals: string[];
    styleSlug?: string;
    sceneSlug?: string;
    interests?: string[];
    forcedSceneSlug?: string;
  },
  ai: AiRuntime,
): Promise<UnderstandOutcome> {
  const description = (input.description ?? "").trim();
  if (description.length < 6) throw new AiError("INVALID_INPUT", "生活描述太短：至少写一句（6 个字以上）", 400);
  const goals = (Array.isArray(input.goals) ? input.goals : []).map(String).slice(0, 4);
  if (!goals.length) goals.push("四级");
  const interests = (Array.isArray(input.interests) ? input.interests : []).map(String).slice(0, 6);
  const styleSlug: StyleSlug = STYLE_SLUGS.includes(input.styleSlug as StyleSlug) ? (input.styleSlug as StyleSlug) : "oxford-line";
  const hints = await getSceneHints();
  if (!hints.length) throw new AiError("EMPTY_WORDBANK", "词库场景表为空，暂时无法创建场景", 503);

  const provider = getTextProvider(ai.cfg);
  const result = await provider.understand({
    description,
    goals,
    difficulty: difficultyFromGoals(goals),
    scenes: hints,
    interests,
    forcedSceneSlug: input.forcedSceneSlug,
  });

  const forced = input.forcedSceneSlug && hints.find((s) => s.slug === input.forcedSceneSlug);
  const scene =
    forced || hints.find((s) => s.slug === result.sceneSlug) || matchSceneBySpec(result.spec, hints) || hints.find((s) => s.slug === input.sceneSlug);

  /** 用户从「说不太清」的选项里挑了场景：用这个场景的参数重写规格，别把空规格带进生成 */
  const spec: SceneSpec =
    forced && (!result.spec.domain || result.spec.domain !== forced.slug)
      ? {
          ...result.spec,
          titleZh: forced.nameZh,
          setting: forced.nameZh,
          domain: forced.slug,
          props: [...new Set([...forced.keywords, ...result.spec.props])].slice(0, 10),
        }
      : result.spec;

  if (!scene) {
    return {
      status: "need_clarify",
      message: "还看不出具体是哪个生活场景。可以从下面挑一个最接近的，或补充地点/动作再试一次。",
      sceneOptions: rankScenes(hints, description).slice(0, 8),
    };
  }

  const { words } = await buildWords(scene, goals, spec.wordCount ?? 12);
  if (!words.length) throw new AiError("EMPTY_WORDBANK", `场景「${scene.nameZh}」在真实词库里没有可用词`, 503);

  let notices: string[] = [];
  if (!isComplete(ai.cfg.vision)) {
    notices.push("未配置图片识别模型：热点会先用均匀网格定位，生成后可在场景页手动微调位置。");
  }
  if (!isComplete(ai.cfg.image)) {
    notices.push("未配置图片生成接口：这份草案可以先选词，生成全景图前需要补配生图模型。");
  }
  // 例句与联想不再在这里同步生成（那一步要 20–45 秒，会拖到网关超时）：
  // 改到生成任务里与生图并行的 enrich 阶段；草案只保留真实词库义项。
  if (!isComplete(ai.cfg.text)) {
    notices.push("未配置文本模型：例句与联想暂不补全，词义仍来自真实词库。");
  }

  const id = store.newId("d");
  const draft: AiDraft = {
    id,
    createdAt: now(),
    updatedAt: now(),
    description,
    goals,
    styleSlug,
    sceneSlug: scene.slug,
    sceneNameZh: scene.nameZh,
    sceneNameEn: scene.nameEn,
    spec: { ...spec, difficulty: difficultyFromGoals(goals), tags: cleanTopicTags(spec.tags, scene.nameZh, spec.props) },
    words,
    provider: { mode: provider.meta.mode, textProvider: provider.meta.id, label: provider.meta.label, degraded: provider.meta.degraded },
    notices,
    swapCount: 0,
    lockCount: 0,
    redoCount: 0,
  };
  if (words.length < (spec.wordCount ?? 12)) {
    draft.notices.push(`真实词库在该场景只找到 ${words.length} 个可用词（目标 ${spec.wordCount ?? 12} 个），未做任何填充。`);
  }
  await store.writeDraft(id, draft);
  return { status: "ok", draft, notices: draft.notices };
}

export async function getDraft(id: string): Promise<AiDraft> {
  const draft = await store.readDraft<AiDraft>(id);
  if (!draft) throw new AiError("DRAFT_NOT_FOUND", "这份创建草案不存在或已过期，请重新创建", 404);
  return draft;
}

async function saveDraft(draft: AiDraft) {
  draft.updatedAt = now();
  await store.writeDraft(draft.id, draft);
  return draft;
}

/** 换词候选：真实词库同场景的其它词（排除已选与锁定） */
export async function listReplacements(draftId: string, wordId: string) {
  const draft = await getDraft(draftId);
  const target = draft.words.find((w) => w.wordId === wordId);
  if (!target) throw new AiError("INVALID_INPUT", "要换的词不在这份草案里", 400);
  if (target.locked) throw new AiError("INVALID_INPUT", "锁定的词不能换，请先解锁", 400);
  const res = await replaceWord({
    scene: draft.sceneSlug,
    exams: goalsToExamSlugs(draft.goals),
    replaceWordId: wordId,
    currentIds: draft.words.map((w) => w.wordId),
    limit: 3,
    logRecommendation: false,
  });
  if ("error" in res) throw new AiError("EMPTY_WORDBANK", "这个场景已没有可替换的候选", 404);
  const items = (res.items as unknown as WordLike[]).map((r) => ({ ...toAiWord(r, target.index), locked: false }));
  return { items, note: res.meta.note };
}

export async function swapWord(draftId: string, wordId: string, candidateWordId: string) {
  const draft = await getDraft(draftId);
  const targetIdx = draft.words.findIndex((w) => w.wordId === wordId);
  if (targetIdx < 0) throw new AiError("INVALID_INPUT", "要换的词不在这份草案里", 400);
  if (draft.words[targetIdx].locked) throw new AiError("INVALID_INPUT", "锁定的词不能换，请先解锁", 400);
  if (draft.words.some((w) => w.wordId === candidateWordId)) throw new AiError("INVALID_INPUT", "这个候选已经在草案里了", 400);
  const word = await getWordById(candidateWordId);
  if (!word) throw new AiError("INVALID_INPUT", "候选词在词库里不存在", 404);
  const senses = [...word.senses].sort((a, b) => (a.senseRank ?? 99) - (b.senseRank ?? 99));
  const mapped = toAiWord(
    {
      id: word.id,
      lemma: word.lemma,
      primaryPos: senses[0]?.pos ?? word.posList[0] ?? null,
      posList: anyColumn(word.posList),
      phoneticUk: word.phoneticUk,
      phoneticUs: word.phoneticUs,
      examTags: word.examTags.map((t) => ({ slug: t.exam.slug })),
      glossZh: senses[0]?.glossZh ?? null,
      extendedZh: senses[1]?.glossZh ?? null,
      senses,
    },
    draft.words[targetIdx].index,
  );
  draft.words[targetIdx] = { ...mapped, locked: false };
  draft.swapCount += 1;
  return saveDraft(draft);
}

export async function toggleLock(draftId: string, wordId: string) {
  const draft = await getDraft(draftId);
  const idx = draft.words.findIndex((w) => w.wordId === wordId);
  if (idx < 0) throw new AiError("INVALID_INPUT", "这个词不在这份草案里", 400);
  draft.words[idx] = { ...draft.words[idx], locked: !draft.words[idx].locked };
  draft.lockCount = draft.words.filter((w) => w.locked).length;
  return saveDraft(draft);
}

export async function updateStyle(draftId: string, styleSlug: string) {
  const draft = await getDraft(draftId);
  if (!STYLE_SLUGS.includes(styleSlug as StyleSlug)) throw new AiError("INVALID_INPUT", "未知画风", 400);
  draft.styleSlug = styleSlug as StyleSlug;
  return saveDraft(draft);
}

/** 重新推荐：锁定的词原位不动，未锁定的整批换成真实词库里的新候选 */
export async function rerollWords(draftId: string) {
  const draft = await getDraft(draftId);
  const lockedIds = draft.words.filter((w) => w.locked).map((w) => w.wordId);
  if (lockedIds.length === draft.words.length) {
    throw new AiError("INVALID_INPUT", "当前候选词全部锁定了，先解锁几个再重推", 400);
  }
  const rec = await recommendWords({
    scene: draft.sceneSlug,
    exams: goalsToExamSlugs(draft.goals),
    locked: lockedIds,
    exclude: draft.words.map((w) => w.wordId),
    limit: draft.words.length,
    logRecommendation: false,
  });
  if ("error" in rec) throw new AiError("EMPTY_WORDBANK", "这个场景暂时找不到新的候选词", 404);
  const rows = rec.items as unknown as WordLike[];
  const fresh = rows.map((r) => toAiWord(r, 0)).filter((w) => w.life.zh && !lockedIds.includes(w.wordId));
  let cursor = 0;
  draft.words = draft.words.map((w) => {
    if (w.locked) return w;
    const next = fresh[cursor];
    if (!next) return w;
    cursor += 1;
    return { ...next, index: w.index, locked: false };
  });
  draft.redoCount += 1;
  draft.notices = [];
  if (cursor < fresh.length) draft.notices.push(`只换上了 ${cursor} 个新词，其余位置保持不变。`);
  return saveDraft(draft);
}

/* ---------------- 生成任务 ---------------- */

const RUNNING = new Set<string>();

async function persistJob(job: AiJob) {
  job.updatedAt = now();
  await store.writeJob(job.id, job);
}

async function setStage(job: AiJob, key: StageKey, patch: Partial<AiStage>) {
  job.stages = job.stages.map((s) => (s.key === key ? { ...s, ...patch } : s));
  await persistJob(job);
}

function stage(job: AiJob, key: StageKey) {
  return job.stages.find((s) => s.key === key)!;
}

export async function createJob(draftId: string, ai: AiRuntime) {
  // 生图能力必须在读草案/建任务前就确认：没有就明确提示补配，而不是建了任务再失败
  requireCapability(ai.cfg, "image");
  const draft = await getDraft(draftId);
  if (draft.words.length < 8) throw new AiError("EMPTY_WORDBANK", `草案只有 ${draft.words.length} 个词，至少 8 个才能生成`, 400);

  if (draft.jobId) {
    const existing = await store.readJob<AiJob>(draft.jobId);
    if (existing) return { job: existing, created: false };
  }

  const status = providerStatus(ai.cfg, ai.byokActive);
  const id = store.newId("j");
  const job: AiJob = {
    id,
    draftId,
    status: "queued",
    stages: newStages(),
    attempts: 1,
    degraded: false,
    createdAt: now(),
    updatedAt: now(),
    provider: {
      mode: status.mode,
      text: status.capabilities.text.provider,
      image: status.capabilities.image.provider,
      vision: status.capabilities.vision.provider,
      label: status.label,
    },
  };
  draft.jobId = id;
  await saveDraft(draft);
  await persistJob(job);
  void runJob(id, ai);
  return { job, created: true };
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

async function withRetry<T>(fn: () => Promise<T>, attempts = 2): Promise<T> {
  let lastErr: unknown;
  for (let i = 0; i < attempts; i++) {
    try {
      return await fn();
    } catch (err) {
      lastErr = err;
      const e = asAiError(err);
      // 内容审核类失败不重试；网络/超时类等 2 秒再试一次；429 限流退避 2–4 秒
      if (!e.retryable || i === attempts - 1) throw e;
      await sleep(e.status === 429 ? 2000 + Math.random() * 2000 : 2000);
    }
  }
  throw asAiError(lastErr);
}

function clampRect(r: Rect): Rect {
  const x = Math.min(Math.max(r.x, 0), 1);
  const y = Math.min(Math.max(r.y, 0), 1);
  const w = Math.min(Math.max(r.w, 0.015), 1 - x);
  const h = Math.min(Math.max(r.h, 0.015), 1 - y);
  return { x, y, w, h };
}

function ruleHotspots(words: AiWord[], seed: number): Hotspot[] {
  const rand = store.mulberry32(seed);
  const cols = 4;
  const rows = Math.ceil(words.length / cols);
  const area = { x: 0.12, y: 0.12, w: 0.76, h: 0.76 };
  return words.map((w, i) => {
    const col = i % cols;
    const row = Math.floor(i / cols) % rows;
    const cx = area.x + ((col + 0.5) / cols) * area.w + (rand() - 0.5) * 0.04;
    const cy = area.y + ((row + 0.5) / rows) * area.h + (rand() - 0.5) * 0.04;
    return {
      wordId: w.wordId,
      rect: { x: cx - 0.035, y: cy - 0.035, w: 0.07, h: 0.07 },
      source: "rule" as const,
      confidence: 0,
    };
  });
}

async function runJob(jobId: string, ai: AiRuntime) {
  if (RUNNING.has(jobId)) return;
  RUNNING.add(jobId);
  try {
    const job = await store.readJob<AiJob>(jobId);
    if (!job) return;
    const draft = await getDraft(job.draftId);
    job.status = "running";
    await persistJob(job);

    const seed = store.seedFrom(`${draft.id}:${job.attempts}`);
    const imageCfg = requireCapability(ai.cfg, "image");
    let panoramaAsset = "";
    let atlasAsset = "";
    let atlasAssets: string[] = [];
    let panoramaSize = { width: 1536, height: 1024 };
    let hotspots: Hotspot[] = [];
    let warnings: string[] = [];

    /* ---- 例句补全：与生图并行跑，用户等图的时间顺手补齐 12 个词 ---- */
    const textReady = isComplete(ai.cfg.text);
    if (textReady) {
      await setStage(job, "enrich", { state: "running", startedAt: now(), message: `与生图并行，补 ${draft.words.length} 个词的例句与搭配` });
    } else {
      await setStage(job, "enrich", { state: "skipped", message: "未配置文本模型：例句与联想跳过，词义仍用真实词库义项" });
    }
    const enrichTask: Promise<{ patches: Partial<AiWord>[] | null; error?: string }> = textReady
      ? (async () => {
          try {
            const text = getTextProvider(ai.cfg);
            const patches = await text.enrich?.({ spec: draft.spec, words: draft.words });
            return { patches: patches ?? null };
          } catch (err) {
            // 补全失败绝不能拖垮整场任务：图片已经花过钱了
            return { patches: null, error: asAiError(err).message };
          }
        })()
      : Promise.resolve({ patches: null, error: undefined });

    /* ---- 视觉具象化：先把词转成具体可画物体，再画图（失败不阻断，静默保留原 imageHint） ---- */
    const textCfg = ai.cfg.text;
    if (isComplete(textCfg)) {
      try {
        const hints = await visualHints(textCfg, draft.spec, draft.words);
        let applied = 0;
        draft.words = draft.words.map((w) => {
          const hint = hints[w.lemma.toLowerCase()];
          if (!hint) return w;
          applied += 1;
          return { ...w, imageHint: hint };
        });
        if (applied) await saveDraft(draft);
      } catch {
        /* 具象化失败不影响出图：全景、图集、定位继续用词库里原来的 imageHint */
      }
    }

    /* ---- 全景 ---- */
    await setStage(job, "panorama", { state: "running", startedAt: now(), message: "正在调用图像模型" });
    try {
      const image = getImageProvider(ai.cfg);
      const out = await withRetry(() => image.renderPanorama({ spec: draft.spec, words: draft.words, styleSlug: draft.styleSlug, seed }));
      panoramaAsset = out.asset;
      panoramaSize = { width: out.width, height: out.height };
      await setStage(job, "panorama", {
        state: "passed",
        endedAt: now(),
        message: `${out.width}×${out.height} 已保存 · ${image.meta.label}`,
      });
    } catch (err) {
      const e = asAiError(err);
      await setStage(job, "panorama", { state: "failed", endedAt: now(), message: e.message });
      throw e;
    }

    /* ---- 图集：2×2 四宫格分张生成，每 4 个词一张，并发上限 2 ---- */
    const chunks: AiWord[][] = [];
    for (let i = 0; i < draft.words.length; i += 4) chunks.push(draft.words.slice(i, i + 4));
    await setStage(job, "atlas", { state: "running", startedAt: now(), message: `正在生成 ${chunks.length} 张 2×2 图集` });
    try {
      const image = getImageProvider(ai.cfg);
      const sheets: string[] = [];
      // 免费档（智谱 flash 系列）限 1 并发，逐张生成；其它模型两张一批
      const limit = imageCfg ? concurrencyOf(imageCfg) : 2;
      for (let i = 0; i < chunks.length; i += limit) {
        const pair = chunks.slice(i, i + limit);
        const outs = await Promise.all(
          pair.map((chunk, j) =>
            withRetry(() =>
              image.renderAtlas({ spec: draft.spec, words: chunk, styleSlug: draft.styleSlug, seed: seed + 1 + i + j }),
            ),
          ),
        );
        for (const out of outs) sheets.push(out.asset);
        await setStage(job, "atlas", { state: "running", message: `已完成 ${sheets.length} / ${chunks.length} 张（2×2 四宫格）` });
      }
      atlasAssets = sheets;
      atlasAsset = sheets[0] ?? "";
      await setStage(job, "atlas", {
        state: "passed",
        endedAt: now(),
        message: `${draft.words.length} 词 · ${sheets.length} 张 1024×1024 图集已保存`,
      });
    } catch (err) {
      const e = asAiError(err);
      await setStage(job, "atlas", { state: "failed", endedAt: now(), message: e.message });
      throw e;
    }

    /* ---- 收例句补全结果（此时两张图已经画完，基本不额外等待） ---- */
    const enrichResult = await enrichTask;
    if (enrichResult.patches?.length) {
      let patched = 0;
      for (const patch of enrichResult.patches) {
        const target = draft.words.find((w) => w.lemma === (patch.lemma ?? "").toLowerCase());
        if (!target) continue;
        if (patch.bridge) target.bridge = patch.bridge;
        if (patch.imageHint) target.imageHint = patch.imageHint;
        if (patch.collocations?.length) target.collocations = patch.collocations;
        if (patch.exampleLife) target.exampleLife = patch.exampleLife;
        if (patch.exampleExam) target.exampleExam = patch.exampleExam;
        patched += 1;
      }
      await setStage(job, "enrich", {
        state: "passed",
        endedAt: now(),
        message: `已补全 ${patched} / ${draft.words.length} 个词的例句与搭配（与生图并行，未额外等待）`,
      });
      if (patched < draft.words.length) {
        warnings.push(`已补全 ${patched} / ${draft.words.length} 个词，其余使用真实词库义项`);
      }
    } else if (textReady) {
      job.degraded = true;
      warnings.push(`例句与联想补全未完成（${enrichResult.error ?? "模型没有返回可用内容"}）：图片已生成，学习仍用真实词库义项`);
      await setStage(job, "enrich", {
        state: "degraded",
        endedAt: now(),
        message: `补全未完成：${enrichResult.error ?? "模型没有返回可用内容"}`,
      });
    }

    /* ---- 热点 ---- */
    await setStage(job, "hotspots", { state: "running", startedAt: now(), message: `正在定位 ${draft.words.length} 个词` });
    if (!isComplete(ai.cfg.vision)) {
      // 未配置图片识别：不失败，回退均匀网格并如实说明（场景页可手动微调）
      hotspots = ruleHotspots(draft.words, seed + 2);
      job.degraded = true;
      warnings.push("未配置图片识别模型，已用均匀网格定位，可在场景页手动微调热点位置");
      await setStage(job, "hotspots", {
        state: "degraded",
        endedAt: now(),
        message: `均匀网格定位 ${hotspots.length} 个（未配置图片识别模型）`,
      });
    } else {
      try {
        const vision = getVisionProvider(ai.cfg);
        const raw = await withRetry(() => vision.locate({ asset: panoramaAsset, words: draft.words }));
        const seen = new Set<string>();
        hotspots = raw
          .map((h) => ({ ...h, rect: clampRect(h.rect) }))
          .filter((h) => (seen.has(h.wordId) ? false : (seen.add(h.wordId), true)));
        const missing = draft.words.filter((w) => !hotspots.some((h) => h.wordId === w.wordId));
        if (missing.length) {
          const fallback = ruleHotspots(missing, seed + 2);
          hotspots = [...hotspots, ...fallback];
        }
        const visionCount = hotspots.filter((h) => h.source === "vision" && h.confidence >= 0.55).length;
        const visionLowCount = hotspots.filter((h) => h.source === "vision" && h.confidence < 0.55).length;
        const ruleCount = hotspots.filter((h) => h.source === "rule").length;
        if (visionLowCount > 0) warnings.push(`${visionLowCount} 个词为视觉参考定位，可在场景页微调`);
        if (ruleCount > 0) warnings.push(`${ruleCount} 个词用了规则兜底定位（不精确，可用索引栏学习）`);
        await setStage(job, "hotspots", {
          state: ruleCount === 0 ? "passed" : "degraded",
          endedAt: now(),
          message: `精确 ${visionCount} · 参考 ${visionLowCount} · 规则兜底 ${ruleCount}（共 ${hotspots.length}）`,
        });
      } catch (err) {
        // 视觉调用失败：不编造坐标，明确降级为均匀网格
        const e = asAiError(err);
        hotspots = ruleHotspots(draft.words, seed + 2);
        job.degraded = true;
        warnings.push(`视觉定位未完成（${e.message}）：已使用均匀网格，位置不精确，可在场景页微调`);
        await setStage(job, "hotspots", { state: "degraded", endedAt: now(), message: `规则网格定位：${e.message}` });
      }
    }

    /* ---- 保存 ---- */
    await setStage(job, "finalize", { state: "running", startedAt: now(), message: "正在保存场景" });
    const visionCount = hotspots.filter((h) => h.source === "vision" && h.confidence >= 0.55).length;
    const visionLowCount = hotspots.filter((h) => h.source === "vision" && h.confidence < 0.55).length;
    const ruleCount = hotspots.filter((h) => h.source === "rule").length;
    if (isComplete(ai.cfg.vision) && visionCount < Math.ceil(draft.words.length * 0.6)) {
      warnings.push("精确位置少于六成，建议从单词卡或索引栏学习");
    }
    const sceneId = store.newId("s");
    const scene: AiScene = {
      sceneId,
      draftId: draft.id,
      sceneName: sceneDisplayName(draft),
      sceneNameEn: draft.sceneNameEn,
      styleSlug: draft.styleSlug,
      createdAt: now(),
      description: draft.description,
      goals: draft.goals,
      spec: draft.spec,
      words: draft.words.map((w) => {
        const hit = hotspots.find((h) => h.wordId === w.wordId);
        return { ...w, hotspot: hit?.rect ?? { x: 0.46, y: 0.46, w: 0.07, h: 0.07 } };
      }),
      panoramaAsset,
      atlasAsset,
      atlasAssets,
      atlasGrid: { cols: 2, rows: 2, perSheet: 4 },
      panoramaSize,
      audioProvider: "none",
      degraded: job.degraded,
      quality: { hotspotCount: hotspots.length, visionCount, visionLowCount, ruleCount, warnings },
      provider: job.provider,
    };
    await store.writeScene(sceneId, scene);
    job.status = "ready";
    job.sceneId = sceneId;
    await setStage(job, "finalize", {
      state: job.degraded ? "degraded" : "passed",
      endedAt: now(),
      message: `场景已保存（${scene.words.length} 词 / ${hotspots.length} 个位置）`,
    });
    await persistJob(job);
  } catch (err) {
    const e = asAiError(err);
    const job = await store.readJob<AiJob>(jobId);
    if (job) {
      job.status = "failed";
      job.error = { code: e.code, message: e.message };
      job.degraded = true;
      await persistJob(job);
    }
  } finally {
    RUNNING.delete(jobId);
  }
}

export async function getJob(jobId: string): Promise<AiJob> {
  const job = await store.readJob<AiJob>(jobId);
  if (!job) throw new AiError("JOB_NOT_FOUND", "这条生成任务不存在", 404);
  if (job.status === "running" && Date.now() - Date.parse(job.updatedAt) > 150000) {
    job.status = "failed";
    job.error = { code: "PROVIDER_TIMEOUT", message: "任务中断（服务重启或长时间无响应），请重试" };
    await persistJob(job);
  }
  return job;
}

export async function retryJob(jobId: string, ai: AiRuntime) {
  const job = await getJob(jobId);
  if (job.status === "running" || job.status === "queued") throw new AiError("JOB_CONFLICT", "任务正在生成中，请稍等", 409);
  if (job.status === "ready") return job;
  if (job.attempts >= 3) throw new AiError("TOO_MANY_ATTEMPTS", "这个任务已经重试 2 次，先回到草案改词或换画风再试", 429);
  job.attempts += 1;
  job.status = "queued";
  job.error = undefined;
  job.degraded = false;
  job.stages = job.stages.map((s) =>
    s.key === "understand" || s.key === "words" || s.key === "audio"
      ? s
      : { ...s, state: "pending", message: undefined, startedAt: undefined, endedAt: undefined },
  );
  await persistJob(job);
  void runJob(job.id, ai);
  return job;
}

export async function getScene(sceneId: string): Promise<AiScene> {
  const scene = await store.readScene<AiScene>(sceneId);
  if (!scene) throw new AiError("DRAFT_NOT_FOUND", "这个场景不存在或还没生成成功", 404);
  return scene;
}

export async function listScenes(): Promise<AiScene[]> {
  const rows = await store.listJsonFiles<AiScene>(store.DIRS.scenes);
  return rows.sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt));
}
