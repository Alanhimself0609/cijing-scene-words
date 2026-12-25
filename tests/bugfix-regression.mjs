#!/usr/bin/env node
/**
 * 三个 Bug 的浏览器回归测试（真实浏览器，不做任何 mock）
 *
 * 运行：
 *   PLAYWRIGHT_HOME=/tmp/sn-snap node tests/bugfix-regression.mjs
 * 环境变量：
 *   BASE_URL   默认 http://localhost:3000
 *   RUN_TAG    after | before，决定截图与结果文件目录
 */

import { createRequire } from "node:module";
import path from "node:path";
import fs from "node:fs/promises";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PROJECT = path.resolve(__dirname, "..");
const BASE = process.env.BASE_URL || "http://localhost:3000";
const RUN_TAG = process.env.RUN_TAG || "after";

function loadPlaywright() {
  const candidates = [PROJECT, process.env.PLAYWRIGHT_HOME || "/tmp/sn-snap", "/tmp/sn-snap"];
  for (const dir of candidates) {
    try {
      return createRequire(path.join(dir, "package.json"))("playwright");
    } catch {
      /* 换下一个 */
    }
  }
  throw new Error("找不到 playwright，请设置 PLAYWRIGHT_HOME 指向装有 playwright 的目录");
}

const { chromium } = loadPlaywright();

const OUT = path.join(PROJECT, "preview/s2-bugfix");
const SHOTS = path.join(OUT, RUN_TAG === "before" ? "before" : "shots");
const SCENE_KEY = "sn.scene.view.boxing-gym";

const LEMMAS = ["ring", "guard", "jab", "dodge", "hook", "counter", "canvas", "corner", "stance", "round", "wrap", "strike"];
const ZH_HINTS = ["拳击台", "防守", "刺拳", "闪避", "勾拳", "反击", "帆布", "拳台角落", "站姿", "回合", "缠绕", "击打"];
/** 全景热点在 DOM 里的顺序（= WORDS 里 panorama 词的顺序） */
const PANO_ORDER = [1, 2, 6, 7, 8, 9, 10, 11, 12];
const FOCUS_INDEX = [3, 4, 5];

const results = [];

/** React 未 hydrate 前点按钮/填输入框都是无效操作，等 React 真正接管 DOM */
async function waitHydrated(page) {
  await page.waitForFunction(
    () => {
      const root = document.querySelector("textarea, button[aria-pressed], button");
      if (!root) return false;
      const keys = Object.keys(root);
      return keys.some((k) => k.startsWith("__reactFiber$") || k.startsWith("__reactProps$"));
    },
    null,
    { timeout: 15000 }
  );
}

async function gotoReady(page, url) {
  await page.goto(url, { waitUntil: "domcontentloaded" });
  await waitHydrated(page);
}

async function openScene(page) {
  await gotoReady(page, `${BASE}/scenes/boxing-gym`);
  await page.getByRole("button", { name: "听音寻找", exact: true }).waitFor({ timeout: 15000 });
}

async function enterFind(page) {
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      await page.getByRole("button", { name: "听音寻找", exact: true }).click();
      await page.waitForFunction(
        (key) => {
          const raw = sessionStorage.getItem(key);
          if (!raw) return false;
          const st = JSON.parse(raw);
          return Array.isArray(st.findOrder) && st.findOrder.length === 12 && typeof st.findPos === "number";
        },
        SCENE_KEY,
        { timeout: 8000 }
      );
      await page.waitForTimeout(200);
      return;
    } catch (e) {
      if (attempt === 2) throw e;
      await page.waitForTimeout(600);
    }
  }
}

/** 客户端路由不触发 load，用 pathname 判断更稳 */
async function waitPath(page, p) {
  await page.waitForFunction((x) => location.pathname === x, p, { timeout: 15000 });
}

async function readState(page) {
  return page.evaluate((key) => {
    const raw = sessionStorage.getItem(key);
    return raw ? JSON.parse(raw) : {};
  }, SCENE_KEY);
}

