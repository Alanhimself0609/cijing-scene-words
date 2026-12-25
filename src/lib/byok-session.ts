/**
 * AI 接口（BYOK）配置：用户自带密钥，前端保存、随请求头透传给后端。
 *
 * 保存策略：
 * - 默认只写 sessionStorage：当前标签页刷新不丢，关掉标签页就清空；
 * - 用户在设置页显式勾选「在本机浏览器记住密钥」后才写 localStorage；
 * - 「彻底清除全部密钥」一键删除两处存储。
 * 密钥永远不进代码、不进 URL query、不打日志。
 */

export type Capability = "text" | "image" | "vision";
export type CapStatus = "unconfigured" | "unverified" | "verifying" | "verified" | "failed";

export const CAPABILITIES: { key: Capability; no: string; name: string; purpose: string }[] = [
  { key: "text", no: "01", name: "文本理解", purpose: "读懂生活描述、挑词并补齐双义例句" },
  { key: "image", no: "02", name: "图片生成", purpose: "绘制场景全景图与单词图集" },
  { key: "vision", no: "03", name: "图片识别", purpose: "在场景图上定位每个单词的位置" },
];

export const STATUS_TEXT: Record<CapStatus, string> = {
  unconfigured: "未配置",
  unverified: "未验证",
  verifying: "验证中",
  verified: "已验证",
  failed: "验证失败",
};

export type AiCapForm = {
  providerId: string;
  protocol: string;
  baseUrl: string;
  modelId: string;
  /** 复用主 Key（同一服务商同一地址时用同一把 Key） */
  reuseMain: boolean;
  key: string;
  /** 仅生图：智谱账号已开通去水印时，尝试让接口不加水印 */
  disableWatermark?: boolean;
  status: CapStatus;
  message: string;
};

export type AiConfig = {
  id: string;
  name: string;
  providerId: string;
  providerName: string;
  mode: "quick" | "custom";
  key: string;
  caps: Record<Capability, AiCapForm>;
  openCap: Capability | null;
  appliedAt: number | null;
  appliedMasked: string;
  appliedStatuses: Record<Capability, CapStatus> | null;
};

const SESSION_KEY = "cijing:byok:v1";
const PERSIST_KEY = "cijing:byok:persist:v1";

export function maskKey(key: string): string {
  if (!key) return "";
  if (key.length <= 8) return "••••••••";
  return `${key.slice(0, 4)}••••${key.slice(-4)}`;
}

export function capForm(providerId: string, protocol: string, baseUrl: string, modelId: string): AiCapForm {
  // 预设里地址与模型都齐的项直接沿用主 Key：这样首次进页、清空后重填都能立刻可测可存
  const reuseMain = Boolean(baseUrl && modelId);
  return { providerId, protocol, baseUrl, modelId, reuseMain, key: "", disableWatermark: false, status: "unconfigured", message: "" };
}

/** 某个能力最终用哪把 Key：勾了复用就用主 Key */
export function effectiveKey(cfg: AiConfig, cap: Capability): string {
  const form = cfg.caps[cap];
  return form.reuseMain ? cfg.key : form.key;
}

export function capComplete(cfg: AiConfig, cap: Capability): boolean {
  const form = cfg.caps[cap];
  return Boolean(form.baseUrl && form.modelId && form.protocol && effectiveKey(cfg, cap));
}

/** 传给后端的请求级配置：只包含填完整的项，apiKey 只在这里出现一次 */
export type RuntimeCapability = { protocol: string; baseUrl: string; apiKey: string; model: string; disableWatermark?: boolean };
export type RuntimePayload = Partial<Record<Capability, RuntimeCapability>>;

export function runtimeOf(cfg: AiConfig): RuntimePayload {
  const out: RuntimePayload = {};
  for (const { key } of CAPABILITIES) {
    if (!capComplete(cfg, key)) continue;
    const form = cfg.caps[key];
    out[key] = {
      protocol: form.protocol,
      baseUrl: form.baseUrl.replace(/\/+$/, ""),
      apiKey: effectiveKey(cfg, key),
      model: form.modelId,
      ...(form.disableWatermark ? { disableWatermark: true } : {}),
    };
  }
  return out;
}

/** 已应用的那份配置；没点「应用」就返回 null（避免半成品配置被静默使用） */
export function appliedRuntime(): RuntimePayload | null {
  const { configs, activeId } = loadByok();
  const cfg = configs.find((c) => c.id === activeId);
  if (!cfg || !cfg.appliedAt) return null;
  const payload = runtimeOf(cfg);
  return Object.keys(payload).length ? payload : null;
}

/** UTF-8 → Base64（浏览器 btoa 只能处理 Latin-1，这里手动转字节） */
export function encodeAiConfig(payload: RuntimePayload): string {
  const bytes = new TextEncoder().encode(JSON.stringify(payload));
  let binary = "";
  for (let i = 0; i < bytes.length; i += 1) binary += String.fromCharCode(bytes[i]);
  return btoa(binary);
}

type Stored = { configs: AiConfig[]; activeId: string };

function readJson(raw: string | null): Stored | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as Stored;
    if (!parsed || !Array.isArray(parsed.configs)) return null;
    return parsed;
  } catch {
    return null;
  }
}

/** 老缓存迁移：只把百炼视觉的旧默认值 qwen-vl-plus 升成 qwen3-vl-plus，并重置该项验证状态 */
const LEGACY_VISION_MODEL: Record<string, string> = { bailian: "qwen-vl-plus" };
const CURRENT_VISION_MODEL: Record<string, string> = { bailian: "qwen3-vl-plus" };

