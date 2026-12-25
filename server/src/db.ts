import { PrismaClient } from "@prisma/client";
import { compatArgs, compatResult, sqliteMode } from "./db-compat.js";

/**
 * 单例 Prisma Client。数据库连不上时不抛未捕获异常，
 * 由 /health 与各路由统一翻译成明确的中文错误。
 *
 * 线上免费单进程站点没有 PostgreSQL：此时 DATABASE_URL 是 file: 形式的 SQLite
 * 快照，客户端换成 prisma/sqlite/schema.prisma 生成的镜像客户端，并把
 * 数组 / JSON 列的编解码挂到查询钩子上（见 db-compat.ts）。开发环境行为不变。
 */
const base = new PrismaClient({
  log: process.env.NODE_ENV === "production" ? ["warn", "error"] : ["error"],
});

const extended = sqliteMode
  ? base.$extends({
      query: {
        async $allOperations({ args, query }) {
          const result = await query(compatArgs(args) as typeof args);
          return compatResult(result) as typeof result;
        },
      },
    })
  : base;

export const prisma = extended as unknown as PrismaClient;

export async function dbPing(): Promise<boolean> {
  try {
    await prisma.$queryRaw`SELECT 1`;
    return true;
  } catch {
    return false;
  }
}