async function currentTarget(page) {
  const st = await readState(page);
  const id = st.findOrder?.[st.findPos];
  const index = LEMMAS.indexOf(id) + 1;
  const panoPos = PANO_ORDER.indexOf(index);
  const focusPos = FOCUS_INDEX.indexOf(index);
  const el =
    focusPos >= 0
      ? page.locator('button[aria-label="听音寻找：点这张特写判断"]').nth(focusPos)
      : page.locator('button[aria-label="听音寻找：点这个位置判断"]').nth(panoPos);
  return { id, index, panoPos, focusPos, el, st };
}

async function clickSync(el, times) {
  await el.evaluate((node, n) => {
    for (let i = 0; i < n; i++) node.click();
  }, times);
}

/** 同一时刻点正确 + 错误两个位置（模拟快速交替） */
async function clickCorrectThenWrong(page, panoPos, focusPos) {
  await page.evaluate(
    ({ panoPos, focusPos }) => {
      const pads = Array.from(document.querySelectorAll('button[aria-label="听音寻找：点这个位置判断"]'));
      const cards = Array.from(document.querySelectorAll('button[aria-label="听音寻找：点这张特写判断"]'));
      if (panoPos >= 0) {
        pads[panoPos].click();
        pads[(panoPos + 1) % pads.length].click();
      } else {
        cards[focusPos].click();
        cards[(focusPos + 1) % cards.length].click();
      }
    },
    { panoPos, focusPos }
  );
}

async function waitAdvance(page, prevPos) {
  await page.waitForFunction(
    ({ key, p }) => {
      const raw = sessionStorage.getItem(key);
      if (!raw) return false;
      return JSON.parse(raw).findPos > p;
    },
    { key: SCENE_KEY, p: prevPos },
    { timeout: 8000 }
  );
  await page.waitForTimeout(120);
}

async function scenario(browser, meta, fn) {
  const ctx = await browser.newContext({
    viewport: meta.viewport,
    hasTouch: !!meta.hasTouch,
    isMobile: !!meta.isMobile,
  });
  const page = await ctx.newPage();
  page.setDefaultTimeout(15000);
  const errors = [];
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(`console: ${m.text()}`);
  });
  page.on("pageerror", (e) => errors.push(`pageerror: ${e.message}`));
  page.on("requestfailed", (r) => errors.push(`requestfailed: ${r.url()} ${r.failure()?.errorText || ""}`));

  const rec = { id: meta.id, name: meta.name, viewport: meta.viewport, steps: [], status: "PASS", problems: [], errors };
  const assert = (ok, label, extra = "") => {
    rec.steps.push({ label, ok: !!ok, extra });
    if (!ok) rec.problems.push(label + (extra ? ` :: ${extra}` : ""));
  };
  const shot = async (name) => {
    const file = path.join(SHOTS, `${RUN_TAG}-${name}.png`);
    await page.screenshot({ path: file });
    return path.relative(OUT, file);
  };

  try {
    await fn({ page, ctx, assert, rec, shot });
  } catch (e) {
    rec.problems.push(`异常中断: ${e.message}`);
    try {
      await page.screenshot({ path: path.join(SHOTS, `${RUN_TAG}-${meta.id}-fail.png`) });
    } catch {
      /* 截图失败就算了 */
    }
  }
  rec.status = rec.problems.length ? "FAIL" : "PASS";
  results.push(rec);
  await ctx.close();
  console.log(`${rec.status}  ${meta.id}  ${meta.name}${rec.problems.length ? `\n   - ${rec.problems.join("\n   - ")}` : ""}`);
}

