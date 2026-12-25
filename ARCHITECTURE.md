# 词境 · SceneWords —— 技术架构设计

| 项目 | 内容 |
| :--- | :--- |
| 文档版本 | v1.0 · 2026-12-23 |
| 上游文档 | [PRD.md](./PRD.md) |
| 下游文档 | [DATABASE.md](./DATABASE.md) · [AI-PIPELINE.md](./AI-PIPELINE.md) · [TASKS.md](./TASKS.md) |

---

## 1. 架构目标与约束

| 目标 | 约束条件下的解法 |
| :--- | :--- |
| **单仓、单进程可跑** | 前后端同仓 Next.js（App Router），API 用 Route Handler；本地一条命令启动 |
| **AI Key 绝不进前端** | 所有模型调用只发生在 server 侧；env 变量一律不加 `NEXT_PUBLIC_` |
| **四类模型可独立替换** | 文本 / 图像 / 视觉定位 / 语音各定义 Provider 接口 + 注册表，业务层只依赖接口 |
| **没 Key 也能完整演示** | `Mock` Provider 全家桶：确定性 SVG 插画 + 固定词表 + 浏览器 TTS 兜底 |
| **生成成本可控** | 三段式（草案只花文本、确认后才花图片）、内容哈希缓存、预算守卫、失败降级 |
| **长任务不阻塞请求** | DB 任务队列 + 可恢复的阶段状态机，前端 SSE/轮询拿进度 |
| **移动 + 桌面** | 一套响应式布局（CSS 容器查询 + 断点），场景画布用归一化坐标自适应 |
| **为商业化预留** | `users / subscriptions / orders` 表与鉴权中间件接口先留空实现，MVP 不启用 |

---

## 2. 技术选型与依据

| 层 | 选型 | 选它是因为 | 放弃的备选 |
| :--- | :--- | :--- | :--- |
| 应用框架 | **Next.js 15（App Router）+ React 19 + TypeScript 5（strict）** | 同仓做页面与 API，一个进程部署；RSC 做首屏数据、Client 组件做交互；Route Handler 天然适合代理 AI 调用 | Vite SPA + 独立 Fastify：多一个服务、CORS 与密钥传递更复杂；纯静态站：无法托管密钥 |
| 样式 | **Tailwind CSS v4（CSS-first）+ 自建设计令牌 + 自建组件** | 令牌直接写进 `@theme`，与 DESIGN.md 一一对应；不用 shadcn 默认皮肤，避免"AI 味模板" | UI 组件库（Ant/MUI）：皮肤改造成本高、气质不符 |
| 服务端状态/数据 | **TanStack Query v5**（客户端缓存、重试、轮询） | 生成进度天然需要轮询/失效重取；减少手写 loading 逻辑 | 纯 Zustand 管服务端：要自己实现缓存与失效 |
| 局部 UI 状态 | **Zustand**（仅存画布交互态：当前热点、抽屉、游戏状态） | 轻、不触发全局重渲染 | Context：热点高频交互会全树重渲染 |
| 数据库 | **PostgreSQL 16 方言 + Drizzle ORM**；本地用 **PGlite**（嵌入式 Postgres） | 同一方言、同一 SQL，本地零安装（数据落 `.data/pg`），上线只改 `DATABASE_URL` 指向 Supabase/Neon；Drizzle 生成 SQL 可读、迁移可控 | Prisma：引擎体积与 PGlite 兼容性差；SQLite：后续迁 PG 要改类型与方言（JSONB/数组差异） |
| 文件存储 | **StorageAdapter**：`LocalFs`（`.data/assets`）/ `S3` 兼容（Cloudflare R2） | 演示零配置，上线换 env 即可 | 直接写 `public/`：Vercel 只读、无法多实例 |
| 任务队列 | **`generation_jobs` 表 + `FOR UPDATE SKIP LOCKED` 轮询 worker** | 零额外中间件；任务本来就落库；可断点续跑 | BullMQ + Redis：MVP 多一个运维依赖；`setTimeout` 内存队列：重启即丢 |
| AI 接入 | **官方/兼容 SDK 直连，不引入编排框架** | 编排框架抽象层厚、成本不可观测、错误难定位；本产品只有 6 个固定阶段，手写状态机更可控 | LangChain / Dify：黑盒、prompt 不可控、日志不可审计 |
| 图像后处理 | **sharp**（导出合成、图集切 tile 展示、尺寸归一） | Node 原生最快、无额外服务 | Canvas：字体与中文字形不可控 |
| 语音 | **SpeechProvider**：预生成音频 + 内容哈希缓存；`mock` 模式下前端 `speechSynthesis` 兜底 | 演示零成本；正式环境换云 TTS 只改 Provider | 全部实时前端 TTS：iOS/Android 音色不一致，且无法做"慢速"统一体验 |
| 校验 | **Zod**（所有边界：请求体、模型输出、DB 读出的 JSONB） | 模型输出必须强校验，否则脏数据入库 | 手写 guard：漏字段 |
| 测试 | **Vitest**（domain/services 纯逻辑）+ **Playwright**（11 步主流程冒烟） | 间隔调度、成本计算必须单测；主流程用浏览器验收 | 只靠手点：回归不可控 |
| 日志/观测 | **pino** 结构化日志 + 每阶段 `job_steps` 落库 | 成本与失败可回溯到"哪一步、哪个模型" | 只 console：线上不可查 |

