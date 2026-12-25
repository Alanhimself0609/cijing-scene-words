/**
 * 线上单进程部署的入口导出（只给部署构建用，本地开发不用它）。
 * Next 的页面与 /api/v1、/api/ai-assets 由同一个 Node 进程提供：
 * deploy/main.cjs 把这两类请求交给这里的 Express 应用，其余交给 Next。
 */
export { createApp } from "./app.js";
export { dbPing } from "./db.js";
