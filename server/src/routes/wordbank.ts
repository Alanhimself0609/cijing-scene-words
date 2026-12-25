import { Router, type Request, type Response } from "express";
import { Prisma } from "@prisma/client";
import { prisma } from "../db.js";
import { pgOnly } from "../db-compat.js";
import { dbUnavailable, fail, ok, parsePage, splitCsv } from "../lib/http.js";
import { getWordById, serializeWord, WORD_INCLUDE, wordFilterWhere, wordbankStats } from "../services/wordbank.js";
import { recommendWords, replaceWord } from "../services/recommend.js";

type Handler = (req: Request, res: Response) => Promise<unknown>;

/** 统一异常翻译：数据库类错误给明确中文提示，其余 500 */
const h = (fn: Handler) => async (req: Request, res: Response) => {
  try {
    await fn(req, res);
  } catch (err) {
    if (err instanceof Prisma.PrismaClientKnownRequestError && /^P(1|2)/.test(err.code)) {
      return dbUnavailable(res, err);
    }
    if (err instanceof Prisma.PrismaClientInitializationError) return dbUnavailable(res, err);
    console.error("[api]", err);
    return fail(res, "INTERNAL", "服务内部错误", 500, err instanceof Error ? err.message : String(err));
  }
};

export const wordbankRouter = Router();

wordbankRouter.get(
  "/health",
  h(async (_req, res) => {
    try {
      const [words, scenes, senses] = await Promise.all([
        prisma.word.count(),
        prisma.sceneCategory.count(),
        prisma.wordSense.count(),
      ]);
      return ok(res, { status: "ok", db: "connected", words, senses, scenes, at: new Date().toISOString() });
    } catch (err) {
      return res.status(503).json({
        ok: false,
        data: { status: "degraded", db: "disconnected" },
        error: { code: "DB_UNAVAILABLE", message: "词库数据库未连接，请检查 DATABASE_URL 与本机 PostgreSQL 服务。" },
      });
    }
  }),
);

/** 分页单词列表（支持 关键字 / 考试 / 场景 / 词性 / 排除 / 义项查询） */
wordbankRouter.get(
  "/words",
  h(async (req, res) => {
    const { take, skip, page } = parsePage(req.query as Record<string, unknown>);
    const where = wordFilterWhere({
      q: typeof req.query.q === "string" ? req.query.q : undefined,
      pos: splitCsv(req.query.pos),
      exam: splitCsv(req.query.exam),
      scene: typeof req.query.scene === "string" && req.query.scene ? req.query.scene : undefined,
      excludeIds: splitCsv(req.query.exclude),
      missingPhonetic: req.query.missingPhonetic === "1",
      missingGloss: req.query.missingGloss === "1",
    });
    const sensesFilter = req.query.sense === "multi" ? { senses: { some: {} } } : {};
    const [total, rows] = await Promise.all([
      prisma.word.count({ where }),
      prisma.word.findMany({
        where: req.query.sense === "multi" ? { AND: [where, sensesFilter] } : where,
        include: WORD_INCLUDE,
        orderBy: pgOnly<Prisma.WordOrderByWithRelationInput[]>([{ frequency: { sort: "asc", nulls: "last" } }, { lemma: "asc" }]),
        take,
        skip,
      }),
    ]);
    return ok(res, {
      page,
      limit: take,
      total,
      totalPages: Math.ceil(total / take),
      items: rows.map(serializeWord),
    });
  }),
);

/** 搜索：词条 + 词形变化（过去式/分词/复数等）都能命中 */
wordbankRouter.get(
  "/words/search",
  h(async (req, res) => {
    const q = (typeof req.query.q === "string" ? req.query.q : "").trim();
    const { take, skip, page } = parsePage(req.query as Record<string, unknown>);
    if (!q) return fail(res, "INVALID_INPUT", "缺少查询参数 q", 400);

    const like = pgOnly<Prisma.StringFilter>({ contains: q.toLowerCase(), mode: "insensitive" });
    const where: Prisma.WordWhereInput = {
      OR: [
        { lemma: like },
        { word: like },
        { form: { past: like } },
        { form: { pastParticiple: like } },
        { form: { presentParticiple: like } },
        { form: { plural: like } },
        { form: { thirdPerson: like } },
        { form: { comparative: like } },
        { form: { superlative: like } },
      ],
    };
    const [total, rows, exact] = await Promise.all([
      prisma.word.count({ where }),
      prisma.word.findMany({
        where,
        include: WORD_INCLUDE,
        orderBy: pgOnly<Prisma.WordOrderByWithRelationInput[]>([{ frequency: { sort: "asc", nulls: "last" } }, { lemma: "asc" }]),
        take,
        skip,
      }),
      prisma.word.findFirst({ where: { lemma: q.toLowerCase() }, include: WORD_INCLUDE }),
    ]);
    return ok(res, {
      q,
      page,
      limit: take,
      total,
      totalPages: Math.ceil(total / take),
      exact: exact ? serializeWord(exact) : null,
      items: rows.map(serializeWord),
    });
  }),
);