> **不用 Vercel 部署的原因**：本产品有长任务（生成 6 阶段）与本地文件存储，MVP 采用「单机 Docker / 本地 Node」部署更稳；如要上 Vercel，需把 storage 换 R2、worker 独立进程（架构已预留，见 §11）。

---

## 3. 系统分层

```
┌──────────────────────────────────────────────────────────────┐
│ 表现层  app/**（页面）+ features/**（业务 UI）+ components/ui │
│   - Server Components：首屏数据（场景、词表、复习队列）        │
│   - Client Components：场景画布、热点、游戏、造句编辑器         │
│   - 设计令牌：styles/tokens.css（Tailwind @theme）              │
└───────────────▲──────────────────────────────┬───────────────┘
                │ fetch / SSE / 轮询            │ 读 DB（RSC，只读）
┌───────────────┴──────────────────────────────▼───────────────┐
│ 接口层  app/api/**（Route Handlers）                          │
│   - zod 入参校验 → 调 service → 统一响应/错误码                │
│   - deviceId 鉴权（cookie）· 限流 · 幂等键                      │
└───────────────▲──────────────────────────────┬───────────────┘
                │ 调用                          │
┌───────────────┴──────────────────────────────▼───────────────┐
│ 应用服务层  src/server/services/**                            │
│   scene-draft · generation-orchestrator · hotspot-service      │
│   review-scheduler · sentence-coach · cost-ledger · stats      │
└───────┬───────────────────┬──────────────────┬───────────────┘
        │                   │                  │
┌───────▼────────┐ ┌────────▼───────┐ ┌────────▼──────────────┐
│ 领域层 domain/ │ │ 仓储层 repos/  │ │ 适配层 providers/      │
│ 类型·枚举      │ │ Drizzle 查询    │ │ text / image / vision  │
│ 不变量·纯函数  │ │ 事务·锁         │ │ / speech + registry    │
└────────────────┘ └────────┬───────┘ └────────┬──────────────┘
                            │                  │
                   ┌────────▼───────┐ ┌────────▼──────────────┐
                   │ Postgres/PGlite│ │ 外部模型 API + Storage │
                   └────────────────┘ └───────────────────────┘

后台：src/server/jobs/worker.ts —— 独立进程或开发期 in-process，
      轮询 generation_jobs，按阶段推进（可断点续跑）。
```

**依赖方向硬规则**：`app → features → (api | server/services) → server/repos → domain`；`providers` 只被 `services/jobs` 调用；`domain` 不 import 任何上层（保证可单测、可被未来 worker/CLI 复用）。

---

## 4. 目录结构

