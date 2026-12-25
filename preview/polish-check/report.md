# 开源 BYOK 纯空态版本 · 浏览器实测报告

- 时间：2026/12/25 15:10:51
- 前端：http://localhost:3000；后端：http://127.0.0.1:4000；假服务商：http://127.0.0.1:4321（不产生真实费用）
- 结果：79 通过 / 0 失败（共 79 项）

| # | 场景 | 用例 | 结果 | 证据 |
| --- | --- | --- | --- | --- |
| 1 | api | 状态接口诚实返回 byokSupported | 通过 | byokSupported=true |
| 2 | api | 状态接口不含演示文案 | 通过 | 服务未配置 |
| 3 | api | 未配 Key · 场景理解 400 AI_NOT_CONFIGURED | 通过 | 400 AI_NOT_CONFIGURED 场景理解与选词需要文本模型：请先在「AI 接口设置」填入你自己的 API 接口（支持百炼 / 火山方舟 / OpenAI 兼容） |
| 4 | api | 未配 Key · 生成任务 503 AI_NOT_CONFIGURED | 通过 | 503 AI_NOT_CONFIGURED |
| 5 | api | x-ai-config 头透传 · byokActive + 文本已配置 | 通过 | {"configured":true,"provider":"openai-compatible","model":"mock-chat"} |
| 6 | api | 非法 x-ai-config · 400 AI_CONFIG_INVALID | 通过 | 400 AI_CONFIG_INVALID |
| 7 | api | SSRF · 内网地址被拒 | 通过 | 400 接口地址指向内网/本机/云元数据地址，已拒绝请求 |
| 8 | api | 真实连通测试 · 文本 passed | 通过 | 文本模型连通（mock-chat） |
| 9 | api | 图片测试 · 未确认不扣费，只返回提示 | 通过 | 配置格式已检查通过。生成 1 张最小测试图会向服务商真实计费，确认后才会发请求。 |
| 10 | api | apiKey 不落盘 · server/.data/ai 无密钥 | 通过 | 扫描通过 |
| 11 | home-desktop | 首页 200 | 通过 | 200 |
| 12 | home-desktop | 首页无预置演示数据 | 通过 | 干净 |
| 13 | home-desktop | 首页有 11,370 词库入口 | 通过 |  |
| 14 | home-desktop | 首页未配置时直达 /settings/ai?returnTo=/create | 通过 | /settings/ai?returnTo=/create |
| 15 | home-desktop | 首页空态提示「这里还很空」 | 通过 | 命中 |
| 16 | library-desktop | 场景库纯空态 | 通过 | 命中 |
| 17 | library-desktop | 场景库无演示数据 | 通过 | 干净 |
| 18 | library-desktop | 空态两个动作齐全 | 通过 |  |
| 19 | old-link | 旧链接 /scenes/boxing-gym 不 500 | 通过 | 200 |
| 20 | old-link | 旧链接优雅空态 | 通过 | 场景馆 / 这个场景不在这里 /  / 站内没有预置场景，也没有找到这个编号。旧链接里的示例场景已经撤掉了。 /  / 创建我自己的场景 / 先去逛 11,370 词库 |
| 21 | old-link | 旧链接空态无拳击馆数据 | 通过 |  |
| 22 | wordbank | 词库搜索有结果 | 通过 | 21 条 |
| 23 | wordbank | 词库详情页能打开 | 通过 | 词境 / SCENE WORDS / 首页 / 场景库 / 词库 / 我的 / 词库 / 按场景复习 / 四级 / 六级 / 考研 / 雅思 /  / 四级词库 · 共 3 |
| 24 | wordbank | 按场景复习空态正常 | 通过 |  |
| 25 | create-desktop | /create 顶部有 AI 接口状态条 | 通过 | AI 未配置 / 去接入 → |
| 26 | create-desktop | /create 未配 Key 有直达配置入口 | 通过 | /settings/ai?returnTo=/create |
| 27 | settings-desktop | 无效 Key 真实诊断（非前端假模拟） | 通过 | 文本模型连通测试鉴权失败（HTTP 401）：密钥无效或没有该模型的权限：{"error":{"mes |
| 28 | settings-desktop | 无效 Key 后浏览器 session 中有草稿密钥（默认不落 localStorage） | 通过 | sessionStorage |
| 29 | settings-desktop | 默认不写 localStorage | 通过 | localStorage 为空 |
| 30 | settings-desktop | 有效 Key 文本测试通过 | 通过 | verified |
| 31 | settings-desktop | 图片测试前有费用确认弹窗 | 通过 | 测试图片生成会真实扣费 |
| 32 | settings-desktop | 应用后按 returnTo 自动回创建页 | 通过 | http://localhost:3000/settings/ai?returnTo=/create |
| 33 | settings-desktop | /create 显示已连接徽章 | 通过 | 阿里云百炼 · 已连接 / 更换 |
| 34 | settings-desktop | 默认未勾选记住密钥 | 通过 | checked=false |
| 35 | settings-desktop | 勾选记住后写入 localStorage | 通过 | 命中 |
| 36 | settings-desktop | 一键清除后 session 与 localStorage 均无密钥 | 通过 | 双存储已清 |
| 37 | settings-polish | 我的页不再出现「账户」板块 | 通过 | 词境 / SCENE WORDS / 首页 / 场景库 / 词库 / 我的 / 我的 / AI 接口 / 未配置 / 学习目标 / 四级 / 六级 / 考研 / 雅思 / 画风 |
| 38 | settings-polish | 我的页不再出现「默认画风」板块 | 通过 |  |
| 39 | settings-polish | 我的页有「AI 接口」且在最前 | 通过 | 词境 / SCENE WORDS / 首页 / 场景库 / 词库 / 我的 / 我的 / AI 接口 / 未配置 / 学习目标 / 四级 / 六级 / 考研 / 雅思 / 画风选择 / 牛津清线 / 复古图鉴 / 寻物墨稿 / 黑白找物 / 手作陶土 / 哑光微缩 / 暖阳像素 / 复古像素 / 发音偏好 / 口音 / 美音 / 英音 / 默认慢 |
| 40 | settings-polish | 我的页含「学习目标」 | 通过 |  |
| 41 | settings-polish | 我的页含「画风选择」 | 通过 |  |
| 42 | settings-polish | 我的页含「发音偏好」 | 通过 |  |
| 43 | settings-polish | 我的页含「个人数据管理」 | 通过 |  |
| 44 | settings-polish | 我的页含「隐私与帮助」 | 通过 |  |
| 45 | settings-polish | 我的页没有 01/02 编号 | 通过 |  |
| 46 | settings-polish | 我的页画风缩略图真实解码通过 | 通过 | naturalWidth>0 |
| 47 | settings-quick-p0 | 按服务商填：填完主 Key 后「测试连接」可点 | 通过 | {"test":true,"save":true} |
| 48 | settings-quick-p0 | 按服务商填：填完主 Key 后「保存使用」可点 | 通过 | {"test":true,"save":true} |
| 49 | settings-quick-p0 | 纯文本服务商出现「仅支持文本」提示 | 通过 | 词境靠画图记词，当前服务商仅支持文本。 |
| 50 | settings-quick-p0 | 纯文本服务商给出「补配生图 →」出口 | 通过 |  |
| 51 | legacy-prefs | 老缓存 everyday 迁移为四级 | 通过 | cet4 aria-pressed=true |
| 52 | legacy-prefs | 词库页已无「日常英语」 | 通过 | 0 个节点 |
| 53 | legacy-prefs | 词库页不再出现「日常英语」字样 | 通过 |  |
| 54 | legacy-prefs | 词库页显示 4 类考试 | 通过 |  |
| 55 | create-polish | 创建页 4 张画风卡图片全部真实加载 | 通过 | naturalWidth>0 |
| 56 | create-polish | 创建页画风卡未被固定操作栏遮挡 | 通过 | 卡片底部 772 / 操作栏顶部 827 |
| 57 | indexeddb | 本机场景卡片出现在场景库 | 通过 | 命中 |
| 58 | indexeddb | 服务端停掉后场景库仍列出本机场景 | 通过 | 命中 |
| 59 | indexeddb | 服务端不可用有提示、不崩 | 通过 | 命中 |
| 60 | indexeddb | 服务端停掉后场景仍能打开（IndexedDB 兜底） | 通过 | 夜自习的图书馆 / 部分能力降级 / 1 个词来自真实词库 · 热点 视觉 0 / 规则 1 / 未配置图片识别模型，可在场景页手动微调热点位置 / 图集 原始大图 / 全景图 / 单词卡 / 全部 / 1 / 不会 |
| 61 | indexeddb | 本机备份/降级徽标可见 | 通过 | 命中 |
| 62 | indexeddb | 全景图来自本机 dataURL | 通过 | data:image 命中 |
| 63 | indexeddb | 服务端停掉后单词页仍可学习 | 通过 | 夜自习的图书馆 / 来自场景 · 夜自习的图书馆 / saucer / n. /  / UK /ˈsɔːsə/ / US /ˈsɔːsər/ |
| 64 | restart | 服务端已重新启动 | 通过 | 4000 可用 |
| 65 | restart | 全程无页面崩溃 | 通过 |  |
| 66 | mobile-390-home | 手机 390 首页无横向溢出 | 通过 | 390/390 |
| 67 | mobile-390-home | 手机 390 首页 CTA ≥44px 且未被遮挡 | 通过 | h=44 |
| 68 | mobile-390-library | 手机 390 场景库无横向溢出 | 通过 | 390/390 |
| 69 | mobile-390-library | 手机 390 空态按钮高度 ≥44px | 通过 | 48/48/44/44 |
| 70 | mobile-390-create | 手机 390 创建页无横向溢出 | 通过 | 390/390 |
| 71 | mobile-390-create | 手机 390 创建页有接口引导 | 通过 | AI 未配置 / 去接入 → |
| 72 | mobile-390-settings | 手机 390 密钥设置页无横向溢出 | 通过 | 390/390 |
| 73 | mobile-375-home | 手机 375 首页无横向溢出 | 通过 | 375/375 |
| 74 | mobile-375-home | 手机 375 首页 CTA ≥44px 且未被遮挡 | 通过 | h=44 |
| 75 | mobile-375-library | 手机 375 场景库无横向溢出 | 通过 | 375/375 |
| 76 | mobile-375-library | 手机 375 空态按钮高度 ≥44px | 通过 | 48/48/44/44 |
| 77 | mobile-375-create | 手机 375 创建页无横向溢出 | 通过 | 375/375 |
| 78 | mobile-375-create | 手机 375 创建页有接口引导 | 通过 | AI 未配置 / 去接入 → |
| 79 | mobile-375-settings | 手机 375 密钥设置页无横向溢出 | 通过 | 375/375 |

截图：
- `preview/polish-check/screenshots/desktop-home-empty.png`
- `preview/polish-check/screenshots/desktop-library-empty.png`
- `preview/polish-check/screenshots/desktop-old-link-empty.png`
- `preview/polish-check/screenshots/desktop-wordbank-search.png`
- `preview/polish-check/screenshots/desktop-wordbank-detail.png`
- `preview/polish-check/screenshots/desktop-create-unconfigured.png`
- `preview/polish-check/screenshots/desktop-settings-invalid-key.png`
- `preview/polish-check/screenshots/desktop-settings-image-confirm.png`
- `preview/polish-check/screenshots/desktop-create-connected.png`
- `preview/polish-check/screenshots/desktop-settings-cleared.png`
- `preview/polish-check/screenshots/desktop-settings-me.png`
- `preview/polish-check/screenshots/desktop-settings-quick-textonly.png`
- `preview/polish-check/screenshots/desktop-wordbank-4exams.png`
- `preview/polish-check/screenshots/desktop-create-styles.png`
- `preview/polish-check/screenshots/desktop-library-local-scene.png`
- `preview/polish-check/screenshots/offline-library-local-scene.png`
- `preview/polish-check/screenshots/offline-scene-local.png`
- `preview/polish-check/screenshots/mobile-390-home.png`
- `preview/polish-check/screenshots/mobile-390-library.png`
- `preview/polish-check/screenshots/mobile-390-create.png`
- `preview/polish-check/screenshots/mobile-390-settings.png`
- `preview/polish-check/screenshots/mobile-375-home.png`
- `preview/polish-check/screenshots/mobile-375-library.png`
- `preview/polish-check/screenshots/mobile-375-create.png`
- `preview/polish-check/screenshots/mobile-375-settings.png`

> 报告由脚本实际运行生成；未通过的用例不会写成通过。