/** 推荐 12 个词（本地规则算法，无 AI 依赖） */
wordbankRouter.post(
  "/words/recommend",
  h(async (req, res) => {
    const body = req.body ?? {};
    if (typeof body.scene !== "string" || !body.scene) {
      return fail(res, "INVALID_INPUT", "缺少 scene（场景 slug，可先 GET /api/v1/scenes）", 400);
    }
    const result = await recommendWords({
      scene: body.scene,
      exams: Array.isArray(body.exams) ? body.exams.map((x: unknown) => String(x).toLowerCase()) : splitCsv(body.exams),
      limit: Number(body.limit ?? 12),
      userKey: typeof body.userKey === "string" ? body.userKey : undefined,
      exclude: Array.isArray(body.exclude) ? body.exclude.map(String) : [],
      locked: Array.isArray(body.locked) ? body.locked.map(String) : [],
      seed: body.seed != undefined ? Number(body.seed) : undefined,
      weights: body.weights,
      logRecommendation: body.log !== false,
    });
    if ("error" in result) return fail(res, "NOT_FOUND", `场景 ${body.scene} 不存在或词库为空`, 404);
    return ok(res, result);
  }),
);

/** 替换一个词：返回最多 3 个候选（排除当前已选与锁定） */
wordbankRouter.post(
  "/words/replace",
  h(async (req, res) => {
    const body = req.body ?? {};
    if (typeof body.scene !== "string" || !body.scene) {
      return fail(res, "INVALID_INPUT", "缺少 scene", 400);
    }
    if (typeof body.replaceWordId !== "string") {
      return fail(res, "INVALID_INPUT", "缺少 replaceWordId", 400);
    }
    const result = await replaceWord({
      scene: body.scene,
      exams: Array.isArray(body.exams) ? body.exams.map((x: unknown) => String(x).toLowerCase()) : [],
      userKey: typeof body.userKey === "string" ? body.userKey : undefined,
      exclude: Array.isArray(body.exclude) ? body.exclude.map(String) : [],
      locked: Array.isArray(body.locked) ? body.locked.map(String) : [],
      currentIds: Array.isArray(body.currentIds) ? body.currentIds.map(String) : [],
      replaceWordId: body.replaceWordId,
      limit: Number(body.limit ?? 3),
      seed: body.seed != undefined ? Number(body.seed) : undefined,
    });
    if ("error" in result) return fail(res, "NOT_FOUND", `场景 ${body.scene} 不存在或候选不足`, 404);
    return ok(res, result);
  }),
);

/** 单词详情 + 全部义项 + 来源 */
wordbankRouter.get(
  "/words/:id",
  h(async (req, res) => {
    const word = await getWordById(req.params.id);
    if (!word) return fail(res, "NOT_FOUND", `单词 ${req.params.id} 不存在`, 404);
    const scenes = await prisma.wordSceneRelation.findMany({
      where: { wordId: word.id },
      include: { scene: true },
      orderBy: { relevance: "desc" },
    });
    return ok(res, {
      ...serializeWord(word),
      sceneRelations: scenes.map((s) => ({
        slug: s.scene.slug,
        nameZh: s.scene.nameZh,
        groupNameZh: s.scene.groupNameZh,
        relevance: s.relevance,
        visualScore: s.visualScore,
        drawable: s.drawable,
        curatedNote: s.curatedNote,
      })),
    });
  }),
);

/** 考试分类：区分「候选标签 / 正式核验 / 真题频率」 */
wordbankRouter.get(
  "/exams",
  h(async (_req, res) => {
    const exams = (await prisma.examCategory.findMany({ orderBy: { level: "asc" } })).filter((e) => e.slug !== "everyday");
    const counts = await prisma.wordExamTag.groupBy({ by: ["examId", "verified"], _count: { _all: true } });
    const items = exams.map((e) => {
      const total = counts.filter((c) => c.examId === e.id).reduce((s, c) => s + c._count._all, 0);
      const verified = counts.filter((c) => c.examId === e.id && c.verified).reduce((s, c) => s + c._count._all, 0);
      return {
        id: e.id,
        slug: e.slug,
        nameZh: e.nameZh,
        nameEn: e.nameEn,
        level: e.level,
        tagCount: total,
        verifiedCount: verified,
        hasVerifiedList: e.hasVerifiedList,
        hasRealFrequency: e.hasRealFrequency,
        note: e.note,
      };
    });
    return ok(res, {
      items,
      attribution:
        "考试标签全部来自 ECDICT 的 tag 字段（大纲标注，候选级，verified=false）；四级 / 六级 / 考研 / 雅思 4 类都没有正式核验词表与真题频率，相关字段一律返回 null。",
    });
  }),
);

