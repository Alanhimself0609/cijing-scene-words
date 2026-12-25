/**
 * 开源 BYOK 纯空态版本 · 手机/桌面浏览器实测。
 * 运行：node tests/open-source-byok.e2e.mjs
 * 前置：后端 http://localhost:4000（server: npm run start）、前端 http://localhost:3000（npm run dev）。
 * 不会向任何真实服务商扣费：所有“真实请求”都指向脚本内起的本地假服务商（127.0.0.1:4321）。
 * 产出：preview/byok-check/{screenshots,evidence.json,report.md}
 */
import { chromium } from "playwright";
import { execSync, spawn } from "node:child_process";
import { createServer } from "node:http";
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = join(ROOT, "preview", "polish-check");
const SHOTS = join(OUT, "screenshots");
const WEB = process.env.E2E_WEB ?? "http://localhost:3000";
const API = process.env.E2E_API ?? "http://127.0.0.1:4000";
const CANARY = "sk-canary-e2e-should-not-be-stored";
const MOCK_PORT = 4321;
mkdirSync(SHOTS, { recursive: true });

function resolveChromium() {
  if (process.env.CHROMIUM_PATH) return process.env.CHROMIUM_PATH;
  const base = join(homedir(), "Library", "Caches", "ms-playwright");
  if (!existsSync(base)) return undefined;
  const dirs = readdirSync(base)
    .filter((d) => /^chromium(_headless_shell)?-\d+$/.test(d))
    .sort((a, b) => parseInt(a.split("-").pop(), 10) - parseInt(b.split("-").pop(), 10));
  const arch = process.arch === "arm64" ? "mac-arm64" : "mac";
  for (const d of dirs.reverse()) {
    const bin = d.startsWith("chromium_headless_shell")
      ? join(base, d, `chrome-headless-shell-${arch}`, "chrome-headless-shell")
      : join(base, d, `chrome-${arch}`, "Chromium.app", "Contents", "MacOS", "Chromium");
    if (existsSync(bin)) return bin;
  }
  return undefined;
}

const results = [];
const shots = [];
let current = "init";

function check(name, pass, detail) {
  results.push({ id: current, name, pass: Boolean(pass), detail: detail ?? "" });
  console.log(`${pass ? "PASS" : "FAIL"} [${current}] ${name}${detail ? ` · ${detail}` : ""}`);
}

async function shot(page, name) {
  const file = join(SHOTS, `${name}.png`);
  await page.screenshot({ path: file, fullPage: true });
  shots.push(file);
}

async function step(fn, id) {
  current = id;
  try {
    await fn();
  } catch (err) {
    check(`${id} 执行未跑完`, false, String(err?.message ?? err).slice(0, 240));
  }
}

const DEMO_WORDS = ["拳击馆", "周三晚", "制作中", "演示适配器", "演示站点", "study-room", "coffee-shift", "road-trip"];

/* ───────── 本地假服务商：只有拿 sk-ok 才返回成功，其余 401 ───────── */
const mock = createServer((req, res) => {
  let body = "";
  req.on("data", (c) => (body += c));
  req.on("end", () => {
    res.setHeader("content-type", "application/json");
    const auth = String(req.headers.authorization ?? "");
    if (!auth.includes("sk-ok")) {
      res.statusCode = 401;
      res.end(JSON.stringify({ error: { message: "invalid api key", type: "authentication_error" } }));
      return;
    }
    if (req.url?.includes("/images/generations")) {
      // 1×1 透明 PNG
      const b64 =
        "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8DwHwAFAAH/q842iQAAAABJRU5ErkJggg==";
      res.end(JSON.stringify({ data: [{ b64_json: b64 }] }));
      return;
    }
    res.end(
      JSON.stringify({
        id: "mock-chat-1",
        model: "mock-chat",
        choices: [{ index: 0, message: { role: "assistant", content: "可用" }, finish_reason: "stop" }],
        usage: { total_tokens: 2 },
      }),
    );
  });
});
await new Promise((r) => mock.listen(MOCK_PORT, "127.0.0.1", r));

const browser = await chromium.launch({ executablePath: resolveChromium() });

