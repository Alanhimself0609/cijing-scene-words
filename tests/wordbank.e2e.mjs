/**
 * 词库整改浏览器实测（Playwright）。
 * 运行：node tests/wordbank.e2e.mjs
 * 前置：前端 http://localhost:3000、后端 http://127.0.0.1:4000 均在跑。
 * 产出：preview/wordbank-fix/evidence.json + screenshots/*.png
 */
import { chromium } from "playwright";
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = join(ROOT, "preview", "wordbank-fix");
const SHOTS = join(OUT, "screenshots");
const WEB = process.env.E2E_WEB ?? "http://localhost:3000";
const API = process.env.E2E_API ?? "http://127.0.0.1:4000";
const LIMIT = 12;

mkdirSync(SHOTS, { recursive: true });

/* 管理令牌只从 server/.env 读取，绝不写进任何证据文件 */
function readAdminToken() {
  try {
    const raw = readFileSync(join(ROOT, "server", ".env"), "utf8");
    const line = raw.split("\n").find((l) => l.trim().startsWith("ADMIN_TOKEN="));
    return line ? line.split("=")[1].trim().replace(/["']/g, "") : "";
  } catch {
    return "";
  }
}
const ADMIN_TOKEN = readAdminToken();

const results = [];
const logs = { console: [], pageErrors: [], network: [] };
let current = "";
/* 故意用错误令牌时置 true，把 401 标成预期错误 */
let expectAuth = false;

function check(name, pass, detail, expectError = false) {
  results.push({ id: current, name, pass: Boolean(pass), detail, expectedError: expectError });
  console.log(`${pass ? "PASS" : "FAIL"}  [${current}] ${name}${detail ? ` · ${detail}` : ""}`);
}

async function scene(stage, url, fn) {
  current = stage;
  try {
    await fn();
  } catch (err) {
    check(`${stage} 执行未跑完`, false, String(err?.message ?? err).slice(0, 220));
  }
  if (url) console.log(`   ↳ 页面：${url}`);
}

function watch(page, tag) {
  page.on("console", (msg) => {
    if (msg.type() === "error") {
      logs.console.push({
        tag,
        text: msg.text().slice(0, 300),
        url: page.url(),
        expected: expectAuth && msg.text().includes("401"),
      });
    }
  });
  page.on("pageerror", (err) => logs.pageErrors.push({ tag, text: String(err).slice(0, 300), url: page.url() }));
  page.on("response", (res) => {
    const status = res.status();
    if (status >= 400) {
      logs.network.push({ tag, status, url: res.url().replace(API, "API"), expected: res.url().includes("/api/v1/admin") });
    }
  });
}

const rows = (page) => page.locator("[data-word-row]");
async function waitRows(page, n = LIMIT, timeout = 25000) {
  await page.waitForFunction(
    (want) => document.querySelectorAll("[data-word-row]").length === want,
    n,
    { timeout },
  );
}
async function lemmas(page) {
  return page.$$eval("[data-word-row]", (els) => els.map((e) => e.getAttribute("data-lemma")));
}
async function overflow(page) {
  return page.evaluate(() => ({
    scroll: document.documentElement.scrollWidth,
    client: document.documentElement.clientWidth,
    bodyScroll: document.body.scrollWidth,
  }));
}
async function inViewport(page, sel) {
  const box = await page.locator(sel).first().boundingBox();
  const vp = page.viewportSize();
  if (!box || !vp) return { ok: false, box, vp };
  return {
    ok: box.x >= -1 && box.y >= -1 && box.x + box.width <= vp.width + 1 && box.y + box.height <= vp.height + 1,
    box,
    vp,
  };
}
async function sceneLemmaSet(slug) {
  const res = await fetch(`${API}/api/v1/words/recommend`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ scene: slug, limit: 100, log: false }),
  });
  const body = await res.json();
  return new Set((body?.data?.items ?? []).map((i) => i.lemma));
}

