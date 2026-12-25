# 数据库阶段验收整改报告（wordbank-fix）

整改对象：场景英语单词记忆法 · 词库工作台（`/wordbank`）与开发管理页（`/admin`）
整改依据：QA 机器人报告 `wordbank-db-qa/report.md` + `evidence.json`、独立复测 `QA-1224/index.html` + `matrix.csv`
整改时间：2026-12-24
数据库：`cijing_wordbank`（整改前全库备份 `server/.backup/pre-fix-20261224.sql`，20MB，可回滚）

> 本轮只做修复与验证，**不宣布产品最终验收通过**；是否达标由独立验收机器人判定。

---

## 一、结论速览

| 编号 | 问题 | 状态 | 验证方式 |
|---|---|---|---|
| P0-1 | 锁定后换词出现重复 | 已修复 | 后端 7 项新测试 + 浏览器换词实测 |
| P1-1 | 管理页桌面裁切 / 手机横向溢出 | 已修复 | 1440 / 390 / 360 三尺寸实测 scrollWidth |
| P1-2 | 管理页与报告 `[object Object]` | 已修复 | 页面文本扫描 + 报告重新生成 |
| P1-3 | 拳击馆热点编号与位置 | 已修复 | 浏览器逐条比对编号 = 列表序号 |
| P1-4 | 断线降级与重连 | 已修复 | 拦截 `/api/v1` 模拟断线 + 重连实测 |
| P1-5 | 管理令牌输入与缓存 | 已修复 | 错误/正确令牌实测 + sessionStorage 检查 |
| P1-6 | 手机考试标签与入口 | 已修复 | 390 / 360 手机实测标签与入口跳转 |
| P1-7 | 换词弹窗与 Toast 超屏 | 已修复 | 弹窗/Toast 包围盒对照视口 |
| P1-8 | 快速切换场景请求串词 | 已修复 | 连续快速切换 20 次 + 归属核验 |
| P2-1 | favicon.ico 404 | 已修复 | `GET /favicon.ico` 返回 200 |
| P2-2 | 全部锁定仍允许重推 | 已修复 | 锁满 12 个后按钮禁用 + 请求数不变 |
| P2-3 | 场景中文释义错误 | 部分修复（拳击已核，其余标待审） | 审核清单 `scene-gloss-review.md` |

自动化实测：后端 **19/19**、150 组矩阵 **150/150**、浏览器 **52/52**、前端 tsc 0 错、后端 tsc 0 错、生产构建成功。

数据库数量整改前后一致：词条 11370、义项 30622、场景 30、场景-词关联 1573（备份中同为 11370 / 1573）。

---

## 二、P0-1 锁定后换词出现重复

**根本原因**：`replaceWord` 直接把 `locked` 透传给 `recommendWords`，而该函数把锁定词按「重推」语义置顶并入结果，所以换词候选里必然含锁定词；前端又把候选直接入列，触发 React 重复 key。

**修改文件**
- `server/src/services/recommend.ts`：`replaceWord` 重写排除集
- `server/tests/wordbank.spec.ts`：新增 7 项换词回归

**修复方式**
1. 换词路径把 `locked` 全部并入排除集，并以 `locked: []` 调推荐（换词 ≠ 重推）。
2. 排除集 = 最近推荐 + 已掌握 + 当前已选 + 锁定 + 被替换词。
3. 结果按 id 二次去重，候选上限 10，返回真实数量；空候选返回 `note`「该场景已没有可用候选……未做任何填充。」
4. 前端 `applySwap` 再校验一次：与当前列表冲突的候选直接拒绝并提示，不改 React key。
5. 重推仍保留锁定词，换词只替换目标词，其余词与锁定状态不变。

**验证**
- `锁 0/1/3/11 个后换词`：候选与当前 12 词交集均为 0
- `连续换词 20 次`：0 次失败、0 重复
- `换词后重新推荐`：锁定保留、无重复
- `候选耗尽`：返回 0 个并明确说明，未填充
- 浏览器：锁定 `power` 后换第 2 个词 → 新词 `stance`，被替换词移出，12 个唯一，Console 无重复 key 报错

---

## 三、P1 系列