```
scene-words/
├─ app/
│  ├─ layout.tsx                    根布局（字体、主题、Toast、QueryProvider）
│  ├─ page.tsx                      首页：描述输入 + 目标 + 画风
│  ├─ create/[draftId]/page.tsx     草案页：12 词预览 + 替换 + 确认
│  ├─ create/[draftId]/generating/  生成进度页（6 阶段）
│  ├─ scenes/[sceneId]/page.tsx     场景页：全景图 + 热点 + 单词墙 + 游戏入口
│  ├─ word/[sceneWordId]/page.tsx   单词详情：双义 / 发音 / 例句 / 造句
│  ├─ review/page.tsx               复习队列与答题
│  ├─ library/page.tsx              场景库（收藏）
│  ├─ stats/page.tsx                学习统计
│  ├─ admin/cost/page.tsx           成本看板（ADMIN_TOKEN）
│  └─ api/
│     ├─ drafts/…                   创建/读取/换词
│     ├─ scenes/…                   列表/详情/收藏/导出
│     ├─ jobs/[jobId]/…             状态 + SSE 流
│     ├─ scene-words/[id]/sentences 造句提交
│     ├─ review/…                   队列 / 记录
│     ├─ stats/route.ts
│     ├─ assets/[...key]/route.ts   本地/代理出图（带缓存头）
│     └─ audio/[assetKey]/route.ts
├─ src/
│  ├─ domain/                       实体类型、枚举、常量（12 词配额、SRS 阶梯）、不变量校验
│  ├─ server/
│  │  ├─ db/                        schema.ts（Drizzle）、client.ts、migrations/
│  │  ├─ repos/                     scenes、scene-words、assets、hotspots、review、cost …
│  │  ├─ services/                  见 §3 服务层
│  │  ├─ providers/
│  │  │  ├─ text/                   mock.ts / openai.ts / anthropic.ts / index.ts
│  │  │  ├─ image/                  mock.ts / openai.ts / replicate.ts / index.ts
│  │  │  ├─ vision/                 mock.ts / openai.ts / index.ts
│  │  │  ├─ speech/                 mock.ts / cloud.ts / index.ts
│  │  │  ├─ registry.ts             env → Provider 实例（唯一选择点）
│  │  │  └─ fixtures/               Mock 场景素材（JSON + SVG 生成器）
│  │  ├─ storage/                   local.ts / s3.ts / index.ts
│  │  ├─ jobs/                      queue.ts / worker.ts / stages/*.ts
│  │  ├─ style/                     4 种画风的 prompt 模板与色板（设计令牌的服务端映射）
│  │  └─ http/                      withDevice、withAdmin、error codes、响应封装
│  ├─ features/
│  │  ├─ home/ word-swap/ generation/ scene-canvas/ word-detail/
│  │  ├─ sentence/ review/ library/ stats/
│  ├─ components/ui/                Button、Sheet、Dialog、Tag、EmptyState、Progress…
│  ├─ styles/                       tokens.css、base.css、scene.css、print.css
│  └─ lib/                          hooks、formatters、audio、deviceId
├─ public/style-samples/            4 种画风 × 3 张本地示例缩略图（SVG，零成本）
├─ scripts/                         seed.ts、mock-assets.ts、cost-report.ts
├─ tests/                           unit/（vitest）· e2e/（playwright）
├─ .data/                           本地 PG 文件与 assets（gitignore）
├─ docker-compose.yml               pg + app + worker（生产演示）
└─ .env.example
```

---

## 5. Provider 契约（可替换的核心）

> 以下是**接口设计**，不是业务实现。四个接口的返回类型均为 domain 层定义的纯数据，业务层不感知厂商。

```ts
// text：主题理解 / 词表推荐 / 候选 / 造句批改
interface TextProvider {
  readonly id: string;                          // 'mock' | 'openai' | 'deepseek' ...
  understandScene(input: SceneInput): Promise<SceneSpec>;
  recommendWords(spec: SceneSpec, goals: GoalTag[]): Promise<RecommendResult>;
  suggestReplacements(req: ReplacementRequest): Promise<WordCandidate[]>;
  coachSentence(req: SentenceCoachRequest): Promise<SentenceFeedback>;
}

// image：两张图（全景 / 4×3 图集），只接收已组装好的 prompt
interface ImageProvider {
  readonly id: string;
  generatePanorama(req: ImageRequest): Promise<GeneratedImage>; // 含 buffer/尺寸
  generateAtlas(req: ImageRequest): Promise<GeneratedImage>;
}

// vision：在已生成的图上定位物体，返回归一化框
interface VisionProvider {
  readonly id: string;
  locateObjects(req: LocateRequest): Promise<LocatedObject[]>;   // { label, box, confidence }
}

// speech：词与例句音频
interface SpeechProvider {
  readonly id: string;
  synthesize(req: SpeechRequest): Promise<SpeechAsset>;          // buffer + durationMs
}
```

**替换方式**：只改 `.env` 中 `TEXT_PROVIDER / IMAGE_PROVIDER / VISION_PROVIDER / SPEECH_PROVIDER` + 对应 Key；`registry.ts` 是唯一装配点。新增厂商 = 新增一个 `*.ts` 实现四个方法之一 + 注册一行。

