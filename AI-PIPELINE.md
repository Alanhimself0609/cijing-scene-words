# 词境 · SceneWords —— AI 生成流程（AI-PIPELINE）

| 项目 | 内容 |
| :--- | :--- |
| 文档版本 | v1.0 · 2026-12-23 |
| 上游 | [PRD.md](./PRD.md) §9 · [ARCHITECTURE.md](./ARCHITECTURE.md) §5–§9 |
| 下游 | [TASKS.md](./TASKS.md) M2 / M6 |

> 本文定义：**每一步喂给模型什么、期待什么结构、失败了怎么办、花多少钱、怎么缓存、怎么验收**。
> 所有 prompt 文本以本文为准，实现时放 `src/server/style/*.ts` 与 `src/server/providers/*`，不在组件里拼字符串。

---

## 1. 管线全景

```
用户输入 + 目标 + 画风
   │
   ▼
[0] understand  主题理解 → SceneSpec（文本）          ┐ 草案阶段
[1] words       12 词推荐 + 规则校验/修补（文本）      ┘ （0 元图片）
   │  ── 用户在草案页预览、可换词 ──
   ▼
[2] panorama    全景插画 1 张（图像）
[3] atlas       4×3 单词图集 1 张（图像）
[4] hotspots    12 个物体定位（视觉模型）→ 归一化框
[5] audio       单词 + 例句语音（语音模型）
[6] finalize    一致性校验、写复习卡、算封面色、完成
```

| 阶段 | 模型类别 | 单次调用 | 是否可缓存 | 在草案阶段跑 | 在生成任务里 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `understand` | 文本 | 1 | 是（L1） | ✅ | 跳过（已完成，记 `skipped` 留审计） |
| `words` | 文本 | 1 | 是（L1） | ✅ | 跳过 |
| `panorama` | 图像 | 1（失败重试 ≤1） | 是（L2 图片复用） | ❌ | ✅ |
| `atlas` | 图像 | 1（失败重试 ≤1） | 是（L2） | ❌ | ✅ |
| `hotspots` | 视觉 | 1（可拆 2 批：6+6） | 是（随图片） | ❌ | ✅ |
| `audio` | 语音 | 批量（12 词 × 2 语速） | 是（L3 按文本） | ❌ | ✅ |
| `finalize` | 无模型 | 0 | — | ❌ | ✅ |

**成本纪律**：草案阶段只允许文本调用；一旦进入生成任务，图片/视觉/语音各**最多 1 次成功调用 + 有限重试**，禁止"多抽几张选一张"。

---

## 2. Stage 0 · 主题理解（understand）

### 2.1 输入

```
SceneInput = {
  interests: string        // 20–500 字，已去首尾空白
  goals: GoalTag[]         // kaoyan/cet4/cet6/ielts/interest
  styleSlug: StyleSlug
  level?: 'cet4'|'cet6'|'kaoyan'|'ielts'
}
```

### 2.2 Prompt 骨架（文本模型）

```
[system]
你是英语学习内容设计师。你的任务是把一段中文生活描述，抽象成一个"可以被一张插画完整表达"的具体场景。
规则：
1) 只输出 JSON，不要解释、不要 markdown。
2) 场景必须单一空间、单一时间、3 个主要区域以内；人物用背影/手部，不出现正脸。
3) props 必须是"看得见、画得出"的实体或动作，6–10 个；抽象概念一律转换成物体。
4) 中文字段用简体中文，英文字段用小写英文短语。
5) 不添加用户没提到的敏感/违法内容。

[user]
<user_input>{interests}</user_input>
学习目标：{goals}
画风：{styleName}（只影响氛围描述，不影响场景内容）

输出 JSON：
{
  "titleZh": "≤ 12 字的场景名（可以带时间感）",
  "setting": "一个具体地点",
  "timeOfDay": "morning|afternoon|evening|night",
  "mood": "≤ 8 字的氛围",
  "domain": "一个英文领域词，如 boxing / study / cafe",
  "props": ["6–10 个可画对象/动作，中文"],
  "difficulty": "cet4|cet6|kaoyan|ielts",
  "relatedClues": ["用户提到但未进入画面的其它领域，0–3 条"]
}
```

