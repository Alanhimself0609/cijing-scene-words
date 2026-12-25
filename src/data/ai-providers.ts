import type { Capability } from "@/lib/byok-session";

/**
 * 预设服务商：全部「真可用」（填自己的 Key 就能测、能生成）。
 * 模型名只是默认值——真正可用与否取决于你在服务商控制台开通的权限，可在设置页随时改。
 */

export type CapabilityPreset = {
  protocol: string;
  baseUrl: string;
  model: string;
};

export type Provider = {
  id: string;
  nameZh: string;
  status: "adapted";
  /** 服务商官方密钥页（经核实的官方入口） */
  keyUrl: string;
  keyUrlLabel: string;
  note: string;
  caps: Record<Capability, CapabilityPreset>;
};

export const TEXT_PROTOCOL_OPTIONS = [{ value: "openai-chat", label: "OpenAI 兼容（/chat/completions）" }];

export const IMAGE_PROTOCOL_OPTIONS = [
  { value: "openai-images", label: "OpenAI Images 兼容（/images/generations）" },
  { value: "dashscope-async", label: "DashScope 异步生图（阿里云百炼）" },
];

export function protocolLabel(protocol: string): string {
  const hit = [...TEXT_PROTOCOL_OPTIONS, ...IMAGE_PROTOCOL_OPTIONS].find((p) => p.value === protocol);
  return hit?.label ?? protocol;
}

const emptyCap: CapabilityPreset = { protocol: "openai-chat", baseUrl: "", model: "" };

export const PROVIDERS: Provider[] = [
  {
    id: "bailian",
    nameZh: "阿里云百炼",
    status: "adapted",
    keyUrl: "https://help.aliyun.com/zh/model-studio/get-api-key",
    keyUrlLabel: "阿里云百炼官方文档 · 获取 API Key",
    note: "一把 Key 三项通用；默认走高清稳档 wan2.2-t2i-plus（约 ¥0.20/张），省钱可改为 wan2.2-t2i-flash（约 ¥0.14/张）。",
    caps: {
      text: { protocol: "openai-chat", baseUrl: "https://dashscope.aliyuncs.com/compatible-mode/v1", model: "qwen-plus" },
      image: { protocol: "dashscope-async", baseUrl: "https://dashscope.aliyuncs.com", model: "wan2.2-t2i-plus" },
      vision: { protocol: "openai-chat", baseUrl: "https://dashscope.aliyuncs.com/compatible-mode/v1", model: "qwen3-vl-plus" },
    },
  },
  {
    id: "ark",
    nameZh: "火山方舟 / 豆包",
    status: "adapted",
    keyUrl: "https://console.volcengine.com/ark",
    keyUrlLabel: "火山方舟控制台 · API Key 与推理接入点",
    note: "如遇 404，请替换为火山方舟控制台对应的推理接入点 ID（ep-...）。",
    caps: {
      text: { protocol: "openai-chat", baseUrl: "https://ark.cn-beijing.volces.com/api/v3", model: "doubao-seed-2.0-lite" },
      image: { protocol: "openai-images", baseUrl: "https://ark.cn-beijing.volces.com/api/v3", model: "doubao-seedream-4-0-250828" },
      vision: { protocol: "openai-chat", baseUrl: "https://ark.cn-beijing.volces.com/api/v3", model: "doubao-1.5-vision-pro-32k-250115" },
    },
  },
  {
    id: "siliconflow",
    nameZh: "硅基流动",
    status: "adapted",
    keyUrl: "https://cloud.siliconflow.cn/account/ak",
    keyUrlLabel: "硅基流动 · API 密钥",
    note: "文本、生图、视觉都在一个 OpenAI 兼容入口下。",
    caps: {
      text: { protocol: "openai-chat", baseUrl: "https://api.siliconflow.cn/v1", model: "Qwen/Qwen3-8B" },
      image: { protocol: "openai-images", baseUrl: "https://api.siliconflow.cn/v1", model: "Kwai-Kolors/Kolors" },
      vision: { protocol: "openai-chat", baseUrl: "https://api.siliconflow.cn/v1", model: "Qwen/Qwen2.5-VL-7B-Instruct" },
    },
  },
  {
    id: "openai",
    nameZh: "OpenAI",
    status: "adapted",
    keyUrl: "https://platform.openai.com/api-keys",
    keyUrlLabel: "OpenAI Platform · API keys",
    note: "需要海外网络与已充值账户；追求极致细节可将生图改为 gpt-image-2.6-sunburst。",
    caps: {
      text: { protocol: "openai-chat", baseUrl: "https://api.openai.com/v1", model: "gpt-5-mini" },
      image: { protocol: "openai-images", baseUrl: "https://api.openai.com/v1", model: "gpt-image-2.6-flare" },
      vision: { protocol: "openai-chat", baseUrl: "https://api.openai.com/v1", model: "gpt-5-mini" },
    },
  },
  {
    id: "zhipu",
    nameZh: "智谱 AI",
    status: "adapted",
    keyUrl: "https://open.bigmodel.cn/usercenter/apikeys",
    keyUrlLabel: "智谱 AI 开放平台 · API Keys",
    note: "默认走稳定高清组合（整套约 0.25 元）；想零成本可手改为 glm-4-flash / cogview-3-flash / glm-4v-flash（免费版限 1 并发易排队）。",
    caps: {
      text: { protocol: "openai-chat", baseUrl: "https://open.bigmodel.cn/api/paas/v4", model: "glm-4-air" },
      image: { protocol: "openai-images", baseUrl: "https://open.bigmodel.cn/api/paas/v4", model: "cogview-4" },
      vision: { protocol: "openai-chat", baseUrl: "https://open.bigmodel.cn/api/paas/v4", model: "glm-4v-plus" },
    },
  },
  {
    id: "deepseek",
    nameZh: "DeepSeek",
    status: "adapted",
    keyUrl: "https://platform.deepseek.com/api_keys",
    keyUrlLabel: "DeepSeek 开放平台 · API keys",
    note: "只提供文本模型：可完成选词与双义例句，生图/视觉需另外配一家。",
    caps: {
      text: { protocol: "openai-chat", baseUrl: "https://api.deepseek.com/v1", model: "deepseek-chat" },
      image: { ...emptyCap, protocol: "openai-images" },
      vision: emptyCap,
    },
  },
  {
    id: "custom",
    nameZh: "自定义 OpenAI 兼容接口",
    status: "adapted",
    keyUrl: "",
    keyUrlLabel: "",
    note: "任意中转站 / OneAPI / NewAPI / 自建服务：手填 Base URL、协议与模型名即可。",
    caps: { text: emptyCap, image: { ...emptyCap, protocol: "openai-images" }, vision: emptyCap },
  },
];

export function getProvider(id: string): Provider | undefined {
  return PROVIDERS.find((p) => p.id === id);
}

export const DEFAULT_PROVIDER = PROVIDERS[0];