wordbankRouter.get(
  "/exams/:slug/words",
  h(async (req, res) => {
    const { take, skip, page } = parsePage(req.query as Record<string, unknown>);
    const exam = await prisma.examCategory.findUnique({ where: { slug: req.params.slug } });
    if (!exam) return fail(res, "NOT_FOUND", `考试分类 ${req.params.slug} 不存在`, 404);
    const where: Prisma.WordWhereInput = {
      AND: [
        { examTags: { some: { examId: exam.id } } },
        splitCsv(req.query.pos).length ? pgOnly<Prisma.WordWhereInput>({ posList: { hasSome: splitCsv(req.query.pos) } }) : {},
        typeof req.query.q === "string" && req.query.q
          ? pgOnly<Prisma.WordWhereInput>({ lemma: { contains: req.query.q.toLowerCase(), mode: "insensitive" } })
          : {},
      ],
    };
    const [total, rows] = await Promise.all([
      prisma.word.count({ where }),
      prisma.word.findMany({
        where,
        include: WORD_INCLUDE,
        orderBy: pgOnly<Prisma.WordOrderByWithRelationInput[]>([{ frequency: { sort: "asc", nulls: "last" } }, { lemma: "asc" }]),
        take,
        skip,
      }),
    ]);
    return ok(res, {
      exam: { slug: exam.slug, nameZh: exam.nameZh, verified: exam.hasVerifiedList },
      page,
      limit: take,
      total,
      totalPages: Math.ceil(total / take),
      items: rows.map(serializeWord),
      note: exam.hasVerifiedList ? undefined : "该考试暂无正式核验词表，此处为 ECDICT 大纲标注（候选级）。",
    });
  }),
);

/** 场景列表（含每个场景真实关联词数） */
wordbankRouter.get(
  "/scenes",
  h(async (req, res) => {
    const group = typeof req.query.group === "string" ? req.query.group : undefined;
    const scenes = await prisma.sceneCategory.findMany({
      where: group ? { groupSlug: group } : {},
      orderBy: [{ sortOrder: "asc" }, { slug: "asc" }],
      include: { _count: { select: { words: true } } },
    });
    const groups = [...new Set(scenes.map((s) => s.groupSlug))].map((g) => ({
      slug: g,
      nameZh: scenes.find((s) => s.groupSlug === g)?.groupNameZh ?? g,
    }));
    return ok(res, {
      groups,
      total: scenes.length,
      items: scenes.map((s) => ({
        id: s.id,
        slug: s.slug,
        nameZh: s.nameZh,
        nameEn: s.nameEn,
        groupSlug: s.groupSlug,
        groupNameZh: s.groupNameZh,
        keywords: s.keywords,
        description: s.description,
        wordCount: s._count.words,
      })),
    });
  }),
);

/** 场景相关候选词（按相关性排序，可分页） */
wordbankRouter.get(
  "/scenes/:slug/words",
  h(async (req, res) => {
    const { take, skip, page } = parsePage(req.query as Record<string, unknown>);
    const scene = await prisma.sceneCategory.findUnique({ where: { slug: req.params.slug } });
    if (!scene) return fail(res, "NOT_FOUND", `场景 ${req.params.slug} 不存在`, 404);
    const where: Prisma.WordSceneRelationWhereInput = {
      sceneId: scene.id,
      ...(splitCsv(req.query.exam).length
        ? { word: { examTags: { some: { exam: { slug: { in: splitCsv(req.query.exam) } } } } } }
        : {}),
      ...(splitCsv(req.query.pos).length ? { word: pgOnly<Prisma.WordWhereInput>({ posList: { hasSome: splitCsv(req.query.pos) } }) } : {}),
    };
    const [total, rows] = await Promise.all([
      prisma.wordSceneRelation.count({ where }),
      prisma.wordSceneRelation.findMany({
        where,
        include: { word: { include: WORD_INCLUDE } },
        orderBy: [{ relevance: "desc" }, { word: { lemma: "asc" } }],
        take,
        skip,
      }),
    ]);
    return ok(res, {
      scene: { slug: scene.slug, nameZh: scene.nameZh, nameEn: scene.nameEn, description: scene.description },
      page,
      limit: take,
      total,
      totalPages: Math.ceil(total / take),
      items: rows.map((r) => ({
        ...serializeWord(r.word),
        sceneMatch: { relevance: r.relevance, visualScore: r.visualScore, drawable: r.drawable, senseId: r.senseId },
      })),
    });
  }),
);

/** 词库统计 */
wordbankRouter.get(
  "/stats",
  h(async (_req, res) => {
    const stats = await wordbankStats();
    const sceneCounts = await prisma.wordSceneRelation.groupBy({ by: ["sceneId"], _count: { _all: true } });
    const scenes = await prisma.sceneCategory.findMany({ select: { id: true, slug: true, nameZh: true, groupNameZh: true }, orderBy: { sortOrder: "asc" } });
    return ok(res, {
      ...stats,
      scenes: {
        total: scenes.length,
        list: scenes.map((s) => ({
          slug: s.slug,
          nameZh: s.nameZh,
          groupNameZh: s.groupNameZh,
          wordCount: sceneCounts.find((c) => c.sceneId === s.id)?._count._all ?? 0,
        })),
      },
    });
  }),
);
