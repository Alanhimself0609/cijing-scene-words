"use client";

/**
 * 场景海报与图卡墙导出（Canvas）。
 * 场景标题、图集地址都由调用方传入——不再读取任何预置场景常量。
 */

const PAPER = "#F7F4EE";
const CARD = "#FFFEFB";
const INK = "#25231F";
const INK2 = "#605A51";
const INK3 = "#70695F";
const LINE = "#E4DED3";
const ACCENT = "#B65332";
const ACCENT_SOFT = "#F4E2D8";
const INK_BLUE = "#365E73";

const ZH = '"Songti SC","STSong","Noto Serif SC","PingFang SC",serif';
const EN = '"Newsreader","Iowan Old Style","Charter","Palatino Linotype",Georgia,serif';
const MONO = '"SF Mono","Menlo","Consolas",monospace';

export type PosterScene = {
  id: string;
  title: string;
  /** 全部图集地址（新场景 3–5 张 2×2；老场景一张 4×3） */
  atlases: string[];
  /** 每张图集的格子布局 */
  grid: { cols: number; rows: number; perSheet: number };
};

export type PosterWord = {
  index: number;
  lemma: string;
  pos: string;
  ipa: string;
  tags: string[];
  crop?: { dx?: number; dy?: number };
  life: { zh: string; example?: string };
  exam: { zh: string; example?: string };
};

function setFont(ctx: CanvasRenderingContext2D, size: number, family: string, weight = "400") {
  ctx.font = `${weight} ${size}px ${family}`;
}

/** 中英混排换行：中文按字断，英文按词断 */
function wrapText(ctx: CanvasRenderingContext2D, text: string, maxWidth: number, maxLines: number) {
  const hasCJK = /[\u4e00-\u9fa5]/.test(text);
  const tokens = hasCJK ? [...text] : text.split(" ");
  const lines: string[] = [];
  let line = "";
  for (const token of tokens) {
    const next = hasCJK ? line + token : line ? `${line} ${token}` : token;
    if (ctx.measureText(next).width > maxWidth && line) {
      lines.push(line);
      line = token;
      if (lines.length === maxLines) break;
    } else {
      line = next;
    }
  }
  if (lines.length < maxLines && line) lines.push(line);
  const clipped = lines.slice(0, maxLines);
  if (lines.length > maxLines && clipped.length) {
    clipped[clipped.length - 1] = clipped[clipped.length - 1].slice(0, -1) + "…";
  }
  return clipped;
}

function drawSenseBlock(ctx: CanvasRenderingContext2D, block: { label: string; zh: string; example: string }, x: number, y: number, width: number, accent: boolean) {
  setFont(ctx, 17, MONO, "500");
  ctx.fillStyle = accent ? ACCENT : INK_BLUE;
  ctx.fillText(block.label, x, y);

  setFont(ctx, 29, ZH, "500");
  ctx.fillStyle = INK;
  let cursor = y + 34;
  for (const line of wrapText(ctx, block.zh, width, 2)) {
    ctx.fillText(line, x, cursor);
    cursor += 38;
  }

  if (block.example) {
    setFont(ctx, 23, EN, "400");
    ctx.fillStyle = INK2;
    for (const line of wrapText(ctx, block.example, width, 2)) {
      ctx.fillText(line, x, cursor + 6);
      cursor += 30;
    }
  }
  return cursor + 34;
}

function drawCell(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement | null,
  cell: PosterWord,
  sheet: { src: string; index: number; cols: number; rows: number },
  dx: number,
  dy: number,
  size: number,
) {
  if (!img) {
    ctx.fillStyle = "#EFEAE1";
    ctx.fillRect(dx, dy, size, size);
    return;
  }
  const cw = img.naturalWidth / sheet.cols;
  const ch = img.naturalHeight / sheet.rows;
  const col = (sheet.index - 1) % sheet.cols;
  const row = Math.floor((sheet.index - 1) / sheet.cols);
  const ox = (cell.crop?.dx ?? 0) * cw;
  const oy = (cell.crop?.dy ?? 0) * ch;
  ctx.drawImage(img, col * cw + ox, row * ch + oy, cw, ch, dx, dy, size, size);
}

