/**
 * AI 接口设置（BYOK）浏览器实测。
 * 运行：node tests/byok-settings.e2e.mjs
 * 前置：前端 http://localhost:3000 运行中。
 * 只用虚拟密钥；不向任何服务商发请求；产出 preview/byok-settings/evidence.json 与 screenshots/。
 */
import { chromium } from "playwright";
import { existsSync, mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = join(ROOT, "preview", "byok-settings");
const SHOTS = join(OUT, "screenshots");
const WEB = process.env.E2E_WEB ?? "http://localhost:3000";
mkdirSync(SHOTS, { recursive: true });

function resolveChromium() {
  if (process.env.CHROMIUM_PATH) return process.env.CHROMIUM_PATH;
  const base = join(homedir(), "Library", "Caches", "ms-playwright");
  if (!existsSync(base)) return undefined;
  const dirs = readdirSync(base)
    .filter((d) => /^chromium(_headless_shell)?-\d+$/.test(d))
    .sort((a, b) => parseInt(a.split("-").pop(), 10) - parseInt(b.split("-").pop(), 10));
  for (const d of dirs.reverse()) {
    const arch = process.arch === "arm64" ? "mac-arm64" : "mac";
    const bin = d.startsWith("chromium_headless_shell")
      ? join(base, d, `chrome-headless-shell-${arch}`, "chrome-headless-shell")
      : join(base, d, `chrome-${arch}`, "Chromium.app", "Contents", "MacOS", "Chromium");
    if (existsSync(bin)) return bin;
  }
  return undefined;
}

const results = [];
const logs = { console: [], pageErrors: [], external: [] };
let current = "init";
let expectErr = false;

function check(name, pass, detail) {
  results.push({ id: current, name, pass: Boolean(pass), detail });
  console.log(`${pass ? "PASS" : "FAIL"} [${current}] ${name}${detail ? ` · ${detail}` : ""}`);
}

function watch(page, tag) {
  page.on("console", (m) => {
    if (m.type() === "error") {
      const text = m.text().slice(0, 300);
      logs.console.push({ tag, text, expected: expectErr });
    }
  });
  page.on("pageerror", (e) => logs.pageErrors.push({ tag, text: String(e).slice(0, 300) }));
  page.on("request", (r) => {
    const url = r.url();
    if (url.startsWith("data:") || url.startsWith("blob:")) return;
    if (!/localhost|127\.0\.0\.1/.test(url)) logs.external.push({ tag, url: url.slice(0, 160), method: r.method() });
  });
}

async function step(id, fn) {
  current = id;
  try {
    await fn();
  } catch (err) {
    check(`${id} 执行未跑完`, false, String(err?.message ?? err).slice(0, 220));
  }
}

const overflow = (page) =>
  page.evaluate(() => ({
    scroll: document.documentElement.scrollWidth,
    client: document.documentElement.clientWidth,
  }));

async function statusOf(page, cap) {
  return page.locator(`[data-cap-row="${cap}"] [data-status]`).first().getAttribute("data-status");
}

async function fillKey(page, value) {
  await page.locator('[data-testid="key-input"]').fill(value);
}

const browser = await chromium.launch({ executablePath: resolveChromium() });

/* ───────── 桌面 1440×900 ───────── */
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  watch(page, "desktop");

  await step("entry", async () => {
    await page.goto(`${WEB}/settings`, { waitUntil: "domcontentloaded" });
    await page.waitForFunction(() => document.querySelector('[data-testid="ai-entry-status"]'));
    const status = await page.locator('[data-testid="ai-entry-status"]').innerText();
    check("个人设置首屏有 01 AI 接口入口", status.includes("未配置"), status);
    const sections = await page.$$eval("section h2", (els) => els.map((e) => e.innerText));
    check("06 账号与付费已移除，编号连续", !sections.some((s) => s.includes("账号")) && sections.length === 6, sections.join(" / "));
    check("演示模式说明已改口径", (await page.evaluate(() => document.body.innerText)).includes("使用本机演示素材，不请求你配置的接口"), "文案命中");
    await page.locator('[data-testid="ai-entry-link"]').click();
    await page.waitForURL(/\/settings\/ai/, { timeout: 15000 });
    check("入口跳到 /settings/ai", page.url().endsWith("/settings/ai"), page.url());
    await page.locator("text=个人设置").first().waitFor();
  });

  await step("layout", async () => {
    const o = await overflow(page);
    check("桌面无横向溢出", o.scroll <= o.client + 1, `scrollWidth ${o.scroll}/${o.client}`);
    const aside = await page.evaluate(() => {
      const a = document.querySelector("aside");
      const r = a?.getBoundingClientRect();
      return r ? { w: Math.round(r.width), right: Math.round(window.innerWidth - r.right) } : null;
    });
    check("右栏宽 300px", aside ? Math.abs(aside.w - 300) <= 2 : false, aside ? `${aside.w}px` : "无右栏");
    const caps = await page.locator("[data-cap-row]").count();
    check("能力索引三行", caps === 3, `${caps} 行`);
    const statuses = await page.$$eval("[data-cap-row]", (els) => els.map((e) => e.innerText.replace(/\n/g, "|")));
    check("三行都是未配置", statuses.every((s) => s.includes("未配置")), statuses.join(" · "));
    await page.screenshot({ path: join(SHOTS, "desktop-ai-initial.png") });
  });

  await step("key-help", async () => {
    const href = await page.locator('[data-testid="key-help"]').getAttribute("href");
    check("「如何获取密钥」指向服务商官方入口", href?.startsWith("https://help.aliyun.com/zh/model-studio/get-api-key") ?? false, href ?? "无链接");
  });

  await step("mask-toggle", async () => {
    await fillKey(page, "sk-demo-virtual-ok");
    check("密钥默认遮挡", (await page.locator('[data-testid="key-input"]').getAttribute("type")) === "password", "type=password");
    await page.locator('[data-action="toggle-key-visibility"]').click();
    check("可切换显示", (await page.locator('[data-testid="key-input"]').getAttribute("type")) === "text", "type=text");
    await page.locator('[data-action="toggle-key-visibility"]').click();
    check("可切回遮挡", (await page.locator('[data-testid="key-input"]').getAttribute("type")) === "password", "type=password");
    check("未应用修改提示出现", (await page.locator('[data-testid="dirty-hint"]').count()) > 0, "已显示");
  });

  await step("test-success", async () => {
    await page.locator('[data-action="test-quick"]').click();
    check("测试中按钮禁用（禁止重复点击）", await page.locator('[data-action="test-quick"]').isDisabled(), "disabled=true");
    await page.waitForFunction(
      () => [...document.querySelectorAll("[data-cap-row]")].every((e) => !e.querySelector('[data-status="verifying"]')),
      null,
      { timeout: 15000 },
    );
    const s = [await statusOf(page, "text"), await statusOf(page, "imageGen"), await statusOf(page, "imageVision")];
    check("三能力全部已验证（模拟）", s.every((x) => x === "verified"), s.join("/"));
    check("结果标注模拟数据", (await page.locator("[data-testid=feedback]").innerText()).includes("模拟数据"), "feedback 命中");
    await page.screenshot({ path: join(SHOTS, "desktop-ai-tested.png") });
  });

  await step("partial", async () => {
    await fillKey(page, "sk-partial-demo");
    await page.locator('[data-action="test-quick"]').click();
    await page.waitForFunction(
      () => [...document.querySelectorAll("[data-cap-row]")].every((e) => !e.querySelector('[data-status="verifying"]')),
      null,
      { timeout: 15000 },
    );
    const s = [await statusOf(page, "text"), await statusOf(page, "imageGen"), await statusOf(page, "imageVision")];
    check("部分可用：文本通过、两项视觉失败", s[0] === "verified" && s[1] === "failed" && s[2] === "failed", s.join("/"));
    const msg = await page.locator('[data-cap-result="imageGen"]').innerText();
    check("失败给出可执行提示", msg.includes("没有开通图片生成权限"), msg.replace(/\n/g, " ").slice(0, 80));
    await page.screenshot({ path: join(SHOTS, "desktop-ai-partial.png") });
  });

  await step("invalid", async () => {
    await fillKey(page, "sk-invalid-demo");
    await page.locator('[data-action="test-quick"]').click();
    await page.waitForFunction(
      () => [...document.querySelectorAll("[data-cap-row]")].every((e) => !e.querySelector('[data-status="verifying"]')),
      null,
      { timeout: 15000 },
    );
    const s = await statusOf(page, "text");
    check("无效密钥全部失败", s === "failed", s);
    const msg = await page.locator('[data-cap-result="text"]').innerText();
    check("失败保留输入并给建议", msg.includes("重新生成") && (await page.locator('[data-testid="key-input"]').inputValue()) === "sk-invalid-demo", msg.replace(/\n/g, " ").slice(0, 60));
  });

  await step("timeout-limit", async () => {
    for (const [k, want] of [
      ["sk-timeout-demo", "超时"],
      ["sk-limit-demo", "限流"],
    ]) {
      await fillKey(page, k);
      await page.locator('[data-action="test-quick"]').click();
      await page.waitForFunction(
        () => [...document.querySelectorAll("[data-cap-row]")].every((e) => !e.querySelector('[data-status="verifying"]')),
        null,
        { timeout: 15000 },
      );
      const msg = await page.locator('[data-cap-result="text"]').innerText();
      check(`${want}夹具命中`, msg.includes(want), msg.replace(/\n/g, " ").slice(0, 60));
    }
  });

  await step("apply", async () => {
    await fillKey(page, "sk-demo-virtual-ok");
    await page.locator('[data-action="test-quick"]').click();
    await page.waitForFunction(
      () => [...document.querySelectorAll("[data-cap-row]")].every((e) => !e.querySelector('[data-status="verifying"]')),
      null,
      { timeout: 15000 },
    );
    await page.locator('[data-action="apply-quick"]').click();
    const summary = await page.locator('[data-testid="applied-summary"]').innerText();
    check("应用后展示脱敏摘要", summary.includes("••••") && !summary.includes("sk-demo-virtual-ok"), summary.replace(/\n/g, " ").slice(0, 90));
    check("应用后三能力状态可见", ["文本理解", "图片生成", "图片识别"].every((n) => summary.includes(n)), "三行都在");
    await page.screenshot({ path: join(SHOTS, "desktop-ai-applied.png") });
  });

  await step("edit-dirty", async () => {
    await page.locator('[data-testid="key-input"]').fill("sk-demo-virtual-ok-edited");
    const s = await page.locator('[data-testid="applied-summary"]').innerText();
    check("修改后旧结果立即失效并提示未应用", s.includes("未重新应用") || s.includes("未应用"), s.split("\n").pop() ?? "");
    const sig = await statusOf(page, "text");
    check("修改后能力状态回到未验证", sig === "unverified", sig);
  });

  await step("clear-confirm", async () => {
    await page.locator('[data-action="clear-credential"]').click();
    await page.locator('[role="dialog"]').waitFor({ state: "visible", timeout: 8000 });
    const text = await page.locator('[role="dialog"]').innerText();
    check("清除凭据需二次确认并说明影响", text.includes("学习场景"), text.replace(/\n/g, " ").slice(0, 70));
    await page.keyboard.press("Escape");
    await page.locator('[role="dialog"]').waitFor({ state: "hidden", timeout: 8000 });
    check("Esc 可取消清除", (await page.locator('[data-testid="key-input"]').inputValue()) === "sk-demo-virtual-ok-edited", "输入保留");
    await page.locator('[data-action="clear-credential"]').click();
    await page.locator('[data-action="confirm-ok"]').click();
    await page.locator('[data-testid="applied-summary"]').waitFor({ state: "hidden", timeout: 8000 }).catch(() => {});
    check("确认后凭据清除、摘要消失", (await page.locator('[data-testid="key-input"]').inputValue()) === "" && (await page.locator('[data-testid="applied-summary"]').count()) === 0, "已清空");
    check("清除后能力回到未配置", (await statusOf(page, "text")) === "unconfigured", "unconfigured");
  });

  await step("provider-switch", async () => {
    await page.locator("#provider").selectOption("zhipu");
    const note = await page.locator('[data-testid="provider-unavailable"]').innerText();
    check("未接入服务商明确标注暂未接入", note.includes("暂未接入"), note.replace(/\n/g, " ").slice(0, 60));
    check("未接入时测试按钮禁用", await page.locator('[data-action="test-quick"]').isDisabled(), "disabled");
    check("未接入时应用按钮禁用", await page.locator('[data-action="apply-quick"]').isDisabled(), "disabled");
    await page.locator("#provider").selectOption("bailian");
    check("切回已适配服务商后原 Key 被清空", (await page.locator('[data-testid="key-input"]').inputValue()) === "", "输入为空");
    const notice = await page.locator('[data-testid="inline-notice"]').innerText();
    check("切换服务商有明确说明", notice.includes("旧 Key") || notice.includes("原 Key"), notice.slice(0, 60));
    await page.screenshot({ path: join(SHOTS, "desktop-ai-provider.png") });
  });

  await step("custom", async () => {
    await page.locator('[data-tab="custom"]').click();
    check("自定义默认全部收起", (await page.locator('[data-cap-group]').count()) === 3 && (await page.locator("[id^=cap-]").count()) === 0, "3 组收起");
    await page.locator('[data-cap-group="text"]').click();
    check("只展开当前编辑项", (await page.locator('[data-testid="text-key-input"]').count()) === 1, "文本展开");
    await page.locator('[data-testid="text-key-input"]').fill("sk-custom-text");
    await page.locator('[data-action="test-text"]').click();
    await page.waitForFunction(() => !document.querySelector('[data-cap-group="text"] [data-status="verifying"]'), null, { timeout: 12000 });
    const st = await page.locator('[data-cap-group="text"] [data-status]').first().getAttribute("data-status");
    check("文本单独测试可验证（模拟）", st === "verified", st ?? "无状态");

    await page.locator('[data-cap-group="imageGen"]').click();
    const reuseVisible = await page.locator('[data-reuse="imageGen"]').count();
    check("同服务商同地址时可沿用主 Key", reuseVisible === 1, `reuse checkbox ${reuseVisible}`);
    await page.locator("#imageGen-base").fill("https://example.invalid/v1");
    const notice = await page.locator('[data-testid="inline-notice"]').innerText();
    check("改域名后解除凭据沿用", notice.includes("解除凭据沿用") && (await page.locator('[data-reuse="imageGen"]').count()) === 0, notice.slice(0, 50));
    await page.locator("#imageGen-base").fill("https://dashscope.aliyuncs.com/compatible-mode/v1");
    await page.locator("#imageGen-model").fill("wanx2.1-t2i-turbo");
    await page.screenshot({ path: join(SHOTS, "desktop-ai-custom.png") });
  });

  await step("configs", async () => {
    await page.locator('[data-action="add-config"]').click();
    check("可新增一组本次会话配置", (await page.locator("[data-config-tab]").count()) === 2, "2 组");
    await page.locator("#config-name").fill("备用配置");
    check("配置可命名", (await page.locator("#config-name").inputValue()) === "备用配置", "已命名");
    await page.locator("[data-config-tab]").first().click();
    check("可切换回原配置", (await page.locator("#config-name").inputValue()) !== "备用配置", "切换成功");
    check("切换配置后密钥重新遮挡", (await page.locator('[data-testid="key-input"]').count()) === 0 || (await page.locator('[data-testid="key-input"]').getAttribute("type")) === "password", "password/隐藏");
    await page.locator('[data-action="delete-config"]').click();
    await page.locator('[role="dialog"]').waitFor({ state: "visible" });
    const text = await page.locator('[role="dialog"]').innerText();
    check("删除确认说明不影响学习场景", text.includes("不会删除已保存的学习场景"), text.replace(/\n/g, " ").slice(0, 60));
    await page.locator('[data-action="confirm-ok"]').click();
    check("删除后只剩一组", (await page.locator("[data-config-tab]").count()) === 1, "1 组");
  });

  await step("persist-nav", async () => {
    await page.locator('[data-tab="quick"]').click();
    await page.locator('[data-testid="key-input"]').fill("sk-nav-keep");
    await page.locator('[data-action="test-quick"]').click();
    await page.waitForFunction(
      () => [...document.querySelectorAll("[data-cap-row]")].every((e) => !e.querySelector('[data-status="verifying"]')),
      null,
      { timeout: 15000 },
    );
    await page.locator('[data-action="apply-quick"]').click();
    await page.locator('a[href="/settings"]').first().click();
    await page.waitForURL(/\/settings$/, { timeout: 15000 });
    const entry = await page.locator('[data-testid="ai-entry-status"]').innerText();
    check("入口状态同步为已应用", entry.includes("已应用"), entry);
    check("入口按钮改为管理接口", (await page.locator('[data-testid="ai-entry-link"]').innerText()).includes("管理接口"), "管理接口");
    await page.locator('[data-testid="ai-entry-link"]').click();
    await page.waitForURL(/\/settings\/ai/, { timeout: 15000 });
    await page.waitForTimeout(400);
    check("内部导航往返保留配置状态", (await page.locator('[data-testid="applied-summary"]').count()) > 0, "摘要仍在");
    check("返回后密钥默认重新遮挡", (await page.locator('[data-testid="key-input"]').getAttribute("type")) === "password", "password");
    await page.locator('a[href="/settings"]').last().click();
    await page.waitForURL(/\/settings$/, { timeout: 15000 });
    check("子页可返回个人设置", page.url().endsWith("/settings"), page.url());
  });

  await step("refresh", async () => {
    await page.goto(`${WEB}/settings/ai`, { waitUntil: "domcontentloaded" });
    await page.waitForTimeout(700);
    check("刷新后密钥失效（不持久化）", (await page.locator('[data-testid="key-input"]').inputValue()) === "", "输入为空");
    check("刷新后状态回到未配置", (await statusOf(page, "text")) === "unconfigured", "unconfigured");
    const storage = await page.evaluate(() => {
      const dump = { ...localStorage, ...sessionStorage };
      return JSON.stringify(dump);
    });
    check("浏览器存储里没有密钥", !/sk-|sk-/.test(storage), `${storage.length} 字节，无密钥字样`);
  });

  await step("no-key", async () => {
    await page.locator('[data-action="try-presets"]').click();
    await page.waitForURL(/\/library/, { timeout: 15000 });
    check("无密钥可体验预设场景", page.url().includes("/library"), page.url().replace(WEB, ""));
  });

  await step("console", async () => {
    const bad = logs.console.filter((c) => !c.expected);
    check("Console 无异常", bad.length === 0, `${bad.length} 条${bad[0] ? `：${bad[0].text.slice(0, 80)}` : ""}`);
    const pageErr = logs.pageErrors.length;
    check("无页面异常", pageErr === 0, `${pageErr} 条`);
    check("没有任何外部模型请求", logs.external.length === 0, logs.external.length ? logs.external.map((e) => e.url).join(", ") : "全部为本地请求");
  });

  await ctx.close();
}