### 2.3 校验与降级

| 校验 | 不通过处理 |
| :--- | :--- |
| JSON 可解析 + Zod 结构 | 一次"修复请求"（附失败原因，要求只返回修正后的 JSON）；仍失败 → 本地规则解析 |
| `props` 长度 6–10 | 少了补（从 setting 词表补常见物），多了截断到 10（保留前 10） |
| `titleZh` ≤ 12 字 | 超长截断到 12 字并保留完整版在 `spec.mood` |
| 输入过于抽象（无地点/动作词） | 返回 `NEED_CLARIFY`，前端追问一次（不算失败） |
| 输入含违规内容 | `CONTENT_BLOCKED`，不调用任何 Provider |

**本地规则降级**：关键词表（拳击/篮球/健身/咖啡/厨房/自习/通勤/剪辑…）→ 直接取模板 SceneSpec；未命中 → 通用"我的房间"模板（保证流程不中断）。

---

## 3. Stage 1 · 词表推荐（words）

### 3.1 Prompt 骨架

```
[system]
你是考研/四六级/雅思词汇教研员。你要为给定场景挑选 12 个单词，要求"能在画面里指出来，且考试里真的考"。
硬性规则（违反即为不合格）：
- 正好 12 个：4 个场景名词、4 个动作动词、2 个形容词/情绪词、2 个跨领域学术高频词。
- 每个词给两个义项：先"生活义"（用户在这个场景里真实会用到），再"考试义"（阅读/写作/听力语域）。
- 两义必须有可解释的延伸关系，并在 bridge 用一句中文说清。
- examTags 只能取 kaoyan/cet4/cet6/ielts，至少 8 个词带标签；无标签的词给 interest。
- 每词 2 条搭配，至少 1 条是考试语域；例句：生活 ≤14 词、考试 ≤20 词。
- 音标给 UK/US 两套；词形用小写原形；不得重复词根超过 2 个派生。
- imageHint 必须能画（"红色拳套挂在钩子上"），不能是抽象描述。
- 只输出 JSON。

[user]
场景：{SceneSpec JSON}
目标：{goals}   难度：{difficulty}
补充要求：{用户已在草案页换掉的词 → 不要重复推荐}

输出 JSON：
{ "words": [ {
  "lemma":"discipline","pos":"n","phoneticUK":"/dɪˈsɪplɪn/","phoneticUS":"/dɪˈsɪplɪn/",
  "senseLifeZh":"自律、自我约束","senseLifeEn":"the habit of training yourself to do difficult things",
  "senseExamZh":"学科；纪律","senseExamEn":"an area of study, or controlled behaviour",
  "bridge":"训练里是自律，学术里是学科——都是"被约束出秩序"",
  "examTags":["cet6","kaoyan"],
  "collocations":[{"en":"strict discipline","zh":"严格自律"},{"en":"academic discipline","zh":"学科"}],
  "exampleLife":"Boxing taught me discipline more than strength.",
  "exampleExam":"The study compares two academic disciplines.",
  "imageHint":"沙袋旁的训练计划表与闹钟",
  "wordType":"academic"
} ] }
```

### 3.2 后处理（规则层，必做）

1. **配额修复**：统计 `wordType`，缺哪类就替换成该类候选（从 `word_entries` 池按场景相关度取）。
2. **标签校验**：用本地 `word_entries.exam_tags` 交叉校验；模型给的标签与本地冲突 → 以本地为准；本地无该词 → 保留模型标签但标 `unverified`（内部字段）。
3. **重复检测**：`lemma` 去重；词根（去 `-ing/-ed/-ion/-ment`）超过 2 个派生则替换一个。
4. **双义质检**：`senseLifeZh == senseExamZh` → 不合格，换词；`bridge` 缺失 → 用模板补（"生活里指 X，考试里指 Y"）。
5. **可画性**：`imageHint` 为空或含"抽象/感觉/想法"等词 → 换词或改写成具体物体。
6. **长度**：例句超长截断（不得截断单词本身，改为换一条例句）。

