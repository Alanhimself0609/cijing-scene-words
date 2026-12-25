import { createWriteStream } from "node:fs";
import { mkdir, stat, rename } from "node:fs/promises";
import path from "node:path";
import { Readable } from "node:stream";
import { pipeline } from "node:stream/promises";
import { fileURLToPath } from "node:url";
import { env } from "../src/env.js";

/**
 * 下载两个开源数据源到 server/.data/wordbank-src（不入仓库）。
 * 幂等：目标文件已存在且大小合理时跳过。
 */
const here = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.resolve(here, "..", env.DATA_DIR);

const FILES = [
  {
    name: "ecdict.csv",
    url: "https://raw.githubusercontent.com/skywind3000/ECDICT/master/ecdict.csv",
    minBytes: 60_000_000,
  },
  {
    name: "oewn.xml.gz",
    url: "https://en-word.net/static/english-wordnet-2024.xml.gz",
    minBytes: 10_000_000,
  },
];

await mkdir(dataDir, { recursive: true });

for (const f of FILES) {
  const target = path.join(dataDir, f.name);
  const exists = await stat(target).then((s) => s.size > f.minBytes).catch(() => false);
  if (exists) {
    console.log(`[下载] 已存在，跳过：${f.name}`);
    continue;
  }
  console.log(`[下载] ${f.url}`);
  const res = await fetch(f.url, { redirect: "follow" });
  if (!res.ok || !res.body) throw new Error(`下载失败 ${f.url} -> HTTP ${res.status}`);
  const tmp = `${target}.part`;
  await pipeline(Readable.fromWeb(res.body as never), createWriteStream(tmp));
  await rename(tmp, target);
  const size = (await stat(target)).size;
  console.log(`[下载] 完成：${f.name} ${(size / 1e6).toFixed(1)} MB`);
}

console.log(`[下载] 数据目录：${dataDir}`);
