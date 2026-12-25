import { promises as fs } from "node:fs";
import path from "node:path";
import { timeoutMs } from "./config.js";
import { AiError } from "./errors.js";
import { downloadRemote, guardedFetch } from "./ssrf.js";
import { DIRS, saveAsset } from "./store.js";
import { atlasPrompt, enrichMessages, panoramaPrompt, understandMessages, visionMessages, visualHintsMessages } from "./prompts.js";
import type { CapabilityConfig } from "./runtime.js";
import type {
  AiWord,
  Hotspot,
  ImageProvider,
  ImageRequest,
  ImageResult,
  ProviderMeta,
  Rect,
  SceneSpec,
  StyleSlug,
  TextProvider,
  UnderstandInput,
  UnderstandResult,
  VisionProvider,
} from "./types.js";

const TIMES = ["morning", "afternoon", "evening", "night"] as const;
const DIFFICULTIES = ["cet4", "cet6", "kaoyan", "ielts"] as const;

/** 剥离思考模型的过程标签：有的模型会把 <think>…</think> 一起塞进 content */
function stripThinking(text: string): string {
  return text
    .replace(/<think(?:ing)?[\s\S]*?<\/think(?:ing)?>/gi, "")
    .replace(/<reasoning[\s\S]*?<\/reasoning>/gi, "");
}

