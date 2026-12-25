# 词境 · SceneWords —— 数据库设计

| 项目 | 内容 |
| :--- | :--- |
| 文档版本 | v1.0 · 2026-12-23 |
| 引擎 | PostgreSQL 16 方言（本地 **PGlite** 嵌入式，生产 Supabase/Neon） |
| ORM | Drizzle ORM + drizzle-kit 迁移 |
| 上游 | [PRD.md](./PRD.md) · [ARCHITECTURE.md](./ARCHITECTURE.md) |

---

## 1. 设计原则

| # | 原则 | 落地 |
| :--- | :--- | :--- |
| 1 | **字段契约锁定** | 对外 API 暴露的字段名一旦入库即不可改名（见 §7）；改动只能"新增字段 + 双写迁移" |
| 2 | **少用 JSONB，用在真该用的地方** | 只有"结构随词变化"的内容进 JSONB（搭配、例句、标签、spec、prompt 结果）；能查询/排序/约束的一律独立列 |
| 3 | **归一化坐标** | 热点框统一 `numeric(6,5)` 的 0–1 值，与分辨率解耦 |
| 4 | **钱要能对账** | 成本全部进 `cost_ledger`，`amount_cents numeric(10,3)` 支持厘级，禁止用 float |
| 5 | **可重放** | 生成阶段产物落 `assets / job_steps`，任何一步失败可幂等重跑 |
| 6 | **不删数据，软删** | 场景用 `deleted_at`；被替换的词保留 `is_active = false` |
| 7 | **匿名可迁移** | MVP 用 `users.device_id` 匿名行；未来绑定账号只需补 `auth_provider / email` 并把 `user_id` 关联上 |
| 8 | **时间统一** | 全部 `timestamptz`，审计字段 `created_at / updated_at` 必备 |

---

## 2. ER 概览

```
users 1─1 user_profiles
  │
  │ 1─N
  ▼
scenes ──1─N── scene_words ──1─1── hotspots
  │                 │
  │                 ├─1─N── sentences
  │                 └─1─1── review_cards ──1─N── review_logs
  ├─1─N── assets（panorama / atlas / audio / export）
  ├─1─N── generation_jobs ──1─N── job_steps
  └─1─N── favorites（scene ↔ user）
users 1─N── cost_ledger ──N─1── generation_jobs(可空)
users 1─N── events
style_presets（静态配置，被 scenes.style_slug 引用）
word_entries（词典缓存，被候选替换引用，可空）
prompt_cache（全局缓存，与业务表无外键）
subscriptions / orders（预留空表，MVP 不写入）
```

---

## 3. 枚举与常量（应用层 + DB CHECK 双保险）

| 枚举 | 取值 |
| :--- | :--- |
| `scene_status` | `draft` · `words_review` · `generating` · `ready` · `failed` · `deleted` |
| `style_slug` | `oxford-line` · `hunt-ink` · `clay-diorama` · `warm-pixel` |
| `goal_tag` | `kaoyan` · `cet4` · `cet6` · `ielts` · `interest` |
| `exam_tag` | `kaoyan` · `cet4` · `cet6` · `ielts` |
| `word_source` | `ai` · `swap` |
| `asset_kind` | `panorama` · `atlas` · `tile` · `audio_word` · `audio_sentence` · `export` |
| `job_status` | `queued` · `running` · `succeeded` · `failed` · `failed_degraded` |
| `job_stage` | `understand` · `words` · `panorama` · `atlas` · `hotspots` · `audio` · `finalize` |
| `step_status` | `pending` · `running` · `done` · `skipped` · `failed` |
| `hotspot_source` | `vision` · `rule` · `manual` · `mock` |
| `review_rating` | `again` · `hard` · `good` |
| `review_mode` | `meaning` · `listen` · `cloze` · `recall` · `action_chain` · `detail_view` |
| `cost_category` | `text` · `image` · `vision` · `tts` · `storage` |

**业务常量（写进 `src/domain/constants.ts`）**：`WORDS_PER_SCENE = 12`、`ATLAS_COLS = 4`、`ATLAS_ROWS = 3`、SRS 阶梯 `[0,1,3,7,15]`、`DAILY_REVIEW_LIMIT = 40`、`MAX_SCENE_COST_CENTS = 30`。

