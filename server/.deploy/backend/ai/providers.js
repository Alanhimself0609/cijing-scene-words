import { createLiveImageProvider, createLiveTextProvider, createLiveVisionProvider } from "./live.js";
import { requireCapability } from "./runtime.js";
/**
 * Provider 工厂：按「本次请求」的运行时配置创建，绝不读进程级密钥。
 * 没有配置对应能力时抛出 AI_NOT_CONFIGURED（引导前端去 /settings/ai），不做任何降级伪装。
 */
export function getTextProvider(runtime) {
    return createLiveTextProvider(requireCapability(runtime, "text"));
}
export function getImageProvider(runtime) {
    return createLiveImageProvider(requireCapability(runtime, "image"));
}
export function getVisionProvider(runtime) {
    return createLiveVisionProvider(requireCapability(runtime, "vision"));
}
export { providerStatus } from "./config.js";