/* ---------------- Bug 01：听音寻找不泄题 ---------------- */
async function bug01(browser) {
  await scenario(
    browser,
    { id: "bug01-hide-answer", name: "Bug01 听音寻找全程不泄露答案 + 退出恢复", viewport: { width: 375, height: 812 } },
    async ({ page, assert, shot }) => {
      await openScene(page);
      await enterFind(page);

      // 1. 整页文字里没有任何英文单词或中文释义
      const body = await page.evaluate(() => document.body.innerText);
      const hitLemma = LEMMAS.filter((w) => new RegExp(`\\b${w}\\b`, "i").test(body));
      const hitZh = ZH_HINTS.filter((z) => body.includes(z));
      assert(hitLemma.length === 0, "答题期间页面正文不含任何目标单词", hitLemma.join(","));
      assert(hitZh.length === 0, "答题期间页面正文不含中文释义", hitZh.join(","));

      // 2. 底部 12 词索引收起
      const indexGrid = await page.locator("text=12 个词，12 个入口").count();
      const pillar = await page.locator("text=词表已收起").count();
      assert(indexGrid === 0, "底部 12 词索引已隐藏", `count=${indexGrid}`);
      assert(pillar === 1, "底部改为不泄题的占位说明", `count=${pillar}`);

      // 3. aria-label / alt / title 里没有答案
      const labelLeaks = await page.evaluate((lemmas) => {
        const re = new RegExp(`\\b(${lemmas.join("|")})\\b`, "i");
        const out = [];
        document.querySelectorAll("[aria-label],[alt],[title]").forEach((el) => {
          const s = [el.getAttribute("aria-label"), el.getAttribute("alt"), el.getAttribute("title")].filter(Boolean).join(" | ");
          if (s && re.test(s)) out.push(`${el.tagName}:${s}`);
        });
        return out;
      }, LEMMAS);
      assert(labelLeaks.length === 0, "aria-label / alt / title 不含答案", labelLeaks.slice(0, 5).join(" ;; "));
      const neutralCount = await page.locator('button[aria-label="听音寻找：点这个位置判断"], button[aria-label="听音寻找：点这张特写判断"]').count();
      assert(neutralCount === 12, "9 个热点 + 3 张特写都用中性无障碍描述", `count=${neutralCount}`);

      // 4. 悬停不泄题（用桌面鼠标）
      const spot = page.locator('button[aria-label="听音寻找：点这个位置判断"]').first();
      const box = await spot.boundingBox();
      await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
      await page.waitForTimeout(500);
      assert((await page.locator("text=点击进入这个词").count()) === 0, "悬停不出提示卡");
      const afterHover = await page.evaluate(() => document.body.innerText);
      assert(!LEMMAS.some((w) => new RegExp(`\\b${w}\\b`, "i").test(afterHover)), "悬停后页面仍无单词");
      await shot("bug01-hover-no-leak");

      // 5. 键盘聚焦不泄题、且仍可作答
      let focused = null;
      for (let i = 0; i < 60; i++) {
        await page.keyboard.press("Tab");
        focused = await page.evaluate(() => {
          const el = document.activeElement;
          return el ? el.getAttribute("aria-label") || el.textContent?.slice(0, 20) : null;
        });
        if (focused && focused.startsWith("听音寻找")) break;
      }
      assert(!!focused && focused.startsWith("听音寻找"), "键盘可以聚焦到热点，且描述中性", String(focused));
      assert(!focused || !LEMMAS.some((w) => new RegExp(`\\b${w}\\b`, "i").test(focused)), "聚焦态无障碍文本不含答案", String(focused));
      const beforeKey = await currentTarget(page);
      await page.keyboard.press("Enter");
      await page.waitForTimeout(300);
      const revealNow = await page.locator("text=对，就是").count();
      const hintNow = await page.locator("text=不对。").count();
      assert(revealNow > 0 || hintNow > 0, "键盘 Enter 可以作答（答题逻辑生效）", `reveal=${revealNow} hint=${hintNow}`);
      if (revealNow > 0) {
        await shot("bug01-reveal");
        await waitAdvance(page, beforeKey.st.findPos);
      }

      // 6. 答对后短暂展示单词，随后收回到题面
      const t = await currentTarget(page);
      await t.el.click();
      await page.waitForTimeout(200);
      const revealText = await page.locator("text=对，就是").first().textContent();
      assert(!!revealText && revealText.includes(t.id), "答对后短暂展示当前单词", String(revealText).trim().slice(0, 40));
      await shot("bug01-reveal-after-answer");
      await waitAdvance(page, t.st.findPos);
      assert((await page.locator("text=对，就是").count()) === 0, "展示结束后立刻收回，不留在页面上");
      const advanced = await readState(page);
      assert(advanced.findPos === t.st.findPos + 1, "答对只前进一题", `${t.st.findPos} -> ${advanced.findPos}`);

      // 7. 退出测试后恢复索引与自由探索
      await page.getByRole("button", { name: "自由浏览", exact: true }).click();
      await page.waitForTimeout(300);
      assert((await page.locator("text=12 个词，12 个入口").count()) === 1, "退出后底部 12 词索引恢复");
      assert((await page.locator("text=词表已收起").count()) === 0, "退出后占位说明消失");
      const wordButtons = await page.locator('button:has-text("全景"), button:has-text("特写")').count();
      assert(wordButtons >= 12, "退出后 12 个单词入口都在", `count=${wordButtons}`);
      const spot2 = page.locator('button[aria-label^="ring"]');
      assert((await spot2.count()) === 1, "退出后热点恢复为正常无障碍描述");
      const box2 = await spot2.first().boundingBox();
      await page.mouse.move(box2.x + box2.width / 2, box2.y + box2.height / 2);
      await page.waitForTimeout(400);
      assert((await page.locator("text=点击进入这个词").count()) >= 1, "退出后悬停提示恢复正常");
      await shot("bug01-exit-restored");
    }
  );
}