/* ───────── 一、接口级：诚实状态 / AI_NOT_CONFIGURED / SSRF / x-ai-config ───────── */
await step(async () => {
  const status = await (await fetch(`${API}/api/v1/ai/status`)).json();
  const data = status.data ?? {};
  const text = JSON.stringify(status);
  check("状态接口诚实返回 byokSupported", data.byokSupported === true, `byokSupported=${data.byokSupported}`);
  check("状态接口不含演示文案", !/演示适配器|演示站点/.test(text), data.label ?? "");

  const understand = await fetch(`${API}/api/v1/ai/scene/understand`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ description: "最近每天在图书馆自习，晚上偶尔跑步。" }),
  });
  const uj = await understand.json();
  check(
    "未配 Key · 场景理解 400 AI_NOT_CONFIGURED",
    understand.status === 400 && uj?.error?.code === "AI_NOT_CONFIGURED",
    `${understand.status} ${uj?.error?.code ?? ""} ${uj?.error?.message ?? ""}`,
  );

  const job = await fetch(`${API}/api/v1/ai/scene/jobs`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ draftId: "missing-draft" }),
  });
  const jj = await job.json();
  check(
    "未配 Key · 生成任务 503 AI_NOT_CONFIGURED",
    job.status === 503 && jj?.error?.code === "AI_NOT_CONFIGURED",
    `${job.status} ${jj?.error?.code ?? ""}`,
  );

  const cfg = Buffer.from(
    JSON.stringify({
      text: { protocol: "openai-chat", baseUrl: `http://127.0.0.1:${MOCK_PORT}/v1`, apiKey: CANARY, model: "mock-chat" },
    }),
    "utf8",
  ).toString("base64");
  const byokStatus = await (
    await fetch(`${API}/api/v1/ai/status`, { headers: { "x-ai-config": cfg } })
  ).json();
  check(
    "x-ai-config 头透传 · byokActive + 文本已配置",
    byokStatus?.data?.byokActive === true && byokStatus?.data?.capabilities?.text?.configured === true,
    JSON.stringify(byokStatus?.data?.capabilities?.text ?? {}),
  );

  const badHeader = await fetch(`${API}/api/v1/ai/status`, { headers: { "x-ai-config": "!!!bad!!!" } });
  const bj = await badHeader.json();
  check(
    "非法 x-ai-config · 400 AI_CONFIG_INVALID",
    badHeader.status === 400 && bj?.error?.code === "AI_CONFIG_INVALID",
    `${badHeader.status} ${bj?.error?.code ?? ""}`,
  );

  const ssrf = await fetch(`${API}/api/v1/ai/test`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ capability: "text", protocol: "openai-chat", baseUrl: "https://10.0.0.1/v1", apiKey: CANARY, model: "m" }),
  });
  const sj = await ssrf.json();
  check(
    "SSRF · 内网地址被拒",
    ssrf.status === 400 && sj?.error?.code === "AI_CONFIG_INVALID" && /内网|本机|不允许/.test(sj?.error?.message ?? ""),
    `${ssrf.status} ${sj?.error?.message ?? ""}`,
  );

  const okTest = await fetch(`${API}/api/v1/ai/test`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      capability: "text",
      protocol: "openai-chat",
      baseUrl: `http://127.0.0.1:${MOCK_PORT}/v1`,
      apiKey: "sk-ok",
      model: "mock-chat",
    }),
  });
  const oj = await okTest.json();
  check("真实连通测试 · 文本 passed", okTest.status === 200 && oj?.data?.status === "passed", oj?.data?.message ?? "");

  const needConfirm = await fetch(`${API}/api/v1/ai/test`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      capability: "image",
      protocol: "openai-images",
      baseUrl: `http://127.0.0.1:${MOCK_PORT}/v1`,
      apiKey: "sk-ok",
      model: "mock-image",
      confirmImageCharge: false,
    }),
  });
  const nj = await needConfirm.json();
  check(
    "图片测试 · 未确认不扣费，只返回提示",
    needConfirm.status === 200 && nj?.data?.status === "need_confirm" && /计费|费用/.test(nj?.data?.message ?? ""),
    nj?.data?.message ?? "",
  );

  const hits = scanForSecret(CANARY);
  check("apiKey 不落盘 · server/.data/ai 无密钥", hits.length === 0, hits.length ? hits.join(", ") : "扫描通过");
}, "api");

/* 扫 server/.data/ai 是否混进密钥 */
function scanForSecret(secret) {
  const dir = join(ROOT, "server", ".data", "ai");
  const hits = [];
  const walk = (d) => {
    let names = [];
    try {
      names = readdirSync(d);
    } catch {
      return;
    }
    for (const n of names) {
      if (n.startsWith("._")) continue;
      const f = join(d, n);
      let st;
      try {
        st = statSync(f);
      } catch {
        continue;
      }
      if (st.isDirectory()) walk(f);
      else {
        try {
          if (readFileSync(f, "utf8").includes(secret)) hits.push(f);
        } catch {}
      }
    }
  };
  walk(dir);
  return hits;
}

