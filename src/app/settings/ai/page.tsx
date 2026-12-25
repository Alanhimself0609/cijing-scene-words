"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ChevronDown, ExternalLink, Eye, EyeOff, KeyRound, Loader2, Trash2 } from "lucide-react";
import { Button } from "@/components/ui";
import { cn } from "@/lib/cn";
import { DEFAULT_PROVIDER, IMAGE_PROTOCOL_OPTIONS, PROVIDERS, TEXT_PROTOCOL_OPTIONS, getProvider } from "@/data/ai-providers";
import {
  CAPABILITIES,
  STATUS_TEXT,
  appliedRuntime,
  clearAllByok,
  effectiveKey,
  emptyConfig,
  loadByok,
  maskKey,
  rememberEnabled,
  runtimeOf,
  saveByok,
  type AiCapForm,
  type AiConfig,
  type Capability,
  type CapStatus,
} from "@/lib/byok-session";
import { SceneAiError, testAiConnection } from "@/lib/scene-ai-api";

const inputCls =
  "h-11 w-full min-w-0 rounded-[6px] border border-line bg-paper px-3 text-[16px] text-ink outline-none transition-colors placeholder:text-ink-3 focus:border-ink-3 md:text-[14px]";

function statusTone(s: CapStatus) {
  return cn(
    "inline-flex items-center gap-1.5 text-[12px] leading-none",
    s === "verified" && "text-forest",
    s === "failed" && "text-danger",
    s === "verifying" && "text-amber",
    (s === "unverified" || s === "unconfigured") && "text-ink-3",
  );
}

function StatusText({ status, className }: { status: CapStatus; className?: string }) {
  return (
    <span className={cn(statusTone(status), className)} data-status={status}>
      <span
        aria-hidden="true"
        className={cn(
          "h-[6px] w-[6px] shrink-0 rounded-full",
          status === "verified" && "bg-forest",
          status === "failed" && "bg-danger",
          status === "verifying" && "bg-amber",
          (status === "unverified" || status === "unconfigured") && "border border-line-strong bg-transparent",
        )}
      />
      {STATUS_TEXT[status]}
    </span>
  );
}

function Field({
  label,
  htmlFor,
  hint,
  error,
  aside,
  children,
}: {
  label: string;
  htmlFor?: string;
  hint?: string;
  error?: string;
  aside?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <label htmlFor={htmlFor} className="text-[12.5px] font-medium text-ink">
          {label}
        </label>
        {aside}
      </div>
      {children}
      {error ? (
        <p className="text-[12px] leading-[1.6] text-danger" role="alert">
          {error}
        </p>
      ) : hint ? (
        <p className="text-[11.5px] leading-[1.6] text-ink-3">{hint}</p>
      ) : null}
    </div>
  );
}

/**
 * 「按服务商填」模式下，预设里有地址与模型的项一律沿用主 Key。
 * 之前的实现全部置 false，导致填了主 Key 也读不到 effectiveKey，
 * 测试与保存按钮永久不可点（P0 阻断）。
 */
function normalizeQuick(cfg: AiConfig): AiConfig {
  if (cfg.mode !== "quick") return cfg;
  const caps = (Object.keys(cfg.caps) as Capability[]).reduce(
    (acc, k) => ({ ...acc, [k]: { ...cfg.caps[k], reuseMain: Boolean(cfg.caps[k].baseUrl && cfg.caps[k].modelId) } }),
    {} as Record<Capability, AiCapForm>,
  );
  return { ...cfg, caps };
}

/** 只有本地路径才允许回跳，避免被外部链接带走 */
function safeReturnTo(raw: string | null): string | null {
  if (!raw) return null;
  if (!raw.startsWith("/") || raw.startsWith("//")) return null;
  return raw;
}

