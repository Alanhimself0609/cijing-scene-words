# 词库 API 文档（v1）

- 服务地址（本机）：`http://127.0.0.1:4000`
- 前端调用入口：同源 `/api/v1/*`（Next 代理转发到后端，后端地址由 `WORDBANK_API_BASE` 配置）
- 统一响应包：成功 `{ "ok": true, "data": ... }`，失败 `{ "ok": false, "error": { "code", "message", "detail? } }`
- 错误码：`INVALID_INPUT`(400) / `NOT_FOUND`(404) / `DB_UNAVAILABLE`(503) / `ADMIN_DISABLED`(404) / `UNAUTHORIZED`(401) / `INTERNAL`(500)
- 分页参数：`page`（默认 1）、`limit`（默认 20，最大 100）

---

## 1. 健康检查

`GET /api/v1/health`

```json
{ "ok": true, "data": { "status": "ok", "db": "connected", "words": 11370, "senses": 30622, "scenes": 30, "at": "..." } }
```

数据库不可用时返回 503：`{ "ok": false, "error": { "code": "DB_UNAVAILABLE", "message": "词库数据库未连接，请检查 DATABASE_URL 与本机 PostgreSQL 服务。" } }`

## 2. 单词列表

`GET /api/v1/words`

| 参数 | 说明 |
| --- | --- |
| `q` | 词形包含匹配 |
| `pos` | 词性，逗号分隔（`n,v,adj`） |
| `exam` | 考试 slug，逗号分隔 |
| `scene` | 场景 slug |
| `exclude` | 排除的词 id，逗号分隔 |
| `missingPhonetic=1` | 只看缺音标的 |
| `missingGloss=1` | 只看缺中文释义的 |
| `sense=multi` | 只看有义项的（配合多义词场景） |

返回：`{ page, limit, total, totalPages, items: Word[] }`

## 3. 搜索（含词形变化）

`GET /api/v1/words/search?q=...`

- 命中 `lemma / word / 过去式 / 过去分词 / 现在分词 / 第三人称单数 / 复数 / 比较级 / 最高级`
- 额外返回 `exact`：完全匹配 `lemma` 的词条（含全部义项、来源、场景关联）

## 4. 单词详情

`GET /api/v1/words/:id`

返回 `Word` + `sceneRelations[]`（场景 slug、关联度、可视化分、是否可画、策展备注）。

### Word 字段（前后端共用契约，字段名锁定）

```text
id, word, lemma, phoneticUk, phoneticUs, frequency, frequencySource, difficulty,
posList, reviewStatus, glossZh, extendedZh, primaryPos, senseCount,
senses[{ id, pos, definitionEn, glossZh, senseType, senseRank, synsetId, source }],
forms{ past, pastParticiple, presentParticiple, thirdPerson, plural, comparative, superlative, other },
examTags[{ slug, nameZh, tagSource, verified, examFrequency, frequencyScope, source }],
scenes[{ slug, nameZh, relevance, visualScore, drawable, senseId }],
source{ id, name, license, commercialStatus }
```

> `verified=false` 与 `examFrequency=null` 是事实：没有正式核验词表与真题频次，不返回估算值。

## 5. 考试分类

`GET /api/v1/exams`

返回 5 类考试：`slug, nameZh, level, tagCount, verifiedCount, hasVerifiedList, hasRealFrequency, note`。
当前 5 类均有 ECDICT 候选级标签，`verifiedCount` 全部为 0。

`GET /api/v1/exams/:slug/words` —— 该考试标签下的词（分页）。

## 6. 场景

`GET /api/v1/scenes`（可选 `group` 过滤）

返回 `{ groups[], total, items[{ slug, nameZh, nameEn, groupSlug, groupNameZh, description, wordCount }] }`

`GET /api/v1/scenes/:slug/words` —— 该场景下的词（分页），按关联度倒序。

## 7. 推荐 12 个词（本地规则，无 AI）

`POST /api/v1/words/recommend`

```json
{
  "scene": "boxing",
  "exams": ["cet4"],
  "limit": 12,
  "userKey": "web-xxxx",
  "locked": ["<wordId>"],
  "exclude": ["<wordId>"],
  "seed": 3,
  "weights": { "scene": 0.35, "exam": 0.25, "polysemy": 0.15, "viz": 0.15, "freq": 0.1 },
  "log": true
}
```

- 默认权重：场景 35 / 考试 25 / 多义 15 / 可视化 15 / 词频 10
- **缺项自动重分配**：某维度没数据（例如词条无考试标签、场景无可视化分）就不参与，权重在剩余维度里按比例归一（`meta.droppedDimensions` 会说明）
- 去重规则：`userKey` 已掌握（stage≥3）的词 + 最近 3 次推荐过的词默认不再推（`meta.excluded` 给出数量）
- 不灌水：候选不足时返回少于 `limit` 的真实数量，`meta.shortfall` 与 `meta.note` 说明原因

返回：

```json
{ "ok": true, "data": {
  "items": [ { "...Word", "matchScore": 95.9, "scoreBreakdown": {...}, "sceneMatch": {...}, "locked": false } ],
  "meta": { "scene": {...}, "exams": [...], "requested": 12, "returned": 12, "shortfall": 0,
            "sceneCandidateTotal": 68, "evaluated": 68,
            "excluded": { "mastered": 0, "recent": 0, "explicit": 0 },
            "effectiveWeights": {...}, "droppedDimensions": [] }
} }
```

## 8. 换词

`POST /api/v1/words/replace`

```json
{ "scene": "boxing", "exams": ["cet4"], "replaceWordId": "<id>", "currentIds": ["<id>", "..."], "limit": 3 }
```

- 返回最多 3 个候选，自动排除被替换词、当前已选词、锁定词、已掌握与近期推荐
- 没有候选时返回 `NOT_FOUND`（404），不做任何填充

## 9. 统计

`GET /api/v1/stats`

返回 `words{ total, polysemous, withSenses, missingPhoneticUk, missingUsPhonetic, missingChineseGloss, pendingReview }`、
`exams[]`、`senseTypes[]`、`scenes{ total }`、`sources{ total, approved, list[] }`（含许可、商用状态、用到的字段）。

---

## 管理接口（仅开发环境）

前缀 `/api/v1/admin/*`，必须带请求头 `x-admin-token`。

- `GET /overview`：统计 + 场景覆盖 + 导入报告 + 学习阶段分布
- `GET /words`：词条检索（`q`、`reviewStatus`、分页）
- `GET /sources`：数据源与许可
- `GET /gaps`：场景缺口、缺音标/缺释义/待审核、考试标签状态
- `POST /learning`：写学习记录（`userKey`、`wordId`、`stage` 0–3）

`ADMIN_ENABLED=0` 或 `ADMIN_TOKEN` 为空时，整组接口返回 404 `ADMIN_DISABLED`（生产默认关闭）。

---

## 前端代理约定

- 浏览器只请求同源 `/api/v1/*`，由 `src/app/api/v1/[...path]/route.ts` 转发
- 转发头：`content-type`、`x-admin-token`
- 后端没起来时，代理返回 503 `UPSTREAM_UNAVAILABLE`，提示文案里带启动命令；页面据此进入「演示样本」状态
- 超时 8 秒