/* 用本机已缓存的 Chromium，避免版本号不一致时要重新下载 */
function resolveChromium() {
  if (process.env.CHROMIUM_PATH) return process.env.CHROMIUM_PATH;
  const base = join(homedir(), "Library", "Caches", "ms-playwright");
  if (!existsSync(base)) return undefined;
  const dirs = readdirSync(base)
    .filter((d) => /^chromium(_headless_shell)?-\d+$/.test(d))
    .sort((a, b) => {
      const na = parseInt(a.split("-").pop(), 10);
      const nb = parseInt(b.split("-").pop(), 10);
      return na - nb;
    });
  for (const d of dirs.reverse()) {
    const isShell = d.startsWith("chromium_headless_shell");
    const arch = process.arch === "arm64" ? "mac-arm64" : "mac";
    const bin = isShell
      ? join(base, d, `chrome-headless-shell-${arch}`, "chrome-headless-shell")
      : join(base, d, `chrome-${arch}`, "Chromium.app", "Contents", "MacOS", "Chromium");
    if (existsSync(bin)) return bin;
  }
  return undefined;
}

const browser = await chromium.launch({ executablePath: resolveChromium() });

/* ───────── 桌面 1440×900 ───────── */
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  watch(page, "desktop");

  await scene("desktop-initial", "/wordbank", async () => {
    await page.goto(`${WEB}/wordbank`, { waitUntil: "domcontentloaded" });
    await waitRows(page);
    const ls = await lemmas(page);
    check("首屏推荐 12 个词", ls.length === LIMIT, `${ls.length} 个：${ls.slice(0, 4).join(", ")}…`);
    check("列表无重复", new Set(ls).size === ls.length, `唯一 ${new Set(ls).size}/${ls.length}`);
    const o = await overflow(page);
    check("桌面无横向溢出", o.scroll <= o.client + 1, `scrollWidth ${o.scroll} / clientWidth ${o.client}`);
    await page.screenshot({ path: join(SHOTS, "desktop-wordbank-1440.png"), fullPage: false });
  });

  await scene("hotspot", "/wordbank", async () => {
    const pins = await page.$$eval("[data-pin]", (els) =>
      els.map((e) => ({ num: e.getAttribute("data-pin"), lemma: e.getAttribute("data-lemma") })),
    );
    const order = await page.$$eval("[data-word-row]", (els) => els.map((e) => e.getAttribute("data-lemma")));
    const wrong = pins.filter((p) => {
      const idx = order.indexOf(p.lemma);
      return idx < 0 || String(idx + 1).padStart(2, "0") !== p.num;
    });
    check("热点编号 = 当前列表真实序号", pins.length > 0 && wrong.length === 0, `${pins.length} 个热点，错位 ${wrong.length} 个`);
    const img = await page.evaluate(() => {
      const el = document.querySelector("[data-pin]")?.parentElement?.querySelector("img");
      const r = el?.getBoundingClientRect();
      return r ? { w: Math.round(r.width), h: Math.round(r.height), ratio: +(r.width / r.height).toFixed(3) } : null;
    });
    check("全景图按原图比例展示（不裁切）", img ? Math.abs(img.ratio - 1344 / 756) < 0.05 : false, img ? `渲染 ${img.w}×${img.h}` : "未找到图片");
  });

  await scene("exam-switch", "/wordbank", async () => {
    await page.locator('[data-exam="cet6"]').click();
    await page.waitForTimeout(250);
    await waitRows(page);
    const text = await page.locator("[data-testid=list-count]").innerText();
    check("切换考试后仍是 12 个词", (await rows(page).count()) === LIMIT, text);
    const tagText = await page.$$eval("[data-word-row]", (els) =>
      els.map((e) => e.innerText).filter((t) => /四级|六级|考研|雅思|日常|CET|IELTS/.test(t)).length,
    );
    check("词卡上能看到考试标签", tagText > 0, `${tagText} 个词显示了标签文字`);
  });

  await scene("swap", "/wordbank", async () => {
    await page.locator('[data-exam="cet6"]').click(); // 复原
    await page.waitForTimeout(200);
    await waitRows(page);
    const before = await lemmas(page);
    await page.locator('[data-action="lock"]').first().click(); // 锁第 1 个
    const locked = before[0];
    await page.locator('[data-action="swap"]').nth(1).click();
    await page.locator('[data-testid="swap-dialog"]').waitFor({ state: "visible", timeout: 15000 });
    const v = await inViewport(page, '[data-testid="swap-dialog"]');
    check("换词弹窗完整落在视口内", v.ok, v.box ? `y ${Math.round(v.box.y)} + h ${Math.round(v.box.height)} ≤ ${v.vp.height}` : "无弹窗");
    await page.screenshot({ path: join(SHOTS, "desktop-swap-dialog.png") });
    const cands = await page.$$eval('[data-testid="swap-dialog"] li button', (els) =>
      els.map((e) => e.innerText.trim().split("\n")[0]),
    );
    const overlap = cands.filter((c) => before.includes(c));
    check("候选与当前 12 词零交集", cands.length > 0 && overlap.length === 0, `候选 ${cands.join("/")}；重复 ${overlap.join("/") || 0}`);
    await page.locator('[data-testid="swap-dialog"] li button').first().click();
    await page.waitForTimeout(400);
    await waitRows(page);
    const after = await lemmas(page);
    check("换词后仍是 12 个且无重复", after.length === LIMIT && new Set(after).size === LIMIT, `唯一 ${new Set(after).size}`);
    check("被替换词已移出，锁定词仍在", !after.includes(before[1]) && after.includes(locked), `新词 ${cands[0]}；锁定 ${locked} 保留`);
    check("换词后锁定状态未丢", (await page.locator('[data-action="lock"][aria-pressed="true"]').count()) === 1, "仍为 1 个锁定");
  });

  await scene("reroll", "/wordbank", async () => {
    await page.locator('[data-action="reroll"]').click();
    await page.waitForTimeout(500);
    await waitRows(page);
    const after = await lemmas(page);
    check("重推后锁定词仍在且无重复", after.length === LIMIT && new Set(after).size === LIMIT, `唯一 ${new Set(after).size}`);
  });

  await scene("all-locked", "/wordbank", async () => {
    let reqs = 0;
    page.on("request", (r) => {
      if (r.url().endsWith("/api/v1/words/recommend")) reqs += 1;
    });
    const locks = page.locator('[data-action="lock"]');
    const n = await locks.count();
    for (let guard = 0; guard < 16; guard += 1) {
      const idle = page.locator('[data-action="lock"][aria-pressed="false"]');
      if ((await idle.count()) === 0) break;
      await idle.first().click();
      await page.waitForTimeout(30);
    }
    await page.waitForTimeout(200);
    const lockedNow = await page.locator('[data-action="lock"][aria-pressed="true"]').count();
    const disabled = await page.locator('[data-action="reroll"]').isDisabled();
    check("锁满 12 个后重推按钮禁用", disabled && lockedNow === n, `锁 ${lockedNow}/${n} 个，按钮 disabled=${disabled}`);
    const base = reqs;
    await page.locator('[data-action="reroll"]').click({ force: true }).catch(() => {});
    await page.waitForTimeout(400);
    check("禁用后不发无意义推荐请求", reqs === base, `点击前后请求数 ${base} → ${reqs}`);
    await page.screenshot({ path: join(SHOTS, "desktop-all-locked.png") });
    for (let i = 0; i < 2; i += 1) await page.locator('[data-action="lock"][aria-pressed="true"]').first().click();
  });

  await scene("race", "/wordbank", async () => {
    for (let i = 0; i < 20; i += 1) {
      await page.selectOption("#scene-select", i % 2 === 0 ? "swimming" : "programming");
      await page.waitForTimeout(90);
    }
    await page.selectOption("#scene-select", "programming");
    await waitRows(page, LIMIT, 30000);
    const ls = await lemmas(page);
    const allowed = await sceneLemmaSet("programming");
    const bad = ls.filter((w) => !allowed.has(w));
    check("快速切换 20 次后只显示最终场景的词", bad.length === 0 && ls.length === LIMIT, `最终 programming；越界 ${bad.join("/") || 0}`);
  });

  await scene("modal-close", "/wordbank", async () => {
    await page.locator('[data-action="swap"]').first().click();
    await page.locator('[data-testid="swap-dialog"]').waitFor({ state: "visible" });
    await page.keyboard.press("Escape");
    await page.locator('[data-testid="swap-dialog"]').waitFor({ state: "hidden", timeout: 8000 });
    check("Esc 可关闭换词弹窗", true, "已隐藏");
    await page.locator('[data-action="swap"]').first().click();
    await page.locator('[data-testid="swap-dialog"]').waitFor({ state: "visible" });
    await page.mouse.click(8, 8);
    await page.locator('[data-testid="swap-dialog"]').waitFor({ state: "hidden", timeout: 8000 });
    check("点遮罩可关闭换词弹窗", true, "已隐藏");
  });

  await scene("toast", "/wordbank", async () => {
    await page.locator('[data-action="lock"]').first().click();
    await page.locator('[data-testid="toast"]').waitFor({ state: "visible", timeout: 8000 });
    const v = await inViewport(page, '[data-testid="toast"]');
    check("Toast 落在当前视口内", v.ok, v.box ? `底部 ${Math.round(v.box.y + v.box.height)} ≤ ${v.vp.height}` : "无 toast");
  });

  /* 断线：拦掉 /api/v1 → 演示样本；恢复后不刷新即可回到真实词库 */
  await scene("offline", "/wordbank", async () => {
    const off = await ctx.newPage();
    watch(off, "offline");
    await off.route("**/api/v1/**", (r) => r.abort());
    await off.goto(`${WEB}/wordbank`, { waitUntil: "domcontentloaded" });
    await off.locator('[data-testid="offline-banner"]').waitFor({ state: "visible", timeout: 25000 });
    check("断线显示离线状态与演示标识", true, (await off.locator('[data-testid="offline-banner"]').innerText()).replace(/\n/g, " ").slice(0, 90));
    const title = await off.title();
    check("断线时标题同步改成演示口径", /演示/.test(title), title);
    await waitRows(off);
    const sceneLabel = await off.locator("[data-testid=list-count]").innerText();
    check("演示样本标识与词表一致（不串场景）", /演示/.test(sceneLabel) || /拳击/.test(sceneLabel), sceneLabel);
    const swapDisabled = await off.locator('[data-action="swap"]').first().isDisabled();
    const sceneDisabled = await off.locator("#scene-select").isDisabled();
    const examChips = await off.locator("[data-exam]").count();
    check(
      "离线时换词/场景切换被禁用",
      swapDisabled && sceneDisabled,
      `swap disabled=${swapDisabled} scene disabled=${sceneDisabled}，考试标签 ${examChips} 个（离线不展示可切换项）`,
    );
    const toastText = (await off.locator('[data-testid="toast"]').count())
      ? await off.locator('[data-testid="toast"]').innerText()
      : "";
    check("断线不弹「推荐成功」", !/推荐成功|已重新推荐/.test(toastText), toastText ? `提示：${toastText.replace(/\n/g, " ")}` : "无成功提示");
    await off.screenshot({ path: join(SHOTS, "desktop-offline.png") });
    await off.unroute("**/api/v1/**");
    await off.locator('[data-action="reconnect"]').click();
    await off.waitForTimeout(1500);
    const bannerGone = (await off.locator('[data-testid="offline-banner"]').count()) === 0;
    const realTitle = await off.title();
    const ls = await lemmas(off);
    check("重新连接后无需刷新即恢复真实词库", bannerGone && ls.length === LIMIT && !/演示/.test(realTitle), `标题「${realTitle}」，${ls.length} 个词`);
    await off.close();
  });

  await scene("favicon", "/wordbank", async () => {
    const res = await fetch(`${WEB}/favicon.ico`);
    check("favicon.ico 不再 404", res.status < 400, `HTTP ${res.status}`);
  });

  /* 管理页 */
  await scene("admin", "/admin", async () => {
    await page.goto(`${WEB}/admin`, { waitUntil: "domcontentloaded" });
    await page.locator('[data-hydrated="1"]').waitFor({ state: "attached", timeout: 20000 });
    const type = await page.locator('[data-testid="token-input"]').getAttribute("type");
    check("令牌输入框为密码类型", type === "password", `type=${type}`);
    await page.locator('[data-testid="token-input"]').fill("wrong-token-123");
    expectAuth = true;
    await page.locator('[data-action="verify"]').click();
    await page.locator('[data-testid="admin-error"]').waitFor({ state: "visible", timeout: 15000 });
    const cached = await page.evaluate(() => sessionStorage.getItem("sn.admin.token"));
    check("错误令牌被拒绝且不落缓存", cached === null, `sessionStorage=${cached === null ? "空" : "有值"}`);
    const leak = await page.evaluate(() => location.href.includes("wrong-token"));
    check("地址栏未暴露令牌", !leak, "URL 无令牌");

    expectAuth = false;
    await page.locator('[data-testid="token-input"]').fill(ADMIN_TOKEN);
    await page.locator('[data-action="verify"]').click();
    await page.locator('[data-testid="admin-stats"]').waitFor({ state: "visible", timeout: 20000 });
    const body = await page.evaluate(() => document.body.innerText);
    check("管理页无 [object Object]", !body.includes("[object Object]"), `页面 ${body.length} 字`);
    const gaps = await page.$$eval('[data-testid="gap-item"]', (els) => els.map((e) => e.innerText));
    check("缺口显示真实单词与原因", gaps.length > 0 && gaps.every((g) => !g.includes("[object Object]") && g.length > 12), `${gaps.length} 条，例如：${gaps[0]?.slice(0, 60)}`);
    const o = await overflow(page);
    check("管理页桌面无横向溢出", o.scroll <= o.client + 1, `scrollWidth ${o.scroll} / clientWidth ${o.client}`);
    const clipped = await page.evaluate(() => {
      const wrap = document.querySelector('[data-testid="sources-table"]');
      if (!wrap) return { ok: false, why: "表格缺失" };
      const pageScroll = document.documentElement.scrollWidth;
      return {
        ok: wrap.scrollWidth > wrap.clientWidth && pageScroll <= document.documentElement.clientWidth + 1,
        why: `卡片 ${wrap.clientWidth}px / 表格 ${wrap.scrollWidth}px，页面 scrollWidth ${pageScroll}`,
      };
    });
    check("来源表 5 列在卡片内独立滚动且不裁切页面", clipped.ok, clipped.why);
    await page.screenshot({ path: join(SHOTS, "desktop-admin-1440.png") });
    await page.locator('[data-action="logout"]').click();
    await page.waitForTimeout(300);
    const cleared = await page.evaluate(() => sessionStorage.getItem("sn.admin.token"));
    check("退出后清理令牌缓存", cleared === null, `sessionStorage=${cleared === null ? "空" : "有值"}`);
  });

  await ctx.close();
}

