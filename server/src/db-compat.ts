/**
 * PostgreSQL / SQLite 双库兼容层（线上单进程部署用）。
 *
 * 主 schema 用 PostgreSQL（开发与正式数据源）；线上免费单进程站点没有 PG，改用
 * prisma/sqlite/schema.prisma 生成的镜像客户端，数据库是导出的只读快照。
 *
 * SQLite 不支持 String[] / Json / enum，镜像 schema 里这些列一律存成 String 文本。
 * 本文件在 Prisma 查询钩子里做「双向翻译」，业务代码的字段名与语义完全不变：
 *   写入：数组/对象 → JSON 文本
 *   读取：JSON 文本 → 数组/对象
 *   查询参数：去掉 SQLite 不认的 mode / nulls，把数组的 hasSome 换成等价的文本包含
 *
 * 只有当 DATABASE_URL 指向 file: 时才启用，开发环境（PG）完全不受影响。
 */

/** 存成 JSON 文本的列（两份 schema 里字段名一致，所以按字段名翻译即可） */
const JSON_FIELDS = new Set([
  "fieldsUsed",
  "posList",
  "keywords",
  "examSlugs",
  "wordIds",
  "relations",
  "examples",
  "other",
  "gaps",
]);

export const sqliteMode = (process.env.DATABASE_URL ?? "").startsWith("file:");

function isPlainObject(v: unknown): v is Record<string, unknown> {
  if (v === null || typeof v !== "object" || Array.isArray(v)) return false;
  const proto = Object.getPrototypeOf(v);
  return proto === Object.prototype || proto === null;
}

function parseJsonText(text: string): unknown {
  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
}

/** 写库前编码：数组与对象按 JSON.stringify 落到 String 列 */
function encodeValue(v: unknown): unknown {
  if (v === null || v === undefined) return v;
  if (typeof v === "string") return v;
  return JSON.stringify(v);
}

/** 查询参数改写：SQLite 的 StringFilter 没有 mode / nulls / hasSome */
function rewriteNode(node: unknown): unknown {
  if (Array.isArray(node)) return node.map(rewriteNode);
  if (!isPlainObject(node)) return node;

  const out: Record<string, unknown> = {};
  const orTerms: unknown[] = [];

  for (const [key, raw] of Object.entries(node)) {
    // mode（大小写敏感开关）与 nulls（空值排序位置）SQLite 都不支持，直接丢弃
    if (key === "mode" || key === "nulls") continue;

    const child = rewriteNode(raw);

    // 数组包含（hasSome）：列里存的是 JSON 数组文本，用「带引号的元素」做包含判断
    if (JSON_FIELDS.has(key) && isPlainObject(child) && Array.isArray(child.hasSome)) {
      for (const item of child.hasSome as unknown[]) {
        orTerms.push({ [key]: { contains: `"${String(item)}"` } });
      }
      continue;
    }

    out[key] = child;
  }

  if (orTerms.length > 0) {
    const prev = out.OR;
    out.OR = Array.isArray(prev) ? [...prev, ...orTerms] : prev ? [prev, ...orTerms] : orTerms;
  }

  return out;
}

/** 读库后解码：JSON 文本还原成数组/对象，字段名保持不变 */
function decodeNode(node: unknown): unknown {
  if (Array.isArray(node)) return node.map(decodeNode);
  if (!isPlainObject(node)) return node;

  const out: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(node)) {
    if (JSON_FIELDS.has(key)) {
      out[key] = typeof value === "string" ? parseJsonText(value) : value;
    } else {
      out[key] = decodeNode(value);
    }
  }
  return out;
}

/** 编码写入的 data（含 upsert 的 create / update 分支） */
function encodeData(node: unknown): unknown {
  if (Array.isArray(node)) return node.map(encodeData);
  if (!isPlainObject(node)) return node;

  const out: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(node)) {
    if (JSON_FIELDS.has(key)) out[key] = encodeValue(value);
    else out[key] = encodeData(value);
  }
  return out;
}

/** Prisma $extends 的 $allOperations 用：改写入参 + 还原结果 */
export function compatArgs(args: unknown): unknown {
  const rewritten = rewriteNode(args) as Record<string, unknown> | unknown;
  // create / update / upsert 的写入值需要编码
  if (isPlainObject(rewritten) && isPlainObject(rewritten.data)) {
    rewritten.data = encodeData(rewritten.data);
  }
  return rewritten;
}

export function compatResult(result: unknown): unknown {
  return decodeNode(result);
}

/**
 * PostgreSQL 专有的查询写法（mode: insensitive / hasSome / orderBy nulls）在
 * SQLite 镜像客户端里没有对应类型，会被 compatArgs 在运行时改写。
 * 这里用一个宽松签名，让同一份源码能同时编译两套 Prisma client 类型。
 */
export function pgOnly<T>(value: unknown): T {
  return value as T;
}

/**
 * 同一列在两套 schema 里类型不同时（PG 是数组/枚举，SQLite 是文本）用它抹平：
 * 运行时值由 compatArgs / compatResult 编解码，类型上返回 never，两边都通得过。
 */
export function anyColumn<T = never>(value: unknown): T {
  return value as T;
}
