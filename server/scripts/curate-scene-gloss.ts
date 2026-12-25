/**
 * 场景释义人工策展（只改「场景-词」这一层的释义字段，不动词条通用释义）。
 * 依据：拳击场景策展 + ECDICT 词条已含的候选义项；逐条列在 preview/wordbank-fix/scene-gloss-review.md。
 * 未核定的关联一律标记 pending，接口与页面会显示「待审」，不冒充已核验。
 */
import { prisma } from "../src/db.js";

const SOURCE_BOXING = "拳击场景人工策展（本轮整改）＋ ECDICT 词条候选义项";

const BOXING: Array<[lemma: string, gloss: string]> = [
  ["glove", "手套（拳击手套）"],
  ["guard", "防守（护住面部的姿势）"],
  ["punch", "用拳击打"],
  ["hook", "勾拳"],
  ["coach", "教练"],
  ["combination", "组合拳"],
  ["counter", "反击"],
  ["opponent", "对手"],
  ["rope", "拳台围绳"],
  ["belt", "腰带"],
  ["strike", "打击"],
  ["champion", "冠军"],
  ["ring", "拳台（擂台）"],
];

async function main() {
  const scene = await prisma.sceneCategory.findUnique({ where: { slug: "boxing" } });
  if (!scene) throw new Error("boxing 场景不存在");

  let curated = 0;
  for (const [lemma, gloss] of BOXING) {
    const word = await prisma.word.findUnique({ where: { lemma } });
    if (!word) {
      console.warn(`[gloss] 词库没有 ${lemma}，跳过`);
      continue;
    }
    const rel = await prisma.wordSceneRelation.findUnique({
      where: { wordId_sceneId: { wordId: word.id, sceneId: scene.id } },
    });
    if (!rel) {
      console.warn(`[gloss] ${lemma} 未关联拳击场景，跳过`);
      continue;
    }
    await prisma.wordSceneRelation.update({
      where: { id: rel.id },
      data: {
        curatedGlossZh: gloss,
        glossSource: SOURCE_BOXING,
        glossReviewStatus: "curated",
      },
    });
    curated += 1;
  }

  const pending = await prisma.wordSceneRelation.updateMany({
    where: { curatedGlossZh: null, glossReviewStatus: "unreviewed" },
    data: { glossReviewStatus: "pending" },
  });

  const total = await prisma.wordSceneRelation.count();
  console.log(`[gloss] 人工核定 ${curated} 条，标记待审 ${pending.count} 条，关联总数 ${total}`);
  await prisma.$disconnect();
}

void main().catch(async (err) => {
  console.error("[gloss] 失败", err);
  await prisma.$disconnect().catch(() => {});
  process.exit(1);
});