> 后处理是**确定性的纯函数**，必须有单测（`tests/unit/word-rules.test.ts`）。

### 3.3 候选替换（suggestReplacements）

- 输入：当前词（lemma / pos / wordType）+ 场景 + 已出现的 lemma 列表。
- 输出：3 个候选，结构同单词卡片。
- 优先从 `word_entries` 本地池筛出"同词性 / 难度 ±1 / 与 props 相关"的候选；不足 3 个再调模型补。
- 成本：命中本地池 = 0；调用模型 = 1 次小 prompt。

---

## 4. Stage 2 · 全景插画（panorama）

### 4.1 Prompt 组装结构

```
{style_prefix}            // 画风定义（见 §4.2）
{scene_content}           // 场景内容块：单空间、时间、氛围、6–10 个 props + 12 个 imageHint
{composition_rules}       // 构图硬规则
{style_suffix}            // 画风收尾（材质/光照/色板重申）
{negative_prompt}         // 统一负面清单
```

### 4.2 四种画风的 prompt 片段（与 DESIGN.md §7 一致）

| 画风 | `style_prefix` 关键句 | 色板（写入 prompt） |
| :--- | :--- | :--- |
| `oxford-line` | vintage English illustrated dictionary spread, fine pen line art, watercolor flat wash, cross-hatching shadows, paper grain, calm editorial composition | `#F4EFE3 #2A2620 #B4552D #35566F #6E7A4A #C7923F` |
| `hunt-ink` | black-and-white ink seek-and-find illustration, dense cross-hatching, strong object silhouettes, vermilion and amber spot-color accents | `#F7F4EC #1A1A1A #C0392B #D08A2C` |
| `clay-diorama` | 2.5D miniature clay diorama, matte polymer clay, soft natural window light, micro fingerprints, ambient occlusion, gentle tilt-shift edges | `#C4704E #8FA07E #E8DFD2 #A8BCC4 #A98465` |
| `warm-pixel` | retro pixel art, isometric miniature scene, warm sunlight, crisp pixel clusters, dithered shading, 24-color limit, cozy nostalgic mood | `#F0D9A8 #2E4A3F #C86B3C #4E7A8A #E8B44F #F7EFDD` |

### 4.3 构图硬规则（四个画风共用）

```
- vertical 3:2 landscape illustration, full scene visible, no cropping of key objects
- 6% safe margin on all sides for later annotation
- objects: <12 个 imageHint，全部清晰可辨、互不遮挡主体 50% 以上>
- single light direction (consistent across the scene)
- one-point perspective or isometric, no fisheye, no collage
- absolutely no text, letters, numbers, signs, logos, watermarks, UI elements
- no human faces (back view / hands only)
- no borders, no frames, no split panels
```

### 4.4 负面词（negative）

```
text, letters, numbers, typography, watermark, logo, signature, frame, border,
collage, multiple panels, split screen, fisheye, blurry, low resolution,
extra limbs, distorted hands, human face, photorealistic photo, neon glow,
purple gradient, glossy plastic, oversaturated, chaotic clutter
```

### 4.5 生成参数与重试

| 项 | 规则 |
| :--- | :--- |
| 尺寸 | 1536×1024（3:2），PNG |
| seed | 由 `hash(sceneId + PROMPT_VERSION)` 派生，固定；重试**不改 prompt、不改 seed**（保证同稿重试，不抽卡） |
| 超时 | 90s |
| 重试 | ≤ 1 次（网络/超时类错误才重试；内容审核类不重试） |
| 失败 | 有缓存图 → 复用；无 → Mock 图（`degraded = true`）或 `failed` |
| 图片复用 | 若 `spec_hash + style_slug + PROMPT_VERSION` 已有成功图 → **直接复用**，记 `reusedFromScene`，成本 0 |

---

## 5. Stage 3 · 单词图集（atlas）

### 5.1 一张图 12 格