**风格与厂商解耦**：画风的 prompt 模板在 `server/style/*`，与 Provider 无关。换图像模型时，同一套画风模板照用（必要时在模板内追加厂商适配片段，例如某模型要求 `--ar 3:2` 参数）。

---

## 6. 数据流

### 流程 A：创建草案（只花文本钱）

```
首页(表单) --POST /api/drafts--> route(zod校验/限流) --> scene-draft service
  1. 规整输入（去噪、长度、安全过滤）
  2. text.understandScene → SceneSpec（JSON 校验，失败→本地规则解析降级）
  3. text.recommendWords → 12 词 → 按 §配额/难度/标签规则二次校验与修补
  4. 写 scenes(status=draft) + scene_words(12) + 预算守卫记 cost_ledger(text)
  5. 返回 { draftId, spec, words[12], styleSlug }
```
- 响应目标：真实模型 ≤ 8s；Mock ≤ 1s。
- 幂等：`idempotencyKey = hash(deviceId + 输入 + 目标 + 画风)`，10 分钟内重复提交返回同一草案（省一次文本费）。

### 流程 B：换词（小额文本）

```
推荐页 --GET /api/drafts/:id/words/:wid/candidates--> text.suggestReplacements
  （命中 prompt_cache 或候选缓存则 0 成本）
       --PATCH /api/drafts/:id/words/:wid {lemma}--> 更新 scene_word(source=swap)
```

### 流程 C：生成（图片/视觉/语音钱一次性花）

```
推荐页 --POST /api/scenes/:id/generate--> 
  1. 校验 status=draft、style 未锁、无进行中 job（唯一约束）
  2. 立即锁画风前检查：写 lockedStyleAt（在任务开始即锁定，避免中途改）
  3. 创建 generation_jobs(status=queued) → 返回 jobId（202）
前端 --GET /api/jobs/:id/stream (SSE)--> 逐阶段推送 {stage,status,progress,errorCode}
worker 依次执行：panorama → atlas → hotspots → audio → finalize
  每阶段：幂等检查（已有 asset 则跳过）→ 调 Provider → 落 assets/job_steps/cost_ledger
  全部成功：scenes.status=ready，生成 12 张 review_cards，计算场景封面
  失败：步骤级重试 ≤2（指数退避）→ 仍失败则 failed（或 Mock 兜底并标 degraded）
```

### 流程 D：学习与复习

```
场景页 → 读 scenes + panorama asset + hotspots(12) + scene_words(12)
悬停/点击 → 音频取 assets(type=audio, owner=scene_word)（已预生成，0 成本）
详情页 → 读单词 + 例句；play 音频（慢速/常速两条）
造句 → POST /api/scene-words/:id/sentences → text.coachSentence（缓存+限频）
复习 → GET /api/review/queue（dueAt<=now，limit 40）
     → POST /api/review/log {rating, mode, latencyMs} → review-scheduler 更新 interval/dueAt
```

---

## 7. 生成任务状态机

```
scene.status:  draft ──generate──▶ generating ──ok──▶ ready
                                  └──fail──▶ failed(draft 可重试) ──retry──▶ generating
job.status:    queued ─▶ running ─▶ succeeded
                        │
                        ├─▶ failed（可重试，attempts<3）
                        └─▶ failed_degraded（Mock 兜底，scenes.status=ready + degraded=true）
job.steps: understand ✓ | words ✓ | panorama ✓ | atlas ✓ | hotspots ✓ | audio ✓
```

| 规则 | 说明 |
| :--- | :--- |
| 断点续跑 | 每阶段开始前检查：该阶段产物已存在（asset/hotspot/audio）则直接跳过并标 skip |
| 单飞约束 | `generation_jobs(scene_id) WHERE status IN ('queued','running')` 唯一索引，防并发重复生成 |
| 幂等键 | `sceneId + styleSlug + SPEC_VERSION`；同一键重试不会产生第二张图 |
| 可恢复 | 进程重启后 worker 扫 `queued` 与 `running` 中超时（> 5 分钟无心跳）的任务，重新接管 |
| 画风锁 | 任务创建时即写 `lockedStyleAt`；后续所有接口拒改 |

---

## 8. 缓存与成本控制

