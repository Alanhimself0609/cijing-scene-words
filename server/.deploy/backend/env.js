import "dotenv/config";
import { z } from "zod";
/**
 * 环境变量集中校验：缺关键项时直接失败并打印变量名（不打印值）。
 * DATABASE_URL 是唯一必填项；管理接口默认关闭。
 */
const schema = z.object({
    DATABASE_URL: z.string().min(1, "DATABASE_URL 未配置（复制 .env.example 为 .env 并填入本机连接串）"),
    PORT: z.coerce.number().int().positive().default(4000),
    CORS_ORIGINS: z.string().default("http://localhost:3000"),
    ADMIN_ENABLED: z.coerce.number().int().min(0).max(1).default(0),
    ADMIN_TOKEN: z.string().default(""),
    DATA_DIR: z.string().default(".data/wordbank-src"),
    IMPORT_LIMIT: z.coerce.number().int().min(0).default(0),
    IMPORT_TAGS: z.string().default("cet4,cet6,ielts,toefl,gre"),
    IMPORT_FREQ_MAX: z.coerce.number().int().min(0).default(8000),
    // AI 管线：默认不配任何模型（前端 BYOK 请求头优先；自托管可在这里配一套默认模型）
    // 已移除演示适配器开关（AI_DEV_ADAPTER / AI_DEMO_ADAPTER）：未配置就明确失败，不用假数据冒充
    AI_IMAGE_PROTOCOL: z.string().default("dashscope-async"),
    AI_TEXT_BASE_URL: z.string().default(""),
    AI_TEXT_API_KEY: z.string().default(""),
    AI_TEXT_MODEL: z.string().default(""),
    AI_IMAGE_BASE_URL: z.string().default(""),
    AI_IMAGE_API_KEY: z.string().default(""),
    AI_IMAGE_MODEL: z.string().default(""),
    AI_VISION_BASE_URL: z.string().default(""),
    AI_VISION_API_KEY: z.string().default(""),
    AI_VISION_MODEL: z.string().default(""),
    AI_TIMEOUT_MS: z.coerce.number().int().min(1000).default(90000),
});
const parsed = schema.safeParse(process.env);
if (!parsed.success) {
    const missing = parsed.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`).join("\n");
    console.error(`[env] 配置校验失败：\n${missing}`);
    process.exit(1);
}
export const env = {
    ...parsed.data,
    corsOrigins: parsed.data.CORS_ORIGINS.split(",").map((s) => s.trim()).filter(Boolean),
    importTags: parsed.data.IMPORT_TAGS.split(",").map((s) => s.trim().toLowerCase()).filter(Boolean),
    adminEnabled: parsed.data.ADMIN_ENABLED === 1 && parsed.data.ADMIN_TOKEN.length > 0,
};