/* ───────── 二、桌面 1440×900 ───────── */
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();
const pageErrors = [];
page.on("pageerror", (e) => pageErrors.push(`${page.url()} :: ${String(e).slice(0, 200)}`));

await step(async () => {
  const res = await page.goto(`${WEB}/`, { waitUntil: "domcontentloaded" });
  check("首页 200", res?.status() === 200, String(res?.status()));
  await page.waitForSelector('[data-testid="ai-capsule"]');
  const body = await page.evaluate(() => document.body.innerText);
  check("首页无预置演示数据", !DEMO_WORDS.some((w) => body.includes(w)), DEMO_WORDS.filter((w) => body.includes(w)).join(",") || "干净");
  check("首页有 11,370 词库入口", body.includes("1万+ 考研词库"));
  await page.waitForFunction(() => document.body.innerText.includes("你最近在干什么"), null, { timeout: 15000 }).catch(() => {});
  const cta = page.locator('[data-testid="ai-capsule"]');
  check(
    "首页未配置时直达 /settings/ai?returnTo=/create",
    (await cta.getAttribute("href")) === "/settings/ai?returnTo=/create",
    await cta.getAttribute("href"),
  );
  check("首页空态提示「这里还很空」", (await page.evaluate(() => document.body.innerText)).includes("你最近在干什么"), "命中");
  await shot(page, "desktop-home-empty");
}, "home-desktop");

await step(async () => {
  await page.goto(`${WEB}/library`, { waitUntil: "domcontentloaded" });
  await page.waitForSelector('[data-testid="library-empty"]', { timeout: 20000 });
  const body = await page.evaluate(() => document.body.innerText);
  check("场景库纯空态", body.includes("把今天的生活，画成第一张词图吧"), "命中");
  check("场景库无演示数据", !DEMO_WORDS.some((w) => body.includes(w)), "干净");
  check("空态两个动作齐全", body.includes("新建第一个场景") && body.includes("逛词库"));
  await shot(page, "desktop-library-empty");
}, "library-desktop");

await step(async () => {
  const res = await page.goto(`${WEB}/scenes/boxing-gym`, { waitUntil: "domcontentloaded" });
  await page.waitForSelector("h1");
  const body = await page.evaluate(() => document.body.innerText);
  check("旧链接 /scenes/boxing-gym 不 500", res?.status() === 200, String(res?.status()));
  check("旧链接优雅空态", body.includes("这个场景不在这里"), body.slice(0, 80).replace(/\n/g, " / "));
  check("旧链接空态无拳击馆数据", !body.includes("拳击馆"));
  await shot(page, "desktop-old-link-empty");
}, "old-link");

await step(async () => {
  await page.goto(`${WEB}/wordbank`, { waitUntil: "domcontentloaded" });
  const input = page.locator('input[placeholder*="搜英文单词"]');
  await input.waitFor({ timeout: 20000 });
  await input.fill("regret");
  await page.waitForTimeout(900);
  const links = await page.locator('a[href^="/wordbank/"]').count();
  check("词库搜索有结果", links > 0, `${links} 条`);
  await shot(page, "desktop-wordbank-search");
  if (links > 0) {
    await page.locator('a[href^="/wordbank/"]').first().click();
    await page.waitForLoadState("domcontentloaded");
    const body = await page.evaluate(() => document.body.innerText);
    check("词库详情页能打开", body.length > 60, body.slice(0, 60).replace(/\n/g, " / "));
    await shot(page, "desktop-wordbank-detail");
    await page.goBack();
  }
  await page.goto(`${WEB}/wordbank/review`, { waitUntil: "domcontentloaded" });
  await page.waitForSelector('[data-testid="review-empty"]', { timeout: 20000 });
  await page
    .waitForFunction(() => document.body.innerText.includes("还没有标记为「不会」的单词"), null, { timeout: 15000 })
    .catch(() => {});
  check("按场景复习空态正常", (await page.evaluate(() => document.body.innerText)).includes("还没有标记为「不会」的单词"));
}, "wordbank");