export default function AiSettingsPage() {
  const router = useRouter();
  const [boot] = useState(() => {
    const s = loadByok();
    const remember = rememberEnabled();
    // 老会话里的 reuseMain 可能是 false（旧版本 Bug 的残留），读出来立刻校正
    if (s.configs.length > 0) return { ...s, configs: s.configs.map(normalizeQuick), remember };
    const cfg = emptyConfig(0, DEFAULT_PROVIDER.id, DEFAULT_PROVIDER.nameZh, DEFAULT_PROVIDER.caps);
    return { configs: [cfg], activeId: cfg.id, remember };
  });
  const [configs, setConfigs] = useState<AiConfig[]>(boot.configs);
  const [activeId, setActiveId] = useState(boot.activeId);
  const [remember, setRemember] = useState(boot.remember);
  const [showKey, setShowKey] = useState(false);
  const [formError, setFormError] = useState("");
  const [notice, setNotice] = useState("");
  const [feedback, setFeedback] = useState("");
  const [confirm, setConfirm] = useState<null | { kind: "clear" | "delete" } | null>(null);
  const [imageConfirm, setImageConfirm] = useState<Capability[] | null>(null);
  const [mounted, setMounted] = useState(false);
  const [returnTo, setReturnTo] = useState<string | null>(null);
  const keyRef = useRef<HTMLInputElement>(null);
  const testSeq = useRef(0);

  /* 默认只写 sessionStorage；勾了「记住」才写 localStorage */
  useEffect(() => {
    saveByok({ configs, activeId }, remember);
  }, [configs, activeId, remember]);

  useEffect(() => () => setShowKey(false), []);
  useEffect(() => setMounted(true), []);
  useEffect(() => {
    setReturnTo(safeReturnTo(new URLSearchParams(window.location.search).get("returnTo")));
  }, []);

  useEffect(() => {
    if (!confirm) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setConfirm(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [confirm]);

  const active = configs.find((c) => c.id === activeId) ?? configs[0];
  const provider = getProvider(active.providerId) ?? DEFAULT_PROVIDER;
  const testing = CAPABILITIES.some((c) => active.caps[c.key].status === "verifying");
  const verifiedCount = CAPABILITIES.filter((c) => active.caps[c.key].status === "verified").length;
  const completeCount = CAPABILITIES.filter((c) => {
    const f = active.caps[c.key];
    return Boolean(f.baseUrl && f.modelId && f.protocol && effectiveKey(active, c.key));
  }).length;

  const summary = useMemo(() => {
    const s = active.appliedStatuses;
    return s ? CAPABILITIES.map((c) => ({ ...c, status: s[c.key] })) : [];
  }, [active.appliedStatuses]);

  function updateActive(patch: (c: AiConfig) => AiConfig) {
    setConfigs((list) => list.map((c) => (c.id === active.id ? patch(c) : c)));
  }

  /** 任何改动都让「已应用」失效：避免改完还拿旧配置去生成 */
  function updateCap(cap: Capability, patch: Partial<AiCapForm>) {
    testSeq.current += 1;
    updateActive((c) => ({
      ...c,
      appliedAt: null,
      appliedMasked: "",
      appliedStatuses: null,
      caps: { ...c.caps, [cap]: { ...c.caps[cap], ...patch, status: "unverified", message: "" } },
    }));
  }

  function changeQuickProvider(id: string) {
    const p = getProvider(id);
    if (!p) return;
    testSeq.current += 1;
    setShowKey(false);
    setFeedback("");
    updateActive((c) => ({
      ...c,
      providerId: id,
      providerName: p.nameZh,
      name: `${p.nameZh} · 配置 ${c.id.replace("cfg-", "")}`,
      key: "",
      appliedAt: null,
      appliedMasked: "",
      appliedStatuses: null,
      caps: {
        text: { providerId: id, protocol: p.caps.text.protocol, baseUrl: p.caps.text.baseUrl, modelId: p.caps.text.model, reuseMain: Boolean(p.caps.text.baseUrl && p.caps.text.model), key: "", status: "unverified", message: "" },
        image: { providerId: id, protocol: p.caps.image.protocol, baseUrl: p.caps.image.baseUrl, modelId: p.caps.image.model, reuseMain: Boolean(p.caps.image.baseUrl && p.caps.image.model), key: "", status: "unverified", message: "" },
        vision: { providerId: id, protocol: p.caps.vision.protocol, baseUrl: p.caps.vision.baseUrl, modelId: p.caps.vision.model, reuseMain: Boolean(p.caps.vision.baseUrl && p.caps.vision.model), key: "", status: "unverified", message: "" },
      },
    }));
    setFormError("");
    setNotice("已切换服务商：原来的 Key 已清空，不会发到新地址。");
  }

  function changeCustomProvider(cap: Capability, id: string) {
    const p = getProvider(id);
    if (!p) return;
    updateCap(cap, {
      providerId: id,
      protocol: p.caps[cap].protocol,
      baseUrl: p.caps[cap].baseUrl,
      modelId: p.caps[cap].model,
      reuseMain: false,
      key: "",
    });
    setNotice("服务商或地址变了：这一项的 Key 已清空，避免旧密钥被发到新地址。");
  }

  function changeEndpoint(cap: Capability, field: "baseUrl" | "protocol", value: string) {
    const prev = active.caps[cap];
    if (prev[field] === value) return;
    updateCap(cap, { [field]: value, reuseMain: false, key: "" });
    setShowKey(false);
    setNotice("接口地址或协议变了：Key 已清空，请重新确认后再填。");
  }

  function setMainKey(value: string) {
    testSeq.current += 1;
    updateActive((c) => ({
      ...c,
      key: value,
      appliedAt: null,
      appliedMasked: "",
      appliedStatuses: null,
      caps: (Object.keys(c.caps) as Capability[]).reduce(
        (acc, k) => ({ ...acc, [k]: { ...c.caps[k], status: "unverified", message: "" } }),
        {} as Record<Capability, AiCapForm>,
      ),
    }));
    setFormError("");
    setFeedback("");
  }

  const mainKeyValue = active.key;

  async function runTest(targets: Capability[], allowImageCharge = false) {
    // 只有图片能力真的填完整了才值得测：纯文本服务商（如 DeepSeek）不该弹生图扣费确认
    const imageReady = Boolean(
      active.caps.image.baseUrl.trim() && active.caps.image.modelId.trim() && effectiveKey(active, "image").trim(),
    );
    const planned = targets.filter((k) => k !== "image" || imageReady);
    if (planned.includes("image") && !allowImageCharge) {
      setImageConfirm(planned);
      return;
    }
    const tag = ++testSeq.current;
    setFormError("");
    setFeedback("");
    const bad = planned.filter((k) => {
      const f = active.caps[k];
      return !(f.baseUrl.trim() && f.modelId.trim() && effectiveKey(active, k).trim());
    });
    if (bad.some((k) => k === "text")) {
      setFormError("文本能力要填完整：Base URL + API Key + 模型名。");
      return;
    }
    updateActive((c) => {
      const caps = { ...c.caps };
      for (const k of planned) caps[k] = { ...caps[k], status: "verifying", message: "正在向服务商发起真实请求…" };
      return { ...c, caps };
    });

    for (const k of planned) {
      const f = active.caps[k];
      if (bad.includes(k)) {
        if (tag !== testSeq.current) return;
        updateActive((c) => ({ ...c, caps: { ...c.caps, [k]: { ...c.caps[k], status: "unconfigured", message: "这一项还没填完整，跳过测试。" } } }));
        continue;
      }
      try {
        const out = await testAiConnection({
          capability: k,
          protocol: f.protocol,
          baseUrl: f.baseUrl,
          apiKey: effectiveKey(active, k),
          model: f.modelId,
          confirmImageCharge: k === "image" ? true : undefined,
        });
        if (tag !== testSeq.current) return;
        const passed = out.status === "passed";
        updateActive((c) => ({
          ...c,
          caps: {
            ...c.caps,
            [k]: { ...c.caps[k], status: passed ? "verified" : "failed", message: `${out.message}${out.latencyMs ? `（${out.latencyMs} ms）` : ""}` },
          },
        }));
      } catch (err) {
        if (tag !== testSeq.current) return;
        updateActive((c) => ({
          ...c,
          caps: {
            ...c.caps,
            [k]: {
              ...c.caps[k],
              status: "failed",
              message: err instanceof SceneAiError ? err.message : "测试失败：服务暂时连不上，请稍后再试。",
            },
          },
        }));
      }
    }
  }

  function applyConfig() {
    const payload = runtimeOf(active);
    const count = Object.keys(payload).length;
    if (count === 0) {
      setFormError("至少把一项能力填完整（Base URL + API Key + 模型名）再应用。");
      keyRef.current?.focus();
      return;
    }
    const masked = maskKey(active.key || effectiveKey(active, "text") || effectiveKey(active, "image") || effectiveKey(active, "vision"));
    updateActive((c) => ({
      ...c,
      appliedAt: Date.now(),
      appliedMasked: masked,
      appliedStatuses: {
        text: c.caps.text.status,
        image: c.caps.image.status,
        vision: c.caps.vision.status,
      },
    }));
    setFormError("");
    setFeedback(`已应用 ${count} 项能力${remember ? "，并已记住在本机浏览器" : "，只在当前标签页有效"}。`);
    if (returnTo) setTimeout(() => router.push(returnTo), 700);
  }

  function clearEverything() {
    testSeq.current += 1;
    clearAllByok();
    const cfg = emptyConfig(0, DEFAULT_PROVIDER.id, DEFAULT_PROVIDER.nameZh, DEFAULT_PROVIDER.caps);
    setConfigs([cfg]);
    setActiveId(cfg.id);
    setRemember(false);
    setConfirm(null);
    setShowKey(false);
    setFeedback("已清除本机保存的全部密钥。");
  }

  function addConfig() {
    const used = configs.map((c) => parseInt(c.id.replace("cfg-", ""), 10) || 0);
    const cfg = emptyConfig(Math.max(0, ...used), DEFAULT_PROVIDER.id, DEFAULT_PROVIDER.nameZh, DEFAULT_PROVIDER.caps);
    setConfigs((list) => [...list, cfg]);
    setActiveId(cfg.id);
    setShowKey(false);
    setFeedback("");
    setNotice("");
    setFormError("");
  }

  function deleteConfig() {
    if (configs.length <= 1) {
      const only = emptyConfig(0, DEFAULT_PROVIDER.id, DEFAULT_PROVIDER.nameZh, DEFAULT_PROVIDER.caps);
      setConfigs([only]);
      setActiveId(only.id);
      setConfirm(null);
      return;
    }
    const rest = configs.filter((c) => c.id !== active.id);
    setConfigs(rest);
    setActiveId(rest[0].id);
    setConfirm(null);
    setShowKey(false);
    setFeedback("");
  }

  const capabilityRows = (
    <div className="divide-y divide-line">
      {CAPABILITIES.map((c) => (
        <div key={c.key} className="flex items-start gap-3 py-3 first:pt-0 last:pb-0" data-cap-row={c.key}>
          <span className="font-mono text-[11px] tracking-[0.14em] text-accent">{c.no}</span>
          <div className="min-w-0 flex-1">
            <div className="text-[13px] text-ink">{c.name}</div>
            <div className="mt-0.5 text-[11.5px] text-ink-3">{c.purpose}</div>
          </div>
          <StatusText status={active.caps[c.key].status} className="shrink-0 pt-0.5" />
        </div>
      ))}
    </div>
  );
  const appliedPayload = appliedRuntime();
  const quickMode = active.mode === "quick";

  /** 服务商下拉展示名：直接标明能不能画图 */
  const providerLabel = (p: (typeof PROVIDERS)[number]) => {
    if (p.id === "bailian") return `${p.nameZh}（推荐 · 支持画图）`;
    if (p.id === "custom") return `${p.nameZh}（需配生图模型）`;
    return `${p.nameZh}（${p.caps.image.model ? "支持画图" : "仅文本，不能画图"}）`;
  };
  const imageSupported = Boolean(provider.caps.image.model);

  /** 补配生图：切到逐项自定义并把图片生成项展开 */
  const jumpToImage = () => {
    updateActive((c) => normalizeQuick({ ...c, mode: "custom", openCap: "image" }));
    setFormError("");
    setFeedback("");
  };

  // 首屏先渲染占位，等读完全部本机密钥再上真实内容：避免 SSR 与客户端状态不一致导致 hydration 报错
  if (!mounted) {
    return (
      <div className="mx-auto w-full max-w-[680px] px-4 pt-6">
        <p className="text-[13px] text-ink-2">正在读取本机密钥设置…</p>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-[680px] space-y-4 px-4 pt-4 pb-10">
      <Link href="/settings" className="inline-flex h-10 items-center gap-1.5 text-[13px] text-ink-2 transition-colors hover:text-ink">
        <ArrowLeft size={14} strokeWidth={1.7} /> 返回
      </Link>

      <div>
        <h1 className="text-[24px] leading-tight text-ink">AI 接口</h1>
        <p className="mt-1 text-[13px] text-ink-2">填自己的密钥就能画图，仅存在本机。</p>
      </div>

      {/* 区 1｜主配置卡 */}
      <section className="space-y-4 rounded-[8px] border border-line bg-card p-4">
        <div className="grid grid-cols-2 gap-1 rounded-[6px] border border-line bg-paper p-1" role="tablist" aria-label="配置方式">
          {[
            { k: "quick" as const, label: "按服务商填" },
            { k: "custom" as const, label: "逐项自定义" },
          ].map((t) => (
            <button
              key={t.k}
              role="tab"
              aria-selected={active.mode === t.k}
              data-tab={t.k}
              onClick={() => {
                updateActive((c) => normalizeQuick({ ...c, mode: t.k }));
                setFormError("");
                setFeedback("");
              }}
              className={cn(
                "h-9 rounded-[4px] text-[13px] transition-colors",
                active.mode === t.k ? "bg-forest text-paper" : "text-ink-2 hover:text-ink",
              )}
            >
              {t.label}
            </button>
          ))}
        </div>

        {quickMode ? (
          <div className="space-y-4" data-panel="quick">
            <Field label="服务商" htmlFor="provider">
              <select id="provider" value={active.providerId} onChange={(e) => changeQuickProvider(e.target.value)} className={inputCls}>
                {PROVIDERS.map((p) => (
                  <option key={p.id} value={p.id}>
                    {providerLabel(p)}
                  </option>
                ))}
              </select>
            </Field>

            {imageSupported ? (
              <p className="-mt-2 text-[12px] text-ink-3">请确认当前密钥已开通生图模型权限，才能生成场景词图。</p>
            ) : (
              <div className="flex items-center justify-between gap-2.5 rounded-[6px] border border-[#B4770F]/45 bg-amber-soft px-3 py-2.5">
                <span className="text-[12.5px] leading-[1.45] text-[#7A4E08]">词境靠画图记词，当前服务商仅支持文本。</span>
                <button type="button" onClick={jumpToImage} className="shrink-0 whitespace-nowrap text-[12.5px] font-semibold text-accent underline underline-offset-4">
                  补配生图 →
                </button>
              </div>
            )}

            <Field
              label="API Key"
              htmlFor="api-key"
              error={formError || undefined}
              aside={
                provider.keyUrl ? (
                  <a
                    href={provider.keyUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-1 text-[12px] text-accent underline underline-offset-4"
                    data-testid="key-help"
                  >
                    获取密钥 <ExternalLink size={11} strokeWidth={1.8} />
                  </a>
                ) : undefined
              }
            >
              <div className="relative">
                <input
                  id="api-key"
                  ref={keyRef}
                  type={showKey ? "text" : "password"}
                  autoComplete="off"
                  spellCheck={false}
                  data-testid="key-input"
                  value={active.key}
                  onChange={(e) => setMainKey(e.target.value)}
                  placeholder="粘贴服务商提供的密钥"
                  aria-invalid={Boolean(formError)}
                  className={cn(inputCls, "pr-10 font-mono")}
                />
                <button
                  type="button"
                  onClick={() => setShowKey((v) => !v)}
                  data-action="toggle-key-visibility"
                  aria-pressed={showKey}
                  aria-label={showKey ? "隐藏密钥" : "显示密钥"}
                  className="absolute right-1 top-1 inline-flex h-9 w-9 items-center justify-center rounded-[4px] text-ink-3 hover:text-ink"
                >
                  {showKey ? <EyeOff size={14} strokeWidth={1.7} /> : <Eye size={14} strokeWidth={1.7} />}
                </button>
              </div>
            </Field>
          </div>
        ) : (
          <div className="space-y-2.5" data-panel="custom">
            {CAPABILITIES.map((c) => {
              const form = active.caps[c.key];
              const open = active.openCap === c.key;
              const canReuse = c.key !== "text";
              const reuseAvailable =
                canReuse &&
                Boolean(mainKeyValue.trim()) &&
                form.providerId === active.caps.text.providerId &&
                form.baseUrl === active.caps.text.baseUrl &&
                form.protocol === active.caps.text.protocol;
              const protocolOptions = c.key === "image" ? IMAGE_PROTOCOL_OPTIONS : TEXT_PROTOCOL_OPTIONS;
              return (
                <div key={c.key} className="rounded-[6px] border border-line bg-paper/60">
                  <button
                    type="button"
                    onClick={() => updateActive((cfg) => ({ ...cfg, openCap: open ? null : c.key }))}
                    aria-expanded={open}
                    aria-controls={`cap-${c.key}`}
                    data-cap-group={c.key}
                    className="flex min-h-12 w-full items-center gap-2.5 px-3 py-2.5 text-left"
                  >
                    <span className="min-w-0 flex-1">
                      <span className="block text-[13px] text-ink">{c.name}</span>
                      <span className="block truncate text-[11.5px] text-ink-3">{form.modelId || c.purpose}</span>
                    </span>
                    <StatusText status={form.status} />
                    <ChevronDown size={14} strokeWidth={1.7} className={cn("shrink-0 text-ink-3 transition-transform duration-200", open && "rotate-180")} />
                  </button>
                  {form.message && (
                    <p
                      className={cn(
                        "border-t border-line px-3 py-2 text-[11.5px] leading-[1.6]",
                        form.status === "failed" ? "text-danger" : "text-ink-3",
                      )}
                    >
                      {form.message}
                    </p>
                  )}
                  {open && (
                    <div id={`cap-${c.key}`} className="fade-enter space-y-4 border-t border-line px-3 py-4">
                      <Field label="服务商" htmlFor={`${c.key}-provider`}>
                        <select id={`${c.key}-provider`} value={form.providerId} onChange={(e) => changeCustomProvider(c.key, e.target.value)} className={inputCls}>
                          {PROVIDERS.map((p) => (
                            <option key={p.id} value={p.id}>
                              {providerLabel(p)}
                            </option>
                          ))}
                        </select>
                      </Field>
                      <Field label="接口协议" htmlFor={`${c.key}-protocol`}>
                        <select id={`${c.key}-protocol`} value={form.protocol} onChange={(e) => changeEndpoint(c.key, "protocol", e.target.value)} className={inputCls}>
                          {protocolOptions.map((p) => (
                            <option key={p.value} value={p.value}>
                              {p.label}
                            </option>
                          ))}
                        </select>
                      </Field>
                      <Field label="Base URL" htmlFor={`${c.key}-base`}>
                        <input
                          id={`${c.key}-base`}
                          value={form.baseUrl}
                          onChange={(e) => changeEndpoint(c.key, "baseUrl", e.target.value)}
                          spellCheck={false}
                          placeholder="https://api.example.com/v1"
                          className={cn(inputCls, "break-all font-mono text-[16px] md:text-[13px]")}
                        />
                      </Field>
                      <Field
                        label="API Key"
                        htmlFor={`${c.key}-key`}
                        aside={
                          getProvider(form.providerId)?.keyUrl ? (
                            <a
                              href={getProvider(form.providerId)?.keyUrl}
                              target="_blank"
                              rel="noreferrer noopener"
                              className="inline-flex items-center gap-1 text-[12px] text-accent underline underline-offset-4"
                            >
                              获取密钥 <ExternalLink size={11} strokeWidth={1.8} />
                            </a>
                          ) : undefined
                        }
                      >
                        {canReuse && reuseAvailable && (
                          <label className="mb-2 flex min-h-9 items-center gap-2 text-[12px] text-ink-2">
                            <input
                              type="checkbox"
                              checked={form.reuseMain}
                              onChange={(e) => updateCap(c.key, { reuseMain: e.target.checked, key: "" })}
                              data-reuse={c.key}
                              className="h-4 w-4 accent-[var(--c-forest)]"
                            />
                            沿用主 Key
                          </label>
                        )}
                        {!(canReuse && form.reuseMain) ? (
                          <input
                            id={`${c.key}-key`}
                            type={showKey ? "text" : "password"}
                            autoComplete="off"
                            spellCheck={false}
                            value={form.key}
                            data-testid={`${c.key}-key-input`}
                            onChange={(e) => updateCap(c.key, { key: e.target.value })}
                            placeholder="粘贴服务商提供的密钥"
                            className={cn(inputCls, "font-mono")}
                          />
                        ) : (
                          <p className="flex h-11 items-center rounded-[6px] border border-line bg-paper px-3 font-mono text-[12px] text-ink-2">
                            沿用主 Key · {maskKey(mainKeyValue)}
                          </p>
                        )}
                      </Field>
                      <Field
                        label="模型 ID"
                        htmlFor={`${c.key}-model`}
                        hint={c.key === "image" ? "生图必须用图片模型；文本模型不能生图。" : c.key === "vision" ? "需要支持图片输入的多模态模型。" : undefined}
                      >
                        <input
                          id={`${c.key}-model`}
                          value={form.modelId}
                          onChange={(e) => updateCap(c.key, { modelId: e.target.value })}
                          spellCheck={false}
                          placeholder="例如 qwen-plus / wanx2.1-t2i-turbo / qwen3-vl-plus"
                          className={cn(inputCls, "font-mono text-[16px] md:text-[13px]")}
                        />
                      </Field>
                      {c.key === "image" && form.baseUrl.includes("bigmodel.cn") && (
                        <label className="flex items-start gap-2 rounded-[4px] border border-line bg-card px-2.5 py-2 text-[11.5px] leading-[1.6] text-ink-2">
                          <input
                            type="checkbox"
                            checked={Boolean(form.disableWatermark)}
                            onChange={(e) => updateCap("image", { disableWatermark: e.target.checked })}
                            data-watermark-off
                            className="mt-0.5 h-4 w-4 shrink-0 accent-[var(--c-forest)]"
                          />
                          <span>
                            尝试关闭图片水印（需先在智谱控制台「安全管理 → 去水印管理」开通）
                            <span className="mt-0.5 block text-ink-3">默认不勾选；没开通时接口会拒绝，这里会自动去掉该参数重试。</span>
                          </span>
                        </label>
                      )}
                      <Button variant="outline" data-action={`test-${c.key}`} onClick={() => void runTest([c.key])} disabled={form.status === "verifying"} className="h-10 text-[12.5px]">
                        {form.status === "verifying" ? "测试中…" : "单独测试"}
                      </Button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* 记住密钥：两种模式共用，放在按钮上方 */}
        <label className="flex min-h-11 items-center gap-2 text-[13px] text-ink-2">
          <input
            type="checkbox"
            checked={remember}
            onChange={(e) => setRemember(e.target.checked)}
            data-action="remember-key"
            className="h-4 w-4 accent-[var(--c-forest)]"
          />
          在本机记住密钥
        </label>

        <div className="grid grid-cols-2 gap-2.5">
          <Button
            variant="outline"
            data-action="test-quick"
            onClick={() => void runTest(["text", "image", "vision"])}
            disabled={testing || completeCount === 0}
            className="h-11 border-ink text-ink"
          >
            {testing ? <Loader2 size={13} className="animate-spin" strokeWidth={1.7} /> : null}
            {testing ? "测试中…" : "测试连接"}
          </Button>
          <Button
            data-action={quickMode ? "apply-quick" : "apply-custom"}
            onClick={applyConfig}
            disabled={completeCount === 0}
            className="h-11 disabled:bg-[var(--c-disabled-bg)] disabled:text-[var(--c-disabled-text)]"
          >
            保存使用
          </Button>
        </div>

        {formError && <p className="text-[12px] leading-[1.65] text-danger" data-testid="form-error">{formError}</p>}
        {notice && <p className="text-[12px] leading-[1.65] text-ink-2" data-testid="inline-notice">{notice}</p>}
        {feedback && <p className="text-[12px] leading-[1.65] text-forest" data-testid="feedback">{feedback}</p>}

        {CAPABILITIES.some((c) => active.caps[c.key].message) && (
          <ul className="space-y-1.5 rounded-[6px] border border-line bg-paper p-3">
            {CAPABILITIES.map((c) => {
              const s = active.caps[c.key];
              if (!s.message) return null;
              return (
                <li key={c.key} className="flex flex-wrap items-baseline gap-x-2 text-[12px]" data-cap-result={c.key}>
                  <StatusText status={s.status} />
                  <span className="text-ink-3">{c.name}</span>
                  <span className="min-w-0 break-words text-ink-2">{s.message}</span>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      {/* 区 2｜底部折叠「高级管理」 */}
      <details className="group rounded-[8px] border border-line bg-card">
        <summary className="flex h-12 cursor-pointer list-none items-center justify-between px-4 text-[13.5px] text-ink-2">
          高级管理
          <ChevronDown size={15} strokeWidth={1.6} className="text-ink-3 transition-transform group-open:rotate-180" />
        </summary>
        <div className="divide-y divide-line/70 border-t border-line">
          <div className="px-4 py-3">
            <div className="flex flex-wrap items-center gap-2">
              {configs.map((c) => (
                <button
                  key={c.id}
                  data-config-tab={c.id}
                  onClick={() => {
                    setActiveId(c.id);
                    setShowKey(false);
                    setFormError("");
                    setFeedback("");
                    setNotice("");
                  }}
                  aria-pressed={c.id === active.id}
                  className={cn(
                    "inline-flex h-9 max-w-full items-center gap-1.5 rounded-[4px] border px-2.5 text-[12.5px] transition-colors",
                    c.id === active.id ? "border-forest/50 bg-forest-soft/70 text-forest" : "border-line bg-paper text-ink-2 hover:border-line-strong",
                  )}
                >
                  <span className="truncate">{c.name}</span>
                  {c.appliedAt && <span className="font-mono text-[10.5px] text-forest">已应用</span>}
                </button>
              ))}
              <button onClick={addConfig} data-action="add-config" className="inline-flex h-9 items-center rounded-[4px] border border-line-strong bg-card px-2.5 text-[12.5px] text-ink-2 hover:text-ink">
                + 新建
              </button>
              <button onClick={() => setConfirm({ kind: "delete" })} data-action="delete-config" className="ml-auto inline-flex h-9 items-center gap-1 rounded-[4px] px-2 text-[12px] text-ink-3 hover:text-danger">
                <Trash2 size={13} strokeWidth={1.6} /> 删除
              </button>
            </div>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <label htmlFor="config-name" className="text-[11.5px] text-ink-3">
                配置名称
              </label>
              <input
                id="config-name"
                value={active.name}
                onChange={(e) => updateActive((c) => ({ ...c, name: e.target.value.slice(0, 32) }))}
                className="h-9 w-[200px] max-w-full rounded-[4px] border border-line bg-paper px-2 text-[16px] text-ink outline-none focus:border-ink-3 md:text-[12.5px]"
              />
            </div>
          </div>

          <div className="px-4 py-3">
            <div className="flex items-baseline justify-between">
              <h3 className="text-[12.5px] font-medium text-ink">三项能力</h3>
              <span className="font-mono text-[11px] text-ink-3">已验证 {verifiedCount}/3</span>
            </div>
            <div className="mt-2">{capabilityRows}</div>
          </div>

          {(active.appliedAt || appliedPayload) && (
            <div className="px-4 py-3" data-testid="applied-summary">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                <span className="inline-flex items-center gap-1.5 text-[12.5px] text-forest">
                  <KeyRound size={12} strokeWidth={1.8} /> 已应用
                </span>
                <span className="font-mono text-[11.5px] text-ink-2">{active.appliedMasked}</span>
                <span className="text-[11.5px] text-ink-3">
                  {active.providerName} · {completeCount}/3 项能力
                </span>
                {returnTo && (
                  <Link href={returnTo} className="text-[12px] text-forest underline decoration-line-strong underline-offset-4">
                    返回继续创建
                  </Link>
                )}
              </div>
              <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
                {summary.map((s) => (
                  <span key={s.key} className="inline-flex items-center gap-1.5 text-[11.5px] text-ink-2">
                    {s.name} <StatusText status={s.status} />
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="px-4 py-3">
            <Button
              variant="outline"
              onClick={() => setConfirm({ kind: "clear" })}
              data-action="clear-all"
              className="h-11 w-full border-danger/40 text-danger"
            >
              <Trash2 size={13} strokeWidth={1.7} /> 清除全部密钥
            </Button>
          </div>
        </div>
      </details>

      {confirm &&
        mounted &&
        createPortal(
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-ink/25 px-4"
            role="dialog"
            aria-modal="true"
            aria-label={confirm.kind === "delete" ? "删除这组配置" : "清除全部密钥"}
            onClick={() => setConfirm(null)}
          >
            <div className="sheet-enter w-full max-w-[420px] rounded-[8px] border border-line bg-card p-5" onClick={(e) => e.stopPropagation()}>
              <h2 className="text-[17px] text-ink">{confirm.kind === "delete" ? "删除这组配置？" : "清除全部密钥？"}</h2>
              <p className="mt-2 text-[12.5px] leading-[1.75] text-ink-2">
                {confirm.kind === "delete"
                  ? "只移除这一组填写内容；已生成的学习场景、单词和复习记录都不受影响。"
                  : "会同时删除当前标签页与本机浏览器里保存的全部密钥；已生成的场景不会被删。"}
              </p>
              <div className="mt-4 grid grid-cols-2 gap-2">
                <Button variant="outline" data-action="confirm-cancel" onClick={() => setConfirm(null)} autoFocus>
                  取消
                </Button>
                <Button
                  data-action="confirm-ok"
                  onClick={confirm.kind === "delete" ? deleteConfig : clearEverything}
                  className="bg-danger text-paper hover:bg-[#83302a]"
                >
                  {confirm.kind === "delete" ? "删除" : "清除"}
                </Button>
              </div>
            </div>
          </div>,
          document.body,
        )}

      {imageConfirm &&
        mounted &&
        createPortal(
          <div
            className="fixed inset-0 z-[55] flex items-center justify-center bg-ink/30 px-4"
            role="dialog"
            aria-modal="true"
            aria-label="图片测试费用确认"
            onClick={() => setImageConfirm(null)}
          >
            <div className="sheet-enter w-full max-w-[400px] rounded-[8px] border border-line bg-card p-5" onClick={(e) => e.stopPropagation()}>
              <h2 className="text-[16px] text-ink">测试图片生成会真实扣费</h2>
              <p className="mt-2 text-[12.5px] leading-[1.75] text-ink-2">
                会向你的服务商生成 1 张最小测试图（通常不到 0.1 元，具体以服务商价格为准）。确认后才会发请求。
              </p>
              <div className="mt-4 grid grid-cols-2 gap-2">
                <Button variant="outline" onClick={() => setImageConfirm(null)}>
                  先不测
                </Button>
                <Button
                  onClick={() => {
                    const targets = imageConfirm;
                    setImageConfirm(null);
                    void runTest(targets, true);
                  }}
                  className="min-h-11"
                >
                  允许生成测试图
                </Button>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
}
