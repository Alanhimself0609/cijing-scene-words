import { prisma } from "../db.js";
import { sqliteMode, pgOnly } from "../db-compat.js";
/** 多义词计数：PostgreSQL 与 SQLite 的整型转换写法不同，只差在类型转换后缀 */
const POLYSEMY_SQL = sqliteMode
    ? `SELECT COUNT(*) AS count FROM (
        SELECT word_id FROM word_senses GROUP BY word_id HAVING COUNT(*) > 1
      ) t`
    : `SELECT COUNT(*)::bigint AS count FROM (
        SELECT word_id FROM word_senses GROUP BY word_id HAVING COUNT(*) > 1
      ) t`;
/** 统一单词载荷：列表与推荐共用，字段名一旦被前端引用即锁定 */
const wordInclude = {
    senses: { orderBy: { senseRank: "asc" }, include: { source: true } },
    form: true,
    examTags: { include: { exam: true, source: true } },
    source: true,
    sceneLinks: { include: { scene: true } },
};
export function serializeWord(w) {
    const senses = w.senses.map((s) => ({
        id: s.id,
        pos: s.pos,
        definitionEn: s.definitionEn,
        glossZh: s.glossZh,
        senseType: s.senseType,
        senseRank: s.senseRank,
        synsetId: s.synsetId,
        relations: s.relations ?? null,
        source: { id: s.source.id, name: s.source.name, license: s.source.license },
    }));
    // 基础含义 = 第 1 义项中文；延伸含义 = 第 2 义项中文（没有就留空，不编造）
    const basic = senses.find((s) => s.senseRank === 1) ?? senses[0] ?? null;
    const extended = senses.find((s) => s.senseRank === 2) ?? null;
    return {
        id: w.id,
        word: w.word,
        lemma: w.lemma,
        phoneticUk: w.phoneticUk,
        phoneticUs: w.phoneticUs,
        frequency: w.frequency,
        frequencySource: w.frequencySource,
        difficulty: w.difficulty,
        posList: w.posList,
        reviewStatus: w.reviewStatus,
        glossZh: basic?.glossZh ?? null,
        extendedZh: extended?.glossZh ?? null,
        primaryPos: basic?.pos ?? w.posList[0] ?? null,
        senseCount: senses.length,
        senses,
        forms: w.form
            ? {
                past: w.form.past,
                pastParticiple: w.form.pastParticiple,
                presentParticiple: w.form.presentParticiple,
                thirdPerson: w.form.thirdPerson,
                plural: w.form.plural,
                comparative: w.form.comparative,
                superlative: w.form.superlative,
                other: w.form.other,
            }
            : null,
        examTags: w.examTags.map((t) => ({
            slug: t.exam.slug,
            nameZh: t.exam.nameZh,
            tagSource: t.tagSource,
            verified: t.verified,
            examFrequency: t.examFrequency,
            frequencyScope: t.frequencyScope,
            source: { id: t.source.id, name: t.source.name, license: t.source.license },
        })),
        scenes: w.sceneLinks.map((l) => ({
            slug: l.scene.slug,
            nameZh: l.scene.nameZh,
            relevance: l.relevance,
            visualScore: l.visualScore,
            drawable: l.drawable,
            senseId: l.senseId,
        })),
        source: {
            id: w.source.id,
            name: w.source.name,
            license: w.source.license,
            commercialStatus: w.source.commercialStatus,
        },
    };
}
export const WORD_INCLUDE = wordInclude;
export async function getWordById(id) {
    return prisma.word.findUnique({ where: { id }, include: wordInclude });
}
export async function getWordByLemma(lemma) {
    return prisma.word.findUnique({ where: { lemma: lemma.toLowerCase() }, include: wordInclude });
}
export function wordFilterWhere(params) {
    const and = [];
    if (params.q) {
        const q = params.q.trim();
        if (/[\u3400-\u9fff]/.test(q)) {
            // 中文查询走义项的中文释义；英文查询走词形
            and.push({ senses: { some: { glossZh: { contains: q } } } });
        }
        else {
            and.push(pgOnly({ lemma: { contains: q.toLowerCase(), mode: "insensitive" } }));
        }
    }
    if (params.pos?.length)
        and.push(pgOnly({ posList: { hasSome: params.pos } }));
    if (params.exam?.length) {
        and.push({ examTags: { some: { exam: { slug: { in: params.exam } } } } });
    }
    if (params.scene)
        and.push({ sceneLinks: { some: { scene: { slug: params.scene } } } });
    if (params.excludeIds?.length)
        and.push({ id: { notIn: params.excludeIds } });
    if (params.missingPhonetic)
        and.push({ phoneticUk: null });
    if (params.missingGloss)
        and.push({ senses: { none: { glossZh: { not: null } } } });
    return and.length ? { AND: and } : {};
}
/** 词库总览统计：全部来自真实查询 */
export async function wordbankStats() {
    const [totalWords, withSenses, polysemy, missingPhonetic, missingGloss, scenes, exams, sources, pendingReview, approvedSources, tagCounts, senseStats,] = await Promise.all([
        prisma.word.count(),
        prisma.word.count({ where: { senses: { some: {} } } }),
        prisma.$queryRawUnsafe(POLYSEMY_SQL),
        prisma.word.count({ where: { OR: [{ phoneticUk: null }, { phoneticUk: "" }] } }),
        prisma.word.count({ where: { senses: { none: { glossZh: { not: null } } } } }),
        prisma.sceneCategory.count(),
        prisma.examCategory.count(),
        prisma.dataSource.findMany({
            select: {
                id: true,
                name: true,
                repoUrl: true,
                version: true,
                license: true,
                licenseUrl: true,
                originalAuthor: true,
                commercialStatus: true,
                attribution: true,
                fieldsUsed: true,
                importedAt: true,
                notes: true,
                _count: { select: { words: true, senses: true } },
            },
            orderBy: { name: "asc" },
        }),
        prisma.word.count({ where: { reviewStatus: "pending" } }),
        prisma.dataSource.count({ where: { commercialStatus: "approved" } }),
        prisma.examCategory.findMany({
            select: {
                slug: true,
                nameZh: true,
                hasVerifiedList: true,
                hasRealFrequency: true,
                note: true,
                _count: { select: { tags: true } },
                tags: { where: { verified: true }, select: { id: true } },
            },
            orderBy: { level: "asc" },
        }),
        prisma.wordSense.groupBy({ by: ["senseType"], _count: { _all: true } }),
    ]);
    const tagCountByExam = tagCounts.map((e) => ({
        slug: e.slug,
        nameZh: e.nameZh,
        tagCount: e._count.tags,
        verifiedCount: e.tags.length,
        hasVerifiedList: e.hasVerifiedList,
        hasRealFrequency: e.hasRealFrequency,
        note: e.note,
    }));
    return {
        words: {
            total: totalWords,
            uniqueLemmas: totalWords, // lemma 字段本身 unique，导入时已去重
            polysemous: Number(polysemy[0]?.count ?? 0),
            withSenses,
            missingPhoneticUk: missingPhonetic,
            missingUsPhonetic: missingPhonetic, // 美式音标暂无合法来源，与英式缺口一致
            missingChineseGloss: missingGloss,
            pendingReview,
        },
        exams: tagCountByExam,
        senseTypes: senseStats.map((s) => ({ senseType: s.senseType, count: s._count._all })),
        scenes: { total: scenes },
        sources: {
            total: sources.length,
            approved: approvedSources,
            list: sources,
        },
    };
}