function migrateStored(store: Stored): Stored {
  let changed = false;
  const configs = store.configs.map((cfg) => {
    const vision = cfg.caps?.vision;
    if (!vision) return cfg;
    const providerId = vision.providerId || cfg.providerId;
    // 只有「百炼 + 恰好是旧默认值」才迁；用户自己填的其它模型名一律不动
    if (providerId !== "bailian" || vision.modelId !== LEGACY_VISION_MODEL.bailian) return cfg;
    changed = true;
    return {
      ...cfg,
      caps: {
        ...cfg.caps,
        vision: { ...vision, modelId: CURRENT_VISION_MODEL.bailian, status: "unverified" as CapStatus, message: "" },
      },
    };
  });
  return changed ? { ...store, configs } : store;
}

export function loadByok(): Stored {
  if (typeof window === "undefined") return { configs: [], activeId: "" };
  const persisted = readJson(window.localStorage.getItem(PERSIST_KEY));
  if (persisted) {
    const store = migrateStored(persisted);
    // 迁过就写回，避免每次读取都重算；存储写满时静默跳过
    if (store !== persisted) {
      try {
        window.localStorage.setItem(PERSIST_KEY, JSON.stringify(store));
      } catch {}
    }
    return store;
  }
  const session = readJson(window.sessionStorage.getItem(SESSION_KEY));
  if (!session) return { configs: [], activeId: "" };
  const store = migrateStored(session);
  if (store !== session) {
    try {
      window.sessionStorage.setItem(SESSION_KEY, JSON.stringify(store));
    } catch {}
  }
  return store;
}

export function rememberEnabled(): boolean {
  if (typeof window === "undefined") return false;
  return Boolean(window.localStorage.getItem(PERSIST_KEY));
}

/** 保存：sessionStorage 永远写；勾了「记住」再写 localStorage */
export function saveByok(store: Stored, remember: boolean) {
  if (typeof window === "undefined") return;
  const raw = JSON.stringify(store);
  try {
    window.sessionStorage.setItem(SESSION_KEY, raw);
    if (remember) window.localStorage.setItem(PERSIST_KEY, raw);
    else window.localStorage.removeItem(PERSIST_KEY);
  } catch {
    // 存储写满或被浏览器禁用：不阻塞页面，只影响下次刷新是否还在
  }
}

/** 一键彻底清除：两处存储都删 */
export function clearAllByok() {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.removeItem(SESSION_KEY);
    window.localStorage.removeItem(PERSIST_KEY);
  } catch {}
}

export function emptyConfig(index: number, providerId: string, providerName: string, caps: Record<Capability, { protocol: string; baseUrl: string; model: string }>): AiConfig {
  return {
    id: `cfg-${index + 1}`,
    name: `${providerName} · 配置 ${index + 1}`,
    providerId,
    providerName,
    mode: "quick",
    key: "",
    caps: {
      text: capForm(providerId, caps.text.protocol, caps.text.baseUrl, caps.text.model),
      image: capForm(providerId, caps.image.protocol, caps.image.baseUrl, caps.image.model),
      vision: capForm(providerId, caps.vision.protocol, caps.vision.baseUrl, caps.vision.model),
    },
    openCap: null,
    appliedAt: null,
    appliedMasked: "",
    appliedStatuses: null,
  };
}

/** 判断「有未应用修改」：把影响结果的字段串成签名，和应用时的快照比 */
export function signature(cfg: AiConfig): string {
  const caps = (Object.keys(cfg.caps) as Capability[]).map((k) => {
    const c = cfg.caps[k];
    return [k, c.protocol, c.baseUrl, c.modelId, c.reuseMain ? "reuse" : "own", c.reuseMain ? "" : c.key, c.disableWatermark ? "wm-off" : ""];
  });
  return JSON.stringify({ providerId: cfg.providerId, key: cfg.key, caps });
}

export type ConnectionSummary = {
  configured: boolean;
  applied: boolean;
  providerName: string;
  configuredCount: number;
  verifiedCount: number;
  /** 状态条文案：未配置 / 已应用 · 服务商 · 2/3 */
  label: string;
};

/** 首页与 /create 顶部状态条用：只读，不写存储 */
export function connectionSummary(): ConnectionSummary {
  const { configs, activeId } = loadByok();
  const cfg = configs.find((c) => c.id === activeId) ?? configs[0];
  if (!cfg) return { configured: false, applied: false, providerName: "", configuredCount: 0, verifiedCount: 0, label: "未配置 AI 接口" };
  const configuredCount = CAPABILITIES.filter((c) => capComplete(cfg, c.key)).length;
  const verifiedCount = cfg.appliedStatuses
    ? CAPABILITIES.filter((c) => cfg.appliedStatuses?.[c.key] === "verified").length
    : CAPABILITIES.filter((c) => cfg.caps[c.key].status === "verified").length;
  const configured = configuredCount > 0;
  return {
    configured,
    applied: Boolean(cfg.appliedAt),
    providerName: cfg.providerName,
    configuredCount,
    verifiedCount,
    label: cfg.appliedAt ? `已连接 · ${cfg.providerName} · ${configuredCount}/3` : configured ? `已填写 · ${cfg.providerName} · 待应用` : "未配置 AI 接口",
  };
}

/** 给「个人设置」首屏入口用的摘要，只读不写 */
export function entrySummary(): { configured: boolean; applied: boolean; verified: number; total: number } {
  const s = connectionSummary();
  return { configured: s.configured, applied: s.applied, verified: s.verifiedCount, total: 3 };
}
