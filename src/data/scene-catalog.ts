import { STYLES, type Rect, type StyleSlug } from "@/data/scene";
import { assetUrl, type AiScene } from "@/lib/scene-ai-api";

/**
 * 场景目录形状：学习页、场景库、海报墙共用。
 * 注意：这里不再有任何预置/示例场景——站内场景全部由用户自己的 AI 接口生成，
 * 空态必须是真的空，不能用假卡片冒充「已有场景」。
 */

export type GenerationStatus = "ready" | "not_generated";

export type SceneEntry = {
  sceneId: string;
  sceneName: string;
  sceneNameEn: string;
  styleId: StyleSlug;
  createdAt: string;
  coverImage: string;
  coverIsPreview: boolean;
  panoramaImage: string | null;
  wordAtlas: string | null;
  /** 全部图集（新场景 3–5 张 2×2；老场景没有这个字段时只有 wordAtlas 一张） */
  wordAtlases?: string[];
  /** 每张图集的格子布局；老场景按 4×3 = 12 格处理 */
  atlasGrid?: { cols: number; rows: number; perSheet: number };
  words: string[];
  hotspots: { wordId: string; rect: Rect }[];
  generationStatus: GenerationStatus;
  origin: "experience" | "user";
  description: string;
  spec: string;
  goals: string[];
};

/** 空目录：没有预置体验场景 */
export const SCENE_CATALOG: SceneEntry[] = [];

export function getScene(sceneId: string): SceneEntry | undefined {
  return SCENE_CATALOG.find((s) => s.sceneId === sceneId);
}

export function isReadyScene(sceneId: string): boolean {
  const scene = getScene(sceneId);
  return !!scene && scene.generationStatus === "ready";
}

/** 该场景的词表：预置场景已清空，用户场景由 AI 接口返回 */
export function getSceneWords(): never[] {
  return [];
}

export function styleOf(slug: string) {
  return STYLES.find((s) => s.slug === slug) ?? STYLES[0];
}

/** AI 场景 → 学习页目录结构（图片地址可换成浏览器本地副本） */
export function aiSceneToEntry(
  ai: AiScene,
  images?: { panorama: string; atlas: string; atlases?: string[] },
): SceneEntry {
  const atlas = images?.atlas ?? assetUrl(ai.atlasAsset);
  const atlases = images?.atlases ?? (ai.atlasAssets?.length ? ai.atlasAssets.map((a) => assetUrl(a)) : [atlas]);
  return {
    sceneId: ai.sceneId,
    sceneName: ai.sceneName,
    sceneNameEn: ai.sceneNameEn,
    styleId: ai.styleSlug,
    createdAt: ai.createdAt.slice(0, 10),
    coverImage: images?.panorama ?? assetUrl(ai.panoramaAsset),
    coverIsPreview: false,
    panoramaImage: images?.panorama ?? assetUrl(ai.panoramaAsset),
    wordAtlas: atlas,
    wordAtlases: atlases,
    atlasGrid: ai.atlasGrid,
    words: ai.words.map((w) => w.wordId),
    hotspots: ai.words.map((w) => ({ wordId: w.wordId, rect: w.hotspot })),
    generationStatus: "ready",
    origin: "user",
    description: ai.description,
    spec: `${ai.sceneName} · ${ai.spec.mood}`,
    goals: ai.goals,
  };
}