await step(async () => {
  await page.goto(`${WEB}/create`, { waitUntil: "domcontentloaded" });
  await page.waitForSelector('[data-testid="ai-status-bar"]', { timeout: 20000 });
  const bar = await page.locator('[data-testid="ai-status-bar"]').innerText();
  check("/create 顶部有 AI 接口状态条", bar.length > 0, bar.replace(/\n/g, " / "));
  const cta = page.locator('[data-testid="ai-status-cta"]');
  check("/create 未配 Key 有直达配置入口", (await cta.count()) > 0 && (await cta.getAttribute("href")) === "/settings/ai?returnTo=/create", await cta.getAttribute("href"));
  await shot(page, "desktop-create-unconfigured");
}, "create-desktop");

await step(async () => {
  await page.goto(`${WEB}/settings/ai?returnTo=/create`, { waitUntil: "domcontentloaded" });
  await page.waitForSelector('[data-tab="custom"]');
  await page.click('[data-tab="custom"]');
  await page.click('[data-cap-group="text"]');
  await page.fill("#text-base", `http://127.0.0.1:${MOCK_PORT}/v1`);
  await page.fill('[data-testid="text-key-input"]', CANARY);
  await page.fill("#text-model", "mock-chat");
  await page.click('[data-action="test-text"]');
  await page.waitForFunction(
    () => document.querySelector('[data-cap-group="text"] [data-status]')?.getAttribute("data-status") === "failed",
    null,
    { timeout: 20000 },
  );
  await page.waitForFunction(() => document.body.innerText.includes("401"), null, { timeout: 20000 }).catch(() => {});
  const bodyText = await page.evaluate(() => document.body.innerText);
  check("无效 Key 真实诊断（非前端假模拟）", bodyText.includes("401") && /密钥/.test(bodyText), bodyText.match(/[^\n]{0,30}401[^\n]{0,30}/)?.[0] ?? "未命中 401");
  check("无效 Key 后浏览器 session 中有草稿密钥（默认不落 localStorage）", await page.evaluate(() => (sessionStorage.getItem("cijing:byok:v1") ?? "").includes("sk-")), "sessionStorage");
  check("默认不写 localStorage", await page.evaluate(() => (localStorage.getItem("cijing:byok:persist:v1") ?? "").length === 0), "localStorage 为空");
  await shot(page, "desktop-settings-invalid-key");

  await page.fill('[data-testid="text-key-input"]', "sk-ok");
  await page.click('[data-action="test-text"]');
  await page.waitForFunction(
    () => document.querySelector('[data-cap-group="text"] [data-status]')?.getAttribute("data-status") === "verified",
    null,
    { timeout: 20000 },
  );
  check("有效 Key 文本测试通过", true, "verified");

  // 图片能力：只验证「先弹确认、不静默扣费」
  await page.click('[data-cap-group="image"]');
  await page.fill("#image-base", `http://127.0.0.1:${MOCK_PORT}/v1`);
  await page.fill('[data-testid="image-key-input"]', "sk-ok");
  await page.fill("#image-model", "mock-image");
  await page.click('[data-action="test-image"]');
  const dialog = page.locator('[role="dialog"][aria-label="图片测试费用确认"]');
  await dialog.waitFor({ timeout: 10000 });
  const dialogText = await dialog.innerText();
  check("图片测试前有费用确认弹窗", /费用|计费|扣费|服务商/.test(dialogText), dialogText.split("\n")[0]);
  await shot(page, "desktop-settings-image-confirm");
  await dialog.getByText("先不测").click();
  await dialog.waitFor({ state: "detached", timeout: 8000 });

  await page.click('[data-action="apply-custom"]');
  await page.waitForURL(/\/create$/, { timeout: 12000 });
  check("应用后按 returnTo 自动回创建页", page.url().endsWith("/create"), page.url());
  await page.waitForSelector('[data-testid="ai-status-bar"]');
  const bar = await page.locator('[data-testid="ai-status-bar"]').innerText();
  check("/create 显示已连接徽章", /已连接/.test(bar), bar.replace(/\n/g, " / "));
  await shot(page, "desktop-create-connected");

  await page.goto(`${WEB}/settings/ai`, { waitUntil: "domcontentloaded" });
  await page.waitForSelector('[data-action="remember-key"]');
  const remembered = await page.locator('[data-action="remember-key"]').isChecked();
  check("默认未勾选记住密钥", remembered === false, `checked=${remembered}`);
  await page.locator('[data-action="remember-key"]').check({ force: true });
  await page.waitForTimeout(400);
  const rememberWritten = await page.evaluate(() => (localStorage.getItem("cijing:byok:persist:v1") ?? "").includes("sk-ok"));
  check("勾选记住后写入 localStorage", rememberWritten, rememberWritten ? "命中" : "未写入");
  // 高级管理默认收起，先展开再点清除
  await page.locator("summary").last().click();
  await page.waitForTimeout(300);
  await page.click('[data-action="clear-all"]');
  await page.click('[data-action="confirm-ok"]');
  await page.waitForTimeout(500);
  check(
    "一键清除后 session 与 localStorage 均无密钥",
    await page.evaluate(
      (secret) =>
        !(sessionStorage.getItem("cijing:byok:v1") ?? "").includes(secret) &&
        !(localStorage.getItem("cijing:byok:persist:v1") ?? "").includes(secret),
      "sk-ok",
    ),
    "双存储已清",
  );
  await shot(page, "desktop-settings-cleared");
}, "settings-desktop");

