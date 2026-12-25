/**
 * 场景释义审核清单生成脚本。
 * 对 30 个场景各自「默认推荐的首批 12 词」（不含用户去重干扰）逐条列出：
 * 原始释义 / 当前场景释义 / 问题原因 / 建议义项 / 依据来源 / 审核状态 / 是否已修复。
 * 未人工核定的条目一律写「待人工校对（不猜测）」，不批量编造中文释义。
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { prisma } from "../src/db.js";
import { recommendWords } from "../src/services/recommend.js";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const OUT_DIR = join(ROOT, "preview", "wordbank-fix");

async function main() {
  const scenes = await prisma.sceneCategory.findMany({ orderBy: [{ sortOrder: "asc" }, { slug: "asc" }] });
  const rows: string[] = [];
  let curated = 0;
  let pending = 0;
  let noGloss = 0;

  for (const scene of scenes) {
    const res = await recommendWords({ scene: scene.slug, limit: 12, logRecommendation: false });
    if ("error" in res) continue;
    for (const item of res.items) {
      const g = item.sceneGloss;
      const original = item.glossZh ?? "—";
      const current = g.curatedGlossZh ?? g.glossZh ?? "—";
      let reason: string;
      let status = "待审";
      let fixed = "否";
      if (g.reviewStatus === "curated") {
        reason = "启发式按词性顺序对齐，与本场景义项不符；已人工核定";
        status = "已核定";
        fixed = "是";
        curated += 1;
      } else if (!g.glossZh) {
        reason = "该场景所绑义项没有中文释义（不拿别的义项凑）";
        noGloss += 1;
        pending += 1;
      } else {
        reason = "中文释义为 ECDICT 按词性顺序对齐的结果，未逐条核对本义项定义";
        pending += 1;
      }
      rows.push(
        `| ${scene.nameZh} | ${item.lemma} | ${original} | ${current} | ${reason} | ${
          g.reviewStatus === "curated" ? current : "待人工校对（不猜测）"
        } | ${g.source ?? "—"} | ${status} | ${fixed} |`,
      );
    }
  }

  const approvedButPending = await prisma.wordSceneRelation.count({
    where: { glossReviewStatus: "pending", word: { reviewStatus: "approved" } },
  });
  const total = await prisma.wordSceneRelation.count();
  const curatedCount = await prisma.wordSceneRelation.count({ where: { glossReviewStatus: "curated" } });

  const md = [
    "# 场景释义审核清单",
    "",
    `- 生成时间：${new Date().toLocaleString("zh-CN", { hour12: false })}`,
    "- 生成命令：cd server && npx tsx scripts/audit-scene-gloss.ts",
    `- 覆盖范围：${scenes.length} 个场景 × 默认推荐首批 12 词（共 ${rows.length} 条）`,
    "",
    "## 统计",
    "",
    "| 项目 | 数量 |",
    "| --- | --- |",
    `| 场景-词关联总数 | ${total} |`,
    `| 场景释义已人工核定 | ${curatedCount} |`,
    `| 场景释义待审 | ${total - curatedCount} |`,
    `| 其中「词条 approved 但场景义项未核」 | ${approvedButPending} |`,
    `| 本清单内无中文场景释义的条目 | ${noGloss} |`,
    "",
    "> 词条级 `approved` 只代表词条本身导入可用，**不代表场景义项已核**；场景义项的状态看本表的「审核状态」。",
    "> 未人工核定的条目不做批量翻译，也不猜测，统一标注待审。",
    "",
    "## 明细",
    "",
    "| 场景 | 英文单词 | 原始释义（词条第 1 义） | 当前场景释义 | 问题原因 | 建议义项 | 依据来源 | 审核状态 | 是否已修复 |",
    "| --- | --- | --- | --- | --- | --- | --- | --- | --- |",
    ...rows,
    "",
  ].join("\n");

  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(join(OUT_DIR, "scene-gloss-review.md"), md, "utf8");
  console.log(`[gloss-audit] ${rows.length} 条 · 已核定 ${curated} · 待审 ${pending} · 无中文 ${noGloss}`);
  console.log(`[gloss-audit] 写入 preview/wordbank-fix/scene-gloss-review.md`);
  await prisma.$disconnect();
}

void main().catch(async (err) => {
  console.error("[gloss-audit] 失败", err);
  await prisma.$disconnect().catch(() => {});
  process.exit(1);
});