```
{style_prefix}
single illustration sheet, exactly 4 columns × 3 rows = 12 equal cells,
thin 8% inner padding per cell, one single object/action per cell, centered,
identical lighting and material logic across all cells,
no cell borders, no captions, no numbers, no text,
background consistent with the main scene
{style_suffix}
objects: [1..12 的 imageHint，按 slot 顺序]
{negative}
```

### 5.2 与全景的一致性

- 同 seed 族的随机种子（`seed + 1`），同光照方向、同色板。
- 每个 cell 只画一个主体；动作类词允许"人手 + 工具"（拳套/球拍/锅铲）。
- **失败降级顺序**：① 复用缓存图集 → ② 用全景图裁 12 块（每块对应 hotspot 位置，作为临时 tile）→ ③ Mock 图集。降级时 `assets.metadata.degradedFrom` 记录来源，界面加"演示图"角标。

---

## 6. Stage 4 · 热点定位（hotspots）

### 6.1 Prompt

```
[system]
你是图像标注员。给定一张场景插画和 12 个物体描述，你要在图中定位每个物体，输出归一化边界框（0–1，左上原点）。
只输出 JSON；找不到的物体输出 confidence < 0.3，不要瞎猜。

[user]
图片：<image>
物体列表：
1. {lemma} — {imageHint}
...
12. ...
输出：[{ "index":1, "label":"glove", "box":{"x":0.12,"y":0.35,"w":0.10,"h":0.08}, "confidence":0.92 }]
```

### 6.2 后处理（必做）

| 步骤 | 规则 |
| :--- | :--- |
| 边界夹紧 | `x,y ∈ [0,1]`，`w,h ≥ 0.015`，`x+w ≤ 1`、`y+h ≤ 1`；越界则裁到边界 |
| 面积过滤 | 面积 < 1.5% → 扩框到 1.5%（以中心扩） |
| 重叠处理 | IoU ≥ 0.6 的两个框，保留**面积更小**者；被压者降为 `confidence * 0.5` |
| 数量校验 | 必须尝试 12 个；缺失的用 `rule` 兜底（见下） |
| 置信阈值 | `confidence ≥ 0.6` → `source = vision`；否则 `source = rule`，前端走**引线标注** |
| 整批失败 | 全量走 `rule` 兜底：按 `props` 顺序在画面中央 70% 区域内排布 4×3 网格 + 种子抖动 |

**rule 兜底坐标**（确定性）：取 `safeRect = {x:0.12, y:0.12, w:0.76, h:0.76}`，按 slot 1–12 映射 4×3 网格中心，加 `±0.02` 种子抖动，框统一 `0.07×0.07`。→ 保证"永远有可点的地方"，且不越界。

### 6.3 校验门禁

- 覆盖率（`confidence ≥ 0.6`）：目标 ≥ 10/12；低于 8 时界面显式提示"本次定位不准，建议从索引栏学"。
- 每词只保留 1 个最佳框（`hotspots_word_once`）。
- 定位结果与 `label_en` 对齐（用 lemma 精确匹配，忽略大小写）。

---

## 7. Stage 5 · 语音（audio）

| 项 | 规则 |
| :--- | :--- |
| 生成范围 | MVP：12 词 × 2 语速（0.75× / 1.0×）= 24 条；例句音频按需（首次播放时懒生成并缓存），避免一次性 48 条成本 |
| 文本 | 词用 lemma；慢速版本同文本不同 `speed` |
| 音色 | 单一英文音色（如 en-US female, neutral），不逐场景换音色（保证体验一致） |
| 格式 | mp3（或 wav），44.1kHz 单声道；`duration_ms` 入库 |
| 缓存 | 键 = `hash(provider + voice + speed + text)`；命中直接复用（跨场景共享） |
| 重试 | 每条 ≤ 2 次；仍失败 → 标缺失，前端 **回退 `speechSynthesis`**（`rate = 0.75 / 1.0`） |
| Mock | 不产出真实音频，`provider='mock'`，前端检测后走浏览器 TTS |
| 验收 | 12 词在场景页悬停均有声；慢速/常速可区分；断网时静默失败不报错（显示"发音不可用"小字） |

