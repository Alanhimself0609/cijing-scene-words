import { prisma } from "../db.js";
import { anyColumn } from "../db-compat.js";
import { serializeWord, WORD_INCLUDE } from "./wordbank.js";
/** 需求给定的权重（可在 /api/v1/words/recommend 的 weights 参数中覆盖） */
export const DEFAULT_WEIGHTS = {
    scene: 0.35, // 场景相关性
    exam: 0.25, // 考试匹配
    polysemy: 0.15, // 多义词价值
    viz: 0.15, // 可视化程度
    freq: 0.1, // 日常使用频率
};
const MAX_FREQ = 15000;
function hashJitter(text, seed) {
    let h = 2166136261 ^ seed;
    for (let i = 0; i < text.length; i++) {
        h ^= text.charCodeAt(i);
        h = Math.imul(h, 16777619);
    }
    // 映射到 [-0.06, 0.06]，只做轻微顺序扰动，不改变「是否合适」的判断
    return ((h >>> 0) % 1000) / 1000 * 0.12 - 0.06;
}
export async function recommendWords(input) {
    const limit = Math.min(Math.max(input.limit ?? 12, 1), 50);
    const weights = { ...DEFAULT_WEIGHTS, ...input.weights };
    const scene = await prisma.sceneCategory.findUnique({ where: { slug: input.scene } });
    if (!scene)
        return { error: "SCENE_NOT_FOUND" };
    const relations = await prisma.wordSceneRelation.findMany({
        where: { sceneId: scene.id },
        include: { word: { include: WORD_INCLUDE }, sense: true },
        orderBy: { relevance: "desc" },
    });
    const locked = input.locked ?? [];
    const explicitExclude = new Set(input.exclude ?? []);
    // 已掌握（stage>=3）与该用户最近 3 次推荐过的词：默认不再推
    let masteredIds = [];
    let recentIds = [];
    if (input.userKey) {
        const [records, logs] = await Promise.all([
            prisma.learningRecord.findMany({
                where: { userKey: input.userKey, stage: { gte: 3 } },
                select: { wordId: true },
            }),
            prisma.recommendationLog.findMany({
                where: { userKey: input.userKey, sceneId: scene.id },
                orderBy: { createdAt: "desc" },
                take: 3,
                select: { wordIds: true },
            }),
        ]);
        masteredIds = [...new Set(records.map((r) => r.wordId))];
        recentIds = [...new Set(logs.flatMap((l) => l.wordIds))];
    }
    const byWordId = new Map(relations.map((r) => [r.wordId, r]));
    const lockedRows = locked.map((id) => byWordId.get(id)).filter((r) => Boolean(r));
    const goalSet = new Set((input.exams ?? []).map((e) => e.toLowerCase()));
    const dropped = [];
    const usedWeights = {};
    const scored = relations
        .filter((r) => !locked.includes(r.wordId))
        .filter((r) => !explicitExclude.has(r.wordId))
        .filter((r) => !masteredIds.includes(r.wordId))
        .filter((r) => !recentIds.includes(r.wordId))
        .map((r) => {
        const w = r.word;
        const comps = {};
        comps.scene = Math.max(0, Math.min(1, r.relevance / 100));
        comps.viz = Math.max(0, Math.min(1, r.visualScore / 100));
        // 考试维度：请求了目标但该词没有任何考试标签 → 视为数据缺失，交回权重
        if (goalSet.size > 0 && w.examTags.length > 0) {
            const matched = new Set();
            for (const t of w.examTags)
                if (goalSet.has(t.exam.slug))
                    matched.add(t.exam.slug);
            comps.exam = matched.size / goalSet.size;
        }
        if (w.senses.length > 0) {
            const n = w.senses.length;
            comps.polysemy = n >= 3 ? 1 : n === 2 ? 0.6 : 0.3;
        }
        if (w.frequency != null && w.frequency > 0) {
            comps.freq = 1 - Math.min(w.frequency, MAX_FREQ) / MAX_FREQ;
        }
        const keys = Object.keys(comps);
        const totalW = keys.reduce((s, k) => s + weights[k], 0);
        let score = 0;
        if (totalW > 0) {
            let acc = 0;
            for (const k of keys) {
                acc += weights[k] * (comps[k] ?? 0);
                usedWeights[k] = weights[k];
            }
            score = (acc / totalW) * 100;
        }
        if (input.seed != undefined)
            score += hashJitter(w.lemma, input.seed);
        score += (r.weight - 1) * 5; // 人工调权
        const breakdown = {
            scene: comps.scene != undefined ? +(comps.scene * 100).toFixed(1) : null,
            exam: comps.exam != undefined ? +(comps.exam * 100).toFixed(1) : null,
            polysemy: comps.polysemy != undefined ? +(comps.polysemy * 100).toFixed(1) : null,
            viz: comps.viz != undefined ? +(comps.viz * 100).toFixed(1) : null,
            freq: comps.freq != undefined ? +(comps.freq * 100).toFixed(1) : null,
        };
        return { relation: r, score, breakdown, comps };
    });
    for (const k of Object.keys(weights))
        if (!usedWeights[k])
            dropped.push(k);
    scored.sort((a, b) => b.score - a.score || a.relation.word.lemma.localeCompare(b.relation.word.lemma));
    const picked = [...lockedRows.map((r) => ({ relation: r, score: null, breakdown: null, comps: {} })), ...scored.slice(0, Math.max(0, limit - lockedRows.length))];
    const payload = picked.map((p) => ({
        ...serializeWord(p.relation.word),
        matchScore: p.score == null ? null : +p.score.toFixed(1),
        scoreBreakdown: p.breakdown,
        sceneMatch: {
            slug: scene.slug,
            nameZh: scene.nameZh,
            relevance: p.relation.relevance,
            visualScore: p.relation.visualScore,
            drawable: p.relation.drawable,
            senseId: p.relation.senseId,
            curatedNote: p.relation.curatedNote,
        },
        // 场景义与词条通用义分开：优先人工核定的场景释义，其次该场景所绑义项的中文，
        // 两者都没有就留空，绝不拿其他义项的中文凑数
        sceneGloss: {
            glossZh: p.relation.curatedGlossZh ?? p.relation.sense?.glossZh ?? null,
            curatedGlossZh: p.relation.curatedGlossZh ?? null,
            definitionEn: p.relation.sense?.definitionEn ?? null,
            reviewStatus: p.relation.glossReviewStatus,
            source: p.relation.glossSource ??
                (p.relation.sense?.glossZh ? "ECDICT 释义（按词性顺序对齐，待审）" : null),
        },
        locked: locked.includes(p.relation.wordId),
    }));
    if (input.userKey && input.logRecommendation !== false && payload.length) {
        await prisma.recommendationLog.create({
            data: {
                userKey: input.userKey,
                sceneId: scene.id,
                examSlugs: anyColumn([...goalSet]),
                wordIds: anyColumn(payload.map((p) => p.id)),
            },
        });
    }
    const sceneTotal = relations.length;
    return {
        items: payload,
        meta: {
            scene: { slug: scene.slug, nameZh: scene.nameZh, nameEn: scene.nameEn, groupNameZh: scene.groupNameZh },
            exams: [...goalSet],
            requested: limit,
            returned: payload.length,
            shortfall: Math.max(0, limit - payload.length),
            sceneCandidateTotal: sceneTotal,
            evaluated: scored.length,
            excluded: { mastered: masteredIds.length, recent: recentIds.length, explicit: explicitExclude.size },
            effectiveWeights: usedWeights,
            droppedDimensions: dropped,
            note: payload.length < limit
                ? `该场景在排除已掌握与近期推荐后只剩 ${payload.length} 个候选（场景共 ${sceneTotal} 词），未做任何填充。`
                : undefined,
        },
    };
}
/**
 * 替换指定单词：候选必须与「当前已选 / 锁定 / 被替换词 / 已掌握 / 近期推荐」全部互斥。
 * 与「重新推荐」的区别：重推会把锁定词置顶保留，换词则把锁定词彻底排除出候选池。
 */