> 说明：`scene_status = words_review` 为预留态（未来"多人共用一份草案、先审词再生成"的场景），MVP 的主链路是 `draft → generating → ready`，不会写入该值。

---

## 4. 表定义（DDL）

> 迁移文件按 `drizzle/0001_init.sql` 起；以下为**逻辑 DDL**，实际由 Drizzle schema 生成，两者必须一致。

### 4.1 `users` / `user_profiles`

```sql
CREATE TABLE users (
  id            text PRIMARY KEY,                    -- 应用生成 nanoid(16)
  device_id     text NOT NULL UNIQUE,                -- 匿名设备 ID（Cookie 中的随机值）
  email         text,                                -- 预留（MVP 为空）
  auth_provider text,                                -- 预留： 'device' | 'google' | 'apple'
  plan          text NOT NULL DEFAULT 'free',        -- free | pro（预留）
  created_at    timestamptz NOT NULL DEFAULT now(),
  updated_at    timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE user_profiles (
  user_id       text PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  goals         jsonb NOT NULL DEFAULT '[]',         -- goal_tag[]
  level         text,                                -- 'cet4' | 'cet6' | 'kaoyan' | 'ielts' | null
  weekly_freq   int,                                 -- 每周学习次数（用户自述，可空）
  last_active_at timestamptz,
  created_at    timestamptz NOT NULL DEFAULT now(),
  updated_at    timestamptz NOT NULL DEFAULT now()
);
```

### 4.2 `style_presets`（画风元数据，种子写入）

```sql
CREATE TABLE style_presets (
  slug          text PRIMARY KEY CHECK (slug IN ('oxford-line','hunt-ink','clay-diorama','warm-pixel')),
  name_zh       text NOT NULL,
  tagline_zh    text NOT NULL,
  palette       jsonb NOT NULL,                      -- 色板与线宽等（DESIGN.md §7 的服务端映射）
  prompt_tpl    text NOT NULL,                       -- 画风 prompt 模板（AI-PIPELINE.md §4）
  sample_keys   jsonb NOT NULL,                      -- 3 张本地示例图路径
  sort_order    int NOT NULL
);
```

### 4.3 `scenes`（核心）

```sql
CREATE TABLE scenes (
  id                text PRIMARY KEY,
  user_id           text NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  status            text NOT NULL DEFAULT 'draft'
                    CHECK (status IN ('draft','words_review','generating','ready','failed','deleted')),
  title_zh          text NOT NULL,                   -- "周三晚的拳击馆"
  title_en          text,                            -- 预留英文场景名（i18n）
  domain            text NOT NULL,                   -- 'boxing' / 'study' / 'coffee' ...
  spec              jsonb NOT NULL,                  -- SceneSpec：setting/time/mood/props[]/difficulty
  input_text        text NOT NULL,                   -- 用户原始描述（仅本人可见，不随导出）
  goals             jsonb NOT NULL DEFAULT '[]',     -- goal_tag[]
  style_slug        text NOT NULL REFERENCES style_presets(slug),
  locked_style_at   timestamptz,                     -- 非空 = 画风永久锁定（R3）
  prompt_hash       text NOT NULL,                   -- = hash(spec + style + PROMPT_VERSION)
  spec_hash         text NOT NULL,                   -- 用于图片复用
  cover_asset_id    text,                            -- = panorama asset id（冗余便于列表查询）
  degraded          boolean NOT NULL DEFAULT false,  -- 是否 Mock 兜底
  reused_from_scene text,                            -- 图片复用的来源场景（缓存命中审计）
  mastery           int NOT NULL DEFAULT 0 CHECK (mastery BETWEEN 0 AND 100),
  favorite          boolean NOT NULL DEFAULT false,  -- 冗余；真源为 favorites 表
  deleted_at        timestamptz,
  created_at        timestamptz NOT NULL DEFAULT now(),
  updated_at        timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX scenes_user_created_idx ON scenes (user_id, created_at DESC) WHERE deleted_at IS NULL;
CREATE INDEX scenes_reuse_idx ON scenes (spec_hash, style_slug) WHERE status = 'ready';
CREATE INDEX scenes_favorite_idx ON scenes (user_id, favorite) WHERE favorite = true AND deleted_at IS NULL;
```

