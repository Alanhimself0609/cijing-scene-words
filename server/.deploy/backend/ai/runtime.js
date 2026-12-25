import { env } from "../env.js";
import { AiError } from "./errors.js";
export const CAPABILITY_KEYS = ["text", "image", "vision"];
/** 文本/视觉协议固定 OpenAI 兼容；生图区分同步兼容与 DashScope 异步 */
export const TEXT_PROTOCOLS = ["openai-chat"];
export const IMAGE_PROTOCOLS = ["openai-images", "dashscope-async"];
export function isComplete(cfg) {
    return Boolean(cfg && cfg.baseUrl && cfg.apiKey && cfg.model);
}
function pick(value) {
    return typeof value === "string" ? value.trim() : "";
}
/** 解析单个能力的配置；字段缺一不可，缺了就直接说缺什么 */
function parseCapability(raw, key) {
    if (!raw || typeof raw !== "object")
        return undefined;
    const o = raw;
    const baseUrl = pick(o.baseUrl).replace(/\/+$/, "");
    const apiKey = pick(o.apiKey);
    const model = pick(o.model);
    const protocol = pick(o.protocol) || (key === "image" ? "openai-images" : "openai-chat");
    if (!baseUrl && !apiKey && !model)
        return undefined; // 这一项没配，按未配置处理
    const missing = [!baseUrl && "Base URL", !apiKey && "API Key", !model && "模型名"].filter(Boolean);
    if (missing.length) {
        throw new AiError("AI_CONFIG_INVALID", `${capLabel(key)}配置不完整：缺少 ${missing.join("、")}`, 400, false);
    }
    if (!/^https?:\/\//i.test(baseUrl)) {
        throw new AiError("AI_CONFIG_INVALID", `${capLabel(key)}的 Base URL 必须以 http(s):// 开头`, 400, false);
    }
    return { protocol, baseUrl, apiKey, model };
}
export function capLabel(key) {
    return key === "text" ? "文本模型" : key === "image" ? "图片生成" : "图片识别";
}
/** UTF-8 Base64 → RuntimeAiConfig；格式非法时抛出 AI_CONFIG_INVALID */
export function parseAiConfigHeader(raw) {
    if (!raw || !raw.trim())
        return {};
    let json;
    try {
        json = Buffer.from(raw.trim(), "base64").toString("utf8");
    }
    catch {
        throw new AiError("AI_CONFIG_INVALID", "AI 配置头无法解码，请回设置页重新应用", 400, false);
    }
    let parsed;
    try {
        parsed = JSON.parse(json);
    }
    catch {
        throw new AiError("AI_CONFIG_INVALID", "AI 配置头不是合法 JSON，请回设置页重新应用", 400, false);
    }
    if (!parsed || typeof parsed !== "object") {
        throw new AiError("AI_CONFIG_INVALID", "AI 配置头结构不正确", 400, false);
    }
    const src = parsed;
    const out = {};
    for (const key of CAPABILITY_KEYS) {
        const cap = parseCapability(src[key], key);
        if (cap)
            out[key] = cap;
    }
    return out;
}
/** 自托管部署时的服务端默认配置（来自 .env）；没有就返回 undefined */
export function envDefaults() {
    const out = {};
    const text = { protocol: "openai-chat", baseUrl: env.AI_TEXT_BASE_URL.replace(/\/+$/, ""), apiKey: env.AI_TEXT_API_KEY, model: env.AI_TEXT_MODEL };
    const image = {
        protocol: env.AI_IMAGE_PROTOCOL || "dashscope-async",
        baseUrl: env.AI_IMAGE_BASE_URL.replace(/\/+$/, ""),
        apiKey: env.AI_IMAGE_API_KEY,
        model: env.AI_IMAGE_MODEL,
    };
    const vision = { protocol: "openai-chat", baseUrl: env.AI_VISION_BASE_URL.replace(/\/+$/, ""), apiKey: env.AI_VISION_API_KEY, model: env.AI_VISION_MODEL };
    if (isComplete(text))
        out.text = text;
    if (isComplete(image))
        out.image = image;
    if (isComplete(vision))
        out.vision = vision;
    return out;
}
/** 请求级配置优先；某一项没传时回退到服务端 .env 默认，供自托管部署使用 */
export function resolveRuntimeConfig(headerCfg) {
    const fallback = envDefaults();
    const out = {};
    for (const key of CAPABILITY_KEYS) {
        const cfg = headerCfg[key] ?? fallback[key];
        if (cfg)
            out[key] = cfg;
    }
    return out;
}
export function envDefaultFlags() {
    const d = envDefaults();
    return { text: Boolean(d.text), image: Boolean(d.image), vision: Boolean(d.vision) };
}
/** 不配置就明确失败：引导前端跳转 /settings/ai，绝不用假数据冒充 */
export function requireCapability(runtime, key) {
    const cfg = runtime[key];
    if (isComplete(cfg))
        return cfg;
    const hint = key === "text"
        ? "场景理解与选词需要文本模型"
        : key === "image"
            ? "生成场景图需要图片生成模型"
            : "定位单词热点需要图片识别模型";
    throw new AiError("AI_NOT_CONFIGURED", `${hint}：请先在「AI 接口设置」填入你自己的 API 接口（支持百炼 / 火山方舟 / OpenAI 兼容）`, key === "text" ? 400 : 503, false);
}