export async function replaceWord(input) {
    const limit = Math.min(Math.max(input.limit ?? 3, 1), 10);
    const blocked = [
        ...(input.exclude ?? []),
        ...(input.locked ?? []),
        ...(input.currentIds ?? []),
        input.replaceWordId,
    ];
    const res = await recommendWords({
        ...input,
        locked: [], // 换词不保留锁定行，避免锁定词被当成候选
        exclude: blocked,
        limit,
        logRecommendation: false,
    });
    if ("error" in res)
        return res;
    // 双保险：候选再按 wordId 去重，并且不允许出现在任何已占用的 id 里
    const blockedSet = new Set(blocked);
    const seen = new Set();
    const picked = res.items
        .filter((item) => !blockedSet.has(item.id) && !seen.has(item.id) && seen.add(item.id))
        .slice(0, limit);
    return {
        items: picked,
        meta: {
            ...res.meta,
            requested: limit,
            returned: picked.length,
            shortfall: Math.max(0, limit - picked.length),
            note: picked.length === 0
                ? "该场景已没有可用候选（已选 / 锁定 / 已掌握 / 近期推荐都已排除），未做任何填充。"
                : picked.length < limit
                    ? `该场景只剩 ${picked.length} 个可用候选，未做任何填充。`
                    : undefined,
        },
    };
}