### P1-1 管理页裁切与手机横向溢出
**根因**：来源表固定列宽 + 外层容器无 `min-w-0`，长文本（缺口原因、许可名）撑破卡片；手机沿用桌面表格。
**修改**：`src/app/admin/page.tsx`。
- 桌面表格外层 `overflow-x-auto` + 表格 `min-w-[720px]`，5 列在卡片内部独立横向滚动，不裁切页面。
- 手机（`<md`）改为信息卡片，一字段一行，`break-words` 全量可见。
- 统计卡改 `grid-cols-2 md:grid-cols-4`，所有容器补 `min-w-0`。
**验证**：1440 页面 `scrollWidth 1440 / clientWidth 1440`；390 → `390/390`；360 → `360/360`；来源表卡片 581px、表格 720px，内部滚动可达第 5 列。

### P1-2 `[object Object]`
**根因**：缺口字段在 Prisma 是 `Json`，前端/报告直接字符串拼接了对象。
**修改**：`server/scripts/reports.ts`（`gapText` 按 `{lemma, reason}` 解析）、`server/src/routes/admin.ts`（`normalizeGaps` 统一 JSON 口径）、`src/app/admin/page.tsx`（渲染「缺口：lemma —— reason」）。
**验证**：管理页全文 3872 字无 `[object Object]`；12 条缺口形如「quadcopter —— ECDICT 原文中也未找到该拼写，未生成关联」；`docs/stats.md`、`docs/scene-coverage.md`、`docs/gaps.md` 已重新生成并复查。

### P1-3 拳击馆热点编号与位置
**根因**：热点编号取自数据数组下标而非当前列表序号；坐标取自任意图片（含特写）；图片用 `object-cover` 造成比例裁切、热点偏移。
**修改**：`src/app/wordbank/page.tsx`。
- 编号 = 当前列表真实序号 `String(num).padStart(2,"0")`，换词/重推/切考试后随之更新。
- 只取 `scene === "panorama"` 的热点坐标；特写坐标不再套用全景图。
- 容器按原图比例 `aspectRatio: 1344 / 756`，不使用 `object-cover` 裁切。
- 另区分 `pins`（本图已有热点）与 `drawableNoPin`（理论上可画但本图无热点），后者单独列出，不伪造坐标；原图未重生成。
**验证**：热点数与列表逐条比对，错位 0 个；渲染比例与 1344×756 偏差 < 0.05。

### P1-4 断线降级与重连
**根因**：请求失败后仍走成功分支（弹「推荐成功」）；离线无状态标识；标题不随状态变化；无重连入口。
**修改**：`src/app/wordbank/page.tsx`。
- 状态机 `idle / loading / ready / offline` + 演示样本标记；失败只提示失败，不弹成功。
- 离线时页面标题同步改「演示样本 · 词库未连接」，场景标题显示「拳击馆（演示样本）」，不会「编程标题 + 拳击词」。
- 提供「重新连接」：成功后无需刷新即回到真实词库。
- 离线禁用场景切换、考试切换、换词、重推，并给出准确提示。
- 后端错误沿用后端错误码提示，不误报为前端服务错误；不足 12 个时标题/列表/提示均显示实际数量。
**验证**：拦截 `**/api/v1/**` 模拟断线 → 离线横幅出现、标题含「演示」、换词与场景切换禁用、无成功提示；放开拦截点「重新连接」→ 横幅消失、12 个真实词、标题恢复。

### P1-5 管理令牌
**修改**：`src/app/admin/page.tsx`。
- 输入框 `type="password"`；先调 `adminOverview` 验证成功才写 `sessionStorage`。
- 失败立即清除缓存并区分「上次保存的令牌已失效，已清除缓存，请重新输入」。
- 退出/更换令牌清缓存；刷新只读一次缓存并验证，失效不重复提交。
- 令牌不进日志、报告、证据文件与地址栏。
**验证**：错误令牌 → 报错且 `sessionStorage` 为空、URL 无令牌；正确令牌 → 统计面板正常；退出后缓存为空。

### P1-6 手机考试标签与入口
**修改**：`src/app/wordbank/page.tsx`（手机词卡常显标签、锁定/换词按钮 40px 高）、`src/components/site-nav.tsx`（顶部栏新增「词库」入口，桌面导航加「词库工作台」）。
**验证**：390/360 下 12 个词卡均显示具体标签（如 CET4）；换词按钮 67×40；点入口跳到 `/wordbank`；底部 Tab 仍是原 4 个，未加第 5 个。