---

## 8. Stage 6 · 造句批改（sentence coach，独立于生成任务）

### 8.1 Prompt

```
[system]
你是英语写作教练，面向中国学生。只做三件事：改错、说明、升级表达。
规则：不改变用户原意；不写长篇解析；每个问题 ≤ 20 字中文说明；只输出 JSON。

[user]
目标词：{lemma}（生活义：{senseLifeZh}；考试义：{senseExamZh}）
用户句子：{text}

输出 JSON：
{
  "corrected": "修正后的完整句子",
  "issues": [{ "type":"grammar|collocation|tense|article|word-choice", "original":"...", "suggestion":"...", "note":"≤20字中文" }],
  "upgrade": "更地道的一句（保持原意，可换词）",
  "score": 1-5
}
```

### 8.2 规则

| 项 | 规则 |
| :--- | :--- |
| 前置校验 | 句长 5–40 词；必须含目标词（含变形，用简单词形还原：`-s/-ed/-ing/-ly` 与不规则表）；纯中文/纯符号拒绝 |
| 频率限制 | 每 deviceId：30 次/小时；每词 10 次/天 |
| 缓存 | 键 = `hash(text + lemma + PROMPT_VERSION)`；同句重复提交 0 成本 |
| 失败 | `feedback = null`，原句保留，提示"这次没批改成功，稍后再试"（不阻塞） |
| 质量门禁 | `corrected` 必含目标词或其变形；`score` 为整数 1–5；`issues` ≤ 6 条 |
| 成本 | 输入 ≤ 60 tokens，输出 ≤ 200 tokens；单次约 0.2 分（可配） |

---

## 9. 成本模型

> 单价全部来自 `.env` / `pricing.ts` 配置，此处为**示意值**（上线前按实际供应商报价填入，不写死在业务代码）。

| 类别 | 计费单位（示意） | 单价（示意） | 单场景用量 | 小计（分） |
| :--- | :--- | :--- | :--- | :--- |
| 文本 understand | 1k tokens | 0.6 分 | ~1.2k in + 0.4k out | 1.0 |
| 文本 words | 1k tokens | 0.6 分 | ~1.5k in + 2.2k out | 2.2 |
| 图像 panorama | 1 张 | 4.0 分 | 1 | 4.0 |
| 图像 atlas | 1 张 | 6.0 分 | 1 | 6.0 |
| 视觉定位 | 1 张 | 0.6 分 | 1 | 0.6 |
| 语音 24 条 | 1k chars | 0.5 分 | ~600 chars | 0.3 |
| 重试预留 | — | — | 平均 0.3 次 | ~1.5 |
| **合计（无缓存）** | | | | **≈ 15.6 分** |
| **合计（图片复用命中）** | | | | **≈ 5.6 分** |

- 预算硬上限默认 **30 分/场景**（含造句）；日预算 2000 分。
- 守卫逻辑：调用前 `sum(cost_ledger) + 预估 > 上限` → 拒绝并降级（`BUDGET_EXCEEDED`）。
- **绝不为"更好看"自动重绘**；只有用户主动点「重新生成」才计新一轮，且前端必须显示"这将再消耗约 X 分"。

---

## 10. 缓存键规范

```
cache_key = sha256(JSON.stringify({
  stage,            // understand | words | candidates | sentence_coach
  specVersion,      // env SPEC_VERSION
  promptVersion,    // env PROMPT_VERSION
  provider, model,
  payload           // 规范化后的输入（字段顺序固定、去空白、小写 lemma）
}))
```

| 缓存 | 命中条件 | 失效 |
| :--- | :--- | :--- |
| 文本 L1 | 完全相同输入 + 同版本 | 版本号变更 / TTL 30 天 |
| 图片 L2 | 同 `spec_hash + style + PROMPT_VERSION + size` | prompt 模板或尺寸变更 |
| 音频 L3 | 同 `voice + speed + text` | 音色/引擎变更 |
| 导出 L4 | 同 `sceneId + layoutVersion` | 词表或版式变更 |