/** 容错解析：剥思考标签、去代码块围栏、取最外层 {...}/[...]，失败再清尾逗号与控制字符重试 */
function extractJson(text: string): unknown {
  let cleaned = stripThinking(text).trim();
  cleaned = cleaned.replace(/```[a-zA-Z]*/g, "").trim();
  const objStart = cleaned.indexOf("{");
  const arrStart = cleaned.indexOf("[");
  const start = arrStart >= 0 && (objStart < 0 || arrStart < objStart) ? arrStart : objStart;
  if (start < 0) throw new AiError("PROVIDER_FAILED", "文本模型没有返回 JSON", 502, true);
  const endChar = cleaned[start] === "[" ? "]" : "}";
  const end = cleaned.lastIndexOf(endChar);
  if (end <= start) throw new AiError("PROVIDER_FAILED", "文本模型返回的 JSON 不完整", 502, true);
  const slice = cleaned.slice(start, end + 1);
  try {
    return JSON.parse(slice);
  } catch {
    const safer = slice.replace(/[\u0000-\u001f]+/g, " ").replace(/,\s*([}\]])/g, "$1");
    try {
      return JSON.parse(safer);
    } catch {
      throw new AiError("PROVIDER_FAILED", "文本模型返回的 JSON 无法解析", 502, true);
    }
  }
}

/** 把服务商的 HTTP 状态码翻译成用户能看懂的中文诊断 */
export function diagnoseHttp(status: number, label: string, body?: string): AiError {
  const detail = (body ?? "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim().slice(0, 180);
  const suffix = detail ? `：${detail}` : "";
  if (status === 401 || status === 403) {
    return new AiError("PROVIDER_FAILED", `${label}鉴权失败（HTTP ${status}）：密钥无效或没有该模型的权限${suffix}`, 502, false);
  }
  if (status === 404) {
    return new AiError("PROVIDER_FAILED", `${label}返回 404：模型名不存在，或 Base URL 路径不对${suffix}`, 502, false);
  }
  if (status === 429) {
    return new AiError("PROVIDER_FAILED", `${label}返回 429：余额不足或触发限流，请到服务商控制台确认${suffix}`, 429, true);
  }
  if (status === 402) {
    return new AiError("PROVIDER_FAILED", `${label}返回 402：账户余额不足${suffix}`, 502, false);
  }
  return new AiError("PROVIDER_FAILED", `${label}返回 HTTP ${status}${suffix}`, 502, status >= 500 || status === 408);
}

/**
 * 统一 OpenAI 兼容 chat 请求。
 * 显式接收「当前能力」的 baseUrl / apiKey / model——文本走 text 配置，视觉走 vision 配置，不再误用文本配置。
 * disableThinking：智谱等思考模型做纯 JSON 任务时关掉思考；jsonMode：要求上游返回 JSON 对象。
 * 两者都可能被不支持的服务商拒绝（HTTP 400），这时自动剥离重试一次，不直接报错。
 */
export async function chatRequest(
  cfg: CapabilityConfig,
  messages: Array<{ role: string; content: unknown }>,
  label: string,
  opts: { maxTokens?: number; temperature?: number; timeoutMs?: number; disableThinking?: boolean; jsonMode?: boolean } = {},
): Promise<string> {
  const limitMs = opts.timeoutMs ?? timeoutMs;
  const extras: Record<string, unknown> = {};
  if (opts.disableThinking && (cfg.baseUrl.includes("bigmodel.cn") || /glm-4\.[5-9]|glm-z1/i.test(cfg.model))) {
    extras.thinking = { type: "disabled" };
  }
  if (opts.jsonMode) extras.response_format = { type: "json_object" };

  let active = extras;
  for (let attempt = 0; attempt < 2; attempt += 1) {
    let res: Response;
    try {
      res = await guardedFetch(`${cfg.baseUrl}/chat/completions`, {
        method: "POST",
        headers: { "content-type": "application/json", authorization: `Bearer ${cfg.apiKey}` },
        body: JSON.stringify({
          model: cfg.model,
          messages,
          temperature: opts.temperature ?? 0,
          ...(opts.maxTokens ? { max_tokens: opts.maxTokens } : {}),
          ...active,
        }),
        signal: AbortSignal.timeout(limitMs),
      });
    } catch (err) {
      if (err instanceof AiError) throw err;
      const timeout = err instanceof Error && /timed out|abort|TimeoutError/i.test(err.message);
      throw new AiError(
        timeout ? "PROVIDER_TIMEOUT" : "PROVIDER_FAILED",
        timeout ? `${label}连接超时（${Math.round(limitMs / 1000)} 秒）` : `${label}连接失败：${err instanceof Error ? err.message : String(err)}`,
        timeout ? 504 : 502,
        true,
      );
    }
    if (!res.ok) {
      const body = await res.text().catch(() => "");
      // 400 且带了 thinking / response_format：多半是上游不支持，剥离后重试一次
      if (res.status === 400 && Object.keys(active).length) {
        active = {};
        continue;
      }
      throw diagnoseHttp(res.status, label, body);
    }
    const data = (await res.json().catch(() => null)) as
      | { choices?: Array<{ message?: { content?: string } }> }
      | null;
    const content = data?.choices?.[0]?.message?.content;
    if (typeof content !== "string" || !content.trim()) throw new AiError("PROVIDER_FAILED", `${label}没有返回内容`, 502, true);
    return content;
  }
  throw new AiError("PROVIDER_FAILED", `${label}不接受 JSON 模式参数（已重试一次）`, 502, true);
}

function toSpec(raw: unknown, input: UnderstandInput): { spec: SceneSpec; sceneSlug?: string } {
  if (!raw || typeof raw !== "object") throw new AiError("PROVIDER_FAILED", "场景理解结果不是对象", 502, true);
  const o = raw as Record<string, unknown>;
  const str = (v: unknown, fallback: string) => (typeof v === "string" && v.trim() ? v.trim() : fallback);
  const propsRaw = Array.isArray(o.props) ? o.props.filter((p): p is string => typeof p === "string" && p.trim().length > 0) : [];
  const props = [...new Set(propsRaw)].slice(0, 10);
  while (props.length < 6) props.push(["桌面", "窗边", "地面", "手边工具", "一束光", "墙角"][props.length % 6]);
  const timeOfDay = TIMES.includes(o.timeOfDay as (typeof TIMES)[number]) ? (o.timeOfDay as SceneSpec["timeOfDay"]) : "evening";
  const difficulty = DIFFICULTIES.includes(o.difficulty as (typeof DIFFICULTIES)[number])
    ? (o.difficulty as SceneSpec["difficulty"])
    : input.difficulty;
  // 主题标签：过滤空串、去重、单标签 ≤6 字、最多 5 个；模型没给就留空，由管线按场景兜底
  const tags = [...new Set(
    (Array.isArray(o.tags) ? o.tags : [])
      .filter((t): t is string => typeof t === "string")
      .map((t) => t.trim().slice(0, 6))
      .filter(Boolean),
  )].slice(0, 5);
  // 词数：合法数值四舍五入钳位到 10–20，未给或非法时默认 12
  const rawCount = Number(o.wordCount);
  const wordCount = Number.isFinite(rawCount) ? Math.min(20, Math.max(10, Math.round(rawCount))) : 12;
  return {
    spec: {
      titleZh: str(o.titleZh, input.scenes[0]?.nameZh ?? "我的场景").slice(0, 12),
      setting: str(o.setting, input.scenes[0]?.nameZh ?? "一个熟悉的房间"),
      timeOfDay,
      mood: str(o.mood, "平静、日常").slice(0, 8),
      domain: str(o.domain, "daily-life"),
      props,
      difficulty,
      relatedClues: Array.isArray(o.relatedClues) ? o.relatedClues.filter((x): x is string => typeof x === "string").slice(0, 3) : [],
      tags,
      wordCount,
    },
    sceneSlug: typeof o.sceneSlug === "string" ? o.sceneSlug : undefined,
  };
}

export function createLiveTextProvider(cfg: CapabilityConfig): TextProvider {
  const meta: ProviderMeta = {
    id: "openai-compatible",
    mode: "live",
    label: `真实文本模型 · ${cfg.model}`,
    degraded: false,
  };
  return {
    meta,
    async understand(input: UnderstandInput): Promise<UnderstandResult> {
      const messages = understandMessages(input);
      // 这一步只做轻量理解：限 500 token、25 秒硬超时，保证草案 2–5 秒能回来
      let content = await chatRequest(cfg, messages, "文本模型", {
        maxTokens: 500,
        temperature: 0,
        timeoutMs: 25000,
        jsonMode: true,
        disableThinking: true,
      });
      try {
        return toSpec(extractJson(content), input);
      } catch (err) {
        // 一次修复请求（附失败原因，短超时 15 秒）；仍失败就明确失败，不编造
        const reason = err instanceof Error ? err.message : String(err);
        content = await chatRequest(
          cfg,
          [...messages, { role: "assistant", content }, { role: "user", content: `上一次输出不合法（${reason}）。只返回修正后的 JSON，字段与上面要求完全一致。` }],
          "文本模型（修复）",
          { maxTokens: 500, temperature: 0, timeoutMs: 15000, disableThinking: true },
        );
        return toSpec(extractJson(content), input);
      }
    },
    async enrich(input: { spec: SceneSpec; words: AiWord[] }) {
      // 分批并行（每批最多 5 词、并发上限 2），某个批次失败不拖垮其它批次
      const batches: AiWord[][] = [];
      for (let i = 0; i < input.words.length; i += 5) batches.push(input.words.slice(i, i + 5));
      const results = await mapLimit(batches, concurrencyOf(cfg), (batch) => enrichBatch(cfg, input.spec, batch));
      const rows = results.flatMap((r) => r ?? []);
      if (!rows.length) throw new AiError("PROVIDER_FAILED", "词义补全没有返回可用内容", 502, true);
      return rows;
    },
  };
}

/** 每批补全：正常请求失败于解析时，再发一次带失败原因的短修复请求 */
async function enrichBatch(cfg: CapabilityConfig, spec: SceneSpec, words: AiWord[]): Promise<Partial<AiWord>[]> {
  const messages = enrichMessages(spec, words);
  const hard = { jsonMode: true, disableThinking: true, temperature: 0, maxTokens: 1200, timeoutMs: 35000 };
  const content = await chatWith429(() => chatRequest(cfg, messages, "词义教研模型", hard));
  const rows = parseEnrichRows(content);
  if (rows) return rows;
  const reason = "返回的 JSON 无法解析";
  const fixed = await chatWith429(() =>
    chatRequest(
      cfg,
      [...messages, { role: "user", content: `上一次输出不合法（${reason}）。只返回合法紧凑 JSON，形如 {"words":[{"lemma":"...","bridge":"...","collocations":[{"en":"...","zh":"..."}],"exampleLife":"...","exampleExam":"..."}]}，不要任何解释。` }],
      "词义教研模型（修复）",
      { ...hard, timeoutMs: 15000 },
    ),
  );
  const repaired = parseEnrichRows(fixed);
  if (!repaired) throw new AiError("PROVIDER_FAILED", "词义补全的 JSON 无法解析", 502, true);
  return repaired;
}

function parseEnrichRows(content: string): Partial<AiWord>[] | null {
  let parsed: unknown;
  try {
    parsed = extractJson(content);
  } catch {
    return null;
  }
  if (!parsed || typeof parsed !== "object") return null;
  const rows = (parsed as { words?: unknown }).words;
  if (!Array.isArray(rows)) return null;
  return rows
    .filter((r): r is Record<string, unknown> => Boolean(r) && typeof r === "object")
    .map((r) => ({
      lemma: typeof r.lemma === "string" ? r.lemma.toLowerCase() : "",
      bridge: typeof r.bridge === "string" ? r.bridge : undefined,
      collocations: Array.isArray(r.collocations)
        ? r.collocations
            .filter((c): c is Record<string, unknown> => Boolean(c) && typeof c === "object")
            .map((c) => ({ en: String(c.en ?? ""), zh: String(c.zh ?? "") }))
            .filter((c) => c.en && c.zh)
            .slice(0, 2)
        : undefined,
      exampleLife: typeof r.exampleLife === "string" ? r.exampleLife : undefined,
      exampleExam: typeof r.exampleExam === "string" ? r.exampleExam : undefined,
    })) as Partial<AiWord>[];
}

/** 视觉具象化：返回 lemma → 具体可画物体/动作。失败时抛错，由管线静默忽略 */
export async function visualHints(cfg: CapabilityConfig, spec: SceneSpec, words: AiWord[]): Promise<Record<string, string>> {
  const content = await chatRequest(cfg, visualHintsMessages(spec, words), "画面具象化模型", {
    jsonMode: true,
    disableThinking: true,
    temperature: 0,
    maxTokens: 600,
    timeoutMs: 20000,
  });
  const parsed = extractJson(content);
  const items = (parsed as { items?: unknown } | null)?.items;
  if (!Array.isArray(items)) return {};
  const out: Record<string, string> = {};
  for (const row of items) {
    if (!row || typeof row !== "object") continue;
    const o = row as Record<string, unknown>;
    const lemma = typeof o.lemma === "string" ? o.lemma.trim().toLowerCase() : "";
    const hint = typeof o.hint === "string" ? o.hint.trim().replace(/\s+/g, " ").slice(0, 40) : "";
    if (lemma && hint) out[lemma] = hint;
  }
  return out;
}

/* ---------------- 图像：两套协议 ---------------- */

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

/** 免费档（智谱 flash 系列）默认限 1 并发，串行更稳；其它模型上限 2，避免瞬时撞 429 */
export function concurrencyOf(cfg: CapabilityConfig): number {
  return cfg.baseUrl.includes("bigmodel.cn") && /flash/i.test(cfg.model) ? 1 : 2;
}

/** 429 指数退避：最多重试 2 次，分别等 1.5s / 3s，各加 0–0.5s 随机抖动 */
async function chatWith429<T>(fn: () => Promise<T>): Promise<T> {
  for (let attempt = 0; ; attempt += 1) {
    try {
      return await fn();
    } catch (err) {
      if (err instanceof AiError && err.status === 429 && attempt < 2) {
        await sleep(1500 * 2 ** attempt + Math.random() * 500);
        continue;
      }
      throw err;
    }
  }
}
async function mapLimit<T, R>(items: T[], limit: number, fn: (item: T, index: number) => Promise<R>): Promise<(R | null)[]> {
  const results: (R | null)[] = items.map(() => null);
  let cursor = 0;
  const workers = Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (cursor < items.length) {
      const i = cursor;
      cursor += 1;
      try {
        results[i] = await fn(items[i], i);
      } catch {
        results[i] = null;
      }
    }
  });
  await Promise.all(workers);
  return results;
}

/**
 * 出图尺寸：
 * - 智谱（bigmodel.cn）全景用官方推荐的 16:9 宽幅 1344×768，图集用 1024×1024；
 * - 其它 OpenAI Images 兼容服务商全景 1536×1024，图集 1024×1024；
 * - DashScope 用 1536*1024 / 1024*1024 这类写法。
 */
function imageSize(cfg: CapabilityConfig, kind: "panorama" | "atlas"): { size: string; width: number; height: number } {
  if (cfg.protocol === "dashscope-async") {
    return kind === "panorama"
      ? { size: "1280*720", width: 1280, height: 720 }
      : { size: "1024*1024", width: 1024, height: 1024 };
  }
  if (cfg.baseUrl.includes("bigmodel.cn")) {
    return kind === "panorama"
      ? { size: "1344x768", width: 1344, height: 768 }
      : { size: "1024x1024", width: 1024, height: 1024 };
  }
  return kind === "panorama"
    ? { size: "1536x1024", width: 1536, height: 1024 }
    : { size: "1024x1024", width: 1024, height: 1024 };
}

type RawImage = { url?: string; b64?: string };

/** 协议 A：OpenAI Images 兼容（火山方舟 Seedream / OpenAI / 硅基流动 / 智谱 / OneAPI 中转） */
async function openaiImages(cfg: CapabilityConfig, prompt: string, size: string): Promise<RawImage> {
  const payload: Record<string, unknown> = { model: cfg.model, prompt, n: 1, size };
  // 去水印只在用户显式勾选 + 智谱地址时尝试；账号没签协议会被拒（400），那就去掉该字段重发一次
  const useWatermarkOff = cfg.disableWatermark === true && cfg.baseUrl.includes("bigmodel.cn");
  if (useWatermarkOff) payload.watermark_enabled = false;

  const send = async (): Promise<Response> => {
    try {
      return await guardedFetch(`${cfg.baseUrl}/images/generations`, {
        method: "POST",
        headers: { "content-type": "application/json", authorization: `Bearer ${cfg.apiKey}` },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(timeoutMs),
      });
    } catch (err) {
      if (err instanceof AiError) throw err;
      const timeout = err instanceof Error && /timed out|abort|TimeoutError/i.test(err.message);
      throw new AiError(
        timeout ? "PROVIDER_TIMEOUT" : "PROVIDER_FAILED",
        `${timeout ? "图像模型超时" : "图像模型连接失败"}：${err instanceof Error ? err.message : String(err)}`,
        timeout ? 504 : 502,
        true,
      );
    }
  };

  let res = await send();
  if (!res.ok && useWatermarkOff && res.status === 400) {
    await res.text().catch(() => "");
    delete payload.watermark_enabled;
    res = await send();
  }
  const text = await res.text().catch(() => "");
  if (!res.ok) throw diagnoseHttp(res.status, "图像模型", text);
  let body: unknown;
  try {
    body = JSON.parse(text);
  } catch {
    throw new AiError("PROVIDER_FAILED", "图像模型返回的不是 JSON", 502, true);
  }
  const data = (body as { data?: Array<{ url?: string; b64_json?: string }> })?.data?.[0];
  if (!data) {
    const rejected = /sensitive|risk|inspection|policy/i.test(text);
    throw new AiError(rejected ? "IMAGE_REJECTED" : "PROVIDER_FAILED", `图像模型没有返回图片${rejected ? "（可能触发内容审核）" : ""}`, 502, !rejected);
  }
  if (data.b64_json) return { b64: data.b64_json };
  if (data.url) return { url: data.url };
  throw new AiError("PROVIDER_FAILED", "图像模型返回里既没有 url 也没有 b64_json", 502, true);
}

/** 协议 B：DashScope 异步文生图（阿里云百炼） */
async function dashscopeImage(
  cfg: CapabilityConfig,
  prompt: string,
  size: string,
  seed: number,
  kind: "panorama" | "atlas",
): Promise<RawImage> {
  let submit: Response;
  try {
    submit = await guardedFetch(`${cfg.baseUrl}/api/v1/services/aigc/text2image/image-synthesis`, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        authorization: `Bearer ${cfg.apiKey}`,
        "X-DashScope-Async": "enable",
      },
      body: JSON.stringify({
        model: cfg.model,
        input: { prompt },
        parameters: {
          size,
          n: 1,
          seed,
          // 负面词只放在独立字段里，不拼进正文；两套协议都不再出现 negative: 串
          negative_prompt: "文字, 字母, 数字, 水印, 边框, 分割线, 模糊, 畸形手指, 正脸",
          watermark: false,
          // 图集关掉自动扩写，避免模型改写打乱四宫格布局；全景开启增强细节
          prompt_extend: kind === "panorama",
        },
      }),
      signal: AbortSignal.timeout(timeoutMs),
    });
  } catch (err) {
    if (err instanceof AiError) throw err;
    throw new AiError("PROVIDER_TIMEOUT", `图像模型连接失败：${err instanceof Error ? err.message : String(err)}`, 502, true);
  }
  const bodyText = await submit.text().catch(() => "");
  const submitted = (() => {
    try {
      return JSON.parse(bodyText) as { output?: { task_id?: string }; code?: string; message?: string };
    } catch {
      return null;
    }
  })();
  if (!submit.ok || !submitted?.output?.task_id) {
    if (!submit.ok) throw diagnoseHttp(submit.status, "图像模型", bodyText);
    const rejected = /data_inspection|sensitive|risk/i.test(`${submitted?.code ?? ""}${submitted?.message ?? ""}`);
    throw new AiError(
      rejected ? "IMAGE_REJECTED" : "PROVIDER_FAILED",
      `图像模型未受理：${submitted?.message ?? `HTTP ${submit.status}`}`,
      502,
      !rejected,
    );
  }
  const taskId = submitted.output.task_id;
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    await sleep(3000);
    const poll = await guardedFetch(`${cfg.baseUrl}/api/v1/tasks/${taskId}`, {
      headers: { authorization: `Bearer ${cfg.apiKey}` },
      signal: AbortSignal.timeout(timeoutMs),
    });
    const body = (await poll.json().catch(() => null)) as
      | { output?: { task_status?: string; results?: Array<{ url?: string }>; message?: string } }
      | null;
    const status = body?.output?.task_status;
    if (status === "SUCCEEDED") {
      const url = body?.output?.results?.[0]?.url;
      if (!url) throw new AiError("PROVIDER_FAILED", "图像任务成功但没有返回图片地址", 502, true);
      return { url };
    }
    if (status === "FAILED" || status === "CANCELED") {
      throw new AiError("PROVIDER_FAILED", `图像任务失败：${body?.output?.message ?? status}`, 502, false);
    }
  }
  throw new AiError("PROVIDER_TIMEOUT", `图像任务超时（${Math.round(timeoutMs / 1000)} 秒内未完成）`, 504, true);
}

async function renderAndSave(raw: RawImage, nameBase: string): Promise<string> {
  if (raw.b64) {
    const buf = Buffer.from(raw.b64, "base64");
    const ext = raw.b64.startsWith("/9j/") ? "jpg" : "png";
    return saveAsset(`${nameBase}.${ext}`, buf);
  }
  if (!raw.url) throw new AiError("PROVIDER_FAILED", "图像模型没有返回可用地址", 502, true);
  const res = await downloadRemote(raw.url, timeoutMs);
  if (!res.ok) throw new AiError("PROVIDER_FAILED", `下载图片失败 HTTP ${res.status}`, 502, true);
  const type = res.headers.get("content-type") ?? "";
  const ext = /jpeg|jpg/i.test(type) ? "jpg" : /webp/i.test(type) ? "webp" : "png";
  const buf = Buffer.from(await res.arrayBuffer());
  return saveAsset(`${nameBase}.${ext}`, buf);
}

function imageRequest(kind: "panorama" | "atlas") {
  return async (cfg: CapabilityConfig, prompt: string, seed: number): Promise<ImageResult> => {
    const dim = imageSize(cfg, kind);
    const raw =
      cfg.protocol === "dashscope-async"
        ? await dashscopeImage(cfg, prompt, dim.size, seed, kind)
        : await openaiImages(cfg, prompt, dim.size);
    const asset = await renderAndSave(raw, `${kind}-${seed}-${Date.now().toString(36)}`);
    return { asset, width: dim.width, height: dim.height };
  };
}

export function createLiveImageProvider(cfg: CapabilityConfig): ImageProvider {
  const meta: ProviderMeta = {
    id: cfg.protocol,
    mode: "live",
    label: `真实图像模型 · ${cfg.model}`,
    degraded: false,
  };
  const panorama = imageRequest("panorama");
  const atlas = imageRequest("atlas");
  return {
    meta,
    async renderPanorama(input: ImageRequest): Promise<ImageResult> {
      return panorama(cfg, panoramaPrompt(input.spec, input.words, input.styleSlug as StyleSlug), input.seed);
    },
    /** 图集按 2×2 四宫格分张生成：每次传进来的 words 就是这一张的 4 个词 */
    async renderAtlas(input: ImageRequest): Promise<ImageResult> {
      return atlas(cfg, atlasPrompt(input.spec, input.words, input.styleSlug as StyleSlug), input.seed);
    },
  };
}

/* ---------------- 真实连接测试（/ai/test 复用同一套请求代码） ---------------- */

/** 发一次最小生图请求验证权限。会真实产生一张图的费用，调用前必须由用户显式确认 */
export async function probeImageGeneration(cfg: CapabilityConfig): Promise<{ ok: true }> {
  const prompt = "a single plain white ceramic tile on a light gray background, minimal, no text";
  if (cfg.protocol === "dashscope-async") await dashscopeImage(cfg, prompt, "1024*1024", 1, "atlas");
  else await openaiImages(cfg, prompt, "1024x1024");
  return { ok: true };
}

/* ---------------- 视觉定位 ---------------- */

/** 兼容视觉模型的多种坐标写法：{x,y,w,h} 对象、[xmin,ymin,xmax,ymax] 数组（含 bbox/bbox_2d），0–1 或 0–1000 */
function boxRect(o: Record<string, unknown>): Rect | null {
  const raw = [o.box, o.bbox, o.bbox_2d, o.rect].find((c) => c !== undefined && c !== null);
  if (!raw) return null;
  let x = NaN;
  let y = NaN;
  let w = NaN;
  let h = NaN;
  if (Array.isArray(raw)) {
    const nums = raw.map((v) => Number(v));
    if (nums.length < 4 || !nums.slice(0, 4).every((n) => Number.isFinite(n))) return null;
    x = nums[0];
    y = nums[1];
    w = nums[2] - nums[0];
    h = nums[3] - nums[1];
  } else if (typeof raw === "object") {
    const o2 = raw as Record<string, unknown>;
    x = Number(o2.x);
    y = Number(o2.y);
    w = Number(o2.w);
    h = Number(o2.h);
    if (![x, y, w, h].every((n) => Number.isFinite(n))) return null;
  } else {
    return null;
  }
  // 只要有一个分量大于 1，就按 0–1000 坐标系整体缩小
  if (Math.max(Math.abs(x), Math.abs(y), Math.abs(w), Math.abs(h)) > 1) {
    x /= 1000;
    y /= 1000;
    w /= 1000;
    h /= 1000;
  }
  return { x, y, w: Math.max(0.02, w), h: Math.max(0.02, h) };
}

export function createLiveVisionProvider(cfg: CapabilityConfig): VisionProvider {
  const meta: ProviderMeta = { id: "openai-compatible-vision", mode: "live", label: `真实视觉模型 · ${cfg.model}`, degraded: false };
  return {
    meta,
    async locate(input: { asset: string; words: AiWord[] }): Promise<Hotspot[]> {
      const file = path.join(DIRS.assets, input.asset);
      if (!/\.(png|jpg|jpeg|webp)$/i.test(input.asset)) {
        throw new AiError("VISION_UNSUPPORTED", "当前图片不是位图，视觉模型无法定位", 422, false);
      }
      const buf = await fs.readFile(file).catch(() => null);
      if (!buf) throw new AiError("PROVIDER_FAILED", "定位用的图片文件不存在", 502, false);
      const mime = /\.jpg$/i.test(input.asset) ? "image/jpeg" : /\.webp$/i.test(input.asset) ? "image/webp" : "image/png";
      const dataUrl = `data:${mime};base64,${buf.toString("base64")}`;
      const messages = visionMessages(input.words) as Array<{ role: string; content: unknown }>;
      const user = messages[messages.length - 1];
      messages[messages.length - 1] = {
        role: "user",
        content: [
          { type: "image_url", image_url: { url: dataUrl } },
          { type: "text", text: user.content as string },
        ],
      };
      // 关键修复：视觉请求显式使用 vision 配置，不再误用文本配置
      const content = await chatRequest(cfg, messages, "视觉模型", { temperature: 0, disableThinking: true });
      const rows = extractJson(content);
      if (!Array.isArray(rows)) throw new AiError("PROVIDER_FAILED", "视觉模型没有返回数组", 502, true);

      const byIndex = new Map<number, { rect: Rect; confidence: number }>();
      for (const row of rows) {
        if (!row || typeof row !== "object") continue;
        const o = row as Record<string, unknown>;
        const index = Number(o.index ?? o.id ?? o.slot);
        if (!Number.isInteger(index)) continue;
        const rect = boxRect(o);
        if (!rect) continue;
        // 有些视觉模型会省略 confidence：坐标合法就给 0.7，别当成 0 全丢掉
        const confRaw = Number(o.confidence ?? o.score ?? 0.7);
        byIndex.set(index, { rect, confidence: Number.isFinite(confRaw) ? confRaw : 0.7 });
      }

      return input.words
        .map((w, i): Hotspot | null => {
          const hit = byIndex.get(i + 1);
          if (!hit) return null;
          return { wordId: w.wordId, rect: hit.rect, source: "vision" as const, confidence: hit.confidence };
        })
        .filter((h): h is Hotspot => Boolean(h));
    },
  };
}
