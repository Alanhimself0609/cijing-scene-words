# 词境 · 场景式英语单词速记

把「你最近的生活」写一段，用**你自己的 AI 接口**生成一张可点选的全景插画 + 12 张单词图卡；
单词本身来自站内内置的 **11,370 真实词库**（只读，不可篡改），不是模型现编的。

- 站内**没有任何预置样张**：不填 API Key 时，首页、场景库都是干净的空态，只能逛词库、查词、复习。
- **BYOK（Bring Your Own Key）**：模型调用费用由你自己的服务商收取，本站不收钱、不代付。
- 手机端优先设计（390×844 / 375×812），桌面端（1440×900）适配。

---

## 一、一键体验（打开网页，填自己的 API Key）

1. 打开站点，先逛 `/wordbank`：11,370 个词可以搜索、看详情、标记「会 / 不会」并复习，这一步不需要任何 Key。
2. 进入 `/settings/ai`，选择服务商（或「自定义 OpenAI 兼容接口」），填入 Base URL、API Key、模型名。
3. 点「测试连接」验证连通（图片能力测试会先提示可能产生服务商生图费用，确认后才会真发请求）。
4. 点「应用」，回到 `/create` 写一段生活描述，确认 12 个词后生成场景。

支持的服务商（都走标准协议，可一键复用主 Key）：

| 服务商 | 文本 | 图片生成 | 图片识别 | 生图协议 |
| --- | --- | --- | --- | --- |
| 阿里云百炼（DashScope） | OpenAI 兼容 | `wanx2.1-t2i-turbo` 等 | `qwen3-vl-plus` 等 | `dashscope-async` |
| 火山方舟 / 豆包 | OpenAI 兼容 | `doubao-seedream` 系列 | `doubao-vision` 系列 | `openai-images` |
| 硅基流动 SiliconFlow | OpenAI 兼容 | `Kwai-Kolors/Kolors` 等 | `Qwen/Qwen2-VL` 等 | `openai-images` |
| OpenAI | `gpt-4o-mini` 等 | `gpt-image-1` | `gpt-4o` 等 | `openai-images` |
| 智谱 AI | `glm-4-flash` 等 | `cogview-3-flash` | `glm-4v-flash` | `openai-images` |
| DeepSeek | 仅文本 | — | — | — |
| 自定义中转（OneAPI / NewAPI 等） | 手填 | 手填 | 手填 | 二选一 |

**能力可以只配一部分**，缺哪项就明确告诉你缺哪项，不会用假图冒充：

- 只配文本：能理解场景、从真实词库选 12 个词并补全双义例句；生成图片时会提示补配图片生成接口。
- 文本 + 图片：全景图与 4×3 图集真实生成；热点回退为均匀网格，并提示「未配置图片识别模型，可在场景页手动微调热点位置」。
- 三项全配：全景图 + 图集 + 视觉定位热点，全自动。

### 密钥存在哪里

- 默认只放在 `sessionStorage`：当前标签页刷新不丢，关掉标签页就清空。
- 想长期使用，可在设置页勾选「在本机浏览器记住密钥」（存 `localStorage`），随时可点「彻底清除全部密钥」。
- 密钥通过请求头 `x-ai-config` 发给本站服务端，仅在**这次请求/这次生成任务的内存里**使用，**不写入** job.json、draft.json、数据库、日志或任何错误返回体。
- 场景生成结果（含全景图与图集）会自动备份到浏览器 IndexedDB，服务端重启或清空临时目录后依然能打开、学习、导出海报，并可在「我的场景」里导出 / 导入场景包。

---

## 二、本地 / 服务器自托管

### 1. 启动词库后端

```bash
cd server
cp .env.example .env          # 填 DATABASE_URL（本机 Postgres 或 Supabase / Neon）
npm install
npm run db:migrate
npm run data:all              # 导入 11,370 词库（可重复执行，幂等）
npm run dev                   # http://localhost:4000
```

`server/.env` 里的 `AI_TEXT_* / AI_IMAGE_* / AI_VISION_*` 是**可选的服务端默认模型**：

- 留空：完全 BYOK，用户在网页里填自己的接口；没填时接口返回 `AI_NOT_CONFIGURED`（400/503）。
- 填了：自托管站点可以给用户一套默认模型，前端传 `x-ai-config` 时以用户配置优先。

生图协议用 `AI_IMAGE_PROTOCOL` 选择：`dashscope-async`（阿里云百炼异步文生图）或 `openai-images`（`POST {baseUrl}/images/generations`，兼容火山方舟 Seedream / OpenAI / 硅基流动 / 中转站）。

### 2. 启动网页

```bash
npm install
npm run dev                   # http://localhost:3000，/api/v1 自动代理到 4000
```

### 3. 构建与测试

```bash
npm run build                 # 前端构建（类型检查零报错）
cd server && npm run build    # 后端类型检查
cd server && npm run test:byok  # SSRF / BYOK / 密钥不落盘
cd server && npm run test:api   # 词库接口回归（需要本机 Postgres）
```

### 4. 线上单进程部署

`deploy/main.cjs` 用一个 Node 进程同时提供 Next 页面与 `/api/v1`、`/api/ai-assets`：

- 词库是随包携带的只读 SQLite 快照；
- 生成产物写到 `${TMPDIR}/cijing`，实例重启即清空，因此前端用 IndexedDB 做本地备份；
- 入口会显式 `delete process.env.AI_DEMO_ADAPTER / AI_DEV_ADAPTER`，**不会**再开启任何演示适配器。

---

## 三、安全与隐私

- **SSRF 防护**（`server/src/ai/ssrf.ts`）：调用用户填写的 Base URL 前先校验地址。
  - 生产环境（`NODE_ENV=production`）只允许 `https://`。
  - 通过 DNS 解析拦截回环、私网、链路本地与云元数据地址（`127/8`、`10/8`、`172.16/12`、`192.168/16`、`169.254/16`、`::1`、`fc00::/7`、`fe80::/10` 等）。
  - 仅本地开发允许 `http://localhost` / `127.0.0.1`（方便接本机 Ollama）。
  - 所有对外请求 `redirect: "error"`，避免 Authorization 头被 3xx 带去其它域名。
- 密钥不写进代码、不进 Git、不进日志；服务端不保存用户密钥。
- 学习记录、场景与图片默认都只在你自己的浏览器里；换设备请用「导出 / 导入场景包」。
- 本站不提供报名、付费、代发消息等能力，模型费用一律由你的服务商账单结算。