/* ---------------- Bug 02：连点只结算一次 ---------------- */
async function bug02(browser) {
  await scenario(
    browser,
    { id: "bug02-double-click", name: "Bug02 双击/连点/交替点击/最后一题只结算一次", viewport: { width: 390, height: 844 } },
    async ({ page, assert, shot }) => {
      await openScene(page);
      await enterFind(page);

      const total = 12;
      let pos = 0;

      // Q1 同步双击
      {
        const t = await currentTarget(page);
        const before = t.st;
        await clickSync(t.el, 2);
        await waitAdvance(page, before.findPos);
        const after = await readState(page);
        assert(after.findPos - before.findPos === 1, "双击正确答案只前进 1 题", `${before.findPos} -> ${after.findPos}`);
        assert(after.firstTry - before.firstTry === 1, "双击正确答案只 +1 分", `${before.firstTry} -> ${after.firstTry}`);
        assert((after.wrongIds || []).length === 0, "双击没有产生错词记录", String(after.wrongIds));
        pos = after.findPos;
      }

      // Q2 连续点击 5 次
      {
        const t = await currentTarget(page);
        const before = t.st;
        await clickSync(t.el, 5);
        await waitAdvance(page, before.findPos);
        const after = await readState(page);
        assert(after.findPos - before.findPos === 1, "连点 5 次只前进 1 题", `${before.findPos} -> ${after.findPos}`);
        assert(after.firstTry - before.firstTry === 1, "连点 5 次只 +1 分", `${before.firstTry} -> ${after.firstTry}`);
        pos = after.findPos;
      }

      // Q3 正确 + 错误瞬间交替
      {
        const t = await currentTarget(page);
        const before = t.st;
        await clickCorrectThenWrong(page, t.panoPos, t.focusPos);
        await waitAdvance(page, before.findPos);
        const after = await readState(page);
        assert(after.findPos - before.findPos === 1, "正确/错误瞬间交替只前进 1 题", `${before.findPos} -> ${after.findPos}`);
        assert(after.firstTry - before.firstTry === 1, "交替点击只 +1 分", `${before.firstTry} -> ${after.firstTry}`);
        assert(!(after.wrongIds || []).includes(t.id), "锁定期间的错误点击不记错词", String(after.wrongIds));
        pos = after.findPos;
      }

      // Q4 答对后立刻退出测试，再回来必须从下一题继续
      {
        const t = await currentTarget(page);
        const before = t.st;
        await t.el.click();
        await page.getByRole("button", { name: "自由浏览", exact: true }).click();
        await waitAdvance(page, before.findPos);
        const after = await readState(page);
        assert(after.findPos - before.findPos === 1, "答对后立刻退出，这一题先结算掉", `${before.findPos} -> ${after.findPos}`);
        assert(after.firstTry - before.firstTry === 1, "答案分已记入，且只有一分", `${before.firstTry} -> ${after.firstTry}`);
        await enterFind(page);
        await page.waitForTimeout(250);
        const st = await readState(page);
        assert(st.findPos === before.findPos + 1, "重新进入后从下一题继续", `findPos=${st.findPos}`);
        assert((await page.locator("text=对，就是").count()) === 0, "重新进入后没有残留反馈");
        pos = st.findPos;
      }

      // Q5 先答错再答对：计入错词，但不计首次答对
      {
        const t = await currentTarget(page);
        const before = t.st;
        await page.evaluate(
          ({ panoPos, focusPos }) => {
            const pads = Array.from(document.querySelectorAll('button[aria-label="听音寻找：点这个位置判断"]'));
            const cards = Array.from(document.querySelectorAll('button[aria-label="听音寻找：点这张特写判断"]'));
            if (panoPos >= 0) pads[(panoPos + 1) % pads.length].click();
            else cards[(focusPos + 1) % cards.length].click();
          },
          { panoPos: t.panoPos, focusPos: t.focusPos }
        );
        await page.waitForTimeout(120);
        const afterWrong = await readState(page);
        assert((afterWrong.wrongIds || []).includes(t.id), "答错记入错词", String(afterWrong.wrongIds));
        assert((await page.locator("text=不对。").count()) >= 1, "答错后给出提示，可继续尝试");
        await t.el.click();
        await waitAdvance(page, before.findPos);
        const after = await readState(page);
        assert(after.findPos - before.findPos === 1, "答错后再答对只前进 1 题");
        assert(after.firstTry === before.firstTry, "答错后再答对不计入首次答对", `${before.firstTry} -> ${after.firstTry}`);
        pos = after.findPos;
      }

      // Q6–Q11 单击
      while (pos < total - 1) {
        const t = await currentTarget(page);
        const before = t.st;
        await t.el.click();
        await waitAdvance(page, before.findPos);
        const after = await readState(page);
        assert(after.findPos - before.findPos === 1, `第 ${before.findPos + 1} 题单击只前进 1 题`, `${before.findPos} -> ${after.findPos}`);
        assert(after.firstTry - before.firstTry === 1, `第 ${before.findPos + 1} 题单击只 +1 分`);
        pos = after.findPos;
      }

      // Q12 最后一题连续点击 5 次
      {
        const t = await currentTarget(page);
        const before = t.st;
        await clickSync(t.el, 5);
        await waitAdvance(page, before.findPos);
        const after = await readState(page);
        assert(after.findPos === total, "最后一题答完正好 12 / 12", `${after.findPos}`);
        assert(after.firstTry <= total, "首次答对数量不超过 12", `${after.firstTry}`);
        await page.waitForTimeout(400);
        assert((await page.locator("text=Result · 这一轮结束").count()) === 1, "结算卡只出现一次");
        const acc = Math.round((after.firstTry / total) * 100);
        assert((await page.locator(`text=${acc}%`).count()) >= 1, "正确率 = 首次答对 / 12", `${acc}% vs ${after.firstTry}/12`);
        assert(acc <= 100, "正确率不超过 100%", `${acc}%`);
        assert(after.firstTry === 11, "只有第 5 题错过后再答对，首次答对 11 / 12", `${after.firstTry}`);
        assert((await page.locator("text=12 个词，12 个入口").count()) === 1, "测试结束后词表索引恢复");
        await shot("bug02-result");

        // 结算后再点热点，不允许再结算一次
        await page.locator('button[aria-label="听音寻找：点这个位置判断"]').first().dispatchEvent("click").catch(() => {});
        await page.waitForTimeout(300);
        assert((await page.locator("text=Result · 这一轮结束").count()) === 1, "结算后再点不会重复结算");
      }
    }
  );
}

