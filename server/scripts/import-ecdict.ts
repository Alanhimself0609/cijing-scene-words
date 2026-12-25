import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { prisma } from "../src/db.js";
import { env } from "../src/env.js";
import {
  normalizePhonetic,
  parseCsv,
  parseDefinitions,
  parseExchange,
  parseTranslation,
  splitLines,
  frequencyToDifficulty,
} from "./lib/text.js";

/**
 * ECDICT 导入（幂等：按 lemma 唯一键 upsert，重复执行不会产生重复数据）
 * 只导入「考试大纲标注命中 或 词频位次 ≤ IMPORT_FREQ_MAX」的真实词条，
 * 不为凑数量补词，也不写入任何未授权词书内容。
 */
const here = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.resolve(here, "..", env.DATA_DIR);
const csvPath = path.join(dataDir, "ecdict.csv");

const EXAM_MAP: Record<string, string> = {
  cet4: "exam-cet4",
  cet6: "exam-cet6",
  ky: "exam-kaoyan",
  ielts: "exam-ielts",
};

/** 本期未建类别（高考/中考/托福/GRE）只统计，不写标签 */
const UNSUPPORTED_TAGS = ["zk", "gk", "toefl", "gre"];

const LEMMA_RE = /^[a-z][a-z'\-]*$/;

interface Draft {
  word: string;
  lemma: string;
  phonetic: string | null;
  frequency: number | null;
  frequencySource: string | null;
  tags: Set<string>;
  bnc: number;
  frq: number;
  translation: string;
  definition: string;
  posList: Set<string>;
  exchange: string;
}

async function main() {
  console.log(`[ecdict] 读取 ${csvPath}`);
  const text = await readFile(csvPath, "utf8");
  const rows = parseCsv(text);
  console.log(`[ecdict] CSV 行数 ${rows.length}`);

  const drafts = new Map<string, Draft>();
  let skippedUnsupported = 0;
  let skippedShape = 0;

  for (const row of rows) {
    const raw = (row.word ?? "").trim();
    const lemma = raw.toLowerCase();
    if (lemma.length < 2 || !LEMMA_RE.test(lemma)) {
      skippedShape++;
      continue;
    }
    const tags = (row.tag ?? "").split(/\s+/).filter(Boolean);
    const frq = Number(row.frq ?? 0) || 0;
    const bnc = Number(row.bnc ?? 0) || 0;
    const examHit = tags.some((t) => EXAM_MAP[t]);
    const freqHit = (frq > 0 && frq <= env.IMPORT_FREQ_MAX) || (bnc > 0 && bnc <= env.IMPORT_FREQ_MAX);
    if (!examHit && !freqHit) {
      if (tags.length) skippedUnsupported++;
      continue;
    }

    const existing = drafts.get(lemma);
    const translation = row.translation ?? "";
    const definition = row.definition ?? "";
    if (!existing) {
      const posList = new Set<string>();
      for (const d of parseDefinitions(definition)) if (d.pos) posList.add(d.pos);
      for (const [pos] of parseTranslation(translation).byPos) posList.add(pos);
      drafts.set(lemma, {
        word: raw,
        lemma,
        phonetic: normalizePhonetic(row.phonetic),
        frequency: 0,
        frequencySource: null,
        tags: new Set(tags),
        bnc,
        frq,
        translation,
        definition,
        posList,
        exchange: row.exchange ?? "",
      });
    } else {
      for (const t of tags) existing.tags.add(t);
      if (!existing.phonetic) existing.phonetic = normalizePhonetic(row.phonetic);
      if (!existing.translation && translation) existing.translation = translation;
      if (!existing.definition && definition) existing.definition = definition;
      if (!existing.exchange && row.exchange) existing.exchange = row.exchange;
      if (!existing.bnc && bnc) existing.bnc = bnc;
      if (!existing.frq && frq) existing.frq = frq;
      if (translation) for (const [pos] of parseTranslation(translation).byPos) existing.posList.add(pos);
      if (definition) for (const d of parseDefinitions(definition)) if (d.pos) existing.posList.add(d.pos);
    }
  }

  console.log(`[ecdict] 去重后候选 ${drafts.size}（形状不符跳过 ${skippedShape}，非本期类别 ${skippedUnsupported}）`);

  const list = [...drafts.values()].slice(0, env.IMPORT_LIMIT > 0 ? env.IMPORT_LIMIT : undefined);

  let imported = 0;
  let missingPhonetic = 0;
  let missingTranslation = 0;
  for (const d of list) {
    const freq = d.frq > 0 ? d.frq : d.bnc > 0 ? d.bnc : null;
    const freqSource = d.frq > 0 ? "frq" : d.bnc > 0 ? "bnc" : null;
    if (!d.phonetic) missingPhonetic++;
    if (!d.translation) missingTranslation++;

    const data = {
      word: d.word,
      lemma: d.lemma,
      phoneticUk: d.phonetic,
      phoneticUs: null,
      frequency: freq,
      frequencySource: freqSource,
      difficulty: frequencyToDifficulty(freq),
      posList: [...d.posList],
      transRaw: d.translation || null,
      defRaw: d.definition || null,
      sourceId: "src-ecdict",
      reviewStatus: d.phonetic && d.translation ? ("approved" as const) : ("pending" as const),
    };

    const word = await prisma.word.upsert({
      where: { lemma: d.lemma },
      create: data,
      update: data,
      select: { id: true },
    });

    const form = parseExchange(d.exchange);
    if (form) {
      const formData = {
        wordId: word.id,
        past: form.past ?? null,
        pastParticiple: form.pastParticiple ?? null,
        presentParticiple: form.presentParticiple ?? null,
        thirdPerson: form.thirdPerson ?? null,
        plural: form.plural ?? null,
        comparative: form.comparative ?? null,
        superlative: form.superlative ?? null,
        other: form.other ? JSON.parse(JSON.stringify(form.other)) : undefined,
        sourceId: "src-ecdict",
      };
      await prisma.wordForm.upsert({ where: { wordId: word.id }, create: formData, update: formData });
    }

    // 考试标签（候选级，未核验）
    for (const t of d.tags) {
      const examId = EXAM_MAP[t];
      if (!examId) continue;
      await prisma.wordExamTag.upsert({
        where: { wordId_examId_tagSource: { wordId: word.id, examId, tagSource: "ecdict" } },
        create: {
          wordId: word.id,
          examId,
          tagSource: "ecdict",
          verified: false,
          examFrequency: null,
          frequencyScope: "ECDICT 大纲标注（未核验真题，无频次）",
          sourceId: "src-ecdict",
        },
        update: { sourceId: "src-ecdict" },
      });
    }

    // 日常英语：本项目词频规则（非官方词表）
    if ((d.frq > 0 && d.frq <= 3000) || (d.bnc > 0 && d.bnc <= 3000)) {
      await prisma.wordExamTag.upsert({
        where: { wordId_examId_tagSource: { wordId: word.id, examId: "exam-everyday", tagSource: "frequency_rule" } },
        create: {
          wordId: word.id,
          examId: "exam-everyday",
          tagSource: "frequency_rule",
          verified: false,
          examFrequency: null,
          frequencyScope: "ECDICT frq 或 bnc ≤ 3000（本项目规则）",
          sourceId: "src-ecdict",
        },
        update: {},
      });
    }

    imported++;
    if (imported % 2000 === 0) console.log(`[ecdict] 已写入 ${imported}/${list.length}`);
  }

  const summary = {
    csvRows: rows.length,
    candidates: drafts.size,
    imported,
    missingPhonetic,
    missingTranslation,
    skippedUnsupportedTags: skippedUnsupported,
    skippedShape,
    importedAt: new Date().toISOString(),
  };
  await writeFile(path.join(dataDir, "ecdict-import-summary.json"), JSON.stringify(summary, null, 2), "utf8");
  console.log("[ecdict] 完成", summary);
}

main()
  .catch((e) => {
    console.error("[ecdict] 失败", e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
