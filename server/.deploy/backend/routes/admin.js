import { Router } from "express";
import { prisma } from "../db.js";
import { env } from "../env.js";
import { dbUnavailable, fail, ok, parsePage } from "../lib/http.js";
import { wordbankStats } from "../services/wordbank.js";
import { Prisma } from "@prisma/client";
import { anyColumn, pgOnly } from "../db-compat.js";
/**
 * 管理接口：ADMIN_ENABLED=0 或 token 为空时整组 404（生产默认关闭）。
 * 鉴权头：x-admin-token
 */
export const adminRouter = Router();
adminRouter.use((req, res, next) => {
    if (!env.adminEnabled)
        return fail(res, "ADMIN_DISABLED", "管理接口未启用（ADMIN_ENABLED=0）", 404);
    const token = req.header("x-admin-token") ?? "";
    if (!token || token !== env.ADMIN_TOKEN)
        return fail(res, "UNAUTHORIZED", "管理令牌无效", 401);
    next();
});
/** 把库里 Json 形态的缺口数组统一成 { lemma, reason }，避免前端/报告直接渲染出 [object Object] */
function normalizeGaps(raw) {
    if (!Array.isArray(raw))
        return [];
    return raw.map((g) => {
        if (typeof g === "string")
            return { lemma: g, reason: "ECDICT 无此拼写" };
        if (g && typeof g === "object") {
            const o = g;
            const lemma = o.lemma ?? o.word ?? o.w;
            return {
                lemma: typeof lemma === "string" ? lemma : "未知",
                reason: typeof o.reason === "string" ? o.reason : typeof o.note === "string" ? o.note : "未注明原因",
            };
        }
        return { lemma: String(g), reason: "未注明原因" };
    });
}
adminRouter.get("/overview", async (_req, res) => {
    try {
        const stats = await wordbankStats();
        const [scenes, recentReports, learning] = await Promise.all([
            prisma.sceneCategory.findMany({
                orderBy: { sortOrder: "asc" },
                include: { _count: { select: { words: true } } },
            }),
            prisma.sceneImportReport.findMany({ orderBy: { importedAt: "desc" }, take: 30 }),
            prisma.learningRecord.groupBy({ by: ["stage"], _count: { _all: true } }),
        ]);
        return ok(res, {
            ...stats,
            sceneCoverage: scenes.map((s) => ({
                slug: s.slug,
                nameZh: s.nameZh,
                groupNameZh: s.groupNameZh,
                wordCount: s._count.words,
                coverage: s._count.words >= 50 ? "ok" : s._count.words >= 30 ? "thin" : "gap",
            })),
            importReports: recentReports.map((r) => ({
                sceneSlug: r.sceneSlug,
                curatedCount: r.curatedCount,
                insertedCount: r.insertedCount,
                missingCount: r.missingCount,
                coverage: r.coverage,
                gaps: normalizeGaps(r.gaps),
                importedAt: r.importedAt,
            })),
            learning: learning.map((l) => ({ stage: l.stage, count: l._count._all })),
        });
    }
    catch (err) {
        if (err instanceof Prisma.PrismaClientKnownRequestError)
            return dbUnavailable(res, err);
        throw err;
    }
});
adminRouter.get("/words", async (req, res) => {
    const { take, skip, page } = parsePage(req.query);
    const q = typeof req.query.q === "string" ? req.query.q : "";
    const where = {
        ...(q ? { OR: [{ lemma: { contains: q.toLowerCase() } }, { word: { contains: q } }] } : {}),
        ...(typeof req.query.reviewStatus === "string" && req.query.reviewStatus
            ? { reviewStatus: anyColumn(req.query.reviewStatus) }
            : {}),
    };
    const [total, rows] = await Promise.all([
        prisma.word.count({ where }),
        prisma.word.findMany({
            where,
            take,
            skip,
            orderBy: pgOnly([{ frequency: { sort: "asc", nulls: "last" } }, { lemma: "asc" }]),
            include: {
                source: { select: { id: true, name: true, license: true, commercialStatus: true, repoUrl: true } },
                _count: { select: { senses: true, examTags: true } },
                senses: { orderBy: { senseRank: "asc" }, take: 3, select: { pos: true, glossZh: true, definitionEn: true, synsetId: true } },
                examTags: { select: { tagSource: true, verified: true, exam: { select: { slug: true, nameZh: true } } } },
            },
        }),
    ]);
    return ok(res, { page, limit: take, total, items: rows });
});
adminRouter.get("/sources", async (_req, res) => {
    const sources = await prisma.dataSource.findMany({
        include: { _count: { select: { words: true, senses: true, forms: true } } },
        orderBy: { name: "asc" },
    });
    return ok(res, { items: sources });
});
adminRouter.get("/gaps", async (_req, res) => {
    const latest = await prisma.sceneImportReport.findMany({ orderBy: { importedAt: "desc" } });
    const bySlug = new Map();
    for (const r of latest)
        if (!bySlug.has(r.sceneSlug))
            bySlug.set(r.sceneSlug, r);
    const items = [...bySlug.values()].map((r) => ({
        sceneSlug: r.sceneSlug,
        curatedCount: r.curatedCount,
        insertedCount: r.insertedCount,
        missingCount: r.missingCount,
        coverage: r.coverage,
        gaps: normalizeGaps(r.gaps),
        importedAt: r.importedAt,
    }));
    const missingPhonetic = await prisma.word.count({ where: { OR: [{ phoneticUk: null }, { phoneticUk: "" }] } });
    const missingGloss = await prisma.word.count({ where: { senses: { none: { glossZh: { not: null } } } } });
    const pending = await prisma.word.count({ where: { reviewStatus: "pending" } });
    return ok(res, {
        items,
        dataGaps: {
            noUsPhonetic: { count: missingPhonetic, note: "ECDICT 仅提供单一音标，美式音标待接 CMUdict（BSD）后补齐" },
            noChineseGloss: { count: missingGloss, note: "ECDICT translation 为空或无法按词性对齐 → 中文释义留空" },
            pendingReview: { count: pending, note: "待人工抽检的词条" },
            unverifiedExamTags: { note: "考试标签全部为 ECDICT 大纲标注（候选级，verified=false），真题频次一律为空" },
            examListStatus: {
                note: "四级/六级/考研/雅思/日常 五类均有 ECDICT 候选标签，但都没有正式核验词表，接口已如实标注 hasVerifiedList=false",
            },
        },
    });
});
adminRouter.post("/learning", async (req, res) => {
    const body = req.body ?? {};
    if (typeof body.userKey !== "string" || typeof body.wordId !== "string") {
        return fail(res, "INVALID_INPUT", "需要 userKey 与 wordId", 400);
    }
    const stage = Math.min(Math.max(Number(body.stage ?? 0) || 0, 0), 3);
    const record = await prisma.learningRecord.upsert({
        where: { userKey_wordId_senseKey: { userKey: body.userKey, wordId: body.wordId, senseKey: String(body.senseKey ?? "") } },
        create: {
            userKey: body.userKey,
            wordId: body.wordId,
            senseKey: String(body.senseKey ?? ""),
            senseId: typeof body.senseId === "string" ? body.senseId : null,
            stage,
            status: stage >= 3 ? "mastered" : "learning",
            reviews: 1,
            lastRatedAt: new Date(),
        },
        update: {
            stage,
            status: stage >= 3 ? "mastered" : "learning",
            reviews: { increment: 1 },
            lastRatedAt: new Date(),
        },
    });
    return ok(res, record);
});