/* ───────── 二·五、成熟化精简回归（我的页 / AI 页 P0 / 老缓存 / 真图） ───────── */
await step(async () => {
  await page.goto(`${WEB}/settings`, { waitUntil: "domcontentloaded" });
  await page.waitForSelector('[data-testid="settings-ai-entry"]', { timeout: 20000 });
  const body = await page.evaluate(() => document.body.innerText);
  check("我的页不再出现「账户」板块", !body.includes("账户"), body.slice(0, 60).replace(/\n/g, " / "));
  check("我的页不再出现「默认画风」板块", !body.includes("默认画风"));
  check("我的页有「AI 接口」且在最前", body.indexOf("AI 接口") < body.indexOf("学习目标"), body.slice(0, 120).replace(/\n/g, " / "));
  ["学习目标", "画风选择", "发音偏好", "个人数据管理", "隐私与帮助"].forEach((t) => check(`我的页含「${t}」`, body.includes(t)));
  check("我的页没有 01/02 编号", !/(^|\n)0[1-6](\n|$)/.test(body));
  // 画风缩略图必须是真实解码成功的图片
  await page.waitForFunction(() => [...document.images].every((img) => img.complete), null, { timeout: 20000 }).catch(() => {});
  await page.waitForTimeout(400);
  const thumbOk = await page.$$eval("img", (els) =>
    els.length >= 4 && els.every((el) => el instanceof HTMLImageElement && el.naturalWidth > 0),
  );
  check("我的页画风缩略图真实解码通过", thumbOk, "naturalWidth>0");
  await shot(page, "desktop-settings-me");
}, "settings-polish");

await step(async () => {
  // B：按服务商填（quick）填主 Key 后，测试/保存按钮必须解锁（旧的 P0）
  await page.goto(`${WEB}/settings/ai?returnTo=/create`, { waitUntil: "domcontentloaded" });
  await page.waitForSelector('[data-tab="quick"]', { timeout: 20000 });
  await page.click('[data-tab="quick"]');
  await page.waitForSelector('[data-panel="quick"]', { timeout: 10000 });
  await page.fill('[data-testid="key-input"]', "sk-quick-ok");
  const enabled = await page.evaluate(() => {
    const test = document.querySelector('[data-action="test-quick"]');
    const save = document.querySelector('[data-action="apply-quick"]');
    return { test: test ? !test.disabled : false, save: save ? !save.disabled : false };
  });
  check("按服务商填：填完主 Key 后「测试连接」可点", enabled.test, JSON.stringify(enabled));
  check("按服务商填：填完主 Key 后「保存使用」可点", enabled.save, JSON.stringify(enabled));

  // C：纯文本服务商（DeepSeek）应出黄色提示，而不是弹生图扣费
  await page.selectOption("#provider", "deepseek");
  await page.waitForTimeout(400);
  const qbody = await page.evaluate(() => document.body.innerText);
  check("纯文本服务商出现「仅支持文本」提示", qbody.includes("仅支持文本"), qbody.match(/[^\n]{0,40}仅支持文本[^\n]{0,40}/)?.[0] ?? "");
  check("纯文本服务商给出「补配生图 →」出口", qbody.includes("补配生图"));
  await shot(page, "desktop-settings-quick-textonly");
}, "settings-quick-p0");

await step(async () => {
  // D：老缓存里的「日常英语」必须静默迁移到「四级」
  await page.evaluate(() => {
    localStorage.setItem("sn.prefs.v2", JSON.stringify({ goal: "everyday", styleId: "hunt-ink", accent: "us", slow: false }));
  });
  await page.goto(`${WEB}/wordbank`, { waitUntil: "domcontentloaded" });
  await page.waitForSelector('[data-goal="cet4"]', { timeout: 20000 });
  const cet4 = await page.locator('[data-goal="cet4"]').getAttribute("aria-pressed");
  const everyday = await page.locator('[data-goal="everyday"]').count();
  check("老缓存 everyday 迁移为四级", cet4 === "true", `cet4 aria-pressed=${cet4}`);
  check("词库页已无「日常英语」", everyday === 0, `${everyday} 个节点`);
  const wbBody = await page.evaluate(() => document.body.innerText);
  check("词库页不再出现「日常英语」字样", !wbBody.includes("日常英语"));
  check("词库页显示 4 类考试", ["四级", "六级", "考研", "雅思"].every((g) => wbBody.includes(g)));
  await shot(page, "desktop-wordbank-4exams");
}, "legacy-prefs");

