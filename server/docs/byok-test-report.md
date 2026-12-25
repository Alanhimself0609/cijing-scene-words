# BYOK 与安全护栏测试报告

- 运行时间：2026/12/25 20:25:26
- 运行命令：`cd server && npm run test:byok`
- 结果：15 通过 / 0 失败（共 15 项）

| # | 用例 | 结果 | 证据 |
| --- | --- | --- | --- |
| 1 | SSRF · 私网/回环/云元数据地址全部拦截 | 通过 | 拦截 7 / 7 |
| 2 | SSRF · IPv6 映射与 ULA 判黑 | 通过 | ::ffff:10.0.0.1 / fe80::1 拦截，8.8.8.8 放行 |
| 3 | SSRF · VPN Fake-IP 网段仅生产拦截 | 通过 | 开发放行 198.18.0.1=true；生产拦截 198.18.0.1=true |
| 4 | SSRF · 本地开发放行 http://localhost | 通过 | http://localhost:11434/v1 |
| 5 | SSRF · 生产只允许 https，且拒绝本机地址 | 通过 | http 被拒：「线上环境只允许 https:// 接口地址；如需本机调试请在本地运行」；localhost 被拒：「线上环境只允许 https:// 接口地址；如需本机调试请在本地运行」；公网 https 放行=true |
| 6 | BYOK · x-ai-config 头解析（只带 text 时 image/vision 为空） | 通过 | text=https://api.example.com/v1 / mock-chat |
| 7 | BYOK · 配置缺字段时明确报错 | 通过 | 图片生成配置不完整：缺少 API Key |
| 8 | BYOK · 非法配置头返回 AI_CONFIG_INVALID | 通过 | AI 配置头不是合法 JSON，请回设置页重新应用 |
| 9 | 未配 Key · 文本返回 400 + AI_NOT_CONFIGURED | 通过 | AI_NOT_CONFIGURED / 400 |
| 10 | 未配 Key · 图片返回 503 + AI_NOT_CONFIGURED | 通过 | AI_NOT_CONFIGURED / 503 |
| 11 | BYOK · 只配文本时图片能力仍明确未配置 | 通过 | AI_NOT_CONFIGURED |
| 12 | 状态接口 · byokSupported 为 true | 通过 | byokSupported=true |
| 13 | 状态接口 · 文案不含「演示适配器 / 演示站点」 | 通过 | 未命中演示文案 |
| 14 | 状态接口 · 响应体里没有 apiKey | 通过 | 扫描 504 字符未命中 |
| 15 | apiKey · 不写入 .data/ai 任何文件 | 通过 | job.json / draft.json / 场景记录均未命中 |

> 本报告由 `server/tests/byok.spec.ts` 实际运行后自动生成；未通过的用例不会写成「通过」。
