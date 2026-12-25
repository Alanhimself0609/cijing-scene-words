"use client";

/**
 * 场景生成前端客户端（阶段四）。
 * 只访问同源 /api/v1/ai/*（由 server 代理转发到 4000 端口），浏览器里不出现后端地址。
 * 失败统一抛 SceneAiError：code 来自服务端，message 直接展示给用户。
 */

import type { StyleSlug } from "@/data/scene";
import { appliedRuntime, encodeAiConfig, type Capability } from "@/lib/byok-session";

export type AiSceneSpec = {
  titleZh: string;
  setting: string;
  timeOfDay: "morning" | "afternoon" | "evening" | "night";
  mood: string;
  domain: string;
  props: string[];
  difficulty: string;
  relatedClues: string[];
  /** 模型从描述里提炼的主题标签；旧草案可能没有这个字段 */
  tags?: string[];
  /** 模型按场景丰富度决定的词数（10–20）；旧草案可能没有这个字段 */
  wordCount?: number;
};

export type AiWord = {
  wordId: string;
  index: number;
  lemma: string;
  pos: string;
  phoneticUk: string | null;
  phoneticUs: string | null;
  examTags: string[];
  life: { zh: string; en: string | null };
  exam: { zh: string; en: string | null } | null;
  bridge: string | null;
  collocations?: { en: string; zh: string }[];
  exampleLife?: string | null;
  exampleExam?: string | null;
  imageHint: string;
  locked: boolean;
};

export type AiDraft = {
  id: string;
  createdAt: string;
  updatedAt: string;
  description: string;
  goals: string[];
  styleSlug: StyleSlug;
  sceneSlug: string;
  sceneNameZh: string;
  sceneNameEn: string;
  spec: AiSceneSpec;
  words: AiWord[];
  provider: { mode: "live"; textProvider: string; label: string; degraded: boolean };
  notices: string[];
  swapCount: number;
  lockCount: number;
  redoCount: number;
  jobId?: string;
};

export type StageKey = "understand" | "words" | "enrich" | "panorama" | "atlas" | "hotspots" | "audio" | "finalize";

export type StageState = "pending" | "running" | "passed" | "degraded" | "failed" | "skipped";

export type AiStage = {
  key: StageKey;
  label: string;
  state: StageState;
  message?: string;
};

export type AiJob = {
  id: string;
  draftId: string;
  status: "queued" | "running" | "ready" | "failed";
  stages: AiStage[];
  attempts: number;
  degraded: boolean;
  sceneId?: string;
  error?: { code: string; message: string };
  createdAt: string;
  updatedAt: string;
  provider: { mode: "live" | "unconfigured"; text: string; image: string; vision: string; label: string };
};

export type AiSceneWord = AiWord & { hotspot: { x: number; y: number; w: number; h: number } };

export type AiScene = {
  sceneId: string;
  draftId: string;
  sceneName: string;
  sceneNameEn: string;
  styleSlug: StyleSlug;
  createdAt: string;
  description: string;
  goals: string[];
  spec: AiSceneSpec;
  words: AiSceneWord[];
  panoramaAsset: string;
  /** 第 1 张图集；老场景只有这一张 */
  atlasAsset: string;
  /** 本次全部 2×2 图集（新场景才有） */
  atlasAssets?: string[];
  /** 每张图集的格子布局（新场景固定 2×2） */
  atlasGrid?: { cols: number; rows: number; perSheet: number };
  panoramaSize: { width: number; height: number };
  audioProvider: "none" | "live";
  degraded: boolean;
  quality: { hotspotCount: number; visionCount: number; visionLowCount?: number; ruleCount: number; warnings: string[] };
  provider: AiJob["provider"];
};

export type AiStatus = {
  mode: "live" | "unconfigured";
  label: string;
  byokSupported: true;
  byokActive: boolean;
  serverDefaults: { text: boolean; image: boolean; vision: boolean };
  capabilities: {
    text: { configured: boolean; provider: string; model: string | null };
    image: { configured: boolean; provider: string; model: string | null };
    vision: { configured: boolean; provider: string; model: string | null };
  };
  notes: string[];
};

export type UnderstandResult =
  | { status: "ok"; draft: AiDraft; notices: string[] }
  | {
      status: "need_clarify";
      message: string;
      sceneOptions: { slug: string; nameZh: string; nameEn: string; description: string | null; groupNameZh: string }[];
    };

export class SceneAiError extends Error {
  code: string;
  constructor(code: string, message: string) {
    super(message);
    this.code = code;
  }
}

/** 生成素材的浏览器取图地址：Next 里做二进制透传，不暴露后端端口 */
export function assetUrl(asset: string) {
  return `/api/ai-assets/${asset.split("/").map(encodeURIComponent).join("/")}`;
}

