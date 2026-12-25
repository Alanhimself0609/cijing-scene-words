import type { NextRequest } from "next/server";

/**
 * 生成素材的二进制透传：
 * 浏览器访问同源 /api/ai-assets/<文件名>，服务端再去 4000 的 /api/v1/ai/assets/<文件名> 取原图。
 * 只透传图片字节与 content-type，不暴露后端地址；出错返回 404 而不是把后端的错误页当图片塞进 <img>。
 */
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const BASE = (process.env.WORDBANK_API_BASE ?? "http://127.0.0.1:4000").replace(/\/+$/, "");

export async function GET(_req: NextRequest, ctx: { params: Promise<{ path: string[] }> }) {
  const { path } = await ctx.params;
  const name = path.join("/");
  if (!/^[A-Za-z0-9._-]+\.(svg|png|jpg|jpeg|webp)$/i.test(name)) {
    return new Response("不支持的素材名", { status: 400 });
  }
  try {
    const upstream = await fetch(`${BASE}/api/v1/ai/assets/${name}`, {
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });
    if (!upstream.ok) return new Response("素材不存在", { status: 404 });
    const buf = await upstream.arrayBuffer();
    return new Response(buf, {
      status: 200,
      headers: {
        "content-type": upstream.headers.get("content-type") ?? "image/svg+xml",
        "cache-control": "private, max-age=3600",
      },
    });
  } catch {
    return new Response("素材服务暂时不可用", { status: 503 });
  }
}