### P1-7 弹窗与 Toast 超屏
**根因**：`.page-enter` 动画的 transform 让 `position: fixed` 以页面容器为父级，弹层被推到长页面中间。
**修改**：`src/app/wordbank/page.tsx`（弹窗与 Toast 用 `createPortal(..., document.body)`）、`src/app/globals.css`（关键帧补 `to { transform: none }`）。
**验证**：桌面弹窗 `y 368 + h 196 ≤ 900`；手机 390 `y 321 + h 234 ≤ 844`；360 `y 299 + h 234 ≤ 800`；Toast 底部 868 ≤ 900；Esc 与遮罩关闭均生效；入场动画保留。

### P1-8 快速切换场景串词
**根因**：无请求序号，晚到的旧响应覆盖新场景。
**修改**：`src/app/wordbank/page.tsx`——`catalogSeq / feedSeq / swapSeq` 三个序号，响应回来先比对，过期直接丢弃；切场景同时清空旧锁定、关闭换词弹窗、递增换词序号。
**验证**：游泳 / 编程交替快速切换 20 次后落回编程，页面 12 个词全部属于编程（越界 0）。

---

## 四、P2 系列

### P2-1 favicon.ico
新增 `src/app/favicon.ico`（32×32，品牌绿底 + 米色圆环 + 橙色圆点，本地生成，无外链）。`GET /favicon.ico` → 200 `image/x-icon` 4286 字节。

### P2-2 全锁仍可重推
`src/app/wordbank/page.tsx`：`allLocked = items.length > 0 && lockedIds.length >= items.length`，重推按钮 `disabled` 且 `title` 提示「先解锁一个」；点击不再发请求，只给提示。
**验证**：锁满 12 个 → 按钮 disabled=true，点击前后推荐请求数 0 → 0。

### P2-3 场景中文释义错误（部分修复）
**根因**：`WordSense.glossZh` 是 ECDICT 中文按词性顺序套到 OEWN 义项上，顺序错位就会出现「coach → 四轮大马车」「punch → 打洞器」；同时「词条 approved」被误当成「场景义项 approved」。
**修复结构**（不动词条通用释义）：
1. `word_scene_relations` 新增 `curated_gloss_zh / gloss_source / gloss_review_status`，迁移 `scene_gloss_curation` 已执行。
2. 推荐接口返回 `sceneGloss { glossZh, curatedGlossZh, definitionEn, reviewStatus, source }`，显示优先级：人工核定 → 该场景绑定义项中文 → 「待审（不编造）」。
3. `server/scripts/curate-scene-gloss.ts` 核定拳击 13 条（如 glove 手套（拳击手套）、guard 防守（护住面部的姿势）、punch 用拳击打、hook 勾拳、counter 反击、ring 拳台（擂台））。
4. 其余 1560 条标 `pending`，`server/scripts/audit-scene-gloss.ts` 产出《场景释义审核清单》360 行明细（30 场景 × 首批 12 词）。
5. 词条审核与场景义项审核分开：清单统计「词条 approved 但场景义项未核 1300 条」。
**验证**：接口拳击首批 `sceneGloss.reviewStatus=curated` 且 `coach=教练`；清单统计 360 条中已核 9、待审 351、无中文 4（其余场景按首次推荐首批词口径）。

---

## 五、数据与回滚

- 整改前备份：`server/.backup/pre-fix-20261224.sql`（`pg_dump` 全库）。
- 整改后计数：`words=11370  senses=30622  scenes=30  relations=1573  exam_categories=5  word_exam_tags=22358  learning_records=0`
- 备份内计数：`words=11370  relations=1573` → 与整改后一致。
- 新增字段只有 3 个（`curated_gloss_zh / gloss_source / gloss_review_status`），旧数据不重写；`curated_gloss_zh` 仅 13 行非空。
- 导入/写入类测试全部走隔离测试库 `cijing_wordbank_test`（3000 词上限），三次重复导入关联数 1573 → 1573 → 1573；测试结束再断言业务库仍为 1573。
- 回滚方式：`psql -d cijing_wordbank < server/.backup/pre-fix-20261224.sql`（会把库恢复到整改前状态，包括删掉新增字段）。
