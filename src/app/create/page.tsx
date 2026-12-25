"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AlertCircle, ArrowLeft, ArrowRight, Check, Loader2 } from "lucide-react";
import { Button } from "@/components/ui";
import { cn } from "@/lib/cn";
import { GOALS, STYLES, type StyleSlug } from "@/data/scene";
import { INPUT_KEY } from "@/lib/mock-api";
import { connectionSummary, type ConnectionSummary } from "@/lib/byok-session";
import { GOAL_OPTIONS, readPrefs, writePrefs, type GoalKey } from "@/lib/prefs";
import {
  SceneAiError,
  createJob,
  understandScene,
  type UnderstandResult,
} from "@/lib/scene-ai-api";

/** 真实场景表（GET /api/v1/scenes）在前端只取这三项用于实时主题识别 */
type SceneTag = { slug: string; nameZh: string; groupNameZh: string; keywords: string[] };

/** 接口拿不到时的本地兜底：只用于显示与匹配，不影响提交 */
const FALLBACK_SCENES: SceneTag[] = [
  { slug: "library", nameZh: "图书馆", groupNameZh: "学习", keywords: ["图书馆", "自习", "复习", "考研"] },
  { slug: "gym", nameZh: "健身房", groupNameZh: "运动", keywords: ["健身", "跑步", "举铁", "瑜伽"] },
  { slug: "cafe", nameZh: "咖啡馆", groupNameZh: "日常", keywords: ["咖啡", "咖啡馆", "手冲"] },
  { slug: "cooking", nameZh: "厨房", groupNameZh: "日常", keywords: ["做饭", "厨房", "下厨", "烘焙"] },
  { slug: "camping", nameZh: "露营", groupNameZh: "户外", keywords: ["露营", "海边", "帐篷", "野餐"] },
  { slug: "office", nameZh: "办公室", groupNameZh: "工作", keywords: ["上班", "办公室", "开会", "加班"] },
  { slug: "travel", nameZh: "旅行", groupNameZh: "户外", keywords: ["旅行", "火车站", "机场", "酒店"] },
  { slug: "basketball", nameZh: "球场", groupNameZh: "运动", keywords: ["篮球", "球场", "打球"] },
];


/** 中文目标 → 偏好键，选成单个目标时顺手记住，下次进词库保持一致 */
const GOAL_TO_KEY = Object.fromEntries(GOAL_OPTIONS.map((g) => [g.label, g.key])) as Record<string, GoalKey>;