> 任何 prompt 调整都必须 bump `PROMPT_VERSION`，否则会命中旧结果（这是最常见的"改了没效果"事故）。

---

## 11. 失败与重试矩阵

| 错误码 | 触发 | 动作 | 用户看到 |
| :--- | :--- | :--- | :--- |
| `CONTENT_BLOCKED` | 输入违规 | 不调用 Provider | "这段描述不能生成场景，换一种说法吧" |
| `NEED_CLARIFY` | 场景过于抽象 | 不扣费 | 追问一个问题 |
| `PROVIDER_TIMEOUT` | 调用超时 | 重试 ≤1/≤2（按阶段） | 进度页显示"正在重试 1/1" |
| `PROVIDER_SCHEMA` | 输出结构不合法 | 一次修复请求 → 规则兜底 | 通常无感 |
| `IMAGE_REJECTED` | 图像被内容审核拒绝 | **不重试**（换措辞才重试） | "这张图没生成成功，可重试或先用演示图" |
| `VISION_EMPTY` | 定位全空 | 规则网格兜底 | "部分词未精确定位，可用索引栏" |
| `TTS_FAILED` | 单条合成失败 | 重试 2 次 → 标记缺失 | 静默回退浏览器发音 |
| `BUDGET_EXCEEDED` | 超单场景/日预算 | 停止付费调用 | "本次额度用完了，先用演示图/稍后再试" |
| `DEGRADED_MOCK` | 全链路失败但允许兜底 | 写 Mock 产物，`degraded=true` | 图上"演示图"角标 + 可重试 |
| `JOB_CONFLICT` | 已有进行中任务 | 拒绝新任务 | "正在生成中，请稍等" |

**退避**：第 1 次重试等 2s，第 2 次等 6s（带 0–1s 抖动）；同一阶段最多 2 次。

---

## 12. 质量门禁（生成完成前自动检查）

| 门禁 | 方法 | 不通过处理 |
| :--- | :--- | :--- |
| G1 图存在且可解码 | `sharp.metadata()` | 重试/降级 |
| G2 12 词 active 且配额正确 | 纯函数校验 | 修复词表后重跑 finalize（不重生成图） |
| G3 热点数 ≥ 10（confidence ≥ 0.6） | 统计 | 记 `quality.warning`，界面提示，不阻塞 |
| G4 每个热点框合法 | 不变量 I（DATABASE §5） | 夹紧/扩框 |
| G5 图片无文字 | 可选：用 VisionProvider 做一次 `containsText` 判断题（+0.2 分，默认**关闭**，仅人工抽查时开启） | 记 `quality.textFlag`，人工复核 |
| G6 语音覆盖 ≥ 20/24 | 统计 | 缺的标缺失，不阻塞 |
| G7 复习卡 12 张 | finalize 断言 | 补齐 |
| G8 成本未超限 | `cost_ledger` | 只记录，不再调用 |

> **降级不可静默**：任何 `degraded` 产物必须在 `scenes.degraded = true` 且界面显示角标，避免用户误以为模型坏了。

---

## 13. Mock 管线（无 Key 全流程）

### 13.1 确定性原则

- 所有随机数来自 `seed = sha256(sceneId + PROMPT_VERSION)` 的 `mulberry32`。
- 同一 `sceneId` 在任何时间、任何进程重跑，坐标与布局**完全一致**（对应验收第 11 条与 DB 验收第 10 条）。

### 13.2 Mock 图像算法（`providers/image/mock.ts`）

1. 读取 `SceneSpec.props`（6–10 个）与 12 个 `imageHint`，映射为"物体清单"（名称 → 画法类型：球/箱/人形/工具/家具/植物）。
2. **布局**：画面分 3 个区域（前景 / 中景 / 背景），按 slot 顺序分配；`x,y` 由区域基准 + 种子抖动（±0.03）；物体互不重叠（简单碰撞检测，冲突则下移一行）。
3. **绘制**（用 `sharp` 合成 SVG → PNG，1536×1024）：
   - `oxford-line`：细线矩形/圆形 + 半透明水彩色块（opacity 0.35）+ 45° 排线（SVG pattern）；
   - `hunt-ink`：仅黑白线条 + 2 个朱红/琥珀点缀；
   - `clay-diorama`：圆角椭圆 + 2 层投影（模拟 AO）+ 纸纹噪点；
   - `warm-pixel`：8px 方块拼贴 + 等距菱形地台 + 2 阶色块（无抗锯齿）。