| 层 | 键 | 命中效果 | 失效条件 |
| :--- | :--- | :--- | :--- |
| L1 文本结果缓存 `prompt_cache` | `hash(stage + SPEC_VERSION + norm(input) + goals + styleSlug)` | 草案/词表 0 成本 | 版本号或规则变更 |
| L2 图片复用 | `hash(specHash + styleSlug + PROMPT_VERSION + size)` | 同兴趣同画风直接复用已有图与热点（记 `reusedFromSceneId`） | 模板或尺寸变更 |
| L3 音频缓存 | `hash(voice + speed + text)` | 同一词/例句只合成一次 | 音色变更 |
| L4 导出缓存 | `hash(sceneId + layoutVersion)` | 重复导出不重算 | 词表变更 |
| L5 HTTP | `Cache-Control: public, max-age=31536000, immutable`（assets 文件名含哈希） | 二次打开秒开 | 文件不可变 |

**预算守卫（每次付费调用前）**
1. 查 `cost_ledger` 该场景累计额 → 若 `累计 + 本步预估 > MAX_SCENE_COST_CENTS`（默认 30 分）→ 抛 `BUDGET_EXCEEDED`；
2. 全局日预算 `DAILY_BUDGET_CENTS`（默认 2000 分）命中则只允许 Mock Provider；
3. 图片阶段失败 → **不自动加发新图**（避免抽卡）；仅在用户手动点"重新生成"时计数并提示已花费。

**降级优先级**：真实 Provider → 缓存复用 → Mock 兜底（图片标"演示图"水印角标，不误导用户）→ 明确报错。

---

## 9. Mock 模式（无 Key 也能完整演示）

| 组件 | Mock 行为 |
| :--- | :--- |
| TextProvider | 内置 6 套主题模板（拳击 / 考研自习室 / 咖啡店打工 / 篮球训练 / 厨房做饭 / 城市通勤），按输入关键词命中；未命中则用通用"日常房间"模板。词表来自 `providers/fixtures/words/*.json`（真实内容，非 Lorem） |
| ImageProvider | 用确定性 SVG 生成器：读取 `SceneSpec.props` 与预设布局（网格/透视），按画风色板与笔触参数绘制；输出 SVG 后转 PNG（sharp, 1536×1024）；图集同样单图 4×3 |
| VisionProvider | 直接返回生成器布局时的**真实坐标**（100% 覆盖），`confidence = 1`，`source = mock` |
| SpeechProvider | 返回空音频标记；前端检测到 `asset.provider = 'mock'` 时用 `speechSynthesis`（en-US，rate 0.85/1.0）朗读 |
| 成本 | 全部按 0 记入 `cost_ledger`，但保留 `provider='mock'` 便于区分 |

**确定性**：Mock 所有随机都基于 `seed = hash(sceneId)`，保证同一场景刷新、重启后画面与坐标一致（对应验收第 11 条）。

---

## 10. 安全与合规

| 项 | 做法 |
| :--- | :--- |
| 密钥 | 只存服务端 env；代码中禁止读取 `NEXT_PUBLIC_*` 作为 Key；`.env` 进 `.gitignore`；启动时打印缺失项但不打印值 |
| 匿名身份 | `deviceId` = HttpOnly Cookie 中的随机 16 字节（首次访问签发）；所有写接口校验归属 |
| 输入边界 | Zod 限长 + 内容安全过滤（违法/仇恨/成人 → 拒绝）；用户文本包裹在 `<user_input>` 数据块中，不进指令段 |
| 模型输出 | 全部经 Zod 校验 + 业务不变量（12 词、配额、标签下限）；不合格触发一次"修复请求"，仍不合格则丢弃字段并用规则补全 |
| 速率 | 每 deviceId：草案 20/小时、换词 60/小时、造句 30/小时、生成 10/小时；超限 `429` |
| 资源访问 | `/api/assets/[...key]` 只允许 `assets` 表登记的 key，防目录穿越；外链不直出厂商 URL |
| 上传 | MVP 无需用户上传；未来上传仅 jpg/png/webp ≤ 5MB，重编码后落盘 |
| 管理页 | `/admin/*` 需 `ADMIN_TOKEN`（Header 或本地回环白名单） |
| 日志隐私 | 日志不打印完整用户原文，只打 hash 与长度 |
| 红线 | 本产品不包含任何"报名 / 付费 / 对外发布 / 第三方发消息"能力；导出图片仅存本地 |

---

## 11. 部署拓扑

