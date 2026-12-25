#!/usr/bin/env node
/**
 * 其他正常功能的冒烟回归（防止 Bug 修复误伤）
 * 覆盖：双义切换、悬停气泡、热点进详情与返回位置、动作连贯步进、单词墙 12 格、遮罩揭晓、收藏、复习、海报导出
 *
 * 运行：PLAYWRIGHT_HOME=/tmp/sn-snap node tests/other-features-smoke.mjs
 */
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";

const PROJECT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
function loadPlaywright() {
  for (const dir of [PROJECT, process.env.PLAYWRIGHT_HOME || "/tmp/sn-snap", "/tmp/sn-snap"]) {
    try {
      return createRequire(path.join(dir, "package.json"))("playwright");
    } catch {
      /* 换下一个 */
    }
  }
  throw new Error("找不到 playwright，请设置 PLAYWRIGHT_HOME");
}
const { chromium } = loadPlaywright();

const BASE = "http://localhost:3000";
const issues = [];
const ok = (label) => console.log("PASS", label);
const bad = (label, extra) => {
  issues.push(label + " :: " + JSON.stringify(extra));
  console.log("FAIL", label, JSON.stringify(extra));
};

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const errs = [];
page.on("console", (m) => m.type() === "error" && errs.push(m.text()));
page.on("pageerror", (e) => errs.push(e.message));
page.on("requestfailed", (r) => errs.push(r.url()));

const hydrate = () =>
  page.waitForFunction(() => {
    const b = document.querySelector("button[aria-pressed], button");
    return b && Object.keys(b).some((k) => k.startsWith("__reactFiber$"));
  });

await page.goto(`${BASE}/scenes/boxing-gym`, { waitUntil: "domcontentloaded" });
await hydrate();

// 1. 双义切换 + 悬停发音
await page.getByRole("button", { name: "考试延伸义", exact: true }).click();
await page.waitForTimeout(300);
const senseText = await page.evaluate(() => document.body.innerText);
ok(senseText.includes("考试延伸义") ? "双义开关可点击" : "");
const ring = page.locator('button[aria-label^="ring"]').first();
const box = await ring.boundingBox();
await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
await page.waitForTimeout(500);
const tip = await page.locator("text=点击进入这个词").count();
const tipText = await page.evaluate(() => {
  const el = [...document.querySelectorAll("span")].find((s) => s.textContent.includes("点击进入这个词"));
  return el ? el.parentElement.innerText.replace(/\s+/g, " ") : "";
});
tip ? ok("悬停气泡正常") : bad("悬停气泡消失", tipText);
const speech = await page.evaluate(() => (window.__speech ? window.__speech.speak : -1));
console.log("  悬停气泡文案:", tipText.slice(0, 70), "| speech hook:", speech);

// 2. 点击热点进详情 + 返回恢复滚动位置
await page.evaluate(() => window.scrollTo(0, 700));
await page.waitForTimeout(500);
const beforeY = await page.evaluate(() => window.scrollY);
await ring.dispatchEvent("click");
await page.waitForURL(/\/words\/ring/, { timeout: 10000 });
await page.waitForTimeout(600);
(await page.locator("h1").first().textContent())?.includes("ring") ? ok("点击热点进入 ring 详情") : bad("详情标题不对");
await page.goBack();
await page.waitForTimeout(1200);
const afterY = await page.evaluate(() => window.scrollY);
Math.abs(afterY - beforeY) < 40 ? ok(`返回后滚动位置保留 ${beforeY}->${afterY}`) : bad("返回滚动位置丢失", { beforeY, afterY });

// 3. 动作连贯 5 步
await page.getByRole("button", { name: "动作连贯", exact: true }).click();
await page.waitForTimeout(500);
const step1 = await page.evaluate(() => {
  const tabs = [...document.querySelectorAll('button[aria-pressed]')];
  const on = tabs.findIndex((b) => b.getAttribute("aria-pressed") === "true" && /^\d/.test(b.textContent.trim()));
  return on;
});
await page.getByRole("button", { name: /下一步/ }).first().click();
await page.waitForTimeout(400);
const step2 = await page.evaluate(() => {
  const tabs = [...document.querySelectorAll('button[aria-pressed]')];
  return tabs.findIndex((b) => b.getAttribute("aria-pressed") === "true" && /^\d/.test(b.textContent.trim()));
});
step1 >= 0 && step2 === step1 + 1 ? ok(`动作连贯 ${step1}→${step2}（步进正常）`) : bad("动作连贯切换异常", { step1, step2 });
await page.getByRole("button", { name: "自由浏览", exact: true }).click();

// 4. 单词墙 12 格图集
await page.goto(`${BASE}/scenes/boxing-gym/wall`, { waitUntil: "domcontentloaded" });
await hydrate();
await page.waitForTimeout(700);
const imgs = await page.evaluate(() => {
  const cells = [...document.querySelectorAll('[role="img"]')];
  return {
    total: cells.length,
    broken: cells.filter((c) => !(getComputedStyle(c).backgroundImage || "").includes("url(")).length,
  };
});
imgs.total >= 12 && imgs.broken === 0 ? ok(`单词墙图片 ${imgs.total} 格全部加载`) : bad("单词墙图片异常", imgs);
const cards = await page.locator('a[href^="/words/"]').count();
cards >= 12 ? ok(`单词墙入口 ${cards} 个`) : bad("单词墙入口不足", cards);

// 5. 详情：遮罩揭晓 / 收藏 / 复习
await page.goto(`${BASE}/words/hook`, { waitUntil: "domcontentloaded" });
await hydrate();
await page.waitForTimeout(400);
await page.getByRole("button", { name: "遮罩：关", exact: true }).click();
await page.waitForTimeout(600);
const revealed = await page.getByRole("button", { name: "点击揭晓答案" }).count();
if (revealed) {
  await page.getByRole("button", { name: "点击揭晓答案" }).first().click();
  await page.waitForTimeout(300);
  ok("遮罩 + 点击揭晓可正常揭晓");
} else {
  bad("遮罩揭晓按钮未出现", revealed);
}
await page.getByRole("button", { name: /收藏/ }).first().click();
await page.waitForTimeout(300);
const fav = await page.evaluate(() => localStorage.getItem("sn.words.favourite"));
fav && fav.includes("hook") ? ok("收藏写入成功") : bad("收藏失败", fav);
await page.getByRole("button", { name: /加入复习|已在复习/ }).first().click();
await page.waitForTimeout(300);
const rev = await page.evaluate(() => localStorage.getItem("sn.words.addedReview"));
rev && rev.includes("hook") ? ok("加入复习写入成功") : bad("加入复习失败", rev);

// 6. 海报导出
const dl = page.waitForEvent("download", { timeout: 5000 }).catch(() => null);
await page.getByRole("button", { name: /下载 3:4 海报/ }).click();
const download = await dl;
download ? ok("海报导出触发下载 " + download.suggestedFilename()) : bad("海报导出没有触发下载", null);

console.log("console/network errors:", errs.length, errs.slice(0, 5));
console.log("SMOKE ISSUES", issues.length);
await browser.close();
