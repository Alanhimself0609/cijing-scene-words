import express from "express";
import cors from "cors";
import { env } from "./env.js";
import { adminRouter } from "./routes/admin.js";
import { wordbankRouter } from "./routes/wordbank.js";
import { aiSceneRouter } from "./routes/ai-scene.js";
import { fail } from "./lib/http.js";
export function createApp() {
    const app = express();
    app.use(express.json({ limit: "256kb" }));
    app.use(cors({
        origin(origin, cb) {
            // 无 Origin（curl / 服务端调用）直接放行；浏览器来源仅白名单
            if (!origin)
                return cb(null, true);
            if (env.corsOrigins.includes("*") || env.corsOrigins.includes(origin))
                return cb(null, true);
            return cb(null, false);
        },
        allowedHeaders: ["Content-Type", "x-admin-token", "x-ai-config"],
        methods: ["GET", "POST", "OPTIONS"],
    }));
    app.get("/", (_req, res) => res.json({
        name: "词境词库服务（cijing-wordbank）",
        version: "v1",
        endpoints: [
            "GET /api/v1/health",
            "GET /api/v1/words",
            "GET /api/v1/words/search",
            "GET /api/v1/words/:id",
            "GET /api/v1/exams",
            "GET /api/v1/exams/:slug/words",
            "GET /api/v1/scenes",
            "GET /api/v1/scenes/:slug/words",
            "POST /api/v1/words/recommend",
            "POST /api/v1/words/replace",
            "GET /api/v1/stats",
            "GET /api/v1/ai/status",
            "POST /api/v1/ai/scene/understand",
            "GET /api/v1/ai/scene/drafts/:id",
            "POST /api/v1/ai/scene/jobs",
            "GET /api/v1/ai/scene/jobs/:id",
            "POST /api/v1/ai/scene/jobs/:id/retry",
            "GET /api/v1/ai/scenes",
            "GET /api/v1/ai/scenes/:id",
            "GET /api/v1/ai/assets/:file",
            "GET /api/v1/admin/overview（需 x-admin-token）",
        ],
    }));
    app.use("/api/v1", wordbankRouter);
    app.use("/api/v1", aiSceneRouter);
    app.use("/api/v1/admin", adminRouter);
    app.use((_req, res) => fail(res, "NOT_FOUND", "接口不存在，请查看 GET / 的端点列表", 404));
    return app;
}
