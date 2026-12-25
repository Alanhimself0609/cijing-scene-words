import { promises as fs } from "node:fs";
import path from "node:path";
import { timeoutMs } from "./config.js";
import { AiError } from "./errors.js";
import { downloadRemote, guardedFetch } from "./ssrf.js";
import { DIRS, saveAsset } from "./store.js";
import { atlasPrompt, enrichMessages, panoramaPrompt, understandMessages, visionMessages } from "./prompts.js";
const TIMES = ["morning", "afternoon", "evening", "night"];
const DIFFICULTIES = ["cet4", "cet6", "kaoyan", "ielts"];
function extractJson(text) {
    const cleaned = text.trim().replace(/^```(?:json)?/i, "").replace(/```$/, "").trim();
    const objStart = cleaned.indexOf("{");
    const arrStart = cleaned.indexOf("[");
    const start = arrStart >= 0 && (objStart < 0 || arrStart < objStart) ? arrStart : objStart;
    if (start < 0)
        throw new AiError("PROVIDER_FAILED", "文本模型没有返回 JSON", 502, true);
    const endChar = cleaned[start] === "[" ? "]" : "}";
    const end = cleaned.lastIndexOf(endChar);
    if (end <= start)
        throw new AiError("PROVIDER_FAILED", "文本模型返回的 JSON 不完整", 502, true);
    try {
        return JSON.parse(cleaned.slice(start, end + 1));
    }
    catch {
        throw new AiError("PROVIDER_FAILED", "文本模型返回的 JSON 无法解析", 502, true);
    }
}
/** 把服务商的 HTTP 状态码翻译成用户能看懂的中文诊断 */
export function diagnoseHttp(status, label, body) {
    const detail = (body ?? "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim().slice(0, 180);
    const suffix = detail ? `：${detail}` : "";
    if (status === 401 || status === 403) {
        return new AiError("PROVIDER_FAILED", `${label}鉴权失败（HTTP ${status}）：密钥无效或没有该模型的权限${suffix}`, 502, false);
    }
    if (status === 404) {
        return new AiError("PROVIDER_FAILED", `${label}返回 404：模型名不存在，或 Base URL 路径不对${suffix}`, 502, false);
    }
    if (status === 429) {
        return new AiError("PROVIDER_FAILED", `${label}返回 429：余额不足或触发限流，请到服务商控制台确认${suffix}`, 429, true);
    }
    if (status === 402) {
        return new AiError("PROVIDER_FAILED", `${label}返回 402：账户余额不足${suffix}`, 502, false);
    }
    return new AiError("PROVIDER_FAILED", `${label}返回 HTTP ${status}${suffix}`, 502, status >= 500 || status === 408);
}
/**
 * 统一 OpenAI 兼容 chat 请求。
 * 显式接收「当前能力」的 baseUrl / apiKey / model——文本走 text 配置，视觉走 vision 配置，不再误用文本配置。
 */
export async function chatRequest(cfg, messages, label, opts = {}) {
    let res;
    try {
        res = await guardedFetch(`${cfg.baseUrl}/chat/completions`, {
            method: "POST",
            headers: { "content-type": "application/json", authorization: `Bearer ${cfg.apiKey}` },
            body: JSON.stringify({
                model: cfg.model,
                messages,
                temperature: opts.temperature ?? 0,
                ...(opts.maxTokens ? { max_tokens: opts.maxTokens } : {}),
            }),
            signal: AbortSignal.timeout(timeoutMs),
        });
    }
    catch (err) {
        if (err instanceof AiError)
            throw err;
        const timeout = err instanceof Error && /timed out|abort|TimeoutError/i.test(err.message);
        throw new AiError(timeout ? "PROVIDER_TIMEOUT" : "PROVIDER_FAILED", timeout ? `${label}连接超时（${Math.round(timeoutMs / 1000)} 秒）` : `${label}连接失败：${err instanceof Error ? err.message : String(err)}`, timeout ? 504 : 502, true);
    }
    if (!res.ok) {
        const body = await res.text().catch(() => "");
        throw diagnoseHttp(res.status, label, body);
    }
    const data = (await res.json().catch(() => null));
    const content = data?.choices?.[0]?.message?.content;
    if (typeof content !== "string" || !content.trim())
        throw new AiError("PROVIDER_FAILED", `${label}没有返回内容`, 502, true);
    return content;
}
function toSpec(raw, input) {
    if (!raw || typeof raw !== "object")
        throw new AiError("PROVIDER_FAILED", "场景理解结果不是对象", 502, true);
    const o = raw;
    const str = (v, fallback) => (typeof v === "string" && v.trim() ? v.trim() : fallback);
    const propsRaw = Array.isArray(o.props) ? o.props.filter((p) => typeof p === "string" && p.trim().length > 0) : [];
    const props = [...new Set(propsRaw)].slice(0, 10);
    while (props.length < 6)
        props.push(["桌面", "窗边", "地面", "手边工具", "一束光", "墙角"][props.length % 6]);
    const timeOfDay = TIMES.includes(o.timeOfDay) ? o.timeOfDay : "evening";
    const difficulty = DIFFICULTIES.includes(o.difficulty)
        ? o.difficulty
        : input.difficulty;
    return {
        spec: {
            titleZh: str(o.titleZh, input.scenes[0]?.nameZh ?? "我的场景").slice(0, 12),
            setting: str(o.setting, input.scenes[0]?.nameZh ?? "一个熟悉的房间"),
            timeOfDay,
            mood: str(o.mood, "平静、日常").slice(0, 8),
            domain: str(o.domain, "daily-life"),
            props,
            difficulty,
            relatedClues: Array.isArray(o.relatedClues) ? o.relatedClues.filter((x) => typeof x === "string").slice(0, 3) : [],
        },
        sceneSlug: typeof o.sceneSlug === "string" ? o.sceneSlug : undefined,
    };
}
export function createLiveTextProvider(cfg) {
    const meta = {
        id: "openai-compatible",
        mode: "live",
        label: `真实文本模型 · ${cfg.model}`,
        degraded: false,
    };
    return {
        meta,
        async understand(input) {
            const messages = understandMessages(input);
            let content = await chatRequest(cfg, messages, "文本模型");
            try {
                return toSpec(extractJson(content), input);
            }
            catch (err) {
                // 一次修复请求（附失败原因）；仍失败就明确失败，不编造
                const reason = err instanceof Error ? err.message : String(err);
                content = await chatRequest(cfg, [...messages, { role: "assistant", content }, { role: "user", content: `上一次输出不合法（${reason}）。只返回修正后的 JSON，字段与上面要求完全一致。` }], "文本模型（修复）");
                return toSpec(extractJson(content), input);
            }
        },
        async enrich(input) {
            const content = await chatRequest(cfg, enrichMessages(input.spec, input.words), "词义教研模型");
            const parsed = extractJson(content);
            const rows = parsed && Array.isArray(parsed.words) ? parsed.words : null;
            if (!rows)
                throw new AiError("PROVIDER_FAILED", "词义补全没有返回 words 数组", 502, true);
            return rows
                .filter((r) => Boolean(r) && typeof r === "object")
                .map((r) => ({
                lemma: typeof r.lemma === "string" ? r.lemma.toLowerCase() : "",
                bridge: typeof r.bridge === "string" ? r.bridge : undefined,
                collocations: Array.isArray(r.collocations)
                    ? r.collocations
                        .filter((c) => Boolean(c) && typeof c === "object")
                        .map((c) => ({ en: String(c.en ?? ""), zh: String(c.zh ?? "") }))
                        .filter((c) => c.en && c.zh)
                        .slice(0, 2)
                    : undefined,
                exampleLife: typeof r.exampleLife === "string" ? r.exampleLife : undefined,
                exampleExam: typeof r.exampleExam === "string" ? r.exampleExam : undefined,
            }));
        },
    };
}
/* ---------------- 图像：两套协议 ---------------- */
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
function imageSize(protocol, kind) {
    // OpenAI 系只认 1024x1024 / 1536x1024 / 1024x1536；DashScope 用 1536*1024 这类写法
    if (protocol === "openai-images")
        return kind === "panorama" ? "1536x1024" : "1024x1024";
    return kind === "panorama" ? "1536*1024" : "1536*1152";
}
/** 协议 A：OpenAI Images 兼容（火山方舟 Seedream / OpenAI / 硅基流动 / 智谱 / OneAPI 中转） */
async function openaiImages(cfg, prompt, size) {
    let res;
    try {
        res = await guardedFetch(`${cfg.baseUrl}/images/generations`, {
            method: "POST",
            headers: { "content-type": "application/json", authorization: `Bearer ${cfg.apiKey}` },
            body: JSON.stringify({ model: cfg.model, prompt, n: 1, size }),
            signal: AbortSignal.timeout(timeoutMs),
        });
    }
    catch (err) {
        if (err instanceof AiError)
            throw err;
        const timeout = err instanceof Error && /timed out|abort|TimeoutError/i.test(err.message);
        throw new AiError(timeout ? "PROVIDER_TIMEOUT" : "PROVIDER_FAILED", `${timeout ? "图像模型超时" : "图像模型连接失败"}：${err instanceof Error ? err.message : String(err)}`, timeout ? 504 : 502, true);
    }
    const text = await res.text().catch(() => "");
    if (!res.ok)
        throw diagnoseHttp(res.status, "图像模型", text);
    let body;
    try {
        body = JSON.parse(text);
    }
    catch {
        throw new AiError("PROVIDER_FAILED", "图像模型返回的不是 JSON", 502, true);
    }
    const data = body?.data?.[0];
    if (!data) {
        const rejected = /sensitive|risk|inspection|policy/i.test(text);
        throw new AiError(rejected ? "IMAGE_REJECTED" : "PROVIDER_FAILED", `图像模型没有返回图片${rejected ? "（可能触发内容审核）" : ""}`, 502, !rejected);
    }
    if (data.b64_json)
        return { b64: data.b64_json };
    if (data.url)
        return { url: data.url };
    throw new AiError("PROVIDER_FAILED", "图像模型返回里既没有 url 也没有 b64_json", 502, true);
}
/** 协议 B：DashScope 异步文生图（阿里云百炼） */
async function dashscopeImage(cfg, prompt, size, seed) {
    let submit;
    try {
        submit = await guardedFetch(`${cfg.baseUrl}/api/v1/services/aigc/text2image/image-synthesis`, {
            method: "POST",
            headers: {
                "content-type": "application/json",
                authorization: `Bearer ${cfg.apiKey}`,
                "X-DashScope-Async": "enable",
            },
            body: JSON.stringify({ model: cfg.model, input: { prompt }, parameters: { size, n: 1, seed } }),
            signal: AbortSignal.timeout(timeoutMs),
        });
    }
    catch (err) {
        if (err instanceof AiError)
            throw err;
        throw new AiError("PROVIDER_TIMEOUT", `图像模型连接失败：${err instanceof Error ? err.message : String(err)}`, 502, true);
    }
    const bodyText = await submit.text().catch(() => "");
    const submitted = (() => {
        try {
            return JSON.parse(bodyText);
        }
        catch {
            return null;
        }
    })();
    if (!submit.ok || !submitted?.output?.task_id) {
        if (!submit.ok)
            throw diagnoseHttp(submit.status, "图像模型", bodyText);
        const rejected = /data_inspection|sensitive|risk/i.test(`${submitted?.code ?? ""}${submitted?.message ?? ""}`);
        throw new AiError(rejected ? "IMAGE_REJECTED" : "PROVIDER_FAILED", `图像模型未受理：${submitted?.message ?? `HTTP ${submit.status}`}`, 502, !rejected);
    }
    const taskId = submitted.output.task_id;
    const deadline = Date.now() + timeoutMs;
    while (Date.now() < deadline) {
        await sleep(3000);
        const poll = await guardedFetch(`${cfg.baseUrl}/api/v1/tasks/${taskId}`, {
            headers: { authorization: `Bearer ${cfg.apiKey}` },
            signal: AbortSignal.timeout(timeoutMs),
        });
        const body = (await poll.json().catch(() => null));
        const status = body?.output?.task_status;
        if (status === "SUCCEEDED") {
            const url = body?.output?.results?.[0]?.url;
            if (!url)
                throw new AiError("PROVIDER_FAILED", "图像任务成功但没有返回图片地址", 502, true);
            return { url };
        }
        if (status === "FAILED" || status === "CANCELED") {
            throw new AiError("PROVIDER_FAILED", `图像任务失败：${body?.output?.message ?? status}`, 502, false);
        }
    }
    throw new AiError("PROVIDER_TIMEOUT", `图像任务超时（${Math.round(timeoutMs / 1000)} 秒内未完成）`, 504, true);
}
async function renderAndSave(raw, nameBase) {
    if (raw.b64) {
        const buf = Buffer.from(raw.b64, "base64");
        const ext = raw.b64.startsWith("/9j/") ? "jpg" : "png";
        return saveAsset(`${nameBase}.${ext}`, buf);
    }
    if (!raw.url)
        throw new AiError("PROVIDER_FAILED", "图像模型没有返回可用地址", 502, true);
    const res = await downloadRemote(raw.url, timeoutMs);
    if (!res.ok)
        throw new AiError("PROVIDER_FAILED", `下载图片失败 HTTP ${res.status}`, 502, true);
    const type = res.headers.get("content-type") ?? "";
    const ext = /jpeg|jpg/i.test(type) ? "jpg" : /webp/i.test(type) ? "webp" : "png";
    const buf = Buffer.from(await res.arrayBuffer());
    return saveAsset(`${nameBase}.${ext}`, buf);
}
function imageRequest(kind) {
    return async (cfg, prompt, seed) => {
        const size = imageSize(cfg.protocol, kind);
        const raw = cfg.protocol === "dashscope-async"
            ? await dashscopeImage(cfg, prompt, size, seed)
            : await openaiImages(cfg, prompt, size);
        return renderAndSave(raw, `${kind}-${seed}-${Date.now().toString(36)}`);
    };
}
export function createLiveImageProvider(cfg) {
    const meta = {
        id: cfg.protocol,
        mode: "live",
        label: `真实图像模型 · ${cfg.model}`,
        degraded: false,
    };
    const panorama = imageRequest("panorama");
    const atlas = imageRequest("atlas");
    return {
        meta,
        async renderPanorama(input) {
            const asset = await panorama(cfg, panoramaPrompt(input.spec, input.words, input.styleSlug), input.seed);
            return { asset, width: 1536, height: 1024 };
        },
        async renderAtlas(input) {
            const asset = await atlas(cfg, atlasPrompt(input.spec, input.words, input.styleSlug), input.seed);
            return { asset, width: cfg.protocol === "openai-images" ? 1024 : 1536, height: cfg.protocol === "openai-images" ? 1024 : 1152 };
        },
    };
}
/* ---------------- 真实连接测试（/ai/test 复用同一套请求代码） ---------------- */
/** 发一次最小生图请求验证权限。会真实产生一张图的费用，调用前必须由用户显式确认 */
export async function probeImageGeneration(cfg) {
    const prompt = "a single plain white ceramic tile on a light gray background, minimal, no text";
    if (cfg.protocol === "dashscope-async")
        await dashscopeImage(cfg, prompt, "1024*1024", 1);
    else
        await openaiImages(cfg, prompt, "1024x1024");
    return { ok: true };
}
/* ---------------- 视觉定位 ---------------- */
export function createLiveVisionProvider(cfg) {
    const meta = { id: "openai-compatible-vision", mode: "live", label: `真实视觉模型 · ${cfg.model}`, degraded: false };
    return {
        meta,
        async locate(input) {
            const file = path.join(DIRS.assets, input.asset);
            if (!/\.(png|jpg|jpeg|webp)$/i.test(input.asset)) {
                throw new AiError("VISION_UNSUPPORTED", "当前图片不是位图，视觉模型无法定位", 422, false);
            }
            const buf = await fs.readFile(file).catch(() => null);
            if (!buf)
                throw new AiError("PROVIDER_FAILED", "定位用的图片文件不存在", 502, false);
            const mime = /\.jpg$/i.test(input.asset) ? "image/jpeg" : /\.webp$/i.test(input.asset) ? "image/webp" : "image/png";
            const dataUrl = `data:${mime};base64,${buf.toString("base64")}`;
            const messages = visionMessages(input.words);
            const user = messages[messages.length - 1];
            messages[messages.length - 1] = {
                role: "user",
                content: [
                    { type: "image_url", image_url: { url: dataUrl } },
                    { type: "text", text: user.content },
                ],
            };
            // 关键修复：视觉请求显式使用 vision 配置，不再误用文本配置
            const content = await chatRequest(cfg, messages, "视觉模型");
            const rows = extractJson(content);
            if (!Array.isArray(rows))
                throw new AiError("PROVIDER_FAILED", "视觉模型没有返回数组", 502, true);
            const byIndex = new Map();
            for (const row of rows) {
                if (!row || typeof row !== "object")
                    continue;
                const o = row;
                const index = Number(o.index);
                const box = o.box;
                if (!Number.isInteger(index) || !box)
                    continue;
                const conf = Number(o.confidence ?? 0);
                byIndex.set(index, {
                    box: { x: Number(box.x), y: Number(box.y), w: Number(box.w), h: Number(box.h) },
                    confidence: Number.isFinite(conf) ? conf : 0,
                });
            }
            return input.words
                .map((w, i) => {
                const hit = byIndex.get(i + 1);
                if (!hit)
                    return null;
                return { wordId: w.wordId, rect: hit.box, source: "vision", confidence: hit.confidence };
            })
                .filter((h) => Boolean(h));
        },
    };
}