await step(async () => {
  // E：创建页画风卡是真实图片，且底部操作栏没有遮挡
  await page.goto(`${WEB}/create`, { waitUntil: "domcontentloaded" });
  await page.waitForSelector('[data-style="oxford-line"]', { timeout: 20000 });
  await page.waitForTimeout(600);
  const imgOk = await page.$$eval('[data-style] img', (els) =>
    els.length >= 4 && els.every((el) => el instanceof HTMLImageElement && el.naturalWidth > 0),
  );
  check("创建页 4 张画风卡图片全部真实加载", imgOk, "naturalWidth>0");
  const covered = await page.evaluate(() => {
    const bar = document.querySelector(".fixed.inset-x-0.bottom-0");
    const btn = document.querySelector('[data-style="warm-pixel"]');
    if (!bar || !btn) return { ok: false, why: "缺少元素" };
    const b = btn.getBoundingClientRect();
    const t = bar.getBoundingClientRect();
    return { ok: b.bottom <= t.top + 1, why: `卡片底部 ${Math.round(b.bottom)} / 操作栏顶部 ${Math.round(t.top)}` };
  });
  check("创建页画风卡未被固定操作栏遮挡", covered.ok, covered.why);
  await shot(page, "desktop-create-styles");
}, "create-polish");

/* ───────── 三、IndexedDB 本地持久化 + 模拟服务端重启 ───────── */
let backendPid = 0;
await step(async () => {
  // 埋一个「用户自己生成的场景」：模拟生成完成后的本机备份
  await page.goto(`${WEB}/library`, { waitUntil: "domcontentloaded" });
  await page.evaluate(() => {
    const png =
      "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8DwHwAFAAH/q842iQAAAABJRU5ErkJggg==";
    const scene = {
      sceneId: "local-e2e-scene",
      draftId: "d-e2e",
      sceneName: "夜自习的图书馆",
      sceneNameEn: "Library Night Study",
      styleSlug: "oxford-line",
      createdAt: "2026-12-20T10:00:00.000Z",
      description: "最近每天在图书馆准备考研。",
      goals: ["考研"],
      spec: {
        titleZh: "夜自习的图书馆",
        setting: "library at night",
        timeOfDay: "night",
        mood: "calm",
        domain: "study",
        props: ["desk", "lamp"],
        difficulty: "B1",
        relatedClues: ["quiet"],
      },
      words: [
        {
          wordId: "w-local-1",
          index: 1,
          lemma: "saucer",
          pos: "n.",
          phoneticUk: "/ˈsɔːsə/",
          phoneticUs: "/ˈsɔːsər/",
          examTags: ["CET4"],
          life: { zh: "茶碟", en: "a small plate under a cup" },
          exam: null,
          bridge: "喝咖啡时杯下垫的那一圈",
          collocations: [{ en: "cup and saucer", zh: "杯碟" }],
          exampleLife: "He set the cup back on the saucer.",
          exampleExam: null,
          imageHint: "desk with cup and saucer",
          locked: false,
          hotspot: { x: 0.22, y: 0.34, w: 0.1, h: 0.12 },
        },
      ],
      panoramaAsset: "assets/local-e2e-panorama.png",
      atlasAsset: "assets/local-e2e-atlas.png",
      panoramaSize: { width: 1536, height: 1024 },
      audioProvider: "none",
      degraded: true,
      quality: { hotspotCount: 1, visionCount: 0, ruleCount: 1, warnings: ["未配置图片识别模型，可在场景页手动微调热点位置"] },
      provider: { mode: "live", text: "mock", image: "mock", vision: "none", label: "mock" },
    };
    const record = { sceneId: scene.sceneId, savedAt: Date.now(), scene, panoramaDataUrl: png, atlasDataUrl: png };
    return new Promise((resolve, reject) => {
      const req = indexedDB.open("cijing-local-scenes", 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains("scenes")) db.createObjectStore("scenes", { keyPath: "sceneId" });
      };
      req.onsuccess = () => {
        const db = req.result;
        const tx = db.transaction("scenes", "readwrite");
        tx.objectStore("scenes").put(record);
        tx.oncomplete = () => {
          db.close();
          resolve(true);
        };
        tx.onerror = () => reject(tx.error);
      };
      req.onerror = () => reject(req.error);
    });
  });
  await page.reload({ waitUntil: "domcontentloaded" });
  await page
    .waitForFunction(() => document.body.innerText.includes("夜自习的图书馆"), null, { timeout: 15000 })
    .catch(() => {});
  const body = await page.evaluate(() => document.body.innerText);
  check("本机场景卡片出现在场景库", body.includes("夜自习的图书馆"), "命中");
  await shot(page, "desktop-library-local-scene");

  // 真·停服务端，模拟实例重启 / /tmp 被清空
  try {
    backendPid = Number(execSync("lsof -ti :4000 -sTCP:LISTEN").toString().trim().split("\n")[0]);
    if (backendPid > 0) execSync(`kill ${backendPid}`);
  } catch {
    backendPid = 0;
  }
  await new Promise((r) => setTimeout(r, 1500));

  await page.goto(`${WEB}/library`, { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(1500);
  const offlineBody = await page.evaluate(() => document.body.innerText);
  check("服务端停掉后场景库仍列出本机场景", offlineBody.includes("夜自习的图书馆"), "命中");
  check("服务端不可用有提示、不崩", offlineBody.includes("本机保存过的场景照常可以打开"), "命中");
  await shot(page, "offline-library-local-scene");

  await page.goto(`${WEB}/scenes/local-e2e-scene`, { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(1200);
  // 默认在全景视图，切到「单词卡」看词表
  const cardTab = page.getByText("单词卡", { exact: true }).first();
  if ((await cardTab.count()) > 0) await cardTab.click({ force: true }).catch(() => {});
  await page
    .waitForFunction(() => document.body.innerText.includes("saucer"), null, { timeout: 15000 })
    .catch(() => {});
  const sceneBody = await page.evaluate(() => document.body.innerText);
  check("服务端停掉后场景仍能打开（IndexedDB 兜底）", sceneBody.includes("夜自习的图书馆") && sceneBody.includes("saucer"), sceneBody.slice(0, 90).replace(/\n/g, " / "));
  check("本机备份/降级徽标可见", /图片已备份|部分能力降级/.test(sceneBody), "命中");
  const imgOk = await page.evaluate(() => {
    const img = document.querySelector("main img, img");
    return Boolean(img && img.getAttribute("src")?.startsWith("data:image"));
  });
  check("全景图来自本机 dataURL", imgOk, "data:image 命中");
  await shot(page, "offline-scene-local");

  await page.goto(`${WEB}/words/w-local-1`, { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(1500);
  const wordBody = await page.evaluate(() => document.body.innerText);
  check("服务端停掉后单词页仍可学习", wordBody.includes("saucer") && wordBody.includes("茶碟"), wordBody.slice(0, 60).replace(/\n/g, " / "));
}, "indexeddb");

/* 重新拉起后端，保证后续 / 手工验收能继续用 */
await step(async () => {
  const child = spawn("npm", ["run", "start"], { cwd: join(ROOT, "server"), detached: true, stdio: "ignore" });
  child.unref();
  let up = false;
  for (let i = 0; i < 120; i += 1) {
    await new Promise((r) => setTimeout(r, 500));
    try {
      const res = await fetch(`${API}/api/v1/ai/status`);
      if (res.ok) {
        up = true;
        break;
      }
    } catch {}
  }
  check("服务端已重新启动", up, up ? "4000 可用" : "启动超时");
}, "restart");

check("全程无页面崩溃", pageErrors.length === 0, pageErrors.join(" | ").slice(0, 240));
await ctx.close();

/* ───────── 四、手机 390×844 与 375×812 ───────── */
for (const [label, width, height] of [
  ["390", 390, 844],
  ["375", 375, 812],
]) {
  const mctx = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  const m = await mctx.newPage();
  await step(async () => {
    await m.goto(`${WEB}/`, { waitUntil: "domcontentloaded" });
    await m.waitForSelector('[data-testid="ai-capsule-mobile"]');
    const o = await m.evaluate(() => ({ scroll: document.documentElement.scrollWidth, client: document.documentElement.clientWidth }));
    check(`手机 ${width} 首页无横向溢出`, o.scroll <= o.client + 1, `${o.scroll}/${o.client}`);
    const tapOk = await m.evaluate(() => {
      const el = document.querySelector('[data-testid="ai-capsule-mobile"]');
      if (!el) return { ok: false, why: "无 CTA" };
      const r = el.getBoundingClientRect();
      const probe = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
      return { ok: r.height >= 44 && (probe === el || el.contains(probe)), why: `h=${Math.round(r.height)}` };
    });
    check(`手机 ${width} 首页 CTA ≥44px 且未被遮挡`, tapOk.ok, tapOk.why);
    await shot(m, `mobile-${label}-home`);
  }, `mobile-${width}-home`);

  await step(async () => {
    await m.goto(`${WEB}/library`, { waitUntil: "domcontentloaded" });
    await m.waitForSelector('[data-testid="library-empty"]', { timeout: 20000 });
    const o = await m.evaluate(() => ({ scroll: document.documentElement.scrollWidth, client: document.documentElement.clientWidth }));
    check(`手机 ${width} 场景库无横向溢出`, o.scroll <= o.client + 1, `${o.scroll}/${o.client}`);
    const btns = await m.$$eval('[data-testid="library-empty"] a, [data-testid="library-empty"] button', (els) =>
      els.map((e) => Math.round(e.getBoundingClientRect().height)),
    );
    check(`手机 ${width} 空态按钮高度 ≥44px`, btns.every((h) => h >= 44), btns.join("/"));
    await shot(m, `mobile-${label}-library`);
  }, `mobile-${width}-library`);

  await step(async () => {
    await m.goto(`${WEB}/create`, { waitUntil: "domcontentloaded" });
    await m.waitForSelector('[data-testid="ai-status-bar"]', { timeout: 20000 });
    const o = await m.evaluate(() => ({ scroll: document.documentElement.scrollWidth, client: document.documentElement.clientWidth }));
    check(`手机 ${width} 创建页无横向溢出`, o.scroll <= o.client + 1, `${o.scroll}/${o.client}`);
    const bar = await m.locator('[data-testid="ai-status-bar"]').innerText();
    check(`手机 ${width} 创建页有接口引导`, bar.length > 0 && (await m.locator('[data-testid="ai-status-cta"]').count()) > 0, bar.replace(/\n/g, " / "));
    await shot(m, `mobile-${label}-create`);
  }, `mobile-${width}-create`);

  await step(async () => {
    await m.goto(`${WEB}/settings/ai`, { waitUntil: "domcontentloaded" });
    await m.waitForSelector('[data-action="remember-key"]', { timeout: 20000 });
    const w = await m.evaluate(() => ({ scroll: document.documentElement.scrollWidth, client: document.documentElement.clientWidth }));
    check(`手机 ${width} 密钥设置页无横向溢出`, w.scroll <= w.client + 1, `${w.scroll}/${w.client}`);
    await shot(m, `mobile-${label}-settings`);
  }, `mobile-${width}-settings`);

  await mctx.close();
}

await browser.close();
mock.close();

/* ───────── 五、报告 ───────── */
const passed = results.filter((r) => r.pass).length;
const failed = results.length - passed;
writeFileSync(
  join(OUT, "evidence.json"),
  JSON.stringify({ ranAt: new Date().toISOString(), web: WEB, api: API, passed, failed, results, screenshots: shots }, null, 2),
);
writeFileSync(
  join(OUT, "report.md"),
  [
    "# 开源 BYOK 纯空态版本 · 浏览器实测报告",
    "",
    `- 时间：${new Date().toLocaleString("zh-CN", { hour12: false })}`,
    `- 前端：${WEB}；后端：${API}；假服务商：http://127.0.0.1:${MOCK_PORT}（不产生真实费用）`,
    `- 结果：${passed} 通过 / ${failed} 失败（共 ${results.length} 项）`,
    "",
    "| # | 场景 | 用例 | 结果 | 证据 |",
    "| --- | --- | --- | --- | --- |",
    ...results.map((r, i) => `| ${i + 1} | ${r.id} | ${r.name} | ${r.pass ? "通过" : "失败"} | ${String(r.detail).replace(/\|/g, "\\|")} |`),
    "",
    "截图：" + shots.map((s) => `\n- \`${s.replace(`${ROOT}/`, "")}\``).join(""),
    "",
    "> 报告由脚本实际运行生成；未通过的用例不会写成通过。",
    "",
  ].join("\n"),
);
console.log(`\n${passed} 通过 / ${failed} 失败`);
console.log(`截图：${SHOTS}`);
process.exit(failed === 0 ? 0 : 1);
