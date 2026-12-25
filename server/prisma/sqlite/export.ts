import "dotenv/config";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { PrismaClient as PgClient } from "@prisma/client";
// 部署用的 SQLite 镜像客户端（由 prisma/sqlite/schema.prisma 生成，先跑 prisma generate）
import { PrismaClient as LiteClient } from "../../.deploy/sqlite-client/index.js";

/**
 * 把本地 PostgreSQL 词库导出成线上要用的 SQLite 快照（只读数据，部署携带）。
 * 数组/JSON 列按镜像 schema 约定存成 JSON 文本，读取时由 src/db-compat.ts 还原。
 * 不导出 learning_records / recommendation_logs（本机测试产生的用户行为，不该带到线上）。
 */
const HERE = path.dirname(fileURLToPath(import.meta.url));
const OUT_DB = process.argv[2] ? path.resolve(process.argv[2]) : path.resolve(HERE, "../../.deploy/wordbank.db");

const enc = (v: unknown) => (v == null ? null : JSON.stringify(v));
const CHUNK = 50;

const pg = new PgClient();
const lite = new LiteClient({ datasources: { db: { url: `file:${OUT_DB}` } } });

async function insertAll<T>(label: string, rows: T[], write: (chunk: T[]) => Promise<unknown>) {
  for (let i = 0; i < rows.length; i += CHUNK) {
    await write(rows.slice(i, i + CHUNK));
  }
  console.log(`[export] ${label}: ${rows.length}`);
}

async function main() {
  const [sources, words, senses, forms, exams, tags, scenes, relations, reports] = await Promise.all([
    pg.dataSource.findMany(),
    pg.word.findMany(),
    pg.wordSense.findMany(),
    pg.wordForm.findMany(),
    pg.examCategory.findMany(),
    pg.wordExamTag.findMany(),
    pg.sceneCategory.findMany(),
    pg.wordSceneRelation.findMany(),
    pg.sceneImportReport.findMany(),
  ]);

  await insertAll("data_sources", sources, (data) =>
    lite.dataSource.createMany({
      data: data.map((s) => ({
        id: s.id,
        name: s.name,
        repoUrl: s.repoUrl,
        version: s.version,
        license: s.license,
        licenseUrl: s.licenseUrl,
        originalAuthor: s.originalAuthor,
        dataOrigin: s.dataOrigin,
        commercialStatus: s.commercialStatus,
        attribution: s.attribution,
        fieldsUsed: enc(s.fieldsUsed) as string,
        importedAt: s.importedAt,
        notes: s.notes,
      })),
    }),
  );

  await insertAll("words", words, (data) =>
    lite.word.createMany({
      data: data.map((w) => ({
        id: w.id,
        word: w.word,
        lemma: w.lemma,
        phoneticUk: w.phoneticUk,
        phoneticUs: w.phoneticUs,
        frequency: w.frequency,
        frequencySource: w.frequencySource,
        difficulty: w.difficulty,
        posList: enc(w.posList) as string,
        transRaw: w.transRaw,
        defRaw: w.defRaw,
        sourceId: w.sourceId,
        reviewStatus: w.reviewStatus,
        createdAt: w.createdAt,
        updatedAt: w.updatedAt,
      })),
    }),
  );

  await insertAll("word_senses", senses, (data) =>
    lite.wordSense.createMany({
      data: data.map((s) => ({
        id: s.id,
        wordId: s.wordId,
        pos: s.pos,
        definitionEn: s.definitionEn,
        glossZh: s.glossZh,
        senseType: s.senseType,
        senseRank: s.senseRank,
        relations: enc(s.relations),
        synsetId: s.synsetId,
        lexFile: s.lexFile,
        examples: enc(s.examples),
        sourceId: s.sourceId,
        createdAt: s.createdAt,
      })),
    }),
  );

  await insertAll("word_forms", forms, (data) =>
    lite.wordForm.createMany({
      data: data.map((f) => ({
        id: f.id,
        wordId: f.wordId,
        past: f.past,
        pastParticiple: f.pastParticiple,
        presentParticiple: f.presentParticiple,
        thirdPerson: f.thirdPerson,
        plural: f.plural,
        comparative: f.comparative,
        superlative: f.superlative,
        other: enc(f.other),
        sourceId: f.sourceId,
        createdAt: f.createdAt,
      })),
    }),
  );

  await insertAll("exam_categories", exams, (data) =>
    lite.examCategory.createMany({
      data: data.map((e) => ({
        id: e.id,
        slug: e.slug,
        nameZh: e.nameZh,
        nameEn: e.nameEn,
        level: e.level,
        hasVerifiedList: e.hasVerifiedList,
        hasRealFrequency: e.hasRealFrequency,
        note: e.note,
      })),
    }),
  );

  await insertAll("word_exam_tags", tags, (data) =>
    lite.wordExamTag.createMany({
      data: data.map((t) => ({
        id: t.id,
        wordId: t.wordId,
        examId: t.examId,
        tagSource: t.tagSource,
        verified: t.verified,
        examFrequency: t.examFrequency,
        frequencyScope: t.frequencyScope,
        sourceId: t.sourceId,
        createdAt: t.createdAt,
      })),
    }),
  );

  await insertAll("scene_categories", scenes, (data) =>
    lite.sceneCategory.createMany({
      data: data.map((s) => ({
        id: s.id,
        slug: s.slug,
        nameZh: s.nameZh,
        nameEn: s.nameEn,
        groupSlug: s.groupSlug,
        groupNameZh: s.groupNameZh,
        keywords: enc(s.keywords) as string,
        description: s.description,
        sortOrder: s.sortOrder,
        sourceId: s.sourceId,
        createdAt: s.createdAt,
      })),
    }),
  );

  await insertAll("word_scene_relations", relations, (data) =>
    lite.wordSceneRelation.createMany({
      data: data.map((r) => ({
        id: r.id,
        wordId: r.wordId,
        senseId: r.senseId,
        sceneId: r.sceneId,
        relevance: r.relevance,
        visualScore: r.visualScore,
        drawable: r.drawable,
        weight: r.weight,
        curatedNote: r.curatedNote,
        curatedGlossZh: r.curatedGlossZh,
        glossSource: r.glossSource,
        glossReviewStatus: r.glossReviewStatus,
        createdAt: r.createdAt,
      })),
    }),
  );

  await insertAll("scene_import_reports", reports, (data) =>
    lite.sceneImportReport.createMany({
      data: data.map((r) => ({
        id: r.id,
        sceneSlug: r.sceneSlug,
        curatedCount: r.curatedCount,
        insertedCount: r.insertedCount,
        missingCount: r.missingCount,
        coverage: r.coverage,
        gaps: enc(r.gaps) as string,
        importedAt: r.importedAt,
      })),
    }),
  );

  const words2 = await lite.word.count();
  const senses2 = await lite.wordSense.count();
  console.log(`[export] 完成：words=${words2} senses=${senses2} → ${OUT_DB}`);
}

await main();
await pg.$disconnect();
await lite.$disconnect();
