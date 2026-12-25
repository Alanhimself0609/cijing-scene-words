import type { AiWord, ImageProvider, ImageRequest, ImageResult, Rect, SceneSpec, StyleSlug } from "./types.js";
import { mulberry32, saveAsset } from "./store.js";

/**
 * 开发演示图像适配器：用 SVG 按 hotspot 布局画「风格化占位插图」。
 * 不是美术成品、不是 AI 生成图；结构正确（物体位置 = 热点位置），界面上必须显示「演示图」。
 */

type Palette = {
  bg: string;
  ink: string;
  accents: string[];
  stroke: number;
  fillOpacity: number;
  hatch: boolean;
  blocky: boolean;
};

const PALETTES: Record<StyleSlug, Palette> = {
  "oxford-line": { bg: "#F4EFE3", ink: "#2A2620", accents: ["#B4552D", "#35566F", "#6E7A4A", "#C7923F"], stroke: 3, fillOpacity: 0.5, hatch: true, blocky: false },
  "hunt-ink": { bg: "#F7F4EC", ink: "#1A1A1A", accents: ["#C0392B", "#D08A2C"], stroke: 4.5, fillOpacity: 0.16, hatch: false, blocky: false },
  "clay-diorama": { bg: "#E8DFD2", ink: "#6E5A4C", accents: ["#C4704E", "#8FA07E", "#A8BCC4", "#A98465"], stroke: 2, fillOpacity: 0.78, hatch: false, blocky: false },
  "warm-pixel": { bg: "#F0D9A8", ink: "#2E4A3F", accents: ["#C86B3C", "#4E7A8A", "#E8B44F"], stroke: 0, fillOpacity: 1, hatch: false, blocky: true },
};

/** 12–16 个词的确定性网格（归一化坐标），由同一份种子在任何进程重跑都一致 */
export function devLayout(count: number, seed: number): Rect[] {
  const rand = mulberry32(seed);
  const cols = 4;
  const rows = Math.max(3, Math.ceil(count / cols));
  const area = { x: 0.1, y: 0.12, w: 0.8, h: 0.76 };
  const cw = area.w / cols;
  const ch = area.h / rows;
  const inset = Math.min(cw, ch) * 0.035;
  return Array.from({ length: count }, (_, i) => {
    const col = i % cols;
    const row = Math.floor(i / cols) % rows;
    const jx = (rand() - 0.5) * cw * 0.08;
    const jy = (rand() - 0.5) * ch * 0.08;
    return {
      x: area.x + col * cw + inset + jx,
      y: area.y + row * ch + inset + jy,
      w: cw - inset * 2,
      h: ch - inset * 2,
    };
  });
}

function shape(kind: number, cx: number, cy: number, rx: number, ry: number, color: string, p: Palette) {
  const fill = color;
  const stroke = p.stroke ? ` stroke="${p.ink}" stroke-width="${p.stroke}"` : "";
  const opacity = ` fill-opacity="${p.fillOpacity}"`;
  if (p.blocky) {
    const bw = Math.round(rx * 0.42);
    const bh = Math.round(ry * 0.42);
    if (kind === 0) return `<rect x="${cx - bw}" y="${cy - bh}" width="${bw * 2}" height="${bh * 2}" fill="${fill}"${stroke}/>`;
    if (kind === 1) return `<rect x="${cx - bw * 1.4}" y="${cy - bh * 0.8}" width="${bw * 2.8}" height="${bh * 1.6}" fill="${fill}"${stroke}/>`;
    if (kind === 2) return `<path d="M${cx} ${cy - bh * 1.6} L${cx + bw * 1.6} ${cy + bh * 1.2} L${cx - bw * 1.6} ${cy + bh * 1.2} Z" fill="${fill}"${stroke}/>`;
    if (kind === 3) return `<rect x="${cx - bw * 0.5}" y="${cy - bh * 1.6}" width="${bw}" height="${bh * 3.2}" fill="${fill}"${stroke}/>`;
    return `<rect x="${cx - bw * 1.2}" y="${cy - bh * 1.2}" width="${bw * 2.4}" height="${bh * 0.8}" fill="${fill}"${stroke}/><rect x="${cx - bw * 0.4}" y="${cy - bh * 0.2}" width="${bw * 0.8}" height="${bh * 1.4}" fill="${fill}"${stroke}/>`;
  }
  if (kind === 0) return `<circle cx="${cx}" cy="${cy}" r="${Math.min(rx, ry) * 0.9}" fill="${fill}"${opacity}${stroke}/>`;
  if (kind === 1) return `<rect x="${cx - rx * 0.95}" y="${cy - ry * 0.75}" width="${rx * 1.9}" height="${ry * 1.5}" rx="${Math.min(rx, ry) * 0.22}" fill="${fill}"${opacity}${stroke}/>`;
  if (kind === 2) return `<path d="M${cx} ${cy - ry * 0.95} L${cx + rx * 0.9} ${cy + ry * 0.7} L${cx - rx * 0.9} ${cy + ry * 0.7} Z" fill="${fill}"${opacity}${stroke}/>`;
  if (kind === 3)
    return `<path d="M${cx - rx * 0.8} ${cy + ry * 0.8} L${cx - rx * 0.8} ${cy - ry * 0.2} Q${cx} ${cy - ry * 1.15} ${cx + rx * 0.8} ${cy - ry * 0.2} L${cx + rx * 0.8} ${cy + ry * 0.8} Z" fill="${fill}"${opacity}${stroke}/>`;
  if (kind === 4)
    return `<rect x="${cx - rx * 0.15}" y="${cy - ry * 0.9}" width="${rx * 0.3}" height="${ry * 1.8}" fill="${fill}"${opacity}${stroke}/><rect x="${cx - rx * 0.85}" y="${cy - ry * 0.12}" width="${rx * 1.7}" height="${ry * 0.24}" fill="${fill}"${opacity}${stroke}/>`;
  return `<path d="M${cx} ${cy - ry * 0.9} L${cx + rx * 0.85} ${cy} L${cx} ${cy + ry * 0.9} L${cx - rx * 0.85} ${cy} Z" fill="${fill}"${opacity}${stroke}/>`;
}