export default function CreatePage() {
  const router = useRouter();
  const [note, setNote] = useState("");
  const [goals, setGoals] = useState<string[]>([]);
  const [picked, setPicked] = useState<string[]>([]);
  const [style, setStyle] = useState<StyleSlug>("oxford-line");
  /** 先确认再画图：理解完成后先亮出「要画几张、用谁的接口」，确认才真正起任务 */
  const [plan, setPlan] = useState<{ draftId: string; words: number; atlases: number } | null>(null);
  /** 先把本机已存的输入读进来再回写；否则首帧默认值会把刚带过来的生活描述冲掉 */
  const [hydrated, setHydrated] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<{ code: string; message: string } | null>(null);
  const [clarify, setClarify] = useState<Extract<UnderstandResult, { status: "need_clarify" }> | null>(null);
  // 首屏先给 null，挂载后再读本机状态：直接读会在已接入 AI 时造成 SSR/水合不一致
  const [byok, setByok] = useState<ConnectionSummary | null>(null);

  useEffect(() => {
    setByok(connectionSummary());
  }, []);

  /* ---- 动态主题标签：真实场景表 + 输入防抖匹配（零 API 费用） ---- */
  const [sceneTags, setSceneTags] = useState<SceneTag[]>([]);
  const [debouncedNote, setDebouncedNote] = useState("");
  const [hiddenTags, setHiddenTags] = useState<string[]>([]);

  useEffect(() => {
    let alive = true;
    void (async () => {
      try {
        const res = await fetch("/api/v1/scenes");
        const json = (await res.json()) as { data?: { items?: Array<Record<string, unknown>> } };
        const mapped: SceneTag[] = (json?.data?.items ?? [])
          .filter((it) => typeof it?.slug === "string" && typeof it?.nameZh === "string")
          .slice(0, 30)
          .map((it) => ({
            slug: String(it.slug),
            nameZh: String(it.nameZh),
            groupNameZh: String(it.groupNameZh ?? "场景"),
            keywords: Array.isArray(it.keywords)
              ? (it.keywords as unknown[]).filter((k): k is string => typeof k === "string").slice(0, 8)
              : [],
          }));
        if (alive && mapped.length) setSceneTags(mapped);
      } catch {
        // 接口拿不到就用本地兜底，不阻塞创建
      }
    })();
    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedNote(note), 300);
    return () => clearTimeout(timer);
  }, [note]);

  // 打开页面：恢复上次未提交的输入（草案页已下线，不再按 ?draft= 回填）
  useEffect(() => {
    // 老缓存里可能还留着已下线的「日常英语」，白名单过滤；过滤空了就按偏好预选
    const cleanGoals = (input: string[] | undefined) => {
      const kept = (input ?? []).filter((g) => (GOALS as readonly string[]).includes(g));
      if (kept.length) return kept;
      const pref = readPrefs().goal;
      const label = GOAL_OPTIONS.find((g) => g.key === pref)?.label;
      return label ? [label] : [];
    };

    let savedGoals: string[] | undefined;
    try {
      const raw = localStorage.getItem(INPUT_KEY);
      if (raw) {
        const saved = JSON.parse(raw) as {
          note?: string;
          goals?: string[];
          picked?: string[];
          styleId?: StyleSlug;
        };
        if (saved.note) setNote(saved.note);
        savedGoals = saved.goals;
        if (saved.picked) setPicked(saved.picked);
      }
    } catch {}
    // 没有任何缓存时也按「我的」里选的学习目标预选，避免 goals 空着无法生成
    setGoals(cleanGoals(savedGoals));
    // 画风：优先上次在设置里选的
    const prefStyle = readPrefs().styleId as StyleSlug;
    if (STYLES.some((s) => s.slug === prefStyle)) setStyle(prefStyle);
    setHydrated(true);
  }, []);

  // 刷新后能接着写：输入即时落到本机
  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(INPUT_KEY, JSON.stringify({ note, goals, picked, styleId: style }));
    } catch {}
  }, [note, goals, picked, style, hydrated]);

  const toggleGoal = (g: string) => {
    setGoals((p) => {
      const next = p.includes(g) ? (p.length > 1 ? p.filter((x) => x !== g) : p) : [...p, g];
      // 只剩一个目标时同步偏好，词库页默认范围跟着走
      if (next.length === 1 && GOAL_TO_KEY[next[0]]) writePrefs({ goal: GOAL_TO_KEY[next[0]] });
      return next;
    });
  };

  const togglePick = (k: string) => setPicked((p) => (p.includes(k) ? p.filter((x) => x !== k) : [...p, k]));

  const pool = sceneTags.length ? sceneTags : FALLBACK_SCENES;

  /** 已识别主题：按当前描述命中真实场景关键词，最多 5 个 */
  const topicTags = useMemo(() => {
    const text = debouncedNote.trim();
    const matched: string[] = [];
    if (text) {
      for (const s of pool) {
        const hit = s.keywords.find((k) => k.length >= 2 && text.includes(k)) ?? (text.includes(s.nameZh) ? s.nameZh : null);
        if (hit && !matched.includes(hit) && !hiddenTags.includes(hit)) matched.push(hit);
        if (matched.length >= 5) break;
      }
    }
    return [...new Set(matched)].slice(0, 5);
  }, [debouncedNote, pool, hiddenTags]);

  const chooseStyle = (slug: StyleSlug) => {
    setStyle(slug);
    writePrefs({ styleId: slug });
  };

  const selectedStyle = STYLES.find((s) => s.slug === style)!;
  const canGo = note.trim().length >= 6 && goals.length > 0 && Boolean(style);
  const linked = Boolean(byok?.configured && byok.applied);

  const start = async (forcedSceneSlug?: string) => {
    if (!canGo || busy) return;
    setError(null);
    setPlan(null);
    const description = note.trim();

    setBusy(true);
    setClarify(null);
    try {
      const out = await understandScene({ description, goals, styleSlug: style, interests: picked, forcedSceneSlug });
      if (out.status === "need_clarify") {
        setClarify(out);
        setBusy(false);
        return;
      }
      // 理解完成 → 不再进草案页，直接亮出张数让用户确认；确认后才真正调用生图
      const words = out.draft.words.length;
      setPlan({ draftId: out.draft.id, words, atlases: Math.ceil(words / 4) });
      setBusy(false);
    } catch (err) {
      setError(
        err instanceof SceneAiError
          ? { code: err.code, message: err.message }
          : { code: "UNKNOWN", message: "理解这段描述失败，请稍后再试（还没有开始画图）" },
      );
      setBusy(false);
    }
  };

  /** 用户点确认：这时才调用你自己的生图接口，开始画图与定位 */
  const confirmGenerate = async () => {
    if (!plan || busy) return;
    setError(null);
    setBusy(true);
    try {
      await createJob(plan.draftId);
      router.push(`/create/${plan.draftId}/generating`);
    } catch (err) {
      setError(
        err instanceof SceneAiError
          ? { code: err.code, message: err.message }
          : { code: "UNKNOWN", message: "启动生成失败，请稍后再试" },
      );
      setBusy(false);
    }
  };

  return (
    <div className="mx-auto w-full max-w-[680px] px-4 pb-28 pt-4">
      <div className="flex items-center">
        <Link href="/" className="inline-flex h-10 items-center gap-1.5 text-[13px] text-ink-2 hover:text-ink">
          <ArrowLeft size={14} strokeWidth={1.6} /> 返回
        </Link>
      </div>

      {/* 单行 AI 状态条 */}
      <div
        data-testid="ai-status-bar"
        className="mt-3 flex h-11 items-center justify-between gap-2 rounded-[8px] border border-line bg-card px-3.5"
      >
        <span className="inline-flex min-w-0 items-center gap-2 truncate text-[13px] text-ink-2">
          <span
            aria-hidden="true"
            className={cn("h-2 w-2 shrink-0 rounded-full", linked ? "bg-forest" : "bg-amber")}
          />
          <span className="truncate">{linked ? `${(byok?.providerName ?? "").split(" / ")[0] || "AI"} · 已连接` : "AI 未配置"}</span>
        </span>
        <Link
          href="/settings/ai?returnTo=/create"
          data-testid="ai-status-cta"
          className="shrink-0 whitespace-nowrap text-[13px] font-medium text-accent"
        >
          {linked ? "更换" : "去接入 →"}
        </Link>
      </div>

      <h1 className="mt-5 text-[26px] leading-tight text-ink">创建场景</h1>
      <p className="mt-1 text-[13.5px] text-ink-2">写下最近的生活，挑个喜欢的画风。</p>

      {error && (
        <div className="mt-3 flex items-start gap-2 rounded-[8px] border border-accent/40 bg-accent-soft/40 px-3 py-2.5">
          <AlertCircle size={13} className="mt-0.5 shrink-0 text-accent" strokeWidth={1.9} />
          <div className="min-w-0">
            <p className="text-[12.5px] leading-[1.65] text-ink">{error.message}</p>
            {error.code === "AI_NOT_CONFIGURED" && (
              <Link href="/settings/ai?returnTo=/create" className="mt-1 inline-block text-[12px] text-accent underline underline-offset-4">
                去配置 AI 接口
              </Link>
            )}
          </div>
        </div>
      )}

      {clarify && (
        <div className="mt-3 rounded-[8px] border border-line bg-card px-3 py-3">
          <p className="text-[12.5px] leading-[1.7] text-ink">{clarify.message}</p>
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {clarify.sceneOptions.map((s) => (
              <button
                key={s.slug}
                onClick={() => start(s.slug)}
                disabled={busy}
                className="inline-flex h-9 items-center gap-1.5 rounded-[6px] border border-line bg-paper px-2.5 text-[12px] text-ink-2 transition-colors hover:border-accent/50 hover:text-accent disabled:cursor-not-allowed disabled:bg-[var(--c-disabled-bg)] disabled:text-[var(--c-disabled-text)]"
              >
                {s.nameZh}
                <span className="font-mono text-[10.5px] text-ink-3">{s.groupNameZh}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* 描述 */}
      <div className="mt-5 rounded-[8px] border border-line bg-card p-4">
        <textarea
          aria-label="生活描述"
          value={note}
          maxLength={600}
          onChange={(e) => setNote(e.target.value)}
          placeholder="比如：最近在图书馆准备考研，晚上去健身房……"
          className="min-h-[104px] w-full resize-none bg-transparent text-[16px] leading-[1.7] text-ink outline-none placeholder:text-ink-3"
        />
        <div className="mt-3 border-t border-line/70 pt-3">
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-[11.5px] text-ink-3">
              {topicTags.length ? "已识别主题（点一下可带上 / 去掉）" : "主题自动识别"}
            </span>
            <span className="font-mono text-[11px] text-ink-3">{note.trim().length} / 600</span>
          </div>
          {topicTags.length ? (
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {topicTags.map((t) => (
                <span
                  key={t}
                  className={cn(
                    "inline-flex h-11 items-center overflow-hidden rounded-[4px] border md:h-7",
                    picked.includes(t)
                      ? "border-accent/40 bg-accent-soft text-accent"
                      : "border-line text-ink-2"
                  )}
                >
                  <button onClick={() => togglePick(t)} className="h-full px-2.5 text-[12px] transition-colors">
                    {t}
                  </button>
                  <button
                    aria-label={`移除主题 ${t}`}
                    onClick={() => setHiddenTags((p) => [...p, t])}
                    className="h-full pr-2 pl-0.5 text-[11px] leading-none text-ink-3 hover:text-ink"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          ) : (
            <p className="mt-1.5 text-[12px] leading-[1.7] text-ink-2">
              描述里写到的地点、时间和动作会自动识别成主题，识别结果会出现在这里，点一下可以带上或去掉。
            </p>
          )}
        </div>
      </div>

      {/* 学习目标 */}
      <h2 className="mt-6 text-[15px] font-semibold text-ink">学习目标</h2>
      <div className="mt-2.5 grid grid-cols-4 gap-2">
        {GOALS.map((g) => {
          const on = goals.includes(g);
          return (
            <button
              key={g}
              onClick={() => toggleGoal(g)}
              aria-pressed={on}
              data-goal={g}
              className={cn(
                "h-11 rounded-[6px] border text-[13.5px] transition-colors",
                on
                  ? "border-[var(--c-accent)] bg-accent-soft font-medium text-ink"
                  : "border-line bg-card text-ink-2 hover:border-line-strong hover:text-ink"
              )}
            >
              {g}
            </button>
          );
        })}
      </div>

      {/* 画风 */}
      <h2 className="mt-6 text-[15px] font-semibold text-ink">画风</h2>
      <div className="mt-2.5 grid grid-cols-2 gap-3 md:grid-cols-4">
        {STYLES.map((s) => {
          const active = style === s.slug;
          return (
            <button
              key={s.slug}
              onClick={() => chooseStyle(s.slug)}
              aria-pressed={active}
              data-style={s.slug}
              className={cn(
                "overflow-hidden rounded-[8px] border bg-card text-left transition-colors",
                active ? "border-[var(--c-accent)]" : "border-line hover:border-line-strong"
              )}
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-paper">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={s.image} alt={s.nameZh} loading="lazy" className="h-full w-full scale-[1.08] object-cover" />
                {active && (
                  <span className="absolute right-1.5 top-1.5 inline-flex h-5 w-5 items-center justify-center rounded-[4px] bg-accent text-card">
                    <Check size={11} strokeWidth={2.4} />
                  </span>
                )}
              </div>
              <div className="px-2.5 py-2">
                <p className="text-[13.5px] font-semibold text-ink">{s.nameZh}</p>
                <p className="mt-0.5 text-[11.5px] text-ink-3">{s.tag}</p>
              </div>
            </button>
          );
        })}
      </div>

      {/* 确认画图：只有这一步会调用你自己的生图接口，所以先把张数写清楚 */}
      {plan && (
        <div
          data-testid="generate-confirm"
          className="fixed inset-x-0 bottom-0 z-30 border-t border-accent/35 bg-paper/97 px-4 pb-[max(12px,env(safe-area-inset-bottom))] pt-3"
        >
          <div className="mx-auto w-full max-w-[648px]">
            <p className="text-[12.5px] leading-[1.65] text-ink">
              已从真实词库挑好 <span className="font-medium">{plan.words}</span> 个词：全景图 1 张 + {plan.atlases} 张 2×2 单词图集，共{" "}
              <span className="font-medium">{plan.atlases + 1}</span> 张。
            </p>
            <p className="mt-0.5 text-[11.5px] leading-[1.6] text-ink-3">
              下一步会调用你自己的生图接口（{byok?.providerName ?? "你配置的服务商"}），可能产生费用；画完就不再重复画。
            </p>
            <div className="mt-2.5 flex gap-2">
              <Button
                size="lg"
                onClick={() => void confirmGenerate()}
                disabled={busy}
                className="h-12 flex-1 text-[15px]"
              >
                {busy ? (
                  <>
                    <Loader2 size={15} className="animate-spin" strokeWidth={1.7} /> 正在启动…
                  </>
                ) : (
                  <>确认，开始生成（{plan.atlases + 1} 张）</>
                )}
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => setPlan(null)}
                disabled={busy}
                className="h-12 shrink-0 px-4 text-[14px]"
              >
                再改改
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* 底部固定操作栏 */}
      {!plan && (
        <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-paper/97 px-4 pb-[max(12px,env(safe-area-inset-bottom))] pt-3">
          <div className="mx-auto w-full max-w-[648px]">
            <Button
              size="lg"
              disabled={!canGo || busy}
              onClick={() => void start()}
              className="h-12 w-full text-[15px] disabled:bg-[var(--c-disabled-bg)] disabled:text-[var(--c-disabled-text)]"
            >
              {busy ? (
                <>
                  <Loader2 size={15} className="animate-spin" strokeWidth={1.7} />
                  正在读懂这段描述…
                </>
              ) : (
                <>
                  下一步：确认出图张数
                  <ArrowRight size={16} strokeWidth={1.7} />
                </>
              )}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
