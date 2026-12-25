import { readFile, readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { prisma } from "../src/db.js";
import { env } from "../src/env.js";
import { normalizePhonetic, parseCsv, parseDefinitions, parseTranslation, parseExchange, frequencyToDifficulty } from "./lib/text.js";

/**
 * 场景策展词表导入：
 * 1) 校验 data/scenes/*.json 结构
 * 2) upsert 场景分类（30 个）
 * 3) 缺失 lemma 时，从 ECDICT 原文按精确拼写补录（source 仍为 ECDICT，review_status=pending）
 * 4) upsert 关联（相关性 / 可视化 / 可绘制对象），同一 (word, scene) 只有一条
 * 5) 每个场景写一份缺口报告（可重复执行，覆盖上一次）
 */

const here = path.dirname(fileURLToPath(import.meta.url));
const scenesDir = path.resolve(here, "..", "data", "scenes");
const ecdictPath = path.resolve(here, "..", env.DATA_DIR, "ecdict.csv");

interface SceneWord {
  w: string;
  pos: string;
  rel: number;
  viz: number;
  draw: string;
}

interface SceneDef {
  slug: string;
  nameZh: string;
  nameEn: string;
  sortOrder: number;
  keywords: string[];
  description: string;
  groupSlug: string;
  groupNameZh: string;
  words: SceneWord[];
}

function isValidWord(x: unknown): x is [string, string, number, number, string] {
  return (
    Array.isArray(x) &&
    x.length === 5 &&
    typeof x[0] === "string" &&
    x[0].trim().length > 1 &&
    typeof x[1] === "string" &&
    typeof x[2] === "number" &&
    typeof x[3] === "number" &&
    typeof x[4] === "string"
  );
}

async function loadScenes(): Promise<SceneDef[]> {
  const files = (await readdir(scenesDir)).filter((f) => f.endsWith(".json") && !f.startsWith("._"));
  const out: SceneDef[] = [];
  for (const f of files) {
    const raw = JSON.parse(await readFile(path.join(scenesDir, f), "utf8")) as {
      group: { slug: string; nameZh: string };
      scenes: (Omit<SceneDef, "words"> & { words: unknown[] })[];
    };
    for (const s of raw.scenes) {
      const words: SceneWord[] = [];
      for (const row of s.words ?? []) {
        if (!isValidWord(row)) throw new Error(`[scenes] ${f} / ${s.slug} 词条格式错误：${JSON.stringify(row)}`);
        words.push({ w: row[0].trim().toLowerCase(), pos: row[1], rel: row[2], viz: row[3], draw: row[4] });
      }
      // 同一场景内去重（保留首次出现的策展值）
      const seen = new Set<string>();
      out.push({
        ...s,
        groupSlug: raw.group.slug,
        groupNameZh: raw.group.nameZh,
        words: words.filter((w) => (seen.has(w.w) ? false : (seen.add(w.w), true))),
      });
      console.log(`[scenes] 读取 ${f} → ${s.slug} ${s.words.length} 条`);
    }
  }
  return out.sort((a, b) => a.sortOrder - b.sortOrder);
}

async function ecdictLookup(lemmas: Set<string>) {
  const text = await readFile(ecdictPath, "utf8");
  const rows = parseCsv(text);
  const found = new Map<string, Record<string, string>>();
  for (const row of rows) {
    const lemma = (row.word ?? "").trim().toLowerCase();
    if (lemmas.has(lemma) && !found.has(lemma)) found.set(lemma, row);
  }
  return found;
}

async function main() {
  const scenes = await loadScenes();
  console.log(`[scenes] 场景 ${scenes.length} 个`);

  // 收集缺失 lemma
  const wanted = new Set<string>();
  for (const s of scenes) for (const w of s.words) wanted.add(w.w);

  const existing = await prisma.word.findMany({ where: { lemma: { in: [...wanted] } }, select: { id: true, lemma: true } });
  const existingSet = new Set(existing.map((e) => e.lemma));
  const missing = [...wanted].filter((l) => !existingSet.has(l));

  let supplemented = 0;
  if (missing.length) {
    console.log(`[scenes] 词库中缺少 ${missing.length} 个策展词，尝试按精确拼写从 ECDICT 补录`);
    const lookup = await ecdictLookup(new Set(missing));
    for (const lemma of missing) {
      const row = lookup.get(lemma);
      if (!row) continue;
      const translation = row.translation ?? "";
      const definition = row.definition ?? "";
      const posList = new Set<string>();
      for (const d of parseDefinitions(definition)) if (d.pos) posList.add(d.pos);
      for (const [p] of parseTranslation(translation).byPos) posList.add(p);
      const freq = Number(row.frq ?? 0) || Number(row.bnc ?? 0) || null;
      await prisma.word.upsert({
        where: { lemma },
        create: {
          word: row.word ?? lemma,
          lemma,
          phoneticUk: normalizePhonetic(row.phonetic),
          phoneticUs: null,
          frequency: freq,
          frequencySource: Number(row.frq ?? 0) > 0 ? "frq" : Number(row.bnc ?? 0) > 0 ? "bnc" : null,
          difficulty: frequencyToDifficulty(freq),
          posList: [...posList],
          transRaw: translation || null,
          defRaw: definition || null,
          sourceId: "src-ecdict",
          reviewStatus: "pending",
        },
        update: {},
      });
      supplemented++;
    }
    console.log(`[scenes] 补录 ${supplemented}/${missing.length}`);
  }

  const totalMissingAfter = missing.length - supplemented;

  for (const s of scenes) {
    const scene = await prisma.sceneCategory.upsert({
      where: { slug: s.slug },
      create: {
        id: `scene-${s.slug}`,
        slug: s.slug,
        nameZh: s.nameZh,
        nameEn: s.nameEn,
        keywords: s.keywords,
        description: s.description,
        sortOrder: s.sortOrder,
        groupSlug: s.groupSlug,
        groupNameZh: s.groupNameZh,
        sourceId: "src-curated-scenes",
      },
      update: {
        nameZh: s.nameZh,
        nameEn: s.nameEn,
        keywords: s.keywords,
        description: s.description,
        sortOrder: s.sortOrder,
        groupSlug: s.groupSlug,
        groupNameZh: s.groupNameZh,
      },
    });

    let inserted = 0;
    const gaps: { lemma: string; reason: string }[] = [];

    for (const cw of s.words) {
      const word = await prisma.word.findUnique({ where: { lemma: cw.w }, select: { id: true } });
      if (!word) {
        gaps.push({ lemma: cw.w, reason: "ECDICT 原文中也未找到该拼写，未生成关联" });
        continue;
      }
      const sense = await prisma.wordSense.findFirst({
        where: { wordId: word.id, pos: cw.pos },
        orderBy: { senseRank: "asc" },
        select: { id: true },
      });
      await prisma.wordSceneRelation.upsert({
        where: { wordId_sceneId: { wordId: word.id, sceneId: scene.id } },
        create: {
          wordId: word.id,
          sceneId: scene.id,
          senseId: sense?.id ?? null,
          relevance: Math.max(0, Math.min(100, cw.rel)),
          visualScore: Math.max(0, Math.min(100, cw.viz)),
          drawable: cw.draw,
          weight: 1,
          curatedNote: null,
        },
        update: {
          senseId: sense?.id ?? null,
          relevance: Math.max(0, Math.min(100, cw.rel)),
          visualScore: Math.max(0, Math.min(100, cw.viz)),
          drawable: cw.draw,
        },
      });
      inserted++;
    }

    const coverage = inserted >= 50 ? "ok" : inserted >= 30 ? "thin" : "gap";
    await prisma.sceneImportReport.deleteMany({ where: { sceneSlug: s.slug } });
    await prisma.sceneImportReport.create({
      data: {
        sceneSlug: s.slug,
        curatedCount: s.words.length,
        insertedCount: inserted,
        missingCount: gaps.length,
        coverage,
        gaps,
      },
    });
    console.log(`[scenes] ${s.slug}: 策展 ${s.words.length} / 入库 ${inserted} / 缺口 ${gaps.length} (${coverage})`);
  }

  const summary = {
    scenes: scenes.length,
    curatedTotal: scenes.reduce((s, x) => s + x.words.length, 0),
    supplemented,
    stillMissing: totalMissingAfter,
    finishedAt: new Date().toISOString(),
  };
  await writeFile(path.resolve(here, "..", env.DATA_DIR, "scenes-import-summary.json"), JSON.stringify(summary, null, 2), "utf8");
  console.log("[scenes] 完成", summary);
}

main()
  .catch((e) => {
    console.error("[scenes] 失败", e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