/* ---------------- Bug 02 手机连触 ---------------- */
async function bug02Touch(browser) {
  await scenario(
    browser,
    { id: "bug02-touch", name: "Bug02 手机连续触摸只结算一次", viewport: { width: 375, height: 812 }, hasTouch: true, isMobile: true },
    async ({ page, assert, shot }) => {
      await openScene(page);
      await enterFind(page);
      const t = await currentTarget(page);
      const before = t.st;
      const box = await t.el.boundingBox();
      const x = box.x + box.width * 0.5;
      const y = box.y + Math.min(box.height * 0.7, box.height - 8);
      for (let i = 0; i < 5; i++) await page.touchscreen.tap(x, y);
      await waitAdvance(page, before.findPos).catch(async () => {
        // 若第一下没命中（被缩放条挡住等），退回用事件点击再验证一次
        await clickSync(t.el, 1);
        await waitAdvance(page, before.findPos);
      });
      const after = await readState(page);
      assert(after.findPos - before.findPos === 1, "手机连点 5 次只前进 1 题", `${before.findPos} -> ${after.findPos}`);
      assert(after.firstTry - before.firstTry === 1, "手机连点 5 次只 +1 分", `${before.firstTry} -> ${after.firstTry}`);
      assert((await readState(page)).findPos <= 1, "没有跳题", `findPos=${after.findPos}`);
      await shot("bug02-touch");
    }
  );
}

