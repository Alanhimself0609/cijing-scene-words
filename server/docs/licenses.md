# 数据源许可与商用结论

- 核验时间：2026-12-24
- 核验方式：打开原始仓库/发行页的 LICENSE 文件与 README 字段，对照本项目实际导入的字段。
- 声明：本文是工程侧的许可核对记录，不构成法律意见；正式商用前建议再做一次法务复核。

## 1. ECDICT 英汉词典数据库

| 项目 | 内容 |
| --- | --- |
| 来源 | https://github.com/skywind3000/ECDICT |
| 作者 | Linwei / skywind3000 及社区贡献者 |
| 许可 | MIT License（仓库根目录 `LICENSE`） |
| 本项目版本 | master 快照，`ecdict.csv` 63.0 MB（2026-12-24 拉取） |
| 导入字段 | `word`, `phonetic`, `translation`, `definition`, `tag`, `bnc`, `frq`, `exchange` |
| 导入规模 | 11,370 词条（按考试标签 + 词频阈值筛选后的候选集） |
| 商用状态 | approved |

MIT 义务：保留版权声明与许可声明；本项目在 `docs/stats.md` 与页面署名中保留「ECDICT（MIT）」字样。
MIT 允许商用、修改、再分发，但**不提供任何担保**。

**未做的事**：没有把 `ecdict.csv` 原文件提交进仓库或对外分发；只使用衍生的结构化字段。

## 2. Open English WordNet 2024

| 项目 | 内容 |
| --- | --- |
| 来源 | https://github.com/globalwordnet/english-wordnet |
| 上游 | Princeton WordNet（WordNet License）+ Open English WordNet 社区维护 |
| 许可 | CC BY 4.0（发行包内 `LICENSE`） |
| 本项目版本 | `english-wordnet-2024.xml.gz` 12.1 MB |
| 导入字段 | `Lemma`, `Sense`, `Synset.Definition`, `SynsetRelation`, `lexfile` |
| 导入规模 | 29,448 义项挂在 11,370 个词条上（`WordSense` 表） |
| 商用状态 | approved |

CC BY 4.0 义务：必须署名（作者、来源、许可链接）、保留许可声明、标注是否修改。
本项目做法：`DataSource` 表保存 `attribution`、`licenseUrl`、`originalAuthor`，`/api/v1/stats` 与管理页都会展示；
义项标注为「由 Open English WordNet 定义派生，中文释义由 ECDICT 对齐」，属于**修改/衍生**，已在署名中说明。

**没有做的**：没有声称 OEWN 的中文释义归属 OEWN；中文释义来源统一标注为 ECDICT。

## 3. 本项目自有内容

| 项目 | 内容 |
| --- | --- |
| 内容 | 30 个场景目录（`server/data/scenes/*.json`）、场景-词关联度与可视化评分、拳击馆 12 词的策展释义 |
| 许可 | 本项目自有，随项目授权 |
| 商用状态 | approved |

## 4. 未使用的来源（原因）

| 来源 | 未使用原因 |
| --- | --- |
| 考研/四六级真题词表 | 无合法公开授权来源，未导入；因此 `verified=false`、真题频次一律 `null` |
| CMUdict（BSD） | 本期未接入，美式音标缺口如实保留 |
| 任何付费词典 / 在线翻译 API | 不接付费 AI、不接付费词典，避免许可与成本不可控 |

## 5. 商用结论

- ECDICT + OEWN 两份来源都在各自许可下允许商用，条件是**署名 + 保留许可 + 标注修改**，本项目已落实。
- 中文释义来自 ECDICT 的 `translation`，属于 MIT 许可范围，可商用。
- 考试频次、真题标签**没有来源，一律不展示估算值**，因此不存在许可风险。
- 结论：当前词库可在商业产品中使用，但需要保留页面与文档里的署名块；如未来接入新的词表，必须重新走一遍本报告的核验流程。
