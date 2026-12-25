export type StyleSlug = "oxford-line" | "hunt-ink" | "clay-diorama" | "warm-pixel";

export const STYLE_SLUGS: StyleSlug[] = ["oxford-line", "hunt-ink", "clay-diorama", "warm-pixel"];

export type Difficulty = "cet4" | "cet6" | "kaoyan" | "ielts";

export type ProviderMode = "live" | "unconfigured";

export type ProviderMeta = {
  id: string;
  /** live：真实模型（本产品不再提供演示适配器） */
  mode: "live";
  label: string;
  degraded: boolean;
};

export type Rect = { x: number; y: number; w: number; h: number };

export type SceneSpec = {
  titleZh: string;
  setting: string;
  timeOfDay: "morning" | "afternoon" | "evening" | "night";
  mood: string;
  domain: string;
  props: string[];
  difficulty: Difficulty;
  relatedClues: string[];
  /** 模型从描述里提炼的 3–5 个短主题标签；旧草案没有这个字段也能正常读取 */
  tags?: string[];
  /** 模型按场景丰富度自主决定的词数（10–20）；旧草案没有这个字段也能正常读取 */
  wordCount?: number;
};

export type SceneHint = {
  slug: string;
  nameZh: string;
  nameEn: string;
  keywords: string[];
  description: string | null;
  groupNameZh: string;
};

export type UnderstandInput = {
  description: string;
  goals: string[];
  difficulty: Difficulty;
  scenes: SceneHint[];
  /** 顺手勾的兴趣标签：只做弱信号，权重低于正文描述 */
  interests?: string[];
  forcedSceneSlug?: string;
};

export type UnderstandResult = {
  spec: SceneSpec;
  /** 适配器自选的场景 slug（真实模型模式下通常为空，由管线按 domain/props 匹配） */
  sceneSlug?: string;
};

export type WordSense = {
  zh: string;
  en: string | null;
};

export type AiWord = {
  wordId: string;
  index: number;
  lemma: string;
  pos: string;
  phoneticUk: string | null;
  phoneticUs: string | null;
  examTags: string[];
  life: WordSense;
  /** 考试义；真实词库只有单一义项时为 null，不编造 */
  exam: WordSense | null;
  bridge: string | null;
  collocations?: { en: string; zh: string }[];
  exampleLife?: string | null;
  exampleExam?: string | null;
  imageHint: string;
  locked: boolean;
};

export type AiDraft = {
  id: string;
  createdAt: string;
  updatedAt: string;
  description: string;
  goals: string[];
  styleSlug: StyleSlug;
  sceneSlug: string;
  sceneNameZh: string;
  sceneNameEn: string;
  spec: SceneSpec;
  words: AiWord[];
  provider: {
    mode: "live";
    textProvider: string;
    label: string;
    degraded: boolean;
  };
  notices: string[];
  swapCount: number;
  lockCount: number;
  /** 整份「重新推荐未锁定」的次数 */
  redoCount: number;
  jobId?: string;
};

export type StageKey = "understand" | "words" | "enrich" | "panorama" | "atlas" | "hotspots" | "audio" | "finalize";

export type StageState = "pending" | "running" | "passed" | "degraded" | "failed" | "skipped";

export type AiStage = {
  key: StageKey;
  label: string;
  state: StageState;
  message?: string;
  startedAt?: string;
  endedAt?: string;
};

export type AiJob = {
  id: string;
  draftId: string;
  status: "queued" | "running" | "ready" | "failed";
  stages: AiStage[];
  attempts: number;
  degraded: boolean;
  sceneId?: string;
  error?: { code: string; message: string };
  createdAt: string;
  updatedAt: string;
  provider: {
    mode: "live" | "unconfigured";
    text: string;
    image: string;
    vision: string;
    label: string;
  };
};

export type Hotspot = {
  wordId: string;
  rect: Rect;
  source: "vision" | "rule";
  confidence: number;
};

export type AiScene = {
  sceneId: string;
  draftId: string;
  sceneName: string;
  sceneNameEn: string;
  styleSlug: StyleSlug;
  createdAt: string;
  description: string;
  goals: string[];
  spec: SceneSpec;
  words: (AiWord & { hotspot: Rect })[];
  panoramaAsset: string;
  /** 第 1 张图集：老场景只有这一张，保留字段保证老代码/外部读取不崩 */
  atlasAsset: string;
  /** 本次全部 2×2 图集文件名（新场景才有；老场景为 undefined） */
  atlasAssets?: string[];
  /** 每张图集的格数布局（新场景固定 2×2 = 4 格） */
  atlasGrid?: { cols: number; rows: number; perSheet: number };
  /** 全景真实像素尺寸：学习页按它决定画幅比例，避免热点偏移 */
  panoramaSize: { width: number; height: number };
  audioProvider: "none" | "live";
  degraded: boolean;
  quality: {
    hotspotCount: number;
    /** 精确定位（confidence ≥ 0.55） */
    visionCount: number;
    /** 视觉参考定位（confidence < 0.55），不算规则兜底 */
    visionLowCount?: number;
    /** 真正走均匀网格的数量 */
    ruleCount: number;
    warnings: string[];
  };
  provider: AiJob["provider"];
};

export type AiStatus = {
  mode: ProviderMode;
  label: string;
  /** 是否支持前端 BYOK：把用户自己的 API 配置随请求传进来 */
  byokSupported: true;
  /** 本次请求有没有带上可用的 BYOK 配置 */
  byokActive: boolean;
  /** 服务端 .env 是否配置了自托管默认模型 */
  serverDefaults: { text: boolean; image: boolean; vision: boolean };
  capabilities: {
    text: { configured: boolean; provider: string; model: string | null };
    image: { configured: boolean; provider: string; model: string | null };
    vision: { configured: boolean; provider: string; model: string | null };
  };
  notes: string[];
};

export type ImageRequest = {
  spec: SceneSpec;
  words: AiWord[];
  styleSlug: StyleSlug;
  seed: number;
};

export type ImageResult = {
  /** 仅文件名，前端通过 /api/ai-assets/<asset> 取图 */
  asset: string;
  width: number;
  height: number;
};

export interface TextProvider {
  meta: ProviderMeta;
  understand(input: UnderstandInput): Promise<UnderstandResult>;
  /** 真实模型：补桥接句/搭配/例句；演示适配器不实现 */
  enrich?(input: { spec: SceneSpec; words: AiWord[] }): Promise<Partial<AiWord>[] | null>;
}

export interface ImageProvider {
  meta: ProviderMeta;
  renderPanorama(input: ImageRequest): Promise<ImageResult>;
  renderAtlas(input: ImageRequest): Promise<ImageResult>;
}

export interface VisionProvider {
  meta: ProviderMeta;
  locate(input: { asset: string; words: AiWord[] }): Promise<Hotspot[]>;
}
