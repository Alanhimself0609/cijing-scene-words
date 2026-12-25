# 启动与运行说明

## 前置条件

- Node.js ≥ 20（本机验证版本为 v26）
- 本机 PostgreSQL（本机用 Homebrew：`brew services start postgresql@16`）
- 已创建数据库：`createdb cijing_wordbank`

## 1. 后端（server/）

```bash
cd server
cp .env.example .env      # 首次：填 DATABASE_URL（本机无密码可写成 postgresql://<用户名>@localhost:5432/cijing_wordbank）
npm install
npm run db:generate       # 生成 Prisma Client
npm run db:migrate        # 建 9 张表
npm run data:download     # 下载 ECDICT + Open English WordNet 到 .data/wordbank-src
npm run data:ecdict       # 导入词条（可重复执行，幂等）
npm run data:oewn         # 导入义项（可重复执行，幂等）
npm run data:scenes       # 导入 30 个场景与关联（可重复执行，幂等）
npm start                 # 起在 http://127.0.0.1:4000
```

自检：`curl http://127.0.0.1:4000/api/v1/health`，应返回 `words ≈ 1.1 万 / scenes = 30`。

测试：`npm run test:api`（会自动起两个临时实例，一个正常、一个故意断开数据库），结果写入 `docs/test-report.md`。
产出报告：`npm run data:reports`（写 `docs/stats.md`、`docs/scene-coverage.md`、`docs/gaps.md`）。

## 2. 前端（项目根目录）

```bash
npm install
npm run dev       # http://localhost:3000
npm run build     # 交付前必跑，必须零报错
```

- 浏览器只访问同源 `/api/v1/*`，由 `src/app/api/v1/[...path]/route.ts` 代理到后端。
- 后端地址用环境变量配置（可选，默认 `http://127.0.0.1:4000`）：

```bash
# .env.local
WORDBANK_API_BASE="http://127.0.0.1:4000"
```

## 3. 页面

| 页面 | 路径 | 说明 |
| --- | --- | --- |
| 词库工作台 | `/wordbank` | 场景 + 考试选 12 词，换一批 / 换一个 / 锁定，右侧拳击馆热点预览 |
| 开发管理页 | `/admin` | 输入 `x-admin-token` 后看统计、来源许可、场景覆盖、导入报告 |
| 原有页面 | `/`、`/library`、`/review`、`/create` 等 | 视觉与本地学习记录均未改动 |

## 4. 环境变量（server/.env）

| 变量 | 说明 |
| --- | --- |
| `DATABASE_URL` | 唯一必填。上云只改这一行（Supabase / Neon 连接串），业务代码不用动 |
| `PORT` | 默认 4000 |
| `CORS_ORIGINS` | 允许的前端来源，逗号分隔 |
| `ADMIN_ENABLED` / `ADMIN_TOKEN` | 管理接口开关与令牌。**生产必须 `ADMIN_ENABLED=0`** |
| `DATA_DIR` / `IMPORT_LIMIT` / `IMPORT_TAGS` / `IMPORT_FREQ_MAX` | 导入范围控制，便于本地快速验证 |

## 5. 常见问题

| 现象 | 处理 |
| --- | --- |
| `/wordbank` 顶部出现「词库没连上」并展示演示样本 | 后端没起或数据库断开：`cd server && npm start`，再跑 `/api/v1/health` |
| 接口返回 503 `DB_UNAVAILABLE` | 检查 `DATABASE_URL` 与 `psql cijing_wordbank -c '\dt'` 是否可连 |
| 场景词数比策展少几个 | ECDICT 里没有该拼写，见 `docs/scene-coverage.md` 的缺口表，属于真实缺口，不做假数据 |
| 某些词中文释义不贴合场景（如 ring 显示「环」） | 已知启发式对齐风险，见 `docs/gaps.md`，词条已标 `pending` 待人工校对 |
| 端口 3000 被占用 | `next dev` 会自动改用 3001，按终端提示访问 |
