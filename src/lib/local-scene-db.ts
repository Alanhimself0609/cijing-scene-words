"use client";

/**
 * 用户自费生成场景的浏览器本地持久化（IndexedDB）。
 * 线上服务端是只读快照 + /tmp 临时目录，实例重启就会清空生成物；
 * 这里把场景元数据和两张图（压缩成 WebP data URL）存在浏览器里，
 * 即使服务端重启、/tmp 被清空，用户自己生成的场景和图片依然能打开、学习、导出海报。
 */

import { assetUrl, type AiScene } from "@/lib/scene-ai-api";

const DB_NAME = "cijing-local-scenes";
const STORE = "scenes";
const VERSION = 1;

export type LocalScene = {
  sceneId: string;
  savedAt: number;
  scene: AiScene;
  /** 全景图与图集的本地副本（WebP data URL），服务器图片被清空时用它们兜底 */
  panoramaDataUrl: string | null;
  /** 第 1 张图集的本地副本（老场景只有这一张） */
  atlasDataUrl: string | null;
  /** 全部图集的本地副本（新场景是 3–5 张 2×2；老场景可能没有这个字段） */
  atlasDataUrls?: (string | null)[];
};

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE)) db.createObjectStore(STORE, { keyPath: "sceneId" });
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error ?? new Error("IndexedDB 打开失败"));
  });
}

async function tx<T>(mode: IDBTransactionMode, run: (store: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  const db = await openDb();
  return new Promise<T>((resolve, reject) => {
    const t = db.transaction(STORE, mode);
    const request = run(t.objectStore(STORE));
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error("IndexedDB 读写失败"));
    t.oncomplete = () => db.close();
  });
}

/** 把线上图片转成压缩后的 WebP data URL；失败就返回 null（不影响主流程） */
async function toDataUrl(src: string, maxWidth: number): Promise<string | null> {
  try {
    const res = await fetch(src, { cache: "force-cache" });
    if (!res.ok) return null;
    const blob = await res.blob();
    if (!/^image\//.test(blob.type)) return null;
    const bitmap = await createImageBitmap(blob);
    const scale = Math.min(1, maxWidth / bitmap.width);
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;
    ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    bitmap.close?.();
    return canvas.toDataURL("image/webp", 0.8);
  } catch {
    return null;
  }
}

/** 生成完成或打开场景时调用：把场景与全部图集写进浏览器 */
export async function saveLocalScene(scene: AiScene): Promise<LocalScene> {
  const panoramaDataUrl = await toDataUrl(assetUrl(scene.panoramaAsset), 1600);
  const assets = scene.atlasAssets?.length ? scene.atlasAssets : [scene.atlasAsset];
  const atlasDataUrls = await Promise.all(assets.map((a) => toDataUrl(assetUrl(a), 1600)));
  const atlasDataUrl = atlasDataUrls[0] ?? null;
  const record: LocalScene = { sceneId: scene.sceneId, savedAt: Date.now(), scene, panoramaDataUrl, atlasDataUrl, atlasDataUrls };
  await tx("readwrite", (store) => store.put(record));
  return record;
}

export async function listLocalScenes(): Promise<LocalScene[]> {
  try {
    const rows = await tx<LocalScene[]>("readonly", (store) => store.getAll() as IDBRequest<LocalScene[]>);
    return rows.sort((a, b) => b.savedAt - a.savedAt);
  } catch {
    return [];
  }
}

export async function getLocalScene(sceneId: string): Promise<LocalScene | null> {
  try {
    const row = await tx<LocalScene | undefined>("readonly", (store) => store.get(sceneId) as IDBRequest<LocalScene | undefined>);
    return row ?? null;
  } catch {
    return null;
  }
}

export async function removeLocalScene(sceneId: string): Promise<void> {
  await tx("readwrite", (store) => store.delete(sceneId) as unknown as IDBRequest<undefined>);
}

/** 场景图地址：本地副本优先（服务端重启后依然能显示），没有本地副本才回线上 */
export function sceneImages(
  local: LocalScene | null,
  scene: AiScene,
): { panorama: string; atlas: string; atlases: string[]; localBacked: boolean } {
  const assets = scene.atlasAssets?.length ? scene.atlasAssets : [scene.atlasAsset];
  const remote = assets.map((a) => assetUrl(a));
  // 老记录只有单张 atlasDataUrl，也要当成「第 1 张」用
  const localSheets = local?.atlasDataUrls?.filter((u): u is string => Boolean(u)) ?? [];
  const atlases = localSheets.length ? localSheets : remote;
  const panorama = local?.panoramaDataUrl ?? assetUrl(scene.panoramaAsset);
  const atlas = local?.atlasDataUrl ?? atlases[0] ?? "";
  return {
    panorama,
    atlas,
    atlases,
    localBacked: Boolean(local?.panoramaDataUrl && atlases.length),
  };
}

/** 导出场景包：单文件 JSON，含元数据与两张图，用于换设备迁移 */
export function exportScenePackage(scenes: LocalScene[]): string {
  return JSON.stringify(
    {
      format: "cijing-scene-package",
      version: 1,
      exportedAt: new Date().toISOString(),
      scenes: scenes.map((s) => ({
        sceneId: s.sceneId,
        savedAt: s.savedAt,
        scene: s.scene,
        panoramaDataUrl: s.panoramaDataUrl,
        atlasDataUrl: s.atlasDataUrl,
        atlasDataUrls: s.atlasDataUrls ?? (s.atlasDataUrl ? [s.atlasDataUrl] : []),
      })),
    },
    null,
    2,
  );
}

/** 导入场景包：按 sceneId 合并（同 ID 以导入的为准） */
export async function importScenePackage(raw: string): Promise<{ imported: number; skipped: number }> {
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    throw new Error("不是合法的 JSON 文件");
  }
  const root = parsed as { format?: string; scenes?: unknown };
  if (root.format !== "cijing-scene-package" || !Array.isArray(root.scenes)) {
    throw new Error("这不是词境的场景包文件");
  }
  let imported = 0;
  let skipped = 0;
  for (const item of root.scenes) {
    const row = item as Partial<LocalScene>;
    const sceneId = row?.sceneId;
    const scene = row?.scene;
    if (typeof sceneId !== "string" || !scene) {
      skipped += 1;
      continue;
    }
    const savedAt = typeof row.savedAt === "number" ? row.savedAt : Date.now();
    const panoramaDataUrl = typeof row.panoramaDataUrl === "string" ? row.panoramaDataUrl : null;
    const atlasDataUrl = typeof row.atlasDataUrl === "string" ? row.atlasDataUrl : null;
    const atlasDataUrls = Array.isArray(row.atlasDataUrls)
      ? row.atlasDataUrls.map((u) => (typeof u === "string" ? u : null))
      : atlasDataUrl
        ? [atlasDataUrl]
        : [];
    await tx("readwrite", (store) =>
      store.put({ sceneId, savedAt, scene, panoramaDataUrl, atlasDataUrl, atlasDataUrls } satisfies LocalScene) as unknown as IDBRequest<IDBValidKey>,
    );
    imported += 1;
  }
  return { imported, skipped };
}

/** 触发浏览器下载 */
export function downloadText(filename: string, text: string) {
  const blob = new Blob([text], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
