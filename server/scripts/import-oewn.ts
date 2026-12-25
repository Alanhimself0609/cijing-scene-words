import { createReadStream, readFileSync } from "node:fs";
import { createGunzip } from "node:zlib";
import { createInterface } from "node:readline";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { prisma } from "../src/db.js";
import { env } from "../src/env.js";
import { parseDefinitions, parseTranslation, splitGlossSegments } from "./lib/text.js";

/**
 * Open English WordNet 2024 导入：
 * - 只为本库已有的 lemma 建义项（不引入无关词条）
 * - 多义词按 synset 拆成独立义项，附同义/上下位/反义关系
 * - 中文释义按「同词性义项顺序」与 ECDICT 释义片段对齐（启发式，报告中注明）
 * - 无 OEWN 覆盖的词用 ECDICT 释义行兜底（synsetId 以 ecdict- 前缀标记来源）
 */

const POS_ORDER = ["n", "v", "adj", "adv", "prep", "conj", "pron", "num", "int", "art", "det", "other"];
const POS_NAME: Record<string, string> = { a: "adj", s: "adj", r: "adv", p: "prep", c: "conj", d: "det", u: "num", x: "other", n: "n", v: "v" };

interface Synset {
  id: string;
  pos: string;
  lexFile: string;
  ili: string | null;
  definitions: string[];
  relations: { relType: string; target: string }[];
}

interface Entry {
  lemma: string;
  pos: string;
  synsets: string[];
}

const here = path.dirname(fileURLToPath(import.meta.url));
const gzPath = path.resolve(here, "..", env.DATA_DIR, "oewn.xml.gz");

const entries = new Map<string, Entry>();
const synsets = new Map<string, Synset>();
const synsetMembers = new Map<string, Set<string>>();
const hyponymIndex = new Map<string, Set<string>>();

function unescapeXml(s: string): string {
  return s
    .replace(/&apos;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&#(\d+);/g, (_m, n) => String.fromCharCode(Number(n)));
}

async function parseXml() {
  const rl = createInterface({ input: createReadStream(gzPath).pipe(createGunzip()), crlfDelay: Infinity });
  let block: string[] = [];
  let mode: "entry" | "synset" | null = null;

  for await (const rawLine of rl) {
    const line = rawLine.trim();
    if (mode === null) {
      if (line.startsWith("<LexicalEntry")) mode = "entry";
      else if (line.startsWith("<Synset")) mode = "synset";
      else continue;
      block = [line];
    } else {
      block.push(line);
    }
    if (mode === "entry" && line.endsWith("</LexicalEntry>")) {
      const xml = block.join("\n");
      const lemma = xml.match(/<Lemma[^>]*writtenForm="([^"]+)"[^>]*partOfSpeech="([^"]+)"/);
      if (lemma) {
        const written = unescapeXml(lemma[1]).toLowerCase();
        const pos = POS_NAME[lemma[2]] ?? lemma[2];
        const target = [...xml.matchAll(/<Sense[^>]*synset="([^"]+)"/g)].map((m) => m[1]);
        if (target.length) {
          const key = written;
          const existing = entries.get(key);
          if (existing) existing.synsets.push(...target);
          else entries.set(key, { lemma: written, pos, synsets: target });
          for (const sid of target) {
            const set = synsetMembers.get(sid) ?? new Set<string>();
            set.add(written);
            synsetMembers.set(sid, set);
          }
        }
      }
      mode = null;
      block = [];
    } else if (mode === "synset" && line.endsWith("</Synset>")) {
      const xml = block.join("\n");
      const head = xml.match(/<Synset[^>]*id="([^"]+)"[^>]*partOfSpeech="([^"]+)"/);
      if (head) {
        const id = head[1];
        const defs = [...xml.matchAll(/<Definition[^>]*>([^<]+)</g)].map((m) => unescapeXml(m[1]));
        const lexFile = xml.match(/lexfile="([^"]+)"/)?.[1] ?? "";
        const ili = xml.match(/ili="([^"]+)"/)?.[1] ?? null;
        const rels = [...xml.matchAll(/<SynsetRelation[^>]*relType="([^"]+)"[^>]*target="([^"]+)"/g)].map((m) => ({
          relType: m[1],
          target: m[2],
        }));
        synsets.set(id, { id, pos: POS_NAME[head[2]] ?? head[2], lexFile, ili, definitions: defs, relations: rels });
        for (const r of rels) {
          if (r.relType === "hypernym") {
            const set = hyponymIndex.get(r.target) ?? new Set<string>();
            set.add(id);
            hyponymIndex.set(r.target, set);
          }
        }
      }
      mode = null;
      block = [];
    }
  }
}

function tokenize(text: string): Set<string> {
  return new Set(
    text
      .toLowerCase()
      .replace(/[^a-z\s-]/g, " ")
      .split(/\s+/)
      .filter((w) => w.length > 2),
  );
}

function overlap(a: Set<string>, b: Set<string>): number {
  let n = 0;
  for (const t of a) if (b.has(t)) n++;
  return n;
}

