> **发帖元数据（提交到 TRAE 官方社区 `forum.trae.cn` 大赛专区时填写）**
>
> - **发布专区**：TRAE 大学生创造力大赛专区（按实际报名阶段选初赛 / 复赛专区）
> - **赛道标签**：`学习科研`（务必与报名时勾选的赛道保持一致）
> - **推荐帖子标题**：`学习科研｜词境：把今天的生活，画成一张专属英语单词图`
>   - 备选标题：`学习科研｜词境：写一句日常，AI 把四六级/考研/雅思单词画进你的生活场景`

---

# 词境｜场景式单词速记

> **一句话介绍**：写下一句你最近的生活，AI 自动挑出 **10–20 个**贴合你备考目标的真实多义词，画进同一套画风的专属生活场景图与高清词卡里——让你用**画面记住生活义，顺带打通考试延伸义**。


| 评委 30 秒速览            | 信息                                                                                                                                                                                                                                                        |
| :-------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **作品名称**             | 词境 · Scene Words（场景式单词速记）                                                                                                                                                                                                                                 |
| **报名赛道**             | 学习科研                                                                                                                                                                                                                                                   |
| **在线体验地址**           | [https://37roubig994aje31xlu.traesite.cn](https://37roubig994aje31xlu.traesite.cn)（手机浏览器打开体验最佳，电脑端同样适配）                                                                                                                                                   |
| **演示视频（推荐 60–90 秒）** |  https\://v.douyin.com/gxSznpTAKvk/                                                                                                                                                                                                                                                  |
| **开源代码仓库（可选）**       | [github.com/Alanhimself0609/cijing-scene-words](https://github.com/Alanhimself0609/cijing-scene-words)（公开仓库，含完整前后端、六份设计文档与 11,370 词快照）                                                                                                                                  |
| **评委体验指引（重要）**       | **① 免 Key 立刻体验**：直接点开顶部「词库」，即可检索、学习、标记 **11,370 词**（四级/六级/考研/雅思四类考试词库 + 本地复习）。<br>**② 30 秒体验完整 AI 生图**：进入「我的 → AI 接口」，支持智谱 AI / 阿里云百炼 / 火山方舟 / 硅基流动等（如智谱推荐稳定组合 `glm-4-air` + `cogview-4` + `glm-4v-plus`，生成整套场景约 0.25 元；也可用免费版 `glm-4-flash` + `cogview-3-flash` + `glm-4v-flash`）。 |


> 首图 / 封面：手机端 3 张核心界面横排（首页极简输入 + 真实生成的「健身与备考日常」全景图 + 同场景 2×2 词卡墙），2340×1320：

![封面：首页 + 真实生成场景 + 词卡墙](https://raw.githubusercontent.com/Alanhimself0609/cijing-scene-words/main/preview/submission/00-cover.png)

---

## 一、创作初衷：我为什么想做「词境」？

我从小就是一个不喜欢死记硬背的男孩，小时候意识不到学英语的重要性，也对枯燥的记忆单词没什么兴趣。当我上了大学后发现越来越多的场合需要运用英语，同时当现实中遇到外国人时，我常常幻想在当下这个场景如果我能够无障碍跟老外交流该有多好。因此在当下这个场景我是极其渴望记忆单词的。

后来我见到《牛津图解词典》、玩《Hidden Folks》找物游戏时，发现**有画面、有故事的东西根本不用死背就能记住**。既然现在有多模态大模型，为什么不能让我随手写一句**今天真实发生的生活**（比如“健身房的训练”“和好友去某地方旅游”），让 AI 把我正要考的单词，直接画进我自己的生活场景里？

同时，我也不想做成又一个“充会员才能用”的套壳工具——所以我把它做成了一款**纯 BYOK（自带密钥）+ 内置 11,370 词真实合规词库（尤其适用于大学生四六级考研雅思的词汇）**的轻量 Web 应用：没有登录墙、没有强制订阅、用户用自己的免费/付费模型就能跑，零服务器推理成本，随时随地掏出手机就能学。

- **作者 / 团队简介**：本作品由重庆交通大学大四学生 alan 刘俊杰独立开发，我的梦想职业就是做一名 AI 作品的产品经理，可以释放自己想象力尽情创造，也能洞察社会需求帮助到大家。

---

## 二、核心功能与亮点（主打 3 大核心价值）

### 1. 场景式单词记忆法：把抽象单词画进你的生活里

告别孤立背词表，把「写一句话 → 动态挑词 → 看图记双义」做成 3 步闭环：

- **写一句日常，动态挑 10–20 个真词**：输入真实生活片段（如“健身房的训练”“和好友去某地方旅游”），模型按场景丰富度**自主挑出 10–20 个高关联单词**，自动提炼动态主题标签；
- **确认后再画图，先具象化再出图**：提交描述后先弹一条费用确认（写明「全景 1 张 + N 张 2×2 图集、调用你自己的生图接口」），确认后才起任务；生图前先把每个英文词转成看得见的具体物体/动作，再绘成**宽幅全景图 + 2×2 分张高清单词图集**；
- **双义对照 + 互动找词**：点击全景图热点立刻听读音、看音标，对照展示 **「生活场景义」×「考试延伸义」+ 一句中文联想桥接**；还能切到「听音找物」互动模式，或一键导出单词海报与整面图卡墙。

> 截图 1 · 首页极简入口 + 创建页（主题自动识别、画风与出词数）。`[确认出图张数条可按需补拍]`

![首页 · 手机 390×844](https://raw.githubusercontent.com/Alanhimself0609/cijing-scene-words/main/preview/submission/390/01-home-fold.png)

![创建页 · 手机 390×844](https://raw.githubusercontent.com/Alanhimself0609/cijing-scene-words/main/preview/submission/390/04-create-fold.png)

> 截图 2 · 真实生成的全景场景图（16 热点）+ 单词卡视图 + 图卡墙双义：

![场景全景 · 健身与备考日常 390×844](https://raw.githubusercontent.com/Alanhimself0609/cijing-scene-words/main/preview/submission/390/08-scene-fold.png)

![单词卡 · 2×2 图集分张 390×844](https://raw.githubusercontent.com/Alanhimself0609/cijing-scene-words/main/preview/submission/390/08-cards-fold.png)

![图卡墙 · 场景义 × 延伸义 390×844](https://raw.githubusercontent.com/Alanhimself0609/cijing-scene-words/main/preview/submission/390/09-wall-fold.png)

![场景全景 · 桌面 1440×900](https://raw.githubusercontent.com/Alanhimself0609/cijing-scene-words/main/preview/submission/1440/08-scene-hover.png)

### 2. 词库丰富、来源正确，专为大学生备考打造

**不靠 AI 瞎编词义，每一颗单词都来自可溯源的权威开源词库：**

- **规模扎实、覆盖大学生核心考纲**：内置 **11,370 个唯一词条、30,622 条义项（其中 8,368 个多义词）、30 个生活场景与 1,573 条场景-词关联**，精准聚焦大学生最常用的 4 类考试——**四级（3,846）/ 六级（5,406）/ 考研（4,801）/ 雅思（5,038）**；
- **来源透明合规，不编造数据**：整合 MIT 协议 **ECDICT** 与 CC BY 4.0 协议 **Open English WordNet 2024**；所有考试标签如实来自 ECDICT 大纲标注，绝不虚构“真题高频次数”，缺释义或缺音标的词条如实标注；
- **无 API Key 也能直接学**：打开词库页就能按考试筛选、关键词检索、查看双义详情、本地标记「会 / 不会」并进入复习闭环。

> 截图 3 · 手机端词库页（四级/六级/考研/雅思四类切换 + 搜索）与词条双义详情（音标、义项、页尾来源）：

![词库页 · 手机 390×844](https://raw.githubusercontent.com/Alanhimself0609/cijing-scene-words/main/preview/submission/390/02-wordbank.png)

![单词详情 · 手机 390×844](https://raw.githubusercontent.com/Alanhimself0609/cijing-scene-words/main/preview/submission/390/03-word-detail.png)

### 3. 4 套可选固定画风 + 纯 BYOK 开源项目

- **4 套精品固定画风，拒绝“AI 廉价渐变风”**：全站采用暖纸底 × 墨色排版的图鉴美学，提供 **牛津清线 / 寻物墨稿 / 手作陶土 / 暖阳像素** 4 套风格统一的可选画风（同一「靠窗书桌一角」视觉母题），让每一张场景图都耐看、有收藏感；
- **纯 BYOK 开源架构，零强制订阅、隐私归自己**：
  - 用户接入自己的 API Key 即可跑通真实模型（支持 **智谱 AI、阿里云百炼、火山方舟/豆包、硅基流动、OpenAI、DeepSeek 及自定义中转站**），没有内置演示假图、没有付费墙；
  - 密钥仅存用户浏览器本机，随请求头透传、服务端**零落盘**；内置 **SSRF 安全防护**与生图扣费二次确认，并把生成的场景和图片自动备份到浏览器本地 **IndexedDB**，支持 JSON 场景包导入导出，换设备不丢数据。

> 截图 4 · 创建页 4 套可选固定画风实图卡片：

![创建页 · 4 套画风卡](https://raw.githubusercontent.com/Alanhimself0609/cijing-scene-words/main/preview/submission/390/04-styles.png)

> 截图 5 · AI 接口 BYOK 配置页（服务商预设 + 高级管理中的三项能力与按能力降级）：

![AI 接口 · 手机 390×844](https://raw.githubusercontent.com/Alanhimself0609/cijing-scene-words/main/preview/submission/390/05-settings-ai.png)

---

## 三、我是如何用 TRAE 从 0 到 1 造出它的？（实战与踩坑复盘）

这个项目不是一次性生成的静态 Demo，而是在 **TRAE** 辅助下，经过多轮拆解、实测、打磨上线的完整全栈应用。对我帮助最大的 4 次真实人机协作攻坚：

1. **从“能跑”到“能上线”：PG → SQLite 双轨快照 + 单进程打包**
   - 本地开发用 PostgreSQL 导入 11,370 词，但线上部署没有独立数据库；借助 TRAE 补齐了双轨兼容层与单进程入口（`deploy/main.cjs`），把 Next.js 前端 + Express 后端 + 完整词库一起压缩到 **11.04 MB** 成功上线。
2. **线上真测排查 `HTTP 504` 网关超时，重构异步并行管线**
   - 上线后用国内模型实测创建场景直接报 `504`；通过排查接口耗时，发现是同步请求里串行做了“场景理解 + 例句补全”。随后用 TRAE 将“理解”瘦身到 2–5 秒快速返回，把“例句补全”拆成 5 词一批并行跑进后台任务，同时顺手做了动态主题标签识别。
3. **直面多模态生图“画崩 / 找不准”：从 4×3 改成 2×2 分张 + 坐标兼容**
   - 早期用免费生图模型一次塞 12 格，经常画成 9 格且物体糊成一团；视觉定位时又遇到 `视觉 0 / 规则 12`。定位根因后，与 TRAE 一起落地了三板斧：① 生图前先做「视觉具象化」替换词典释义；② 图集改为 **2×2 四宫格分张生成**，单格清晰度翻 4 倍；③ 视觉解析同时兼容 `0–1` 与智谱原生 `0–1000` 坐标系。
4. **不做“演示假数据”，守住安全与体验底线**
   - 彻底清除了早期演示假图与假数据分支，实现了 6 家主流服务商 + 自定义中转站的真 BYOK 协议；编写了 **15 项 SSRF 与密钥零落盘安全单测**（拦截内网/云元数据 IP、禁用重定向防 Key 泄露、生图测试需用户二次确认防偷扣费），并用手机真机视口（`390×844` / `375×812`）多轮做界面减法。

### 过程留档：三段可复核的 TRAE 协作会话

> 截图 6 · 三个关键节点的 TRAE 会话截图与原始链接（左侧是对话与被改的文件、右侧是当时的真实页面），评委可直接点开核对，不是后期补写的总结。

| 阶段 | 原始会话 | 这一轮实际发生了什么 |
| :-- | :-- | :-- |
| ① 从 0 到 1 的文档设计 | [share.traecontent.cn/73E5WWK4D9QM6P](https://share.traecontent.cn/share/73E5WWK4D9QM6P?enter_from=pc) | 空白项目里先立规矩：PRD / ARCHITECTURE / DESIGN / DATABASE / AI-PIPELINE / TASKS 六份文档一次写完（2,612 行），自检时当场修掉 5 处互相矛盾（画风锁定时点、发音数量、进度页口径、错误码命名、章节引用） |
| ② 场景学习页重构 | [share.traecontent.cn/0W01F0OQE8KC2Z](https://share.traecontent.cn/share/0W01F0OQE8KC2Z?enter_from=pc) | 把「看完图就结束」改成可学的场景页：全景图 + 单词卡 + 双义词条 + 图集分张，并约定两条硬规矩——只保真实数据库词、不回写假数据；同时逐项列出当时的实测残留（行数、热点、加载态） |
| ③ 线上 504 修复 + 首页旗舰改版 | [share.traecontent.cn/DHDCN-7O.TH9E_](https://share.traecontent.cn/share/DHDCN-7O.TH9E_?enter_from=pc) | 线上实测 `504` 后定位到「理解 + 例句补全」串行：把理解瘦身到 2–5 秒、例句补全拆成 5 词一批并行并移入后台任务；顺带做了动态主题标签，`test:byok` 15/15、`tsc` 与 `build` 全绿，随后把首页重构成大开本图鉴版式 |

![会话①：六份文档设计（2,612 行）](https://raw.githubusercontent.com/Alanhimself0609/cijing-scene-words/main/preview/submission/trae/11-trae-session-docs.png)

![会话②：场景学习页重构与真实场景预览](https://raw.githubusercontent.com/Alanhimself0609/cijing-scene-words/main/preview/submission/trae/12-trae-session-scene.png)

![会话③：504 修复、15 项单测与首页旗舰改版](https://raw.githubusercontent.com/Alanhimself0609/cijing-scene-words/main/preview/submission/trae/13-trae-session-504.png)

**原始会话窗口截图（同一批会话的运行界面，右侧为当时的任务清单）**

![原始会话窗口三合一（自上而下：文档设计 / 修 5 个问题并部署 / 词数与图集阶段）](https://raw.githubusercontent.com/Alanhimself0609/cijing-scene-words/main/preview/submission/trae/24-trae-chat-combined.png)

上图为三张窗口截图的竖排合成版；如预览器逐张加载慢，可直接用这张。单张原图如下：

![原始窗口①：六份文档设计（15m 34s，界面中列出六份文档概览与自检修掉的 5 处矛盾）](https://raw.githubusercontent.com/Alanhimself0609/cijing-scene-words/main/preview/submission/trae/21-trae-chat-docs.png)

![原始窗口②：修复 5 个问题并部署上线（含部署 ID、源码包体积与线上验收步骤）](https://raw.githubusercontent.com/Alanhimself0609/cijing-scene-words/main/preview/submission/trae/22-trae-chat-deploy-fix.png)

![原始窗口③：词数 10–20、2×2 图集与词库 everyday 过滤这一轮的现场结论](https://raw.githubusercontent.com/Alanhimself0609/cijing-scene-words/main/preview/submission/trae/23-trae-chat-dynamic-words.png)

---

## 四、技术架构与数据透明度（一屏概览）


| 维度           | 实现细节                                                                                                              |
| :------------ | :----------------------------------------------------------------------------------------------------------------- |
| **前后端栈**     | Next.js 15 (App Router) + React 19 + Tailwind v4 + Express + Prisma + Zod                                         |
| **数据与部署**    | 本地 PostgreSQL 导入 → 只读 SQLite 快照随包部署；单进程承载前后端（11.04 MB）                                                            |
| **多模型 BYOK** | 兼容阿里云百炼、火山方舟/豆包、硅基流动、智谱 AI、OpenAI、DeepSeek 及自定义中转站；支持按能力优雅降级（仅文本 / 文本+生图 / 全套）                                    |
| **安全与隐私**    | 密钥仅存浏览器本机，随 `x-ai-config` 请求头透传、服务端零落盘；内置 SSRF 防护（HTTPS 强制 + DNS 私网拦截 + `redirect: "error"`）；`test:byok` 15/15 通过 |
| **词库开源合规**   | MIT `ECDICT`（11,370 词）+ CC BY 4.0 `Open English WordNet 2024`（29,448 义项）；如实标注大纲来源，不编造真题频次                         |


---

## 五、接下来想继续完善的方向

1. **语音与离线体验**：接入可选 TTS 真实朗读与离线音频缓存，通勤弱网也能听音找词。
2. **场景共创与分享**：支持一键生成更适合小红书 / 朋友圈分享的竖版学习卡片与场景包互传。
3. **复习记忆曲线**：把每个场景里标了「不会」的词，结合艾宾浩斯节奏自动回流到复习清单。

---

> 欢迎评委和社区朋友直接点开 [在线体验链接](https://37roubig994aje31xlu.traesite.cn) 试试看，任何使用建议或想看的新画风都欢迎在评论区告诉我！