import { createLiveImageProvider, createLiveTextProvider, createLiveVisionProvider } from "./live.js";
import { requireCapability, type RuntimeAiConfig } from "./runtime.js";
import type { ImageProvider, TextProvider, VisionProvider } from "./types.js";

/**
 * Provider 工厂：按「本次请求」的运行时配置创建，绝不读进程级密钥。
 * 没有配置对应能力时抛出 AI_NOT_CONFIGURED（引导前端去 /settings/ai），不做任何降级伪装。
 */

export function getTextProvider(runtime: RuntimeAiConfig): TextProvider {
  return createLiveTextProvider(requireCapability(runtime, "text"));
}

export function getImageProvider(runtime: RuntimeAiConfig): ImageProvider {
  return createLiveImageProvider(requireCapability(runtime, "image"));
}

export function getVisionProvider(runtime: RuntimeAiConfig): VisionProvider {
  return createLiveVisionProvider(requireCapability(runtime, "vision"));
}

export { providerStatus } from "./config.js";
