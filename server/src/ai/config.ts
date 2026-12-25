import type { AiStatus } from "./types.js";
import { env } from "../env.js";
import { envDefaultFlags, isComplete, type CapabilityKey, type RuntimeAiConfig } from "./runtime.js";

/**
 * 状态展示：诚实地告诉前端当前有哪些能力可用。
 * 本产品不再有「演示适配器」——没有配置就是没有配置，生成会明确返回 AI_NOT_CONFIGURED。
 * 提醒：这里只输出能力与模型名，永远不输出任何 apiKey。
 */

export const timeoutMs = env.AI_TIMEOUT_MS;

const PROVIDER_NAME: Record<CapabilityKey, (cfg: NonNullable<RuntimeAiConfig[CapabilityKey]>) => string> = {
  text: (cfg) => (cfg.protocol === "openai-chat" ? "openai-compatible" : cfg.protocol),
  image: (cfg) => cfg.protocol,
  vision: (cfg) => (cfg.protocol === "openai-chat" ? "openai-compatible" : cfg.protocol),
};

export function providerStatus(runtime: RuntimeAiConfig, byokActive = false): AiStatus {
  const textConfigured = isComplete(runtime.text);
  const imageConfigured = isComplete(runtime.image);
  const visionConfigured = isComplete(runtime.vision);
  const anyConfigured = textConfigured || imageConfigured || visionConfigured;
  const serverDefaults = envDefaultFlags();

  const notes: string[] = [];
  if (!textConfigured) notes.push("文本模型未配置：场景理解与选词需要它（可在 /settings/ai 接入自己的接口）");
  if (!imageConfigured) notes.push("图片生成未配置：全景图与 4×3 图集需要它；只配文本时会在生成图片阶段提示补配");
  if (!visionConfigured) notes.push("图片识别未配置：热点会回退为均匀网格，可在场景页手动微调位置");
  if (!anyConfigured) notes.push("当前没有任何可用模型：接口会明确返回 AI_NOT_CONFIGURED，不会用假数据冒充成功");
  if (byokActive) notes.push("本次请求已带上你自己的 API 配置，密钥只在这台服务器的内存里使用，不会写盘");

  const cap = (key: CapabilityKey, configured: boolean) => {
    const cfg = runtime[key];
    return {
      configured,
      provider: configured && cfg ? PROVIDER_NAME[key](cfg) : key === "image" ? "image" : "openai-compatible",
      model: configured && cfg ? cfg.model : null,
    };
  };

  return {
    mode: anyConfigured ? "live" : "unconfigured",
    label: anyConfigured
      ? `${textConfigured ? `文本 ${runtime.text!.model}` : "文本未配置"} · ${imageConfigured ? `生图 ${runtime.image!.model}` : "生图未配置"}${visionConfigured ? ` · 视觉 ${runtime.vision!.model}` : ""}`
      : "服务未配置",
    byokSupported: true,
    byokActive,
    serverDefaults,
    capabilities: {
      text: cap("text", textConfigured),
      image: cap("image", imageConfigured),
      vision: cap("vision", visionConfigured),
    },
    notes,
  };
}