| 场景 | 拓扑 | 说明 |
| :--- | :--- | :--- |
| **本地演示（默认）** | `npm run dev`（Next 单进程） + PGlite 文件 + `.data/assets` + 开发期 in-process worker | 零依赖启动；`MOCK_AI=1` 全流程可跑 |
| **单机生产** | Docker Compose：`app`（Next standalone）+ `worker`（同镜像不同入口）+ `postgres:16` + 卷挂载 assets | worker 独立进程，`FOR UPDATE SKIP LOCKED` 抢任务 |
| **云托管（后续）** | App → Vercel/容器平台；DB → Supabase/Neon；Storage → R2；Worker → 长驻容器或 Cloud Run | 只需改 `DATABASE_URL / STORAGE_DRIVER / STORAGE_*`，业务代码零改动 |
| 静态素材 | 4 画风示例图、字体本地化，无外网依赖 | 离线可演示 |

---

## 12. 环境变量（`.env.example` 草案）

| 变量 | 必填 | 默认 | 说明 |
| :--- | :--- | :--- | :--- |
| `APP_BASE_URL` | 是 | `http://localhost:3000` | 生成绝对资源地址 |
| `DATABASE_URL` | 是 | `pglite://.data/pg` | PGlite 或 `postgres://…` |
| `MOCK_AI` | 否 | `1` | 1 = 四类 Provider 全走 Mock |
| `TEXT_PROVIDER` / `TEXT_API_KEY` / `TEXT_MODEL` | 否 | `mock` | 文本 |
| `IMAGE_PROVIDER` / `IMAGE_API_KEY` / `IMAGE_MODEL` / `IMAGE_SIZE` | 否 | `mock` / `1536x1024` | 图像 |
| `VISION_PROVIDER` / `VISION_API_KEY` / `VISION_MODEL` | 否 | `mock` | 视觉定位 |
| `SPEECH_PROVIDER` / `SPEECH_API_KEY` / `SPEECH_VOICE` / `SPEECH_RATE` | 否 | `mock` | 语音 |
| `STORAGE_DRIVER` | 否 | `local` | `local` / `s3` |
| `STORAGE_LOCAL_DIR` | 否 | `.data/assets` | 本地目录 |
| `S3_*`（endpoint/bucket/key/secret） | 否 | — | R2 / S3 |
| `MAX_SCENE_COST_CENTS` | 否 | `30` | 单场景预算 |
| `DAILY_BUDGET_CENTS` | 否 | `2000` | 全局日预算 |
| `ALLOW_MOCK_DEGRADE` | 否 | `1` | 真实失败时是否降级演示图 |
| `SPEC_VERSION` / `PROMPT_VERSION` | 否 | `1` | 缓存失效版本号 |
| `ADMIN_TOKEN` | 否 | — | 管理页令牌 |

---

## 13. 接口设计（REST 约定）

统一响应：`{ ok: true, data }` / `{ ok: false, error: { code, message, detail? } }`；HTTP 状态与 `code` 对应。

| 方法 | 路径 | 用途 | 关键入参 / 出参 |
| :--- | :--- | :--- | :--- |
| POST | `/api/drafts` | 创建草案 | `{ interests, goals[], styleSlug, level? }` → `{ draftId, spec, words[12], styleSlug }` |
| GET | `/api/drafts/[id]` | 草案详情（刷新恢复） | → `{ scene, words, style }` |
| GET | `/api/drafts/[id]/words/[wid]/candidates` | 换词候选 | → `{ candidates[3] }` |
| PATCH | `/api/drafts/[id]/words/[wid]` | 采纳替换 | `{ lemma }` → `{ word }` |
| POST | `/api/scenes/[id]/generate` | 开始生成 | `{ confirmStyle: true }` → `202 { jobId }` |
| GET | `/api/jobs/[jobId]` | 任务快照 | → `{ status, stage, progress, steps[], errorCode }` |
| GET | `/api/jobs/[jobId]/stream` | SSE 进度 | `text/event-stream`，事件 `stage` / `done` / `error` |
| GET | `/api/scenes` | 场景库 | `?cursor&favorite&sort` → `{ items[], nextCursor }` |
| GET | `/api/scenes/[id]` | 场景聚合 | → `{ scene, panorama, wordWall, hotspots[], progress }` |
| POST/DELETE | `/api/scenes/[id]/favorite` | 收藏开关 | → `{ favorite: bool }` |
| GET | `/api/scenes/[id]/export` | 导出长图 | `?scale=2` → `image/png`（服务端合成） |
| GET | `/api/scene-words/[id]` | 单词详情 | → `{ word, tile, audio{slow,normal}, sentences[] }` |
| POST | `/api/scene-words/[id]/sentences` | 提交造句 | `{ text }` → `{ feedback }` |
| PATCH | `/api/scene-words/[id]/mastery` | 标记已学 | `{ event: 'detail_view' | 'action_chain' }` |
| GET | `/api/review/queue` | 复习队列 | `?limit=40` → `{ cards[] }`（含题型与题干） |
| POST | `/api/review/log` | 提交评分 | `{ cardId, rating, mode, latencyMs }` → `{ nextDueAt, intervalDays }` |
| GET | `/api/stats` | 统计 | → `{ sceneCount, learnedWords, dueCount, streak, weekly[], mastery[] }` |
| GET | `/api/assets/[...key]` | 出图（带缓存头） | → 二进制 |
| GET | `/api/audio/[key]` | 出音频 | → 二进制（支持 Range） |
| GET | `/api/admin/cost` | 成本聚合 | Header `x-admin-token` |