4. **图集**：同引擎画 4×3 网格，每格一个物体（放大到格内 70%），无文字。
5. **热点**：直接返回第 2 步布局的真实坐标，`confidence = 1`、`source = 'mock'` → 覆盖率 12/12，**保证演示时每个词都能点**。

> Mock 图是"风格化占位插图"，不是美术成品；它必须**结构正确**（物体位置=热点位置），美感由前端排版撑住。

### 13.3 Mock 文本

- 6 套真实内容模板（拳击馆 / 考研自习室 / 咖啡店打工 / 篮球训练 / 厨房做饭 / 城市通勤），每套 12 词、双义、搭配、例句全部人工写好，存 `providers/fixtures/words/*.json`。
- 关键词命中：`拳击/boxing → 拳击馆`；`考研/自习 → 自习室`；`咖啡/打工 → 咖啡店`……未命中 → 默认"我的书桌"。
- 替换候选：从同模板的"备选池"（每类额外 6 个词）取。

### 13.4 Mock 语音

- 不生成文件；`assets` 中不写语音行（或写 `provider='mock'` 的空记录）。
- 前端 `AudioPill` 检测 `provider === 'mock'` → `speechSynthesis.speak(new SpeechSynthesisUtterance(text))`，`rate` 按按钮传 0.75/1.0，`lang='en-US'`；无可用 voice 时显示禁用态。

---

## 14. 每个阶段的验收

| 阶段 | 验收标准（可点检） |
| :--- | :--- |
| understand | 6 种示例输入都能产出合法 SceneSpec；抽象输入触发 1 次追问；违规输入被拦截 |
| words | 5 次连续推荐，每次都满足 4/4/2/2 配额与 ≥8 考试标签；双义不重复；`imageHint` 全部具体 |
| panorama | 4 种画风各生成 1 张，画面内无文字（放大 200% 检查）、12 个物体可见、无正脸 |
| atlas | 4×3 严格 12 格；每格单一主体；与全景同画风同光照 |
| hotspots | 覆盖率 ≥10/12；框全部在界内；前端标注位置与物体对得上（人工抽 3 个） |
| audio | 24 条单词音频可播；慢速可辨；断网时优雅降级 |
| sentence coach | 10 条测试句：语法/搭配问题能指出；修正句含目标词；重复提交不重复计费 |
| finalize | 12 张复习卡生成；`scenes.status=ready`；总成本 ≤ 30 分 |

---

## 15. 运营与人工兜底（预留）

| 能力 | 现状 | 说明 |
| :--- | :--- | :--- |
| 人工修正热点 | MVP 手工 SQL / 脚本 | `hotspots.source='manual', verified=true`；不影响画风锁定 |
| 词义校对 | 脚本 `scripts/audit-words.ts` | 抽样导出 12 词，人工标注不合格词，回写禁用黑名单 |
| 成本复盘 | `/admin/cost` | 按 provider 看单价与失败率，决定换模型 |
| Prompt 迭代 | 版本号 + 影子对比 | 同 6 个固定输入跑新旧 prompt，人工二选一后再 bump 版本 |

---

## 16. 本文与其它文档的对应

| 本文概念 | 对应 |
| :--- | :--- |
| 6 阶段命名 | PRD §6 流程、ARCHITECTURE §7 状态机、DB `job_stage` 枚举 |
| 12 词配额 | PRD §7.2 FR-02-01、DB 不变量 I2 |
| 画风 prompt | DESIGN.md §7 色板与气质 |
| 缓存/预算 | ARCHITECTURE §8、DB `cost_ledger` |
| Mock 确定性 | ARCHITECTURE §9、PRD 验收第 11 条 |