/** 第 index 个词属于哪张图集的哪一格 */
function sheetOf(scene: PosterScene, index: number) {
  const g = scene.grid;
  const sheetIdx = Math.floor((Math.max(1, index) - 1) / g.perSheet);
  return {
    src: scene.atlases[sheetIdx] ?? scene.atlases[0] ?? "",
    index: ((Math.max(1, index) - 1) % g.perSheet) + 1,
    cols: g.cols,
    rows: g.rows,
  };
}

async function safeLoad(src: string | null | undefined): Promise<HTMLImageElement | null> {
  if (!src) return null;
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function newCanvas(w: number, h: number) {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("无法创建画布");
  ctx.textBaseline = "alphabetic";
  return { canvas, ctx };
}

/** 单张 3:4 高清单词海报（1200 × 1600） */
export async function renderPoster(word: PosterWord, scene: PosterScene, opts: { sentence?: string } = {}) {
  const W = 1200;
  const H = 1600;
  const { canvas, ctx } = newCanvas(W, H);
  const sheet = sheetOf(scene, word.index);
  const img = await safeLoad(sheet.src);

  ctx.fillStyle = PAPER;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = CARD;
  ctx.fillRect(36, 36, W - 72, H - 72);
  ctx.strokeStyle = LINE;
  ctx.lineWidth = 1;
  ctx.strokeRect(36.5, 36.5, W - 73, H - 73);

  setFont(ctx, 18, MONO, "500");
  ctx.fillStyle = INK3;
  ctx.fillText("词境 · 场景式单词速记", 76, 88);
  ctx.textAlign = "right";
  ctx.fillText(`${String(word.index).padStart(2, "0")} · ${word.tags.join(" · ") || "场景词"}`, W - 76, 88);
  ctx.textAlign = "left";

  drawCell(ctx, img, word, sheet, 300, 122, 600);
  ctx.strokeStyle = LINE;
  ctx.strokeRect(300.5, 122.5, 600, 600);

  ctx.fillStyle = INK;
  setFont(ctx, 60, EN, "600");
  ctx.fillText(word.lemma, 76, 806);
  const lemmaW = ctx.measureText(word.lemma).width;
  setFont(ctx, 22, MONO, "400");
  ctx.fillStyle = INK3;
  ctx.fillText(word.pos, 78 + lemmaW + 10, 804);

  setFont(ctx, 22, MONO, "400");
  ctx.fillStyle = INK2;
  ctx.fillText(word.ipa, 78, 842);

  ctx.strokeStyle = LINE;
  ctx.beginPath();
  ctx.moveTo(76, 874);
  ctx.lineTo(W - 76, 874);
  ctx.stroke();

  let y = drawSenseBlock(ctx, { label: "场景含义 · IN THE SCENE", zh: word.life.zh, example: word.life.example ?? "" }, 76, 914, W - 152, true);

  ctx.strokeStyle = LINE;
  ctx.beginPath();
  ctx.moveTo(76, y - 12);
  ctx.lineTo(W - 76, y - 12);
  ctx.stroke();

  y = drawSenseBlock(ctx, { label: "延伸含义 · IN EXAMS", zh: word.exam.zh, example: word.exam.example ?? "" }, 76, y + 26, W - 152, false);

  if (opts.sentence) {
    const blockTop = Math.min(y + 8, H - 176);
    ctx.fillStyle = ACCENT_SOFT;
    ctx.fillRect(76, blockTop, W - 152, 84);
    setFont(ctx, 16, MONO, "500");
    ctx.fillStyle = ACCENT;
    ctx.fillText("我的造句 · MY SENTENCE", 94, blockTop + 26);
    setFont(ctx, 21, ZH, "400");
    ctx.fillStyle = INK;
    wrapText(ctx, opts.sentence, W - 200, 2).forEach((line, i) => ctx.fillText(line, 94, blockTop + 50 + i * 28));
  }

  setFont(ctx, 17, MONO, "400");
  ctx.fillStyle = INK3;
  ctx.fillText(`${scene.title} · ${word.index} / ${word.tags.length ? word.tags.join(" · ") : "场景词"}`, 76, H - 66);
  ctx.textAlign = "right";
  ctx.fillText("词境 · 场景式单词速记", W - 76, H - 66);

  return canvas;
}

/** 整套 12 词高清图卡墙（4 × 3） */
export async function renderWall(words: PosterWord[], scene: PosterScene, opts: { sentences?: Record<string, string> } = {}) {
  const CARD_W = 600;
  const CARD_H = 800;
  const GAP = 22;
  const PAD = 48;
  const HEAD = 132;
  const W = PAD * 2 + CARD_W * 4 + GAP * 3;
  const rowsCount = Math.max(1, Math.ceil(words.length / 4));
  const H = HEAD + PAD * 2 + CARD_H * rowsCount + GAP * (rowsCount - 1);
  const { canvas, ctx } = newCanvas(W, H);
  // 每张图集只加载一次，按词所属的那张取图
  const loaded = await Promise.all(scene.atlases.map((src) => safeLoad(src)));

  ctx.fillStyle = PAPER;
  ctx.fillRect(0, 0, W, H);

  setFont(ctx, 34, ZH, "600");
  ctx.fillStyle = INK;
  ctx.fillText(`${scene.title} · ${words.length} 词图卡墙`, PAD, PAD + 36);
  setFont(ctx, 18, MONO, "400");
  ctx.fillStyle = INK3;
  ctx.textAlign = "right";
  ctx.fillText(`${scene.grid.cols} × ${scene.grid.rows} 图集 · 图内不写字 · 双义场景记忆`, W - PAD, PAD + 36);
  ctx.textAlign = "left";
  ctx.fillStyle = ACCENT;
  ctx.fillRect(PAD, PAD + 58, W - PAD * 2, 2);

  words.forEach((word, i) => {
    const col = i % 4;
    const row = Math.floor(i / 4);
    const x = PAD + col * (CARD_W + GAP);
    const y = HEAD + PAD + row * (CARD_H + GAP);
    const sheet = sheetOf(scene, word.index);
    const img = loaded[scene.atlases.indexOf(sheet.src)] ?? null;

    ctx.fillStyle = CARD;
    ctx.fillRect(x, y, CARD_W, CARD_H);
    ctx.strokeStyle = LINE;
    ctx.strokeRect(x + 0.5, y + 0.5, CARD_W - 1, CARD_H - 1);

    drawCell(ctx, img, word, sheet, x + 24, y + 24, CARD_W - 48);

    const textX = x + 26;
    const maxW = CARD_W - 52;

    setFont(ctx, 17, MONO, "500");
    ctx.fillStyle = INK3;
    ctx.fillText(`${String(word.index).padStart(2, "0")} · ${word.pos} · ${word.ipa}`, textX, y + CARD_W + 12);

    setFont(ctx, 44, EN, "600");
    ctx.fillStyle = INK;
    ctx.fillText(word.lemma, textX, y + CARD_W + 58);

    setFont(ctx, 20, ZH, "500");
    ctx.fillStyle = ACCENT;
    let cursor = y + CARD_W + 92;
    for (const line of wrapText(ctx, `场景：${word.life.zh}`, maxW, 2)) {
      ctx.fillText(line, textX, cursor);
      cursor += 27;
    }

    setFont(ctx, 20, ZH, "400");
    ctx.fillStyle = INK2;
    cursor += 4;
    for (const line of wrapText(ctx, `延伸：${word.exam.zh}`, maxW, 2)) {
      ctx.fillText(line, textX, cursor);
      cursor += 27;
    }

    const sentence = opts.sentences?.[word.lemma];
    if (sentence) {
      setFont(ctx, 17, ZH, "400");
      ctx.fillStyle = INK3;
      const line = wrapText(ctx, `造句：${sentence}`, maxW, 1)[0];
      ctx.fillText(line ?? "", textX, Math.min(cursor + 8, y + CARD_H - 18));
    }
  });

  setFont(ctx, 16, MONO, "400");
  ctx.fillStyle = INK3;
  ctx.fillText(`词境｜场景式单词速记 · ${scene.title}`, PAD, H - 24);
  ctx.textAlign = "right";
  ctx.fillText(`${words.length} 词 · 双义场景记忆`, W - PAD, H - 24);
  ctx.textAlign = "left";

  return canvas;
}

export function downloadCanvas(canvas: HTMLCanvasElement, filename: string) {
  const url = canvas.toDataURL("image/png");
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
}


