# 回归测试报告（wordbank-fix）

执行环境：macOS · Node v26.13.1 · 前端 Next.js dev `http://localhost:3000` · 后端 Express `http://127.0.0.1:4000` · PostgreSQL `cijing_wordbank`

## 一、实际执行的命令与结果

| # | 命令 | 结果 | 说明 |
|---|---|---|---|
| 1 | `cd server && npm run test:api` | **19 通过 / 0 失败** | 含原 9 项 + 本轮 10 项，含隔离测试库幂等 |
| 2 | `cd server && npx tsx scripts/test-matrix.ts` | **150 / 150 组通过** | 30 场景 × 5 考试，写入 `matrix.csv` |
| 3 | `node tests/wordbank.e2e.mjs` | **52 / 52 通过** | Playwright，1440×900 / 390×844 / 360×800 |
| 4 | `npx tsc --noEmit`（前端） | **0 错误** | 前端 TypeScript |
| 5 | `cd server && npm run build`（tsc --noEmit） | **0 错误** | 后端 TypeScript |
| 6 | `npm run build`（Next.js 生产构建） | **成功** | 先停 dev 再构建，避免 `.next` 产物互踩；构建后已重启 dev |

> 生产构建与 dev 共用 `.next` 会导致页面脚本 404。本轮做法：`lsof -ti:3000 | xargs kill` → `npm run build` → `npm run dev` 重启，重启后 `/wordbank`、`/admin` 均 200。

## 二、后端 19 项明细（`npm run test:api`）

```
PASS 独立启动 · 后端起得来 · 端口 4100
PASS 健康检查返回真实计数 · words=11370 senses=30622 scenes=30
PASS 5 场景 × 5 考试各返回 12 个不重复词 · 25 组组合全部达标
PASS 同一用户二次推荐不重复推送 · 第二批 8 个，与第一批重复 0 个
PASS 替换词返回独立候选，不含当前已选词
PASS 多义词按义项拆分（ring） · senseCount=6
PASS 跨场景共用词可查 · glove 关联场景：boxing, laboratory
PASS P0 · 锁定 0 个后换词，候选与当前列表零交集
PASS P0 · 锁定 1 个后换词，候选与当前列表零交集
PASS P0 · 锁定 3 个后换词，候选与当前列表零交集
PASS P0 · 锁定 11 个后换词，候选与当前列表零交集
PASS P0 · 连续换词 20 次始终无重复 · 完成 20 次，失败 0 次
PASS P0 · 换词后重新推荐保留锁定词且无重复 · 返回 12 个，锁定保留=true
PASS P0 · 候选耗尽时返回 0 个并说明未填充
PASS P1 · 管理页缺口字段可解析（lemma + reason） · 12 条缺口
PASS P2 · 场景释义有核定层且拳击词已纠正 · 已核 12 个，coach=教练
PASS 场景导入可重复执行（隔离测试库幂等） · 测试库 3982 词 · 关联 1573 → 1573 → 1573（exit 0/0/0/0/0/0）
PASS 业务库在学习/导入测试前后保持一致 · 业务库关联数 1573
PASS 数据库断开时给出明确中文提示 · 503 · DB_UNAVAILABLE
```

隔离测试库说明：`deriveTestUrl()` 只替换库名得到 `cijing_wordbank_test`，依次执行 `migrate deploy` → `seed` → `import-ecdict / oewn / scenes`（`IMPORT_LIMIT=3000`），重复导入三次关联数不变；测试脚本再断言业务库 `word_scene_relations` 仍为 1573，业务库未被写入。

## 三、150 组矩阵（`matrix.csv`）

- 共 150 组，`http_status=200`、`returned=12`、`unique=12`、`scene_matched=12`、结构完整 → **150 / 150 通过**
- 数量不足 12 个：0 组
- 场景释义缺口：12 组存在缺口，合计 16 个词无场景中文（集中在冷门场景首批词），已在 `remaining-issues.md` 与审核清单中列为待审，未编造。
- 另有 16 个场景总关联词 < 50，本轮未指定场景的首批仍能返 12 个；当某场景词全部占用时会返回真实数量并附说明。

## 四、浏览器实测 52 项（`evidence.json`）

分组通过数：desktop 3 / hotspot 2 / exam 2 / swap 5 / reroll 1 / all-locked 2 / race 1 / modal 2 / toast 1 / offline 6 / favicon 1 / admin 8 / mobile(390+360) 18。

关键实测（真实浏览器，非代码推断）：

| 场景 | 实测结果 |
|---|---|
| 首屏推荐 | 12 个词、唯一 12、无重复 key 报错 |
| 热点 | 编号 = 列表序号，错位 0；渲染比例 1344×756 不裁切 |
| 切考试 | 切换后仍 12 个，12 个词卡都显示具体考试标签 |
| 换词 | 候选 `stance/division/mouthguard` 与当前 12 词交集 0；换后唯一 12；锁定 `power` 保留 |
| 重推 | 锁定保留、唯一 12 |
| 全锁 | 锁 12/12 后重推按钮 disabled，点击前后推荐请求 0 → 0 |
| 快速切场景 | 20 次后落编程，12 词全属编程，越界 0 |
| 弹窗 | 桌面 368+196≤900；390 下 321+234≤844；360 下 299+234≤800；Esc / 遮罩关闭均生效 |
| Toast | 底部 868 ≤ 900 |
| 断线 | 离线横幅 + 标题「演示样本 · 词库未连接」+ 换词/场景禁用；无「推荐成功」 |
| 重连 | 放开拦截点「重新连接」→ 横幅消失、12 个真实词、标题恢复 |
| 管理令牌 | `type=password`；错误令牌被拒且 `sessionStorage` 空；退出后清空 |
| 管理页 | 无 `[object Object]`；12 条缺口带 lemma + reason；桌面 1440 无溢出、来源表内部滚动 |
| 手机 390/360 | 页面 scrollWidth 分别 390/360，无横向溢出；标签 12/12；入口可跳 `/wordbank`；管理页无溢出 |

Console / Network 记录：
- 正常业务用例 Console 错误 **0**，页面异常 **0**；
- **预期错误单独标注**：管理页错误令牌用例 → `401 /api/v1/admin/overview`（1 条，`expectedConsoleErrors` 中标记 `expected: true`）；
- 断线用例 → 主动 `route.abort()` 触发的 3 条资源加载失败（`offlineConsoleErrors`，属模拟，不算缺陷）；
- 无其它 4xx/5xx。

## 五、未做 / 做不到的验证（如实记录）

- 未调用任何付费 AI 接口；未部署公网；未推远程仓库。
- Playwright 使用本机缓存 Chromium（`chromium_headless_shell-1255`），脚本自动探测路径，不依赖网络下载；依赖清单版本号与缓存版本不一致，属环境差异，不影响结果。
- 断线用请求拦截模拟，没有物理断网、没杀后端进程；后端真实不可达时的 503 行为已在后端测试（`DB_UNAVAILABLE`）覆盖。
- 1573 条场景释义关联未做全量人工校对，只核定了拳击 13 条，其余标 `pending`，清单如实统计。
