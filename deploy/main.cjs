/**
 * 词境 · 线上单进程部署入口
 *
 * 一个 Node 进程、一个端口同时提供：
 *   /                     → Next（页面、RSC、静态资源）
 *   /api/v1/*             → Express 词库 API（后端，SQLite 快照）
 *   /api/ai-assets/*      → Express 透传 AI 生成素材
 *
 * 打包目录是只读的：SQLite 数据库与 AI 生成产物一律写到 TMPDIR。
 * 词库是随包携带的只读快照；用户自建场景的图片在实例重启后会清空，
 * 前端已把生成结果备份到浏览器 IndexedDB（src/lib/local-scene-db.ts），不会丢。
 */
const fs = require("node:fs");
const path = require("node:path");
const http = require("node:http");

process.env.NODE_ENV = "production";
// 明确关闭历史上的演示适配器开关：新代码已不读取，这里再清一次，
// 防止部署平台里遗留的 AI_DEMO_ADAPTER=1 被旧产物当成「假生成」。
delete process.env.AI_DEMO_ADAPTER;
delete process.env.AI_DEV_ADAPTER;

const ROOT = __dirname;
const PORT = Number(process.env.PORT || 8000);
process.chdir(ROOT);

// 1) 运行时可写目录：临时目录，不存在就建，重启后从头来
const TMP = path.join(process.env.TMPDIR || "/tmp", "cijing");
fs.mkdirSync(TMP, { recursive: true });

// SQLite 需要可写句柄，先把随包携带的只读快照复制到临时目录
const runtimeDb = path.join(TMP, "wordbank.db");
if (!fs.existsSync(runtimeDb)) {
  fs.copyFileSync(path.join(ROOT, "wordbank.db"), runtimeDb);
}
process.env.DATABASE_URL = `file:${runtimeDb}`;
process.env.AI_DATA_DIR = path.join(TMP, "ai");
fs.mkdirSync(process.env.AI_DATA_DIR, { recursive: true });

// 2) Next：按 standalone 的方式注入构建期配置，再拿请求处理函数
const required = JSON.parse(fs.readFileSync(path.join(ROOT, ".next/required-server-files.json"), "utf8"));
process.env.__NEXT_PRIVATE_STANDALONE_CONFIG = JSON.stringify(required.config);

const next = require("next");
const backend = require("./backend/bundle.cjs");

const apiApp = backend.createApp();
const nextApp = next({ dev: false, dir: ROOT, hostname: "0.0.0.0", port: PORT, conf: required.config });

const AI_ASSET_PREFIX = "/api/ai-assets/";

function isApiRequest(url) {
  const pathname = url.split("?")[0];
  return (
    pathname === "/api/v1" ||
    pathname.startsWith("/api/v1/") ||
    pathname.startsWith(AI_ASSET_PREFIX)
  );
}

/** /api/ai-assets/<文件> 是同源素材地址，进程内直接转给后端的 /api/v1/ai/assets/<文件> */
function mapAssetPath(request) {
  const url = request.url || "/";
  if (!url.startsWith(AI_ASSET_PREFIX)) return;
  const rest = url.slice(AI_ASSET_PREFIX.length);
  request.url = `/api/v1/ai/assets/${rest}`;
}

nextApp
  .prepare()
  .then(() => {
    const handle = nextApp.getRequestHandler();
    const server = http.createServer((req, res) => {
      const url = req.url || "/";
      if (url === "/health") {
        backend.dbPing().then((alive) => {
          res.setHeader("Content-Type", "application/json; charset=utf-8");
          res.end(JSON.stringify({ ok: alive, service: "cijing-wordbank", db: alive ? "sqlite" : "unavailable" }));
        });
        return;
      }
      if (isApiRequest(url)) {
        mapAssetPath(req);
        apiApp(req, res);
        return;
      }
      handle(req, res);
    });

    server.listen(PORT, "0.0.0.0", async () => {
      const alive = await backend.dbPing();
      console.log(`[cijing] 已启动 http://0.0.0.0:${PORT}  词库：${alive ? "已连接（SQLite 快照）" : "未连接"}`);
    });

    for (const signal of ["SIGINT", "SIGTERM"]) {
      process.on(signal, () => {
        console.log(`[cijing] ${signal} 退出`);
        server.close(() => process.exit(0));
      });
    }
  })
  .catch((err) => {
    console.error("[cijing] 启动失败", err);
    process.exit(1);
  });
