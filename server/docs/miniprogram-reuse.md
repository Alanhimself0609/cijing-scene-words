# 抖音小程序复用方案

目标：让同一套词库与选词规则被抖音小程序复用，**不重复造数据、不在小程序里放密钥**。

## 1. 已经可以直接复用的部分

| 资产 | 位置 | 复用方式 |
| --- | --- | --- |
| 9 张表 + 全部词条/义项/场景数据 | PostgreSQL（`server/prisma/schema.prisma`） | 换 `DATABASE_URL` 即可迁移到云端托管 Postgres |
| 7 组 REST 接口 | `server/src/routes/wordbank.ts` | 小程序 `tt.request` 直接调用（JSON 契约不变） |
| 选词算法（权重可重分配、去重、替换） | `server/src/services/recommend.ts` | 纯本地规则、无 AI 依赖，可直接走后端 |
| 许可署名文案 | `/api/v1/stats` 的 `sources.attribution` | 小程序「关于/来源」页直接渲染 |

## 2. 部署路径（不买云数据库的当前状态）

当前是**本机 PostgreSQL**，没有任何公网发布。要上小程序需要三步，任一步都需要老板确认后再做：

1. 申请云托管 Postgres（Supabase / Neon 免费额度或腾讯云），只改 `DATABASE_URL`；
2. 后端部署到一台可公网访问的机器（或 Serverless，注意 Prisma 连接池）；
3. 在抖音开放平台配置请求域名白名单。

> 以上三步都属于「对外发布 / 花钱」动作，AI 不会自行执行，需要人工确认与执行。

## 3. 小程序端建议结构

```text
pages/
  scene-select/   场景 + 考试选择（GET /api/v1/scenes、/exams）
  word-list/      12 词列表（POST /api/v1/words/recommend）
  word-detail/    词义与来源（GET /api/v1/words/:id）
  review/         复习（POST /api/v1/admin/learning → 建议改为公开的 /learning 接口再开放）
```

- 小程序不能直连数据库，只能走 HTTP；因此后端必须有公网地址。
- 用户标识：小程序用 `openid` 作为 `userKey`（当前接口已支持任意 `userKey`，无需改表）。
- 图片：拳击馆全景等插画放 CDN，小程序里用 `<image>` + 绝对定位热点，复用 `anchor` 坐标。

## 4. 需要补充的能力（尚未实现，不能假装已有）

| 缺口 | 说明 |
| --- | --- |
| 公开的学习记录接口 | 目前写在 `/api/v1/admin/learning`（管理员令牌保护），要给小程序用需要新开一个用户态接口 |
| 鉴权 | 目前没有登录体系，`userKey` 是匿名标识；小程序需接 `tt.login` + 后端换 session |
| 请求频率限制 | 公网部署前必须加限流，否则推荐接口会被刷 |
| 内容合规 | 小程序上线需内容审核，词库释义要过一次敏感词筛查 |

## 5. 不推荐的做法

- 不要把 `ecdict.csv` 或导出的全量 JSON 打进小程序包（体积与许可分发风险都不合适）。
- 不要在小程序里内置密钥直连数据库；一律走服务端接口。
- 不要为了「看起来词多」而虚报数量，接口返回的都是真实查询结果。
