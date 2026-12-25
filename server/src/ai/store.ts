import { promises as fs } from "node:fs";
import path from "node:path";
import { randomUUID } from "node:crypto";

/** 生成产物落盘目录：可被 .gitignore 忽略、重启后仍在（不写进 Git） */
const BASE = path.resolve(process.cwd(), process.env.AI_DATA_DIR || ".data/ai");

export const DIRS = {
  base: BASE,
  drafts: path.join(BASE, "drafts"),
  jobs: path.join(BASE, "jobs"),
  scenes: path.join(BASE, "scenes"),
  assets: path.join(BASE, "assets"),
};

export async function ensureDirs() {
  await Promise.all(Object.values(DIRS).map((dir) => fs.mkdir(dir, { recursive: true })));
}

export function newId(prefix: "d" | "j" | "s") {
  return `${prefix}_${randomUUID().replace(/-/g, "").slice(0, 12)}`;
}

export async function readJsonFile<T>(file: string): Promise<T | null> {
  try {
    const raw = await fs.readFile(file, "utf8");
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

export async function writeJsonFile(file: string, data: unknown) {
  await fs.mkdir(path.dirname(file), { recursive: true });
  const tmp = `${file}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(data, null, 2), "utf8");
  await fs.rename(tmp, file);
}

export const draftFile = (id: string) => path.join(DIRS.drafts, `${id}.json`);
export const jobFile = (id: string) => path.join(DIRS.jobs, `${id}.json`);
export const sceneFile = (id: string) => path.join(DIRS.scenes, `${id}.json`);

export const readDraft = <T>(id: string) => readJsonFile<T>(draftFile(id));
export const writeDraft = (id: string, data: unknown) => writeJsonFile(draftFile(id), data);
export const readJob = <T>(id: string) => readJsonFile<T>(jobFile(id));
export const writeJob = (id: string, data: unknown) => writeJsonFile(jobFile(id), data);
export const readScene = <T>(id: string) => readJsonFile<T>(sceneFile(id));
export const writeScene = (id: string, data: unknown) => writeJsonFile(sceneFile(id), data);

/** 只允许字母数字下划线与点，杜绝路径穿越 */
export function isSafeAssetName(name: string) {
  return /^[A-Za-z0-9._-]+$/.test(name) && !name.startsWith(".");
}

export async function saveAsset(name: string, data: string | Buffer) {
  if (!isSafeAssetName(name)) throw new Error("非法素材文件名");
  await fs.mkdir(DIRS.assets, { recursive: true });
  await fs.writeFile(path.join(DIRS.assets, name), data);
  return name;
}

export async function listJsonFiles<T>(dir: string): Promise<T[]> {
  let names: string[] = [];
  try {
    names = await fs.readdir(dir);
  } catch {
    return [];
  }
  const rows: Array<T | null> = await Promise.all(
    names
      .filter((n) => n.endsWith(".json") && !n.startsWith("."))
      .map((n) => readJsonFile<T>(path.join(dir, n))),
  );
  return rows.filter((r): r is T => r !== null);
}

/** 生成一个确定性的数字种子（同一 draft + 版本在任意进程重跑都一致） */
export function seedFrom(text: string): number {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
