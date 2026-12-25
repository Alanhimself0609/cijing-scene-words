/** 归一化矩形：0–1，相对图片宽高 */
export type Rect = { x: number; y: number; w: number; h: number };

export type Sense = {
  zh: string;
  en: string;
  example: string;
  exampleZh: string;
};

/** 场景里的一个词：学习页、热点、导出海报共用这一份形状 */
export type Word = {
  id: string;
  index: number;
  lemma: string;
  pos: string;
  ipa: string;
  ipaUS: string;
  tags: string[];
  life: Sense;
  exam: Sense;
  bridge: string;
  collocations: { en: string; zh: string }[];
  hotspot: Rect;
  imageHint: string;
  /** 这个词在全景图上有没有热点；AI 场景统一是 panorama */
  scene?: "panorama" | "card";
  /** 序号锚点（0–1），不填就用热点矩形中心 */
  anchor?: { x: number; y: number };
  /** 图集这一格的裁切微调（单位：格宽比例） */
  crop?: { dx?: number; dy?: number; scale?: number };
};
