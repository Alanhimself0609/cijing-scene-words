import { prisma } from "../src/db.js";

/**
 * 基础字典数据：数据来源台账 + 5 个考试类别。
 * 幂等 upsert：可反复执行。
 */

const SOURCES = [
  {
    id: "src-ecdict",
    name: "ECDICT 英汉词典数据库",
    repoUrl: "https://github.com/skywind3000/ECDICT",
    version: "master@2026-12-24（ecdict.csv 63.0 MB）",
    license: "MIT",
    licenseUrl: "https://github.com/skywind3000/ECDICT/blob/master/LICENSE",
    originalAuthor: "Linwei / skywind3000 及社区贡献者",
    dataOrigin: "该项目由多个开源词典整理聚合而成（README 说明数据来自网络开源词典集合）",
    commercialStatus: "approved" as const,
    attribution: "词条、音标、词形变化、中文释义、词频位次来自 ECDICT（MIT License）© Linwei / skywind3000",
    fieldsUsed: ["word", "phonetic", "translation", "definition", "tag", "bnc", "frq", "exchange"],
    notes:
      "仓库级 MIT。中文释义与部分词条为聚合整理内容，商业化上线前建议做法务复核并保留署名；本期只使用词典字段，不使用音源与例句。",
  },
  {
    id: "src-oewn",
    name: "Open English WordNet 2024",
    repoUrl: "https://github.com/globalwordnet/english-wordnet",
    version: "2024（english-wordnet-2024.xml.gz 12.1 MB）",
    license: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
    originalAuthor: "Open English WordNet 团队（衍生自 Princeton WordNet 3.0）",
    dataOrigin: "Princeton WordNet 3.0 的开放扩展版（WN-LMF 1.3）",
    commercialStatus: "approved" as const,
    attribution:
      "英文释义、词性、同义词与上下位关系来自 Open English WordNet 2024（CC BY 4.0），其衍生于 Princeton WordNet 3.0（WordNet 3.0 License）。使用时保留本署名与许可证链接。",
    fieldsUsed: ["Lemma", "Sense", "Synset.Definition", "SynsetRelation", "lexfile"],
    notes: "CC BY 4.0 允许商业使用，必须署名、附许可证链接并标注修改（本期做了义项裁剪与中文释义对齐）。",
  },
  {
    id: "src-curated-scenes",
    name: "词境场景策展词表",
    repoUrl: "https://github.com/（本项目私有内容，不适用开源协议）",
    version: "v1（2026-12-24）",
    license: "本项目自有内容",
    licenseUrl: null,
    originalAuthor: "词境项目组",
    dataOrigin: "按真实语义人工策展的「单词 × 场景」关联（相关性 / 可视化程度 / 可绘制对象）",
    commercialStatus: "approved" as const,
    attribution: "场景关联标注为词境项目自有内容",
    fieldsUsed: ["relevance", "visual_score", "drawable", "weight"],
    notes: "仅标注「某词属于某场景」与可绘制提示，不引入任何第三方词书内容。",
  },
];

const EXAMS = [
  {
    id: "exam-everyday",
    slug: "everyday",
    nameZh: "日常英语",
    nameEn: "Everyday English",
    level: 1,
    hasVerifiedList: false,
    hasRealFrequency: false,
    note: "本项目自有词频规则（ECDICT frq 或 bnc ≤ 3000），不是官方词表，接口中标记 tag_source=frequency-rule。",
  },
  {
    id: "exam-cet4",
    slug: "cet4",
    nameZh: "英语四级",
    nameEn: "CET-4",
    level: 2,
    hasVerifiedList: false,
    hasRealFrequency: false,
    note: "标签来自 ECDICT tag=cet4（大纲标注，候选级），无正式核验词表与真题频次。",
  },
  {
    id: "exam-cet6",
    slug: "cet6",
    nameZh: "英语六级",
    nameEn: "CET-6",
    level: 3,
    hasVerifiedList: false,
    hasRealFrequency: false,
    note: "标签来自 ECDICT tag=cet6（大纲标注，候选级），无正式核验词表与真题频次。",
  },
  {
    id: "exam-kaoyan",
    slug: "kaoyan",
    nameZh: "考研英语",
    nameEn: "Postgraduate Entrance Exam English",
    level: 4,
    hasVerifiedList: false,
    hasRealFrequency: false,
    note: "标签来自 ECDICT tag=ky（大纲标注，候选级）；考研真题词表暂无合法来源，真题频次为空。",
  },
  {
    id: "exam-ielts",
    slug: "ielts",
    nameZh: "雅思英语",
    nameEn: "IELTS",
    level: 5,
    hasVerifiedList: false,
    hasRealFrequency: false,
    note: "标签来自 ECDICT tag=ielts（大纲标注，候选级），无正式核验词表与真题频次。",
  },
];

async function main() {
  for (const s of SOURCES) {
    await prisma.dataSource.upsert({
      where: { id: s.id },
      create: s,
      update: { ...s, importedAt: new Date("2026-12-24T00:00:00+08:00") },
    });
  }
  for (const e of EXAMS) {
    await prisma.examCategory.upsert({ where: { id: e.id }, create: e, update: e });
  }
  console.log(`[seed] 数据来源 ${SOURCES.length} 条，考试类别 ${EXAMS.length} 条`);
}

main()
  .catch((e) => {
    console.error("[seed] 失败", e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