### 4.4 `scene_words`（12 词）

```sql
CREATE TABLE scene_words (
  id               text PRIMARY KEY,
  scene_id         text NOT NULL REFERENCES scenes(id) ON DELETE CASCADE,
  slot_index       int  NOT NULL CHECK (slot_index BETWEEN 1 AND 12),
  is_active        boolean NOT NULL DEFAULT true,    -- 被替换的词置 false（保留历史）
  lemma            text NOT NULL,                    -- 原形，小写
  pos              text NOT NULL,                    -- 'n' | 'v' | 'adj' | ...
  phonetic_uk      text,
  phonetic_us      text,
  sense_life_zh    text NOT NULL,
  sense_life_en    text,
  sense_exam_zh    text NOT NULL,
  sense_exam_en    text,
  bridge           text,                             -- 两义桥接句
  exam_tags        jsonb NOT NULL DEFAULT '[]',      -- exam_tag[]
  collocations     jsonb NOT NULL DEFAULT '[]',      -- [{en, zh}] × 2
  example_life     text NOT NULL,
  example_exam     text NOT NULL,
  image_hint       text NOT NULL,                    -- 视觉定位用："红拳套挂在钩子上"
  word_type        text NOT NULL CHECK (word_type IN ('noun','verb','modifier','academic')),
  source           text NOT NULL DEFAULT 'ai' CHECK (source IN ('ai','swap')),
  created_at       timestamptz NOT NULL DEFAULT now(),
  updated_at       timestamptz NOT NULL DEFAULT now()
);

CREATE UNIQUE INDEX scene_words_active_slot ON scene_words (scene_id, slot_index) WHERE is_active;
CREATE INDEX scene_words_scene_idx ON scene_words (scene_id, slot_index);
```

### 4.5 `assets`（图片 / 音频 / 导出）

```sql
CREATE TABLE assets (
  id            text PRIMARY KEY,
  scene_id      text NOT NULL REFERENCES scenes(id) ON DELETE CASCADE,
  scene_word_id text REFERENCES scene_words(id) ON DELETE SET NULL,  -- 音频归属（可空）
  kind          text NOT NULL
                CHECK (kind IN ('panorama','atlas','tile','audio_word','audio_sentence','export')),
  storage_key   text NOT NULL,                       -- 本地 `${sceneId}/${kind}-${hash}.png`
  public_url    text NOT NULL,                       -- = /api/assets/...
  mime          text NOT NULL,                       -- image/png | audio/mp3 | audio/wav
  width         int,
  height        int,
  duration_ms   int,                                 -- 音频
  bytes         bigint,
  provider      text NOT NULL,                       -- 'mock' | 'openai' | 'flux' ...
  model         text NOT NULL,
  prompt_hash   text NOT NULL,
  speed         numeric(3,2),                        -- 音频语速：0.75 / 1.00
  metadata      jsonb NOT NULL DEFAULT '{}',
  created_at    timestamptz NOT NULL DEFAULT now()
);

CREATE UNIQUE INDEX assets_scene_kind_once ON assets (scene_id, kind) WHERE kind IN ('panorama','atlas');
CREATE INDEX assets_word_audio_idx ON assets (scene_word_id, kind);
```

### 4.6 `hotspots`（12 个热点，归一化坐标）

```sql
CREATE TABLE hotspots (
  id            text PRIMARY KEY,
  scene_id      text NOT NULL REFERENCES scenes(id) ON DELETE CASCADE,
  scene_word_id text NOT NULL REFERENCES scene_words(id) ON DELETE CASCADE,
  label_en      text NOT NULL,                       -- 气泡里显示的原词
  x             numeric(6,5) NOT NULL CHECK (x BETWEEN 0 AND 1),
  y             numeric(6,5) NOT NULL CHECK (y BETWEEN 0 AND 1),
  w             numeric(6,5) NOT NULL CHECK (w BETWEEN 0 AND 1),
  h             numeric(6,5) NOT NULL CHECK (h BETWEEN 0 AND 1),
  confidence    numeric(4,3) NOT NULL DEFAULT 0,
  source        text NOT NULL CHECK (source IN ('vision','rule','manual','mock')),
  verified      boolean NOT NULL DEFAULT false,      -- 人工确认过
  created_at    timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT box_inside CHECK (x + w <= 1.00000 AND y + h <= 1.00000)
);

CREATE UNIQUE INDEX hotspots_word_once ON hotspots (scene_word_id);
CREATE INDEX hotspots_scene_idx ON hotspots (scene_id);
```