async function main() {
  console.log("[oewn] 解析 XML（约 100MB，需一两分钟）");
  await parseXml();
  console.log(`[oewn] LexicalEntry ${entries.size} 个 lemma，Synset ${synsets.size} 个`);

  const words = await prisma.word.findMany({
    select: { id: true, lemma: true, transRaw: true, defRaw: true, posList: true },
  });
  console.log(`[oewn] 本库待挂义项的词 ${words.length}`);

  let withOewn = 0;
  let fallback = 0;
  let senseCount = 0;
  let glossAssigned = 0;

  for (const w of words) {
    const entry = entries.get(w.lemma);
    const trans = parseTranslation(w.transRaw);
    const defs = parseDefinitions(w.defRaw);

    type Candidate = { synsetId: string; pos: string; definitionEn: string; lexFile: string; score: number };
    const candidates: Candidate[] = [];

    if (entry) {
      for (const sid of entry.synsets) {
        const s = synsets.get(sid);
        if (!s) continue;
        const pos = s.pos;
        // 与 ECDICT 同词性第一条释义做词元重合打分，越像越可能对应常用义
        const anchorText = defs.find((d) => d.pos === pos)?.text ?? defs[0]?.text ?? "";
        const score = overlap(tokenize(anchorText), tokenize(s.definitions[0] ?? ""));
        candidates.push({ synsetId: sid, pos, definitionEn: s.definitions[0] ?? "", lexFile: s.lexFile, score });
      }
    }

    if (!candidates.length) {
      // 兜底：用 ECDICT 释义行（最多 3 条）
      const fallbackDefs = defs.slice(0, 3);
      fallbackDefs.forEach((d, idx) => {
        candidates.push({
          synsetId: `ecdict-${d.pos ?? "other"}-${idx + 1}`,
          pos: d.pos ?? "other",
          definitionEn: d.text,
          lexFile: "ecdict-fallback",
          score: 0,
        });
      });
      fallback++;
    } else {
      withOewn++;
    }

    if (!candidates.length) continue;

    // 每个词性最多 3 个义项、总量最多 6 个，按 pos 优先级 + 匹配度排序
    const grouped = new Map<string, Candidate[]>();
    for (const c of candidates) {
      const list = grouped.get(c.pos) ?? [];
      list.push(c);
      grouped.set(c.pos, list);
    }
    const chosen: Candidate[] = [];
    const posKeys = [...grouped.keys()].sort((a, b) => {
      const ia = POS_ORDER.indexOf(a);
      const ib = POS_ORDER.indexOf(b);
      return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
    });
    for (const pos of posKeys) {
      const list = grouped.get(pos)!.sort((a, b) => b.score - a.score);
      chosen.push(...list.slice(0, 3));
      if (chosen.length >= 6) break;
    }
    const final = chosen.slice(0, 6);

    for (let i = 0; i < final.length; i++) {
      const c = final[i];
      const samePosIndex = final.slice(0, i).filter((x) => x.pos === c.pos).length;
      const glosses = trans.byPos.get(c.pos) ?? [];
      const segments = glosses.flatMap((g) => splitGlossSegments(g));
      const gloss = segments[Math.min(samePosIndex, segments.length - 1)] ?? null;
      if (gloss) glossAssigned++;

      const s = synsets.get(c.synsetId);
      const synonyms = [...(synsetMembers.get(c.synsetId) ?? [])].filter((l) => l !== w.lemma).slice(0, 6);
      const relations = {
        synonyms,
        antonyms: s?.relations.filter((r) => r.relType === "antonym").map((r) => synsets.get(r.target)?.id ?? r.target).slice(0, 4) ?? [],
        hypernyms: s?.relations.filter((r) => r.relType === "hypernym").map((r) => synsets.get(r.target)?.definitions[0] ?? r.target).slice(0, 4) ?? [],
        hyponyms: [...(hyponymIndex.get(c.synsetId) ?? [])].map((id) => synsets.get(id)?.definitions[0] ?? id).slice(0, 4),
        similar: s?.relations.filter((r) => r.relType === "similar").map((r) => synsets.get(r.target)?.definitions[0] ?? r.target).slice(0, 3) ?? [],
      };

      await prisma.wordSense.upsert({
        where: { wordId_synsetId: { wordId: w.id, synsetId: c.synsetId } },
        create: {
          wordId: w.id,
          pos: c.pos,
          definitionEn: c.definitionEn || null,
          glossZh: gloss,
          senseType: samePosIndex === 0 ? "literal" : "extended",
          senseRank: i + 1,
          relations,
          synsetId: c.synsetId,
          lexFile: c.lexFile || null,
          sourceId: c.lexFile === "ecdict-fallback" ? "src-ecdict" : "src-oewn",
        },
        update: {
          pos: c.pos,
          definitionEn: c.definitionEn || null,
          glossZh: gloss,
          senseType: samePosIndex === 0 ? "literal" : "extended",
          senseRank: i + 1,
          relations,
          lexFile: c.lexFile || null,
        },
      });
      senseCount++;
    }
    if (senseCount % 2000 < final.length) console.log(`[oewn] 已处理义项 ${senseCount}`);
  }

  const summary = {
    oewnLemmas: entries.size,
    oewnSynsets: synsets.size,
    wordsProcessed: words.length,
    wordsWithOewn: withOewn,
    wordsFallbackEcdict: fallback,
    senses: senseCount,
    glossAssigned,
    glossMissingNote: "中文释义按词性内义项顺序对齐（启发式），可能与 synset 语义不完全吻合，已计入待审核清单",
    importedAt: new Date().toISOString(),
  };
  const { writeFile } = await import("node:fs/promises");
  await writeFile(path.resolve(here, "..", env.DATA_DIR, "oewn-import-summary.json"), JSON.stringify(summary, null, 2), "utf8");
  console.log("[oewn] 完成", summary);
}

main()
  .catch((e) => {
    console.error("[oewn] 失败", e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
