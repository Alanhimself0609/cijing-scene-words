/**
 * 交付物生成脚本：把数据库里的真实数字写成 Markdown 报告。
 * 运行：npm run data:reports
 * 产物：docs/stats.md / docs/scene-coverage.md / docs/gaps.md
 * 注意：所有数字都来自当前数据库查询，不做任何估算或填充。
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { prisma } from "../src/db.js";
import { wordbankStats } from "../src/services/wordbank.js";

const DOCS = join(dirname(fileURLToPath(import.meta.url)), "..", "docs");
const stash = new Date().toLocaleString("zh-CN", { hour12: false });

function write(name: string, content: string) {
  writeFileSync(join(DOCS, name), content, "utf8");
  console.log(`[reports] 写入 docs/${name}`);
}

async function main() {
  mkdirSync(DOCS, { recursive: true });
  const stats = await wordbankStats();

  const [relCount, wordRelCount, scenes, reports, reviewSamples] = await Promise.all([
    prisma.wordSceneRelation.count(),
    prisma.wordSceneRelation.groupBy({ by: ["wordId"], _count: { _all: true } }),
    prisma.sceneCategory.findMany({
      orderBy: [{ sortOrder: "asc" }, { slug: "asc" }],
      include: { _count: { select: { words: true } } },
    }),
    prisma.sceneImportReport.findMany({ orderBy: { importedAt: "desc" } }),
    prisma.word.findMany({
      where: { reviewStatus: "pending" },
      take: 12,
      orderBy: { frequency: { sort: "asc", nulls: "last" } },
      include: { senses: { orderBy: { senseRank: "asc" }, take: 3 } },
    }),
  ]);

  /* ---------- stats.md ---------- */
  const examRows = stats.exams
    .map((e) => `| ${e.nameZh} | ${e.slug} | ${e.tagCount} | ${e.verifiedCount} | ${e.hasVerifiedList ? "有" : "无"} | ${e.hasRealFrequency ? "有" : "无"} |`)
    .join("\n");
  const sourceRows = stats.sources.list
    .map(
      (s) =>
        `| ${s.name} | ${s.version ?? "—"} | ${s.license} | ${s.commercialStatus} | ${s._count.words} | ${s._count.senses} | ${(s.fieldsUsed ?? []).join(", ")} |`,
    )
    .join("\n");
  const senseRows = stats.senseTypes.map((s) => `| ${s.senseType ?? "未标注"} | ${s.count} |`).join("\n");

  write(
    "stats.md",
    `# 词库统计快照

- 生成时间：${stash}
- 生成方式：\`cd server && npm run data:reports\`（直接查询 PostgreSQL，无手工填数）

## 词条

| 指标 | 数值 | 说明 |
| --- | --- | --- |
| 词条总数 | ${stats.words.total} | lemma 唯一，导入时已去重 |
| 有义项的词 | ${stats.words.withSenses} | 关联 Open English WordNet 后 |
| 多义词（≥2 义项） | ${stats.words.polysemous} | 按义项拆分，不做合并 |
| 义项总数 | ${stats.senseTypes.reduce((s, i) => s + i.count, 0)} | 按 senseType 汇总 |
| 缺英式音标 | ${stats.words.missingPhoneticUk} | 美式音标同样缺，ECDICT 只给一套音标 |
| 缺中文释义 | ${stats.words.missingChineseGloss} | 无合法对齐时留空，不编造 |
| 待人工审核 | ${stats.words.pendingReview} | 见 gaps.md |

## 义项类型分布

| senseType | 数量 |
| --- | --- |
${senseRows}

## 考试标签

| 考试 | slug | 标签数 | 已核验 | 正式核验词表 | 真题频率 |
| --- | --- | --- | --- | --- | --- |
${examRows}

> 所有考试标签均为 ECDICT 的 tag 字段（大纲标注，候选级，verified=false）。5 类考试目前都没有正式核验词表与真题频率，接口中相关字段一律为 \`null\`，本报告也不编造频次。

## 场景

| 指标 | 数值 |
| --- | --- |
| 场景数 | ${stats.scenes.total} |
| 场景-词关联数 | ${relCount} |
| 被 ≥2 个场景共用的词 | ${wordRelCount.filter((w) => w._count._all > 1).length} |

## 数据来源与许可

| 名称 | 版本 | 许可 | 商用状态 | 词条 | 义项 | 用到的字段 |
| --- | --- | --- | --- | --- | --- | --- |
${sourceRows}
`,
  );

  /* ---------- scene-coverage.md ---------- */
  const coverageOf = (n: number) => (n >= 50 ? "达标" : n >= 30 ? "偏薄" : "缺口");
  const sceneRows = scenes
    .map((s) => `| ${s.groupNameZh} | ${s.nameZh} | \`${s.slug}\` | ${s._count.words} | ${coverageOf(s._count.words)} |`)
    .join("\n");
  const gapScenes = scenes.filter((s) => s._count.words < 50);
  const gapText = (gaps: unknown) => {
    if (!Array.isArray(gaps) || gaps.length === 0) return "—";
    return gaps
      .map((g) => {
        if (typeof g === "string") return g;
        if (g && typeof g === "object") {
          const o = g as Record<string, unknown>;
          const lemma = o.lemma ?? o.word ?? o.w;
          const reason = o.reason ?? o.note;
          return `${typeof lemma === "string" ? lemma : "未知"}（${typeof reason === "string" ? reason : "未注明原因"}）`;
        }
        return String(g);
      })
      .join("、");
  };
  const reportRows = reports
    .map((r) => `| \`${r.sceneSlug}\` | ${r.curatedCount} | ${r.insertedCount} | ${r.missingCount} | ${gapText(r.gaps)} |`)
    .join("\n");

  write(
    "scene-coverage.md",
    `# 场景覆盖报告

- 生成时间：${stash}
- 口径：每个场景的目标是 50–100 个真实语义关联词；不足 50 就如实标为「偏薄 / 缺口」，不做灌水填充。

## 30 个场景

| 分组 | 场景 | slug | 关联词数 | 覆盖状态 |
| --- | --- | --- | --- | --- |
${sceneRows}

合计：${scenes.length} 个场景，${relCount} 条场景-词关联；达标（≥50 词）${scenes.length - gapScenes.length} 个，未达标 ${gapScenes.length} 个。

## 五优先场景

| 场景 | 关联词数 | 说明 |
| --- | --- | --- |
| 拳击 boxing | ${scenes.find((s) => s.slug === "boxing")?._count.words ?? 0} | 首个演示场景，含画面热点 |
| 摄影 photography | ${scenes.find((s) => s.slug === "photography")?._count.words ?? 0} | — |
| 编程 programming | ${scenes.find((s) => s.slug === "programming")?._count.words ?? 0} | — |
| 健身 fitness | ${scenes.find((s) => s.slug === "fitness")?._count.words ?? 0} | — |
| 咖啡店 cafe | ${scenes.find((s) => s.slug === "cafe")?._count.words ?? 0} | — |

## 最近一次导入的缺口

| 场景 | 策展词数 | 实际入库 | 未入库 | 未入库词（ECDICT 无此拼写） |
| --- | --- | --- | --- | --- |
${reportRows}

> 「未入库」不是 bug，而是 ECDICT 中确实没有该拼写；补齐需要新增合法数据源，或由人工策展时改用标准词形。
`,
  );

  /* ---------- gaps.md ---------- */
  const pendingRows = reviewSamples
    .map(
      (w) =>
        `| ${w.lemma} | ${(w.senses.map((s) => `${s.pos ?? "-"}: ${s.glossZh ?? "—"}`).join(" / ") || "—")} | ${w.frequency ?? "—"} |`,
    )
    .join("\n");

  write(
    "gaps.md",
    `# 数据缺口与待审核清单

- 生成时间：${stash}
- 原则：缺口只记录、不填充；需要人工确认后才能改状态。

## 1. 释义对齐风险（启发式）

ECDICT 的 \`translation\` 是一行按词性排列的中文释义，Open English WordNet 的义项按 synset 排序。当前导入按「词性顺序」做对齐，多个义项时可能出现「第 1 义项拿到第 2 个中文释义」的情况。

- 已实测样例：\`ring\` 在拳击场景应为「拳击台」，启发式给出的第 1 义项是「环」。
- 影响范围：所有 \`senseCount ≥ 2\` 的词（共 ${stats.words.polysemous} 个）都有潜在风险，需要抽样人工校对。
- 处理方式：这些词条的 \`reviewStatus\` 标为 \`pending\`（当前 ${stats.words.pendingReview} 个），不伪装成已核验。

## 待审核词条抽样（前 12 个）

| 词 | 当前义项（按词性） | 词频位次 |
| --- | --- | --- |
${pendingRows || "| — | — | — |"}

## 2. 音标缺口

- 缺英式音标：${stats.words.missingPhoneticUk}
- 缺美式音标：${stats.words.missingUsPhonetic}
- 原因：ECDICT 只提供一套音标；补美式音标需接入 CMUdict（BSD 许可），本阶段未做。

## 3. 中文释义缺口

- 缺中文释义词条：${stats.words.missingChineseGloss}
- 原因：ECDICT \`translation\` 为空，或无法按词性对齐；一律留空，不编造。

## 4. 考试标签与真题频率

- 现状：5 类考试（日常 / 四级 / 六级 / 考研 / 雅思）都有 ECDICT 候选级标签，但都没有正式核验词表。
- 真题频率：全部为 \`null\`，没有任何估算值。
- 待办：需要合法来源的真题语料或官方大纲，才能把 \`verified\` 置为 true。

## 5. 场景缺口

- 未达 50 词的场景数：${gapScenes.length}（明细见 scene-coverage.md）。
- 未入库的策展词：见 scene-coverage.md 的「最近一次导入的缺口」。
`,
  );

  await prisma.$disconnect();
}

void main().catch(async (err) => {
  console.error("[reports] 失败", err);
  await prisma.$disconnect().catch(() => {});
  process.exit(1);
});