### 4.7 `review_cards` / `review_logs`（间隔复习）

```sql
CREATE TABLE review_cards (
  id             text PRIMARY KEY,
  user_id        text NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  scene_id       text NOT NULL REFERENCES scenes(id) ON DELETE CASCADE,
  scene_word_id  text NOT NULL REFERENCES scene_words(id) ON DELETE CASCADE,
  step           int  NOT NULL DEFAULT 0,            -- SRS 阶梯下标 0..4（0,1,3,7,15）
  interval_days  int  NOT NULL DEFAULT 0,
  ease           numeric(4,2) NOT NULL DEFAULT 2.50, -- 预留：未来换 FSRS
  reps           int  NOT NULL DEFAULT 0,
  lapses         int  NOT NULL DEFAULT 0,
  last_rating    text CHECK (last_rating IN ('again','hard','good')),
  due_at         timestamptz NOT NULL,
  last_reviewed_at timestamptz,
  mastered       boolean NOT NULL DEFAULT false,
  created_at     timestamptz NOT NULL DEFAULT now(),
  updated_at     timestamptz NOT NULL DEFAULT now()
);

CREATE UNIQUE INDEX review_cards_word_once ON review_cards (scene_word_id);
CREATE INDEX review_due_idx ON review_cards (user_id, due_at) WHERE mastered = false;

CREATE TABLE review_logs (
  id             text PRIMARY KEY,
  card_id        text NOT NULL REFERENCES review_cards(id) ON DELETE CASCADE,
  user_id        text NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  mode           text NOT NULL CHECK (mode IN ('meaning','listen','cloze','recall','action_chain','detail_view')),
  rating         text CHECK (rating IN ('again','hard','good')),  -- action_chain / detail_view 可空
  prev_interval  int,
  next_interval  int,
  latency_ms     int,
  created_at     timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX review_logs_card_idx ON review_logs (card_id, created_at DESC);
CREATE INDEX review_logs_user_day_idx ON review_logs (user_id, created_at);
```

### 4.8 `sentences`（个人造句 + 批改）

```sql
CREATE TABLE sentences (
  id            text PRIMARY KEY,
  user_id       text NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  scene_word_id text NOT NULL REFERENCES scene_words(id) ON DELETE CASCADE,
  text          text NOT NULL,
  feedback      jsonb,                              -- {corrected, issues[], upgrade, score}；失败为 null
  score         int CHECK (score BETWEEN 1 AND 5),
  audio_asset_id text REFERENCES assets(id) ON DELETE SET NULL,
  is_displayed  boolean NOT NULL DEFAULT true,
  created_at    timestamptz NOT NULL DEFAULT now(),
  updated_at    timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX sentences_word_idx ON sentences (scene_word_id, created_at DESC);
CREATE INDEX sentences_user_day_idx ON sentences (user_id, created_at);
```

### 4.9 `favorites`

```sql
CREATE TABLE favorites (
  user_id    text NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  scene_id   text NOT NULL REFERENCES scenes(id) ON DELETE CASCADE,
  created_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, scene_id)
);
```

### 4.10 `generation_jobs` / `job_steps`