**错误码**：`INVALID_INPUT` `RATE_LIMITED` `NOT_FOUND` `STYLE_LOCKED` `JOB_CONFLICT` `BUDGET_EXCEEDED` `PROVIDER_TIMEOUT` `PROVIDER_SCHEMA` `DEGRADED_MOCK`（非致命，附在 payload）。

---

## 14. 观测与错误处理

- **结构化日志**字段：`requestId, deviceIdHash, sceneId, jobId, stage, provider, model, latencyMs, costCents, cacheHit, errorCode`。
- **job_steps** 落库每阶段：`status / latencyMs / costCents / errorCode / errorMsg`（截断 500 字）。
- **错误处理策略**：

| 场景 | 策略 |
| :--- | :--- |
| 文本输出 schema 不合法 | 一次自动修复请求（附错误信息）→ 仍失败则用规则模板兜底 |
| 图像超时 | 重试 1 次（同 prompt、同 seed，禁改 prompt"抽卡"）→ 失败转 Mock 或 `failed` |
| 视觉定位空结果 | 用 `imageHint` 做规则推断（按 props 顺序均分网格 + 小框）→ 标注低置信 |
| 语音失败 | 单条重试 2 次 → 标记缺失，前端回退浏览器 TTS |
| SSE 断开 | 前端自动降级为 3s 轮询 `/api/jobs/[id]` |

---

## 15. 为商业化预留（MVP 仅留接口，不实现）

| 预留点 | 现状 | 未来 |
| :--- | :--- | :--- |
| 用户体系 | `users` 表 + `deviceId` 匿名会话 | 接入 OAuth/手机号，`deviceId` 与 `userId` 合并（表已留 `user_id`） |
| 订阅/付费 | `subscriptions` / `orders` 表空表 + `entitlements` 服务桩 | 按场景生成次数/订阅计费；预算守卫改按套餐 |
| 配额 | `MAX_SCENE_COST_CENTS` 全局 | 改为按用户套餐与月度配额 |
| 多语言 | 文案集中在 `lib/i18n`（MVP 仅中文 UI） | 增加 en 词典，图片内文字规则已保证可切换 |
| 团队/班级 | 场景归属 `users`，可复制 | 增加 `orgs / classes / assignments` |
| 内容校对后台 | `/admin/cost` 已存在 | 增加 `/admin/scenes` 人工修正热点与词义 |

---

## 16. 架构级验收标准（M0–M2 完成后必须满足）

1. `npm run dev` 与 `npm run build` 均零报错；无 Key 时首页可直接打开。
2. `.env` 内切换 `IMAGE_PROVIDER=mock → openai` 不需要改任何业务代码（`git diff` 只出现在 env 与 `providers/registry.ts`）。
3. `generation_jobs` 在进程重启后能续跑；同一场景并发点两次生成只产生 1 个任务（唯一索引生效）。
4. 同一输入 10 分钟内重复创建草案只扣一次文本成本（`cost_ledger` 可验证）。
5. Mock 生成的场景，刷新 3 次后热点坐标完全一致（deterministic）。
6. 任意页面的图片资源都必须经 `/api/assets/*`，浏览器 Network 中无第三方未授权域名。
7. 生产镜像可仅用 `app` + `worker` + `postgres` 三个容器启动。
