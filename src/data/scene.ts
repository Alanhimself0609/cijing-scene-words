import type { Word, Sense, Rect } from "./word-types";

export type StyleSlug = "oxford-line" | "hunt-ink" | "clay-diorama" | "warm-pixel";

export type SceneStyle = {
  slug: StyleSlug;
  no: string;
  nameZh: string;
  nameEn: string;
  /** 四字短签：列表里替代长说明的一行小字 */
  tag: string;
  summary: string;
  detail: string;
  /** 画风示例图：只作风格示意，正式场景由用户自己的模型生成 */
  image: string;
  palette: string[];
};

/**
 * 画风：给真实模型出图用的描述 + 一张示例图 + 调色板。
 * 示例图仅用于说明画风长什么样，不是任何场景的生成结果。
 */
export const STYLES: SceneStyle[] = [
  {
    slug: "oxford-line",
    no: "01",
    nameZh: "牛津清线",
    nameEn: "Oxford Line",
    tag: "复古图鉴",
    summary: "钢笔勾线，淡水彩平涂",
    detail: "像 1950 年代印刷的图解百科，适合想要「教材感」的日常场景。",
    image: "/images/styles/oxford-line.jpg",
    palette: ["#F4EFE3", "#2A2620", "#B4552D", "#355E73"],
  },
  {
    slug: "hunt-ink",
    no: "02",
    nameZh: "寻物墨稿",
    nameEn: "Hunt Ink",
    tag: "黑白找物",
    summary: "黑白线稿，只留一点朱红",
    detail: "物件藏在排线里，画面越看越有东西，适合「找一找」式的复习。",
    image: "/images/styles/hunt-ink.jpg",
    palette: ["#F7F4EC", "#1A1A1A", "#C0392B", "#D08A2C"],
  },
  {
    slug: "clay-diorama",
    no: "03",
    nameZh: "手作陶土",
    nameEn: "Clay Diorama",
    tag: "哑光微缩",
    summary: "哑光黏土，柔和自然的窗光",
    detail: "2.5D 微缩布景，像小时候捏的模型，适合厨房、宠物、手作类场景。",
    image: "/images/styles/clay-diorama.jpg",
    palette: ["#E8DFD2", "#C4704E", "#8FA07E", "#A8BCC4"],
  },
  {
    slug: "warm-pixel",
    no: "04",
    nameZh: "暖阳像素",
    nameEn: "Warm Pixel",
    tag: "复古像素",
    summary: "等距像素，暖光与长影子",
    detail: "90 年代日式 PC 游戏的开场画面，导出后很有收藏欲。",
    image: "/images/styles/warm-pixel.jpg",
    palette: ["#F0D9A8", "#2E4A3F", "#C86B3C", "#4E7A8A"],
  },
];

export const GOALS = ["四级", "六级", "考研", "雅思"] as const;

export type ExamTag = "考研" | "四级" | "六级" | "雅思";

/** 旧版预置场景词表已清空：站内不再预置任何场景，场景全部来自用户自己生成 */
export const WORDS: Word[] = [];

export type { Word, Sense, Rect };