```sql
CREATE TABLE generation_jobs (
  id              text PRIMARY KEY,
  scene_id        text NOT NULL REFERENCES scenes(id) ON DELETE CASCADE,
  user_id         text NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  status          text NOT NULL DEFAULT 'queued'
                  CHECK (status IN ('queued','running','succeeded','failed','failed_degraded')),
  stage           text NOT NULL DEFAULT 'understand'
                  CHECK (stage IN ('understand','words','panorama','atlas','hotspots','audio','finalize')),
  progress        int NOT NULL DEFAULT 0 CHECK (progress BETWEEN 0 AND 100),
  attempts        int NOT NULL DEFAULT 0,
  idempotency_key text NOT NULL,
  error_code      text,
  error_message   text,
  heartbeat_at    timestamptz,
  started_at      timestamptz,
  finished_at     timestamptz,
  created_at      timestamptz NOT NULL DEFAULT now(),
  updated_at      timestamptz NOT NULL DEFAULT now()
);

-- 单飞：同一场景只允许一个进行中的任务
CREATE UNIQUE INDEX jobs_active_once ON generation_jobs (scene_id)
  WHERE status IN ('queued','running');
CREATE INDEX jobs_worker_idx ON generation_jobs (status, created_at) WHERE status IN ('queued','running');

CREATE TABLE job_steps (
  id          text PRIMARY KEY,
  job_id      text NOT NULL REFERENCES generation_jobs(id) ON DELETE CASCADE,
  stage       text NOT NULL,
  status      text NOT NULL CHECK (status IN ('pending','running','done','skipped','failed')),
  provider    text,
  model       text,
  latency_ms  int,
  cost_cents  numeric(10,3) NOT NULL DEFAULT 0,
  cache_hit   boolean NOT NULL DEFAULT false,
  payload     jsonb,                                -- 精简摘要（禁止存整张图/base64）
  error_code  text,
  error_msg   text,
  created_at  timestamptz NOT NULL DEFAULT now(),
  updated_at  timestamptz NOT NULL DEFAULT now()
);

CREATE UNIQUE INDEX job_steps_once ON job_steps (job_id, stage);
```

### 4.11 `cost_ledger`（成本台账）

```sql
CREATE TABLE cost_ledger (
  id           text PRIMARY KEY,
  user_id      text REFERENCES users(id) ON DELETE SET NULL,
  scene_id     text REFERENCES scenes(id) ON DELETE SET NULL,
  job_id       text REFERENCES generation_jobs(id) ON DELETE SET NULL,
  category     text NOT NULL CHECK (category IN ('text','image','vision','tts','storage')),
  provider     text NOT NULL,
  model        text NOT NULL,
  units        numeric(12,3) NOT NULL,               -- tokens / images / chars
  unit_price_cents numeric(10,6) NOT NULL,
  amount_cents numeric(10,3) NOT NULL,
  cache_hit    boolean NOT NULL DEFAULT false,
  created_at   timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX cost_scene_idx ON cost_ledger (scene_id, category);
CREATE INDEX cost_day_idx ON cost_ledger (created_at);
```

### 4.12 `prompt_cache` / `word_entries` / `events`

```sql
CREATE TABLE prompt_cache (
  cache_key    text PRIMARY KEY,                    -- sha256(stage + version + norm input ...)
  stage        text NOT NULL,                        -- understand | words | candidates | sentence_coach
  response     jsonb NOT NULL,                       -- 已通过 zod 校验的结果
  provider     text NOT NULL,
  model        text NOT NULL,
  hits         int NOT NULL DEFAULT 0,
  created_at   timestamptz NOT NULL DEFAULT now(),
  expires_at   timestamptz
);

CREATE TABLE word_entries (                          -- 词典/词频缓存，供候选替换与标签校验
  lemma        text PRIMARY KEY,
  pos_list     jsonb NOT NULL,
  phonetics    jsonb NOT NULL,
  senses       jsonb NOT NULL,
  exam_tags    jsonb NOT NULL,
  frequency    int,
  source       text NOT NULL,                        -- 'local' | 'llm' | 'dict'
  fetched_at   timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE events (
  id         bigserial PRIMARY KEY,
  user_id    text,
  scene_id   text,
  event      text NOT NULL,                          -- draft_created / generate_started / hotspot_tap / review_rated ...
  props      jsonb NOT NULL DEFAULT '{}',
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX events_name_day_idx ON events (event, created_at);
```

### 4.13 预留表（MVP 只建表，不写入）

```sql
CREATE TABLE subscriptions (                         -- 预留：商业化
  id         text PRIMARY KEY,
  user_id    text NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  plan       text NOT NULL,                          -- 'pro_monthly' ...
  status     text NOT NULL,                          -- 'active' | 'canceled' | 'past_due'
  period_start timestamptz, period_end timestamptz,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE orders (                              -- 预留：支付回调落库
  id         text PRIMARY KEY,
  user_id    text NOT NULL REFERENCES users(id),
  amount_cents int NOT NULL,
  currency   text NOT NULL DEFAULT 'CNY',
  channel    text,                                   -- 'wechat' | 'alipay' | 'stripe'
  status     text NOT NULL DEFAULT 'pending',
  external_id text,
  created_at timestamptz NOT NULL DEFAULT now()
);
```

