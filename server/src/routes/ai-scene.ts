import express from "express";
import { AiError, asAiError } from "../ai/errors.js";
import { providerStatus } from "../ai/config.js";
import { probeCapability } from "../ai/probe.js";
import * as pipeline from "../ai/pipeline.js";
import { CAPABILITY_KEYS, parseAiConfigHeader, resolveRuntimeConfig, type AiRuntime, type CapabilityKey } from "../ai/runtime.js";
import { assertSafeUrl } from "../ai/ssrf.js";
import { DIRS } from "../ai/store.js";
import { ok } from "../lib/http.js";

/**
 * 场景生成接口。
 * BYOK：前端把用户自己填的 API 配置放进 x-ai-config 头（UTF-8 Base64），
 * 这里只在本请求的内存里解析使用；没有配置一律返回 AI_NOT_CONFIGURED，绝不伪造结果。
 */
export const aiSceneRouter = express.Router();

aiSceneRouter.use("/ai/assets", express.static(DIRS.assets, { fallthrough: true, maxAge: "1h", dotfiles: "deny" }));

type Handler = (req: express.Request, res: express.Response) => Promise<unknown>;

function handle(fn: Handler) {
  return async (req: express.Request, res: express.Response) => {
    try {
      await fn(req, res);
    } catch (err) {
      const e = err instanceof AiError ? err : asAiError(err);
      res.status(e.status).json({ ok: false, error: { code: e.code, message: e.message } });
    }
  };
}

/** 解析本次请求的运行时配置：请求头优先，未传时回退服务端 .env（自托管部署） */
function runtimeOf(req: express.Request): AiRuntime {
  const headerCfg = parseAiConfigHeader(req.get("x-ai-config"));
  return { cfg: resolveRuntimeConfig(headerCfg), byokActive: Object.keys(headerCfg).length > 0 };
}

aiSceneRouter.get(
  "/ai/status",
  handle(async (req, res) => {
    const rt = runtimeOf(req);
    ok(res, providerStatus(rt.cfg, rt.byokActive));
  }),
);

/** 真实连接测试：text 发最小 chat、vision 发 1×1 图、image 需显式确认才真生图 */
aiSceneRouter.post(
  "/ai/test",
  handle(async (req, res) => {
    const body = req.body as {
      capability?: unknown;
      protocol?: unknown;
      baseUrl?: unknown;
      apiKey?: unknown;
      model?: unknown;
      confirmImageCharge?: unknown;
    };
    const capability = String(body.capability ?? "") as CapabilityKey;
    if (!CAPABILITY_KEYS.includes(capability)) {
      throw new AiError("AI_CONFIG_INVALID", "测试的能力类型不正确", 400, false);
    }
    const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");
    const baseUrl = str(body.baseUrl).replace(/\/+$/, "");
    const apiKey = str(body.apiKey);
    const model = str(body.model);
    const protocol = str(body.protocol) || (capability === "image" ? "openai-images" : "openai-chat");
    const missing = [!baseUrl && "Base URL", !apiKey && "API Key", !model && "模型名"].filter(Boolean);
    if (missing.length) throw new AiError("AI_CONFIG_INVALID", `缺少 ${missing.join("、")}，填完整再测试`, 400, false);
    if (!/^https?:\/\//i.test(baseUrl)) throw new AiError("AI_CONFIG_INVALID", "Base URL 必须以 http(s):// 开头", 400, false);

    // 先做 SSRF 校验，再发任何真实请求
    await assertSafeUrl(baseUrl);

    const started = Date.now();
    const result = await probeCapability(capability, { protocol, baseUrl, apiKey, model }, body.confirmImageCharge === true);
    ok(res, {
      capability,
      status: result.status,
      message: result.message,
      sample: "sample" in result ? result.sample : null,
      latencyMs: Date.now() - started,
    });
  }),
);

aiSceneRouter.post(
  "/ai/scene/understand",
  handle(async (req, res) => {
    const body = req.body as {
      description?: unknown;
      goals?: unknown;
      styleSlug?: unknown;
      sceneSlug?: unknown;
      interests?: unknown;
      forcedSceneSlug?: unknown;
    };
    const out = await pipeline.understandScene(
      {
        description: String(body.description ?? ""),
        goals: Array.isArray(body.goals) ? body.goals.map(String) : [],
        styleSlug: typeof body.styleSlug === "string" ? body.styleSlug : undefined,
        sceneSlug: typeof body.sceneSlug === "string" ? body.sceneSlug : undefined,
        interests: Array.isArray(body.interests) ? body.interests.map(String) : [],
        forcedSceneSlug: typeof body.forcedSceneSlug === "string" ? body.forcedSceneSlug : undefined,
      },
      runtimeOf(req),
    );
    ok(res, out);
  }),
);

aiSceneRouter.get(
  "/ai/scene/drafts/:id",
  handle(async (req, res) => ok(res, await pipeline.getDraft(req.params.id))),
);

aiSceneRouter.post(
  "/ai/scene/drafts/:id/replacements",
  handle(async (req, res) => {
    const wordId = String((req.body as { wordId?: unknown }).wordId ?? "");
    ok(res, await pipeline.listReplacements(req.params.id, wordId));
  }),
);

aiSceneRouter.post(
  "/ai/scene/drafts/:id/swap",
  handle(async (req, res) => {
    const body = req.body as { wordId?: unknown; candidateWordId?: unknown };
    ok(res, await pipeline.swapWord(req.params.id, String(body.wordId ?? ""), String(body.candidateWordId ?? "")));
  }),
);

aiSceneRouter.post(
  "/ai/scene/drafts/:id/lock",
  handle(async (req, res) => {
    const wordId = String((req.body as { wordId?: unknown }).wordId ?? "");
    ok(res, await pipeline.toggleLock(req.params.id, wordId));
  }),
);

aiSceneRouter.post(
  "/ai/scene/drafts/:id/reroll",
  handle(async (req, res) => ok(res, await pipeline.rerollWords(req.params.id))),
);

aiSceneRouter.post(
  "/ai/scene/drafts/:id/style",
  handle(async (req, res) => {
    const styleSlug = String((req.body as { styleSlug?: unknown }).styleSlug ?? "");
    ok(res, await pipeline.updateStyle(req.params.id, styleSlug));
  }),
);

aiSceneRouter.post(
  "/ai/scene/jobs",
  handle(async (req, res) => {
    const draftId = String((req.body as { draftId?: unknown }).draftId ?? "");
    ok(res, await pipeline.createJob(draftId, runtimeOf(req)), 201);
  }),
);

aiSceneRouter.get(
  "/ai/scene/jobs/:id",
  handle(async (req, res) => ok(res, await pipeline.getJob(req.params.id))),
);

aiSceneRouter.post(
  "/ai/scene/jobs/:id/retry",
  handle(async (req, res) => ok(res, await pipeline.retryJob(req.params.id, runtimeOf(req)))),
);

aiSceneRouter.get(
  "/ai/scenes",
  handle(async (_req, res) => ok(res, { items: await pipeline.listScenes() })),
);

aiSceneRouter.get(
  "/ai/scenes/:id",
  handle(async (req, res) => ok(res, await pipeline.getScene(req.params.id))),
);
