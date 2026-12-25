import type { NextRequest } from "next/server";

/**
 * 前端 → 词库后端 的透明代理。
 * 浏览器只访问同源 /api/v1/*，真实后端地址由服务端环境变量 WORDBANK_API_BASE 决定，
 * 因此后端端口、内网地址都不会暴露到前端代码里。
 */
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const BASE = (process.env.WORDBANK_API_BASE ?? "http://127.0.0.1:4000").replace(/\/+$/, "");
const TIMEOUT_MS = 8000;
/** AI 生成可能是真实文生图轮询，必须放宽，否则长任务一律被代理掐断 */
const AI_TIMEOUT_MS = 95000;

const FORWARD_HEADERS = ["content-type", "x-admin-token", "x-ai-config"];

function upstreamDown(): Response {
  const dev = process.env.NODE_ENV !== "production";
  return Response.json(
    {
      ok: false,
      retryable: true,
      error: {
        code: "UPSTREAM_UNAVAILABLE",
        message: "词库服务暂时不可用，页面已切换到固定体验内容，稍后可以重新连接。",
        // 开发环境才附带排查线索；生产环境不暴露地址、命令和内部信息
        ...(dev ? { detail: { base: BASE.replace(/\/\/[^/]+/, "//***") } } : {}),
      },
    },
    { status: 503 }
  );
}

async function proxy(req: NextRequest, ctx: { params: Promise<{ path: string[] }> }) {
  const { path } = await ctx.params;
  const url = new URL(`${BASE}/api/v1/${path.join("/")}`);
  req.nextUrl.searchParams.forEach((value, key) => url.searchParams.append(key, value));

  const headers = new Headers();
  for (const name of FORWARD_HEADERS) {
    const v = req.headers.get(name);
    if (v) headers.set(name, v);
  }

  const method = req.method.toUpperCase();
  const body = method === "GET" || method === "HEAD" ? undefined : await req.text();
  const timeoutMs = path[0] === "ai" ? AI_TIMEOUT_MS : TIMEOUT_MS;

  try {
    const upstream = await fetch(url, {
      method,
      headers,
      body,
      cache: "no-store",
      signal: AbortSignal.timeout(timeoutMs),
    });
    const text = await upstream.text();
    return new Response(text, {
      status: upstream.status,
      headers: {
        "content-type": upstream.headers.get("content-type") ?? "application/json; charset=utf-8",
        "cache-control": "no-store",
      },
    });
  } catch (err) {
    console.error("[wordbank-proxy]", method, url.pathname, err instanceof Error ? err.message : err);
    return upstreamDown();
  }
}

export const GET = proxy;
export const POST = proxy;
export const PUT = proxy;
export const PATCH = proxy;
export const DELETE = proxy;