---

## 5. 业务不变量（服务层必须保证，DB 尽力约束）

| # | 不变量 | 校验点 |
| :--- | :--- | :--- |
| I1 | 一个 `ready` 场景**恰好 12 个 active 词** | 生成 finalize 前断言；`scene_words_active_slot` 唯一索引兜底 |
| I2 | 12 词配额 = 4 名词 / 4 动词 / 2 修饰 / 2 学术 | 词表写入前校验；不合格触发一次修复 |
| I3 | 至少 8 词带考试标签 | 同上 |
| I4 | 每个 active 词最多 1 个热点 | `hotspots_word_once` |
| I5 | `ready` 场景必须有 panorama + atlas 各 1 个 | `assets_scene_kind_once` + finalize 断言 |
| I6 | `ready` 场景必须有 12 张 review_cards | finalize 事务内批量插入 |
| I7 | `locked_style_at` 非空后 style_slug 不可变 | 仓储层 UPDATE 时 `WHERE locked_style_at IS NULL`，影响行数 0 → 抛 `STYLE_LOCKED` |
| I8 | 同一场景 concurrent job ≤ 1 | `jobs_active_once` |
| I9 | 金额非负；单场景累计 ≤ 预算 | 写 `cost_ledger` 前查累计 |
| I10 | 热点 `source != 'vision'` 时 `confidence` 必须 < 0.6 或 `verified = true` | 写入校验 |

---

## 6. 关键查询

```sql
-- 复习队列（到期、未掌握、按到期升序，上限 40）
SELECT rc.*, sw.lemma, sw.sense_exam_zh, sw.example_exam
FROM review_cards rc
JOIN scene_words sw ON sw.id = rc.scene_word_id
WHERE rc.user_id = $1 AND rc.mastered = false AND rc.due_at <= now()
ORDER BY rc.due_at ASC
LIMIT 40;

-- 场景详情聚合（RSC 一次拿全）
SELECT s.*, a.public_url AS panorama_url, at.public_url AS atlas_url
FROM scenes s
LEFT JOIN assets a  ON a.scene_id = s.id AND a.kind = 'panorama'
LEFT JOIN assets at ON at.scene_id = s.id AND at.kind = 'atlas'
WHERE s.id = $1 AND s.deleted_at IS NULL;

-- 单场景成本（预算守卫 & 看板）
SELECT category, sum(amount_cents) AS cents, count(*) AS calls
FROM cost_ledger WHERE scene_id = $1 GROUP BY category;

-- 缓存命中率（近 7 天）
SELECT provider,
       sum(CASE WHEN cache_hit THEN 1 ELSE 0 END)::float / count(*) AS hit_rate
FROM cost_ledger WHERE created_at > now() - interval '7 days'
GROUP BY provider;

-- 连击天数（有任一复习记录的连续自然日）
SELECT count(DISTINCT date_trunc('day', created_at)) AS active_days
FROM review_logs WHERE user_id = $1 AND created_at > now() - interval '30 days';
```

---

## 7. 字段契约（对外 API 锁定清单）

> 一旦前端/接口引用以下字段名，**禁止改名**。需要调整时：加新字段 → 双写 → 迁移数据 → 下线旧字段（三步，不可跳步）。

| 实体 | 锁定字段（对前端暴露） |
| :--- | :--- |
| Scene | `id, titleZh, status, styleSlug, domain, mastery, favorite, degraded, createdAt` |
| SceneSpec | `setting, timeOfDay, mood, props[], difficulty, goals[]` |
| SceneWord | `id, slotIndex, lemma, pos, phoneticUK, phoneticUS, senseLifeZh, senseLifeEn, senseExamZh, senseExamEn, bridge, examTags[], collocations[], exampleLife, exampleExam` |
| Hotspot | `sceneWordId, labelEn, box:{x,y,w,h}, confidence, source, verified` |
| Asset | `id, kind, publicUrl, width, height, durationMs` |
| ReviewCard | `id, sceneWordId, step, intervalDays, dueAt, reps, lapses, mastered` |
| Sentence | `id, text, feedback:{corrected, issues[], upgrade, score}, createdAt` |
| Job | `id, status, stage, progress, steps[], errorCode` |
| Stats | `sceneCount, learnedWords, dueCount, streak, weekly[], mastery[]` |