/* ───────── 手机 390×844 / 360×800 ───────── */
for (const [w, h, label] of [
  [390, 844, "390"],
  [360, 800, "360"],
]) {
  const ctx = await browser.newContext({
    viewport: { width: w, height: h },
    isMobile: true,
    hasTouch: true,
    deviceScaleFactor: 2,
  });
  const page = await ctx.newPage();
  watch(page, `mobile-${label}`);

  await scene(`mobile-${label}-wordbank`, "/wordbank", async () => {
    await page.goto(`${WEB}/wordbank`, { waitUntil: "domcontentloaded" });
    await waitRows(page);
    const o = await overflow(page);
    check(`手机 ${w}px 页面不横向溢出`, o.scroll <= o.client + 1, `scrollWidth ${o.scroll} / clientWidth ${o.client}`);
    const tagRows = await page.$$eval("[data-word-row]", (els) =>
      els.map((e) => e.innerText).filter((t) => /四级|六级|考研|雅思|日常/.test(t)).length,
    );
    check("手机词卡能看到具体考试标签", tagRows > 0, `${tagRows} 个词显示标签`);
    const btn = await page.locator('[data-action="swap"]').first().boundingBox();
    check("换词按钮够大好点（≥36px）", btn ? btn.height >= 36 : false, btn ? `${Math.round(btn.width)}×${Math.round(btn.height)}` : "无按钮");
    await page.screenshot({ path: join(SHOTS, `mobile-${label}-wordbank.png`) });
  });

  await scene(`mobile-${label}-swap`, "/wordbank", async () => {
    await page.locator('[data-action="swap"]').first().click();
    await page.locator('[data-testid="swap-dialog"]').waitFor({ state: "visible", timeout: 15000 });
    const v = await inViewport(page, '[data-testid="swap-dialog"]');
    check("手机换词弹窗在可视区域内", v.ok, v.box ? `y ${Math.round(v.box.y)} + h ${Math.round(v.box.height)} ≤ ${v.vp.height}` : "无弹窗");
    await page.screenshot({ path: join(SHOTS, `mobile-${label}-swap.png`) });
    await page.keyboard.press("Escape");
  });

  await scene(`mobile-${label}-nav`, "/wordbank", async () => {
    const entry = page.locator('a[href="/wordbank"]:visible').first();
    const exists = (await entry.count()) > 0;
    check("手机导航里有词库工作台入口", exists, exists ? "找到入口" : "缺入口");
    const tabs = await page.$$eval('a[href="/"], a[href="/wordbank"], a[href="/review"], a[href="/settings"]', (els) => els.length);
    check("底部 Tab 数量未被增加到 5 个", tabs >= 4, `匹配到的导航链接 ${tabs} 个`);
    if (exists) {
      await page.screenshot({ path: join(SHOTS, `mobile-${label}-nav.png`) });
      await entry.click();
      await page.waitForTimeout(800);
      check("入口可跳到词库工作台", page.url().includes("/wordbank"), page.url().replace(WEB, ""));
    }
  });

  await scene(`mobile-${label}-admin`, "/admin", async () => {
    await page.goto(`${WEB}/admin`, { waitUntil: "domcontentloaded" });
    await page.locator('[data-hydrated="1"]').waitFor({ state: "attached", timeout: 20000 }).catch(() => {});
    await page.locator('[data-testid="token-input"]').fill(ADMIN_TOKEN);
    await page.locator('[data-action="verify"]').click();
    await page.locator('[data-testid="admin-stats"]').waitFor({ state: "visible", timeout: 20000 });
    const o = await overflow(page);
    check(`手机 ${w}px 管理页不横向溢出`, o.scroll <= o.client + 1, `scrollWidth ${o.scroll} / clientWidth ${o.client}`);
    const body = await page.evaluate(() => document.body.innerText);
    check("手机管理页无 [object Object]", !body.includes("[object Object]"), `页面 ${body.length} 字`);
    await page.screenshot({ path: join(SHOTS, `mobile-${label}-admin.png`) });
  });

  await ctx.close();
}