/* ---------------- Bug 03：造句不丢 ---------------- */
async function sentenceCase(page, url, text, action, waitMs, assert, label) {
  await gotoReady(page, `${BASE}${url}`);
  await page.locator("textarea").fill(text);
  if (waitMs) await page.waitForTimeout(waitMs);
  await action(page);
  await gotoReady(page, `${BASE}${url}`);
  const value = await page.locator("textarea").inputValue();
  assert(value === text, `${label} 内容保留`, `实际="${value}"`);
}

async function bug03(browser) {
  await scenario(
    browser,
    { id: "bug03-sentence", name: "Bug03 造句即时落盘：切词/返回/刷新/清空/失败提示", viewport: { width: 390, height: 844 } },
    async ({ page, assert, shot }) => {
      const store = () =>
        page.evaluate(() => {
          try {
            return JSON.parse(localStorage.getItem("sn.words.sentences") || "{}");
          } catch {
            return {};
          }
        });

      // 0ms：输入后立即切下一个词，再回来
      await gotoReady(page, `${BASE}/words/stance`);
      const s1 = "My stance has changed.";
      await page.locator("textarea").fill(s1);
      await page.locator('a[href="/words/round"]').last().click();
      await waitPath(page, "/words/round");
      await page.goBack();
      await page.locator("textarea").waitFor();
      await waitHydrated(page);
      assert((await page.locator("textarea").inputValue()) === s1, "输入后立刻切下一个词再返回，内容仍在");
      assert((await store()).stance === s1, "localStorage 里 stance 已是最新句子", JSON.stringify(await store()));
      await shot("bug03-saved");

      // 100ms：输入后立刻返回到场景
      await sentenceCase(
        page,
        "/words/ring",
        "The ring is old.",
        async (p) => {
          await p.locator('a[href="/scenes/boxing-gym"]').first().click();
          await waitPath(p, "/scenes/boxing-gym");
        },
        100,
        assert,
        "输入后 100ms 返回场景"
      );

      // 300ms + 刷新
      await sentenceCase(
        page,
        "/words/guard",
        "I keep my guard up.",
        async (p) => {
          await p.reload({ waitUntil: "domcontentloaded" });
          await waitHydrated(p);
        },
        300,
        assert,
        "输入后 300ms 刷新"
      );

      // 700ms + 刷新
      await sentenceCase(
        page,
        "/words/corner",
        "Back to the corner.",
        async (p) => {
          await p.reload({ waitUntil: "domcontentloaded" });
          await waitHydrated(p);
        },
        700,
        assert,
        "输入后 700ms 刷新"
      );

      // 两个不同单词各写各的，不串写（stance → round 用页面里的「下一个」，再直达 stance）
      await gotoReady(page, `${BASE}/words/stance`);
      await page.locator("textarea").fill("Stance one.");
      await page.locator('a[href="/words/round"]').last().click();
      await waitPath(page, "/words/round");
      await page.locator("textarea").waitFor();
      await page.locator("textarea").fill("Round two.");
      await gotoReady(page, `${BASE}/words/stance`);
      const all = await store();
      assert(all.stance === "Stance one.", "stance 没有被 round 的句子覆盖", String(all.stance));
      assert(all.round === "Round two.", "round 保存了自己的句子", String(all.round));
      assert((await page.locator("textarea").inputValue()) === "Stance one.", "切回 stance 显示自己的句子");

      // 主动清空后刷新
      await page.locator("textarea").fill("");
      await page.reload({ waitUntil: "domcontentloaded" });
      await waitHydrated(page);
      assert((await page.locator("textarea").inputValue()) === "", "主动清空后刷新仍为空");
      assert((await store()).stance === "", "清空也真的写进了本机", JSON.stringify((await store()).stance));

      // 兼容已有记录
      await page.evaluate(() => localStorage.setItem("sn.words.sentences", JSON.stringify({ wrap: "I need to wrap my hands." })));
      await gotoReady(page, `${BASE}/words/wrap`);
      await page.locator("textarea").waitFor();
      assert((await page.locator("textarea").inputValue()) === "I need to wrap my hands.", "旧造句记录兼容保留");

      // 中文输入（含英文单词）不异常，内容照样落盘
      await page.locator("textarea").fill("");
      await page.locator("textarea").click();
      await page.keyboard.type("我用 stance 造句");
      await page.waitForTimeout(200);
      assert((await page.locator("textarea").inputValue()) === "我用 stance 造句", "键入内容正确显示");
      assert((await store()).wrap === "我用 stance 造句", "键入内容已落盘", String((await store()).wrap));

      // 保存失败要给真话，不能显示虚假的已保存
      await page.addInitScript(() => {
        const orig = Storage.prototype.setItem;
        Storage.prototype.setItem = function (k, v) {
          if (window.__failSave && k === "sn.words.sentences") throw new Error("quota exceeded");
          return orig.call(this, k, v);
        };
      });
      await gotoReady(page, `${BASE}/words/strike`);
      await page.locator("textarea").waitFor();
      await page.evaluate(() => {
        window.__failSave = true;
      });
      await page.locator("textarea").fill("This should fail to save.");
      await page.waitForTimeout(150);
      assert((await page.locator("text=保存失败").count()) >= 1, "写失败时显示保存失败");
      assert((await page.locator("text=已保存").count()) === 0, "写失败时绝不显示已保存");
      await shot("bug03-save-error");
    }
  );
}