/* ───────── 手机 390×844 与 360×800 ───────── */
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

  await step(`mobile-${label}-entry`, async () => {
    await page.goto(`${WEB}/settings`, { waitUntil: "domcontentloaded" });
    await page.waitForFunction(() => document.querySelector('[data-testid="ai-entry-link"]'));
    await page.locator('[data-testid="ai-entry-link"]').click();
    await page.waitForURL(/\/settings\/ai/, { timeout: 15000 });
    const o = await overflow(page);
    check(`手机 ${w}px 无横向溢出`, o.scroll <= o.client + 1, `${o.scroll}/${o.client}`);
    check("手机上「我的」入口可用", page.url().includes("/settings/ai"), page.url().replace(WEB, ""));
    check("子页没有底部第五个 Tab", (await page.locator('nav[aria-label="主导航"]').count()) === 0, "子页不显示 Tab 栏");
    await page.screenshot({ path: join(SHOTS, `mobile-${label}-entry.png`) });
  });

  await step(`mobile-${label}-form`, async () => {
    const font = await page.locator('[data-testid="key-input"]').evaluate((el) => parseFloat(getComputedStyle(el).fontSize));
    check("输入字号 ≥ 16px", font >= 16, `${font}px`);
    const btn = await page.locator('[data-action="test-quick"]').boundingBox();
    const btn2 = await page.locator('[data-action="apply-quick"]').boundingBox();
    check("触控区 ≥ 44px", btn && btn2 ? btn.height >= 44 && btn2.height >= 44 : false, btn ? `${Math.round(btn.height)}px / ${Math.round(btn2.height)}px` : "无按钮");
    check("两个按钮同排", btn && btn2 ? Math.abs(btn.y - btn2.y) < 6 : false, btn ? `y ${Math.round(btn.y)} vs ${Math.round(btn2.y)}` : "");
    const capOpen = await page.locator('[data-action="toggle-cap-index"]').innerText();
    check("能力索引手机端折叠显示", capOpen.includes("已验证") && (await page.locator("#cap-index-mobile").count()) === 0, capOpen.replace(/\n/g, " "));
    await page.locator('[data-action="toggle-cap-index"]').click();
    check("折叠可展开三行", (await page.locator("[data-cap-row]:visible").count()) === 3, "3 行");
    await page.locator('[data-action="toggle-cap-index"]').click();
    await page.screenshot({ path: join(SHOTS, `mobile-${label}-form.png`) });
  });

  await step(`mobile-${label}-interact`, async () => {
    await fillKey(page, "sk-mobile-demo");
    await page.locator('[data-action="test-quick"]').click();
    await page.waitForFunction(
      () => [...document.querySelectorAll("[data-cap-row]")].every((e) => !e.querySelector('[data-status="verifying"]')),
      null,
      { timeout: 15000 },
    );
    await page.locator('[data-action="apply-quick"]').click();
    await page.locator('[data-testid="applied-summary"]').waitFor({ state: "visible", timeout: 8000 });
    const vp = page.viewportSize();
    const box = await page.locator('[data-testid="applied-summary"]').boundingBox();
    check("应用摘要完整落在屏宽内", box ? box.x >= 0 && box.x + box.width <= vp.width + 1 : false, box ? `${Math.round(box.x)}+${Math.round(box.width)} ≤ ${vp.width}` : "无摘要");
    await page.screenshot({ path: join(SHOTS, `mobile-${label}-applied.png`) });
    await page.locator('[data-action="clear-credential"]').click();
    const dlg = await page.locator('[role="dialog"]').boundingBox();
    check("确认弹窗不超出视口", dlg ? dlg.y >= 0 && dlg.y + dlg.height <= vp.height : false, dlg ? `${Math.round(dlg.y)}+${Math.round(dlg.height)} ≤ ${vp.height}` : "无弹窗");
    await page.keyboard.press("Escape");
  });

  await step(`mobile-${label}-longurl`, async () => {
    await page.locator('[data-tab="custom"]').click();
    await page.locator('[data-cap-group="text"]').click();
    await page.locator("#text-base").fill("https://gateway.example-provider-with-a-very-long-subdomain.example.com/openai/compatible-mode/v1/extra/segment");
    const o = await overflow(page);
    check("超长 Base URL 不撑破页面", o.scroll <= o.client + 1, `${o.scroll}/${o.client}`);
    const input = await page.locator("#text-base").boundingBox();
    check("长 URL 输入框不超出屏幕", input ? input.x + input.width <= w + 1 : false, input ? `${Math.round(input.width)}px` : "无输入框");
    await page.screenshot({ path: join(SHOTS, `mobile-${label}-custom.png`) });
  });

  await ctx.close();
}

await browser.close();

const pass = results.filter((r) => r.pass).length;
const external = logs.external;
const evidence = {
  generatedAt: new Date().toISOString(),
  web: WEB,
  summary: { total: results.length, pass, fail: results.length - pass },
  checks: results,
  consoleErrors: logs.console.filter((c) => !c.expected),
  pageErrors: logs.pageErrors,
  externalRequests: external,
  note: "全部使用虚拟密钥，测试连接为本地模拟；未调用任何真实模型，未产生费用。",
};
writeFileSync(join(OUT, "evidence.json"), JSON.stringify(evidence, null, 2), "utf8");
console.log(`\n[e2e] ${pass}/${results.length} 通过 · Console ${evidence.consoleErrors.length} · 外部请求 ${external.length}`);
process.exit(results.some((r) => !r.pass) ? 1 : 0);
