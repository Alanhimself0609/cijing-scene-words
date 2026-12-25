/**
 * 文本清洗工具：ECDICT 字段格式兼容（旧音标字符 / 转义换行 / 词性缩写）
 */

const POS_MAP: Record<string, string> = {
  n: "n",
  noun: "n",
  v: "v",
  vt: "v",
  vi: "v",
  verb: "v",
  a: "adj",
  adj: "adj",
  adjective: "adj",
  s: "adj",
  ad: "adv",
  adv: "adv",
  adverb: "adv",
  r: "adv",
  prep: "prep",
  p: "prep",
  conj: "conj",
  c: "conj",
  pron: "pron",
  num: "num",
  int: "int",
  interj: "int",
  art: "art",
  aux: "aux",
  det: "det",
  d: "det",
  u: "num",
};

export function normalizePos(raw: string | undefined | null): string | null {
  if (!raw) return null;
  const key = raw.replace(/\.$/, "").trim().toLowerCase();
  return POS_MAP[key] ?? null;
}

/** ECDICT 音标 → 标准 IPA 字符；只做字符集归一，不臆造重音 */
export function normalizePhonetic(raw: string | undefined | null): string | null {
  if (!raw) return null;
  let s = raw.trim();
  if (!s) return null;
  s = s
    .replace(/ә/g, "ə")
    .replace(/'/g, "ˈ") // ECDICT 用 ' 表示主重音
    .replace(/:/g, "ː")
    .replace(/ɡ/g, "g")
    .replace(/\s+/g, "");
  return s;
}

/** CSV（含引号内换行与转义）→ 行对象数组 */
export function parseCsv(text: string): Record<string, string>[] {
  const rows: string[][] = [];
  let field = "";
  let row: string[] = [];
  let inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (inQuotes) {
      if (ch === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i++;
        } else inQuotes = false;
      } else field += ch;
      continue;
    }
    if (ch === '"') {
      inQuotes = true;
    } else if (ch === ",") {
      row.push(field);
      field = "";
    } else if (ch === "\n") {
      row.push(field);
      rows.push(row);
      row = [];
      field = "";
    } else if (ch === "\r") {
      // 忽略
    } else {
      field += ch;
    }
  }
  if (field.length || row.length) {
    row.push(field);
    rows.push(row);
  }
  const header = rows.shift() ?? [];
  return rows
    .filter((r) => r.length > 1)
    .map((r) => {
      const obj: Record<string, string> = {};
      header.forEach((h, idx) => (obj[h] = r[idx] ?? ""));
      return obj;
    });
}

/** ECDICT 用字面 "\\n" 分行 */
export function splitLines(raw: string): string[] {
  return raw.replace(/\\n/g, "\n").split("\n").map((s) => s.trim()).filter(Boolean);
}

export interface TranslationParse {
  byPos: Map<string, string[]>; // 词性 → 中文释义段
  domain: string[]; // [计] [医] [网络] 等专业/网络释义
}

/** 中文释义解析：排除专业领域行与 [网络] 行，只保留通用义 */
export function parseTranslation(raw: string | undefined | null): TranslationParse {
  const byPos = new Map<string, string[]>();
  const domain: string[] = [];
  if (!raw) return { byPos, domain };
  for (const line of splitLines(raw)) {
    const bracket = line.match(/^\[[^\]]+\]/);
    if (bracket) {
      domain.push(line);
      continue;
    }
    const m = line.match(/^([a-zA-Z]{1,4}\.)\s*(.+)$/);
    if (m) {
      const pos = normalizePos(m[1]);
      const text = m[2].replace(/[,，]/g, "；").replace(/；\s*；/g, "；").replace(/^\s*；|；\s*$/g, "");
      if (pos && text) {
        byPos.set(pos, [...(byPos.get(pos) ?? []), text]);
      }
    }
  }
  return { byPos, domain };
}

export interface DefLine {
  pos: string | null;
  text: string;
}

export function parseDefinitions(raw: string | undefined | null): DefLine[] {
  if (!raw) return [];
  return splitLines(raw)
    .map((line) => {
      const m = line.match(/^([a-zA-Z]{1,4}\.)\s*(.+)$/);
      if (m) return { pos: normalizePos(m[1]), text: m[2].trim() };
      return { pos: null, text: line };
    })
    .filter((d) => d.text.length > 0);
}

export interface FormParse {
  past?: string;
  pastParticiple?: string;
  presentParticiple?: string;
  thirdPerson?: string;
  plural?: string;
  comparative?: string;
  superlative?: string;
  other?: Record<string, string>;
}

/** ECDICT exchange 字段：p=过去式 d=过去分词 i=现在分词 3=三单 s=复数 r=比较级 t=最高级 0=原形 1=变体 */
export function parseExchange(raw: string | undefined | null): FormParse | null {
  if (!raw) return null;
  const out: FormParse = { other: {} };
  let touched = false;
  for (const part of raw.split("/")) {
    const [k, v] = part.split(":");
    if (!k || !v) continue;
    const value = v.trim();
    switch (k) {
      case "p":
        out.past = value;
        touched = true;
        break;
      case "d":
        out.pastParticiple = value;
        touched = true;
        break;
      case "i":
        out.presentParticiple = value;
        touched = true;
        break;
      case "3":
        out.thirdPerson = value;
        touched = true;
        break;
      case "s":
        out.plural = value;
        touched = true;
        break;
      case "r":
        out.comparative = value;
        touched = true;
        break;
      case "t":
        out.superlative = value;
        touched = true;
        break;
      default:
        if (k === "1") out.other!.variant = [out.other?.variant, value].filter(Boolean).join("/");
        else void k;
    }
  }
  if (!touched) return null;
  if (!out.other || !Object.keys(out.other).length) delete out.other;
  return out;
}

/** 词频分档（本项目自有规则，非官方 CEFR/难度等级） */
export function frequencyToDifficulty(freq: number | null): number | null {
  if (!freq || freq <= 0) return null;
  if (freq <= 1000) return 1;
  if (freq <= 3000) return 2;
  if (freq <= 6000) return 3;
  if (freq <= 10000) return 4;
  return 5;
}

/** 把中文释义段切成义项片段，供 rank1/rank2 对齐（启发式，报告里注明） */
export function splitGlossSegments(gloss: string): string[] {
  return gloss
    .split("；")
    .map((s) => s.trim())
    .filter(Boolean);
}
