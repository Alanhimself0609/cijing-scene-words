import { createApp } from "./app.js";
import { env } from "./env.js";
import { dbPing, prisma } from "./db.js";
const app = createApp();
const server = app.listen(env.PORT, async () => {
    const alive = await dbPing();
    console.log(`[wordbank] http://localhost:${env.PORT}  数据库：${alive ? "已连接" : "未连接（请检查 DATABASE_URL）"}`);
    console.log(`[wordbank] 管理接口：${env.adminEnabled ? "已启用（需 x-admin-token）" : "已关闭"}`);
});
async function shutdown(signal) {
    console.log(`[wordbank] ${signal} 退出中…`);
    server.close(async () => {
        await prisma.$disconnect();
        process.exit(0);
    });
}
process.on("SIGINT", () => void shutdown("SIGINT"));
process.on("SIGTERM", () => void shutdown("SIGTERM"));
