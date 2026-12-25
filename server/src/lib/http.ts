import type { Response } from "express";

export type ApiErrorCode =
  | "INVALID_INPUT"
  | "NOT_FOUND"
  | "DB_UNAVAILABLE"
  | "ADMIN_DISABLED"
  | "UNAUTHORIZED"
  | "INTERNAL";

export function ok<T>(res: Response, data: T, status = 200) {
  return res.status(status).json({ ok: true, data });
}

/**
 * 生产环境不回传内部细节（数据库地址、驱动报错、堆栈），只给可读提示。
 */
const isProd = process.env.NODE_ENV === "production";

export function fail(res: Response, code: ApiErrorCode, message: string, status: number, detail?: unknown) {
  const error = isProd || detail === undefined ? { code, message } : { code, message, detail };
  return res.status(status).json({ ok: false, error });
}

/**
 * 数据库不可用时的统一提示。用于「数据库未连接时错误提示明确」这条验收。
 */
export function dbUnavailable(res: Response, err: unknown) {
  const hint = isProd
    ? "词库数据库暂时不可用，稍后可以重新连接。"
    : "词库数据库未连接。请检查 server/.env 的 DATABASE_URL，并确认本机 PostgreSQL 已启动（brew services start postgresql@16）。";
  const detail = isProd ? undefined : { reason: err instanceof Error ? err.message.split("\n")[0] : String(err) };
  return fail(res, "DB_UNAVAILABLE", hint, 503, detail);
}

export function parsePage(query: Record<string, unknown>) {
  const take = Math.min(Math.max(Number(query.limit ?? query.take ?? 20) || 20, 1), 100);
  const page = Math.max(Number(query.page ?? 1) || 1, 1);
  return { take, skip: (page - 1) * take, page };
}

export function splitCsv(value: unknown): string[] {
  if (typeof value !== "string" || !value.trim()) return [];
  return value
    .split(",")
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean);
}