function objectAt(i: number, rect: Rect, p: Palette, rand: () => number, w: number, h: number) {
  const cx = (rect.x + rect.w / 2) * w;
  const cy = (rect.y + rect.h / 2) * h;
  const rx = rect.w * w * 0.42;
  const ry = rect.h * h * 0.4;
  const color = p.accents[i % p.accents.length];
  const kind = (i + Math.floor(rand() * 2)) % 6;
  const shadow = p.blocky ? "" : `<ellipse cx="${cx}" cy="${cy + ry * 0.95}" rx="${rx * 0.85}" ry="${ry * 0.16}" fill="${p.ink}" fill-opacity="0.12"/>`;
  return `${shadow}${shape(kind, cx, cy, rx, ry, color, p)}`;
}

function chrome(p: Palette, w: number, h: number) {
  const hatch = p.hatch
    ? `<g stroke="${p.ink}" stroke-width="1" opacity="0.07">${Array.from({ length: Math.round(h / 10) }, (_, i) => `<line x1="0" y1="${i * 10}" x2="${w}" y2="${i * 10 + 28}"/>`).join("")}</g>`
    : "";
  return `
  <rect width="${w}" height="${h}" fill="${p.bg}"/>
  <rect x="0" y="${h * 0.66}" width="${w}" height="${h * 0.34}" fill="${p.ink}" fill-opacity="0.05"/>
  <line x1="0" y1="${h * 0.66}" x2="${w}" y2="${h * 0.66}" stroke="${p.ink}" stroke-opacity="0.14" stroke-width="2"/>
  <rect x="${w * 0.09}" y="${h * 0.11}" width="${w * 0.82}" height="${h * 0.78}" fill="none" stroke="${p.ink}" stroke-opacity="0.08" stroke-width="2" stroke-dasharray="10 12"/>
  ${hatch}`;
}

function panoramaSvg(spec: SceneSpec, words: AiWord[], style: StyleSlug, seed: number) {
  const p = PALETTES[style];
  const w = 1536;
  const h = 1024;
  const layout = devLayout(words.length, seed);
  const rand = mulberry32(seed + 7);
  const body = layout.map((rect, i) => objectAt(i, rect, p, rand, w, h)).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="演示场景图">
${chrome(p, w, h)}
${body}
</svg>`;
}

function atlasSvg(words: AiWord[], style: StyleSlug, seed: number) {
  const p = PALETTES[style];
  const cols = 4;
  const rows = Math.max(3, Math.ceil(words.length / cols));
  /** 单格按 4:3 出图，学习页卡片（aspect-[4/3]）里正好铺满，不会被留白挤小 */
  const cw = 384;
  const ch = 288;
  const w = cw * cols;
  const h = ch * rows;
  const rand = mulberry32(seed + 13);
  const cells = words
    .map((_, i) => {
      const col = i % cols;
      const row = Math.floor(i / cols);
      const rect: Rect = { x: (col * cw + cw * 0.14) / w, y: (row * ch + ch * 0.14) / h, w: (cw * 0.72) / w, h: (ch * 0.72) / h };
      return objectAt(i, rect, p, rand, w, h);
    })
    .join("");
  const grid = `<g stroke="${p.ink}" stroke-opacity="0.12" stroke-width="2">${Array.from({ length: cols - 1 }, (_, i) => `<line x1="${(i + 1) * cw}" y1="0" x2="${(i + 1) * cw}" y2="${h}"/>`).join("")}${Array.from({ length: rows - 1 }, (_, i) => `<line x1="0" y1="${(i + 1) * ch}" x2="${w}" y2="${(i + 1) * ch}"/>`).join("")}</g>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="演示单词图集">
  <rect width="${w}" height="${h}" fill="${p.bg}"/>
  ${p.hatch ? `<g stroke="${p.ink}" stroke-width="1" opacity="0.06">${Array.from({ length: 100 }, (_, i) => `<line x1="0" y1="${i * 12}" x2="${w}" y2="${i * 12 + 30}"/>`).join("")}</g>` : ""}
  ${grid}
  ${cells}
</svg>`;
}

export const devImageProvider: ImageProvider = {
  meta: { id: "dev-fixture", mode: "dev", label: "开发演示图像适配器（程序绘制的演示图）", degraded: true },
  async renderPanorama(input: ImageRequest): Promise<ImageResult> {
    const asset = await saveAsset(`panorama-${input.seed}-${input.styleSlug}.svg`, panoramaSvg(input.spec, input.words, input.styleSlug, input.seed));
    return { asset, width: 1536, height: 1024 };
  },
  async renderAtlas(input: ImageRequest): Promise<ImageResult> {
    const asset = await saveAsset(`atlas-${input.seed}-${input.styleSlug}.svg`, atlasSvg(input.words, input.styleSlug, input.seed));
    const rows = Math.max(3, Math.ceil(input.words.length / 4));
    return { asset, width: 1536, height: 288 * rows };
  },
};