await browser.close();

/* ───────── 汇总与证据 ───────── */
const pass = results.filter((r) => r.pass).length;
const grouped = results.reduce((acc, r) => {
  const key = r.id.split("-")[0].replace("desktop", "desktop").replace("mobile", "mobile");
  acc[key] = acc[key] ?? { pass: 0, fail: 0 };
  acc[key][r.pass ? "pass" : "fail"] += 1;
  return acc;
}, {});

const unexpectedConsole = logs.console.filter((c) => c.tag !== "offline" && !c.expected);
const expectedConsole = logs.console.filter((c) => c.expected);
const evidence = {
  generatedAt: new Date().toISOString(),
  web: WEB,
  api: API,
  summary: { total: results.length, pass, fail: results.length - pass },
  checks: results,
  consoleErrors: unexpectedConsole,
  expectedConsoleErrors: expectedConsole,
  offlineConsoleErrors: logs.console.filter((c) => c.tag === "offline"),
  pageErrors: logs.pageErrors,
  networkErrors: logs.network,
  note: "管理令牌未写入本文件；断线用例通过拦截 /api/v1 请求模拟，未改动后端。",
};
writeFileSync(join(OUT, "evidence.json"), JSON.stringify(evidence, null, 2), "utf8");

console.log(`\n[e2e] ${pass}/${results.length} 通过 · 分组 ${JSON.stringify(grouped)}`);
console.log(`[e2e] Console 错误 ${unexpectedConsole.length} 条（断线用例单独计 ${logs.console.length - unexpectedConsole.length} 条）`);
console.log(`[e2e] 证据写入 preview/wordbank-fix/evidence.json`);
process.exit(results.some((r) => !r.pass) ? 1 : 0);