> 内部字段（`input_text / prompt_hash / storage_key / error_message`）**不进入 API**，避免泄露成本与内部细节。

---

## 8. 种子数据与 Mock 数据

| 数据 | 内容 | 写入方式 |
| :--- | :--- | :--- |
| `style_presets` | 4 行（名称、tagline、palette、prompt_tpl、sample_keys） | `scripts/seed.ts` 幂等 upsert |
| `word_entries` | ≥ 300 高频词（考研/四六级/雅思标签、音标、双义） | 本地 JSON 导入，只作为校验与候选来源 |
| Mock 场景模板 | 6 套 `SceneSpec` + 12 词 + 布局坐标（对应 6 类兴趣） | `providers/fixtures/*.json`，不落库，运行时按需生成 |
| Demo 用户 | 1 个匿名 user + 1 个完整场景（含图、热点、复习卡） | `scripts/seed.ts --demo`，便于直接体验 |
| 示例缩略图 | 4 画风 × 3 张 | `public/style-samples/`（静态文件，不进 DB） |

**Mock 词表必须真实**：不允许 Lorem/占位词；每个词都要有正确的双义与搭配（内容质量与真实生成一致，否则演示失真）。

---

## 9. 迁移与版本

| 规则 | 说明 |
| :--- | :--- |
| 工具 | `drizzle-kit generate` → SQL 迁移文件；`drizzle-kit migrate` 执行 |
| 命名 | `0001_init.sql`、`0002_add_x.sql`；**只前进，不改历史迁移** |
| 破坏性变更 | 必须新增列 → 双写 → 回填 → 再删；MVP 阶段禁止 `DROP COLUMN` 直接上线 |
| 版本号 | `SPEC_VERSION / PROMPT_VERSION` 变更需同步清理 `prompt_cache`（迁移中带 `DELETE FROM prompt_cache`） |
| 本地 PGlite | 数据在 `.data/pg`；`npm run db:reset` 删除后重建（仅开发） |
| 备份 | 生产 nightly `pg_dump`；导出目录另存 R2 版本 |

---

## 10. 数据保留与删除

| 数据 | 策略 |
| :--- | :--- |
| 场景 | 软删（`status='deleted'`, `deleted_at`）；图片 30 天后由清理脚本物理删除 |
| 用户输入原文 | 随场景保留；删除场景即不可再读；导图默认不含 |
| 生成台账 | `cost_ledger / job_steps` 永久保留（对账需要，不含隐私内容） |
| 音频 | 随场景删除；被多场景复用的音频（同文本）保留 |
| 事件日志 | 保留 90 天，之后聚合归档 |
| 缓存 | 文本缓存 TTL 30 天；图片缓存不设 TTL（按 hash 引用计数清理） |

---

## 11. 验收清单（大白话）

1. `npm run db:migrate` 从空库建出全部表，`npm run db:seed` 后 4 个画风与示例词可查。
2. 新建一个场景草案，`scenes` 1 行、`scene_words` 12 行且 `is_active=true`。
3. 换一个词后，旧词仍在表里且 `is_active=false`，新词占用同一 `slot_index`（唯一索引不冲突）。
4. 同一场景连点两次生成：第二个请求被拒（`JOB_CONFLICT`），`generation_jobs` 只有 1 个进行中。
5. 生成成功后：`assets` 有 1 张 panorama + 1 张 atlas + ≥12 条音频；`hotspots` 12 行；`review_cards` 12 行。
6. 手动改 `scenes.style_slug`（绕过服务层）能改，但走 API 一定返回 409；`locked_style_at` 有值。
7. 热点坐标全部落在 0–1 且 `x+w ≤ 1`，DB 不报约束错误。
8. `cost_ledger` 汇总金额 = `/admin/cost` 页面显示金额（精确到 0.001 元）。
9. 删除场景后列表查不到、详情 404，但 `cost_ledger` 仍有记录。
10. 备份恢复后，场景的画风、12 词、12 热点坐标与备份前逐字段一致。
