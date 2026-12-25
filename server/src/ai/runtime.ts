import { env } from "../env.js";
import { AiError } from "./errors.js";

/**
 * 请求级运行时模型配置（BYOK）。
 * 前端把「当前已应用」的三项能力配置编码成 UTF-8 Base64 放进 x-ai-config 请求头，
 * 后端只在这次请求的内存里解析使用；不落盘、不写日志、不放进任何响应体。
 */

export type CapabilityKey = "text" | "image" | "vision";

export type CapabilityConfig = {
  protocol: string;
  baseUrl: string;
  apiKey: string;
  model: string;
  /** 仅生图有效：智谱账号已签去水印协议时，尝试让接口不加水印（默认 false） */
  disableWatermark?: boolean;
};

export type RuntimeAiConfig = Partial<Record<CapabilityKey, CapabilityConfig>>;

/** 一次请求的完整运行时上下文：配置 + 是否来自用户请求头（只存在内存闭包里） */
export type AiRuntime = { cfg: RuntimeAiConfig; byokActive: boolean };

export const CAPABILITY_KEYS: CapabilityKey[] = ["text", "image", "vision"];

/** 文本/视觉协议固定 OpenAI 兼容；生图区分同步兼容与 DashScope 异步 */
export const TEXT_PROTOCOLS = ["openai-chat"];
export const IMAGE_PROTOCOLS = ["openai-images", "dashscope-async"];

export function isComplete(cfg: CapabilityConfig | undefined): cfg is CapabilityConfig {
  return Boolean(cfg && cfg.baseUrl && cfg.apiKey && cfg.model);
}

function pick(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

/** 解析单个能力的配置；字段缺一不可，缺了就直接说缺什么 */
function parseCapability(raw: unknown, key: CapabilityKey): CapabilityConfig | undefined {
  if (!raw || typeof raw !== "object") return undefined;
  const o = raw as Record<string, unknown>;
  const baseUrl = pick(o.baseUrl).replace(/\/+$/, "");
  const apiKey = pick(o.apiKey);
  const model = pick(o.model);
  const protocol = pick(o.protocol) || (key === "image" ? "openai-images" : "openai-chat");

  if (!baseUrl && !apiKey && !model) return undefined; // 这一项没配，按未配置处理
  const missing = [!baseUrl && "Base URL", !apiKey && "API Key", !model && "模型名"].filter(Boolean);
  if (missing.length) {
    throw new AiError("AI_CONFIG_INVALID", `${capLabel(key)}配置不完整：缺少 ${missing.join("、")}`, 400, false);
  }
  if (!/^https?:\/\//i.test(baseUrl)) {
    throw new AiError("AI_CONFIG_INVALID", `${capLabel(key)}的 Base URL 必须以 http(s):// 开头`, 400, false);
  }
  return { protocol, baseUrl, apiKey, model, ...(o.disableWatermark === true ? { disableWatermark: true } : {}) };
}

export function capLabel(key: CapabilityKey): string {
  return key === "text" ? "文本模型" : key === "image" ? "图片生成" : "图片识别";
}

/** UTF-8 Base64 → RuntimeAiConfig；格式非法时抛出 AI_CONFIG_INVALID */
export function parseAiConfigHeader(raw: string | undefined | null): RuntimeAiConfig {
  if (!raw || !raw.trim()) return {};
  let json: string;
  try {
    json = Buffer.from(raw.trim(), "base64").toString("utf8");
  } catch {
    throw new AiError("AI_CONFIG_INVALID", "AI 配置头无法解码，请回设置页重新应用", 400, false);
  }
  let parsed: unknown;
  try {
    parsed = JSON.parse(json);
  } catch {
    throw new AiError("AI_CONFIG_INVALID", "AI 配置头不是合法 JSON，请回设置页重新应用", 400, false);
  }
  if (!parsed || typeof parsed !== "object") {
    throw new AiError("AI_CONFIG_INVALID", "AI 配置头结构不正确", 400, false);
  }
  const src = parsed as Record<string, unknown>;
  const out: RuntimeAiConfig = {};
  for (const key of CAPABILITY_KEYS) {
    const cap = parseCapability(src[key], key);
    if (cap) out[key] = cap;
  }
  return out;
}

/** 自托管部署时的服务端默认配置（来自 .env）；没有就返回 undefined */
export function envDefaults(): RuntimeAiConfig {
  const out: RuntimeAiConfig = {};
  const text = { protocol: "openai-chat", baseUrl: env.AI_TEXT_BASE_URL.replace(/\/+$/, ""), apiKey: env.AI_TEXT_API_KEY, model: env.AI_TEXT_MODEL };
  const image = {
    protocol: env.AI_IMAGE_PROTOCOL || "dashscope-async",
    baseUrl: env.AI_IMAGE_BASE_URL.replace(/\/+$/, ""),
    apiKey: env.AI_IMAGE_API_KEY,
    model: env.AI_IMAGE_MODEL,
  };
  const vision = { protocol: "openai-chat", baseUrl: env.AI_VISION_BASE_URL.replace(/\/+$/, ""), apiKey: env.AI_VISION_API_KEY, model: env.AI_VISION_MODEL };
  if (isComplete(text)) out.text = text;
  if (isComplete(image)) out.image = image;
  if (isComplete(vision)) out.vision = vision;
  return out;
}

/** 请求级配置优先；某一项没传时回退到服务端 .env 默认，供自托管部署使用 */
export function resolveRuntimeConfig(headerCfg: RuntimeAiConfig): RuntimeAiConfig {
  const fallback = envDefaults();
  const out: RuntimeAiConfig = {};
  for (const key of CAPABILITY_KEYS) {
    const cfg = headerCfg[key] ?? fallback[key];
    if (cfg) out[key] = cfg;
  }
  return out;
}

export function envDefaultFlags() {
  const d = envDefaults();
  return { text: Boolean(d.text), image: Boolean(d.image), vision: Boolean(d.vision) };
}

/** 不配置就明确失败：引导前端跳转 /settings/ai，绝不用假数据冒充 */
export function requireCapability(runtime: RuntimeAiConfig, key: CapabilityKey): CapabilityConfig {
  const cfg = runtime[key];
  if (isComplete(cfg)) return cfg;
  const hint =
    key === "text"
      ? "场景理解与选词需要文本模型"
      : key === "image"
        ? "生成场景图需要图片生成模型"
        : "定位单词热点需要图片识别模型";
  throw new AiError(
    "AI_NOT_CONFIGURED",
    `${hint}：请先在「AI 接口设置」填入你自己的 API 接口（支持百炼 / 火山方舟 / OpenAI 兼容）`,
    key === "text" ? 400 : 503,
    false,
  );
}