async function call<T>(path: string, init?: RequestInit): Promise<T> {
  // BYOK：把当前已应用的接口配置编码进请求头（不放 URL query、不落盘）
  const headers: Record<string, string> = { "content-type": "application/json", ...((init?.headers as Record<string, string>) ?? {}) };
  const runtime = appliedRuntime();
  if (runtime) {
    try {
      headers["x-ai-config"] = encodeAiConfig(runtime);
    } catch {}
  }
  let res: Response;
  try {
    res = await fetch(path, { ...init, cache: "no-store", headers });
  } catch {
    throw new SceneAiError("NETWORK", "场景服务暂时连不上，请稍后再试（没有扣费，任务也没有创建）。");
  }
  const payload = (await res.json().catch(() => null)) as
    | { ok: true; data: T }
    | { ok: false; error: { code: string; message: string } }
    | null;
  if (!payload || !payload.ok) {
    // 网关超时（502/504）通常没有 JSON body，别把裸状态码直接甩给用户
    const fallback =
      res.status === 502 || res.status === 504
        ? `服务商响应超时（HTTP ${res.status}）：模型生成较慢或当前接口节点不可达，请稍后重试或切换更快的模型`
        : `请求失败（HTTP ${res.status}）`;
    throw new SceneAiError(payload?.error?.code ?? "UNKNOWN", payload?.error?.message ?? fallback);
  }
  return payload.data;
}

const post = (path: string, body?: unknown) =>
  call<unknown>(path, { method: "POST", body: JSON.stringify(body ?? {}) });

export function aiStatus() {
  return call<AiStatus>("/api/v1/ai/status");
}

export type AiTestResult = {
  capability: Capability;
  status: "passed" | "need_confirm";
  message: string;
  sample: string | null;
  latencyMs: number;
};

/** 真实连接测试：后端用和正式生成同一套请求代码，返回中文诊断 */
export function testAiConnection(input: {
  capability: Capability;
  protocol: string;
  baseUrl: string;
  apiKey: string;
  model: string;
  confirmImageCharge?: boolean;
}) {
  return call<AiTestResult>("/api/v1/ai/test", { method: "POST", body: JSON.stringify(input) });
}

export function understandScene(input: {
  description: string;
  goals: string[];
  styleSlug: string;
  interests?: string[];
  forcedSceneSlug?: string;
}) {
  return call<UnderstandResult>("/api/v1/ai/scene/understand", {
    method: "POST",
    body: JSON.stringify(input),
  });
}

export function getAiDraft(id: string) {
  return call<AiDraft>(`/api/v1/ai/scene/drafts/${encodeURIComponent(id)}`);
}

export function listReplacements(id: string, wordId: string) {
  return call<{ items: AiWord[]; note?: string }>(
    `/api/v1/ai/scene/drafts/${encodeURIComponent(id)}/replacements`,
    { method: "POST", body: JSON.stringify({ wordId }) },
  );
}

export function swapWord(id: string, wordId: string, candidateWordId: string) {
  return call<AiDraft>(`/api/v1/ai/scene/drafts/${encodeURIComponent(id)}/swap`, {
    method: "POST",
    body: JSON.stringify({ wordId, candidateWordId }),
  });
}

export function lockWord(id: string, wordId: string) {
  return call<AiDraft>(`/api/v1/ai/scene/drafts/${encodeURIComponent(id)}/lock`, {
    method: "POST",
    body: JSON.stringify({ wordId }),
  });
}

export function setDraftStyle(id: string, styleSlug: string) {
  return call<AiDraft>(`/api/v1/ai/scene/drafts/${encodeURIComponent(id)}/style`, {
    method: "POST",
    body: JSON.stringify({ styleSlug }),
  });
}

export function rerollWords(id: string) {
  return call<AiDraft>(`/api/v1/ai/scene/drafts/${encodeURIComponent(id)}/reroll`, {
    method: "POST",
    body: JSON.stringify({}),
  });
}

export function createJob(draftId: string) {
  return call<{ job: AiJob; created: boolean }>("/api/v1/ai/scene/jobs", {
    method: "POST",
    body: JSON.stringify({ draftId }),
  });
}

export function getJob(jobId: string) {
  return call<AiJob>(`/api/v1/ai/scene/jobs/${encodeURIComponent(jobId)}`);
}

export function retryJob(jobId: string) {
  return call<AiJob>(`/api/v1/ai/scene/jobs/${encodeURIComponent(jobId)}/retry`, {
    method: "POST",
    body: JSON.stringify({}),
  });
}

export function listAiScenes() {
  return call<{ items: AiScene[] }>("/api/v1/ai/scenes");
}

export function getAiScene(sceneId: string) {
  return call<AiScene>(`/api/v1/ai/scenes/${encodeURIComponent(sceneId)}`);
}

export { post as aiPost };