/* ---------------- 视口矩阵 ---------------- */
async function viewports(browser) {
  for (const vp of [
    { width: 375, height: 812 },
    { width: 390, height: 844 },
    { width: 768, height: 1024 },
    { width: 1440, height: 900 },
  ]) {
    await scenario(
      browser,
      { id: `viewport-${vp.width}`, name: `视口 ${vp.width}×${vp.height} 听音寻找无泄题`, viewport: vp },
      async ({ page, assert, shot }) => {
        await openScene(page);
        await enterFind(page);
        const body = await page.evaluate(() => document.body.innerText);
        assert(!LEMMAS.some((w) => new RegExp(`\\b${w}\\b`, "i").test(body)), "答题页正文无单词");
        assert((await page.locator("text=12 个词，12 个入口").count()) === 0, "底部索引收起");
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
        assert(overflow <= 1, "没有横向溢出", `overflow=${overflow}px`);
        await shot(`viewport-${vp.width}-top`);
        await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
        await page.waitForTimeout(250);
        const bottomBody = await page.evaluate(() => document.body.innerText);
        assert(!LEMMAS.some((w) => new RegExp(`\\b${w}\\b`, "i").test(bottomBody)), "滚到底部也没有答案");
        await shot(`viewport-${vp.width}-bottom`);
      }
    );
  }
}

/* ---------------- 入口 ---------------- */
(async () => {
  await fs.mkdir(SHOTS, { recursive: true });
  const browser = await chromium.launch();
  try {
    await bug01(browser);
    await bug02(browser);
    await bug02Touch(browser);
    await bug03(browser);
    await viewports(browser);
  } finally {
    await browser.close();
  }
  const summary = {
    tag: RUN_TAG,
    base: BASE,
    at: new Date().toISOString(),
    pass: results.filter((r) => r.status === "PASS").length,
    fail: results.filter((r) => r.status === "FAIL").length,
    results,
  };
  await fs.writeFile(path.join(OUT, `_results-${RUN_TAG}.json`), JSON.stringify(summary, null, 2));
  console.log(`\n=== ${RUN_TAG}: ${summary.pass} passed / ${summary.fail} failed ===`);
  if (summary.fail) process.exitCode = 1;
})();
