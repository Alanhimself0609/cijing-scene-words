# 词库统计快照

- 生成时间：2026/12/24 16:29:25
- 生成方式：`cd server && npm run data:reports`（直接查询 PostgreSQL，无手工填数）

## 词条

| 指标 | 数值 | 说明 |
| --- | --- | --- |
| 词条总数 | 11370 | lemma 唯一，导入时已去重 |
| 有义项的词 | 10829 | 关联 Open English WordNet 后 |
| 多义词（≥2 义项） | 8368 | 按义项拆分，不做合并 |
| 义项总数 | 30622 | 按 senseType 汇总 |
| 缺英式音标 | 634 | 美式音标同样缺，ECDICT 只给一套音标 |
| 缺中文释义 | 1211 | 无合法对齐时留空，不编造 |
| 待人工审核 | 845 | 见 gaps.md |

## 义项类型分布

| senseType | 数量 |
| --- | --- |
| literal | 14693 |
| extended | 15929 |

## 考试标签

| 考试 | slug | 标签数 | 已核验 | 正式核验词表 | 真题频率 |
| --- | --- | --- | --- | --- | --- |
| 日常英语 | everyday | 3267 | 0 | 无 | 无 |
| 英语四级 | cet4 | 3846 | 0 | 无 | 无 |
| 英语六级 | cet6 | 5406 | 0 | 无 | 无 |
| 考研英语 | kaoyan | 4801 | 0 | 无 | 无 |
| 雅思英语 | ielts | 5038 | 0 | 无 | 无 |

> 所有考试标签均为 ECDICT 的 tag 字段（大纲标注，候选级，verified=false）。5 类考试目前都没有正式核验词表与真题频率，接口中相关字段一律为 `null`，本报告也不编造频次。

## 场景

| 指标 | 数值 |
| --- | --- |
| 场景数 | 30 |
| 场景-词关联数 | 1573 |
| 被 ≥2 个场景共用的词 | 221 |

## 数据来源与许可

| 名称 | 版本 | 许可 | 商用状态 | 词条 | 义项 | 用到的字段 |
| --- | --- | --- | --- | --- | --- | --- |
| 词境场景策展词表 | v1（2026-12-24） | 本项目自有内容 | approved | 0 | 0 | relevance, visual_score, drawable, weight |
| ECDICT 英汉词典数据库 | master@2026-12-24（ecdict.csv 63.0 MB） | MIT | approved | 11370 | 1174 | word, phonetic, translation, definition, tag, bnc, frq, exchange |
| Open English WordNet 2024 | 2024（english-wordnet-2024.xml.gz 12.1 MB） | CC BY 4.0 | approved | 0 | 29448 | Lemma, Sense, Synset.Definition, SynsetRelation, lexfile |
