# 场景覆盖报告

- 生成时间：2026/12/24 16:29:25
- 口径：每个场景的目标是 50–100 个真实语义关联词；不足 50 就如实标为「偏薄 / 缺口」，不做灌水填充。

## 30 个场景

| 分组 | 场景 | slug | 关联词数 | 覆盖状态 |
| --- | --- | --- | --- | --- |
| 运动健身 | 拳击 | `boxing` | 68 | 达标 |
| 运动健身 | 篮球 | `basketball` | 49 | 偏薄 |
| 运动健身 | 健身 | `fitness` | 59 | 达标 |
| 运动健身 | 跑步 | `running` | 47 | 偏薄 |
| 运动健身 | 游泳 | `swimming` | 45 | 偏薄 |
| 校园学习 | 考研自习室 | `kaoyan` | 58 | 达标 |
| 校园学习 | 图书馆 | `library` | 51 | 达标 |
| 校园学习 | 课堂 | `classroom` | 46 | 偏薄 |
| 校园学习 | 实验室 | `laboratory` | 47 | 偏薄 |
| 校园学习 | 宿舍 | `dormitory` | 48 | 偏薄 |
| 兴趣创作 | 摄影 | `photography` | 63 | 达标 |
| 兴趣创作 | 剪辑 | `video-editing` | 47 | 偏薄 |
| 兴趣创作 | 绘画 | `painting` | 48 | 偏薄 |
| 兴趣创作 | 音乐 | `music` | 49 | 偏薄 |
| 兴趣创作 | 3D 建模 | `modeling-3d` | 51 | 达标 |
| 科技数码 | 编程 | `programming` | 75 | 达标 |
| 科技数码 | 人工智能 | `ai` | 59 | 达标 |
| 科技数码 | 游戏 | `gaming` | 56 | 达标 |
| 科技数码 | 电脑数码 | `computers` | 53 | 达标 |
| 科技数码 | 无人机 | `drones` | 49 | 偏薄 |
| 日常生活 | 做饭 | `cooking` | 65 | 达标 |
| 日常生活 | 咖啡馆 | `cafe` | 60 | 达标 |
| 日常生活 | 超市 | `supermarket` | 46 | 偏薄 |
| 日常生活 | 聚会 | `party` | 46 | 偏薄 |
| 日常生活 | 购物 | `shopping` | 50 | 达标 |
| 旅行出行 | 驾驶 | `driving` | 51 | 达标 |
| 旅行出行 | 机场 | `airport` | 45 | 偏薄 |
| 旅行出行 | 酒店 | `hotel` | 45 | 偏薄 |
| 旅行出行 | 露营 | `camping` | 49 | 偏薄 |
| 旅行出行 | 登山 | `hiking` | 48 | 偏薄 |

合计：30 个场景，1573 条场景-词关联；达标（≥50 词）14 个，未达标 16 个。

## 五优先场景

| 场景 | 关联词数 | 说明 |
| --- | --- | --- |
| 拳击 boxing | 68 | 首个演示场景，含画面热点 |
| 摄影 photography | 63 | — |
| 编程 programming | 75 | — |
| 健身 fitness | 59 | — |
| 咖啡店 cafe | 60 | — |

## 最近一次导入的缺口

| 场景 | 策展词数 | 实际入库 | 未入库 | 未入库词（ECDICT 无此拼写） |
| --- | --- | --- | --- | --- |
| `hiking` | 48 | 48 | 0 | — |
| `camping` | 49 | 49 | 0 | — |
| `hotel` | 45 | 45 | 0 | — |
| `airport` | 45 | 45 | 0 | — |
| `driving` | 51 | 51 | 0 | — |
| `shopping` | 50 | 50 | 0 | — |
| `party` | 46 | 46 | 0 | — |
| `supermarket` | 46 | 46 | 0 | — |
| `cafe` | 60 | 60 | 0 | — |
| `cooking` | 65 | 65 | 0 | — |
| `drones` | 50 | 49 | 1 | quadcopter（ECDICT 原文中也未找到该拼写，未生成关联） |
| `computers` | 53 | 53 | 0 | — |
| `gaming` | 57 | 56 | 1 | respawn（ECDICT 原文中也未找到该拼写，未生成关联） |
| `ai` | 59 | 59 | 0 | — |
| `programming` | 76 | 75 | 1 | refactor（ECDICT 原文中也未找到该拼写，未生成关联） |
| `modeling-3d` | 51 | 51 | 0 | — |
| `music` | 49 | 49 | 0 | — |
| `painting` | 48 | 48 | 0 | — |
| `video-editing` | 48 | 47 | 1 | crossfade（ECDICT 原文中也未找到该拼写，未生成关联） |
| `photography` | 64 | 63 | 1 | bokeh（ECDICT 原文中也未找到该拼写，未生成关联） |
| `dormitory` | 48 | 48 | 0 | — |
| `laboratory` | 47 | 47 | 0 | — |
| `classroom` | 46 | 46 | 0 | — |
| `library` | 51 | 51 | 0 | — |
| `kaoyan` | 58 | 58 | 0 | — |
| `swimming` | 46 | 45 | 1 | warmup（ECDICT 原文中也未找到该拼写，未生成关联） |
| `running` | 48 | 47 | 1 | warmup（ECDICT 原文中也未找到该拼写，未生成关联） |
| `fitness` | 62 | 59 | 3 | deadlift（ECDICT 原文中也未找到该拼写，未生成关联）、kettlebell（ECDICT 原文中也未找到该拼写，未生成关联）、warmup（ECDICT 原文中也未找到该拼写，未生成关联） |
| `basketball` | 50 | 49 | 1 | warmup（ECDICT 原文中也未找到该拼写，未生成关联） |
| `boxing` | 69 | 68 | 1 | warmup（ECDICT 原文中也未找到该拼写，未生成关联） |

> 「未入库」不是 bug，而是 ECDICT 中确实没有该拼写；补齐需要新增合法数据源，或由人工策展时改用标准词形。
