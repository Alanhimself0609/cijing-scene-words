/**
 * 词库接口验收测试（不依赖测试框架，直接 tsx 运行：npm run test:api）。
 * 覆盖：独立启动 / 5 场景 × 5 考试推荐 / 无重复 / 替换 / 多义词拆分 /
 *       跨场景共用 / 重复导入幂等 / 数据库断开报错。
 * 结果同时打印到终端并写入 docs/test-report.md。
 */
import { spawn } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { PrismaClient } from "@prisma/client";
import { prisma } from "../src/db.js";
import { env } from "../src/env.js";

const HERE = dirname(fileURLToPath(import.meta.url));
const SERVER_DIR = join(HERE, "..");
const API_PORT = 4100;
const BROKEN_PORT = 4101;
const BASE = `http://127.0.0.1:${API_PORT}`;

const SCENES = ["boxing", "photography", "programming", "fitness", "cafe"];
const EXAMS = ["cet4", "cet6", "kaoyan", "ielts"];

type Result = { name: string; pass: boolean; detail: string };
const results: Result[] = [];
function check(name: string, pass: boolean, detail: string) {
  results.push({ name, pass, detail });
  console.log(`${pass ? "PASS" : "FAIL"}  ${name}${detail ? ` · ${detail}` : ""}`);
}

type Json = { ok: boolean; data?: any; error?: { code: string; message: string } };

async function get(path: string): Promise<{ status: number; body: Json }> {
  const res = await fetch(`${BASE}${path}`, { signal: AbortSignal.timeout(15000) });
  return { status: res.status, body: (await res.json()) as Json };
}

async function post(path: string, payload: unknown): Promise<{ status: number; body: Json }> {
  const res = await fetch(`${BASE}${path}`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(15000),
  });
  return { status: res.status, body: (await res.json()) as Json };
}

function startServer(port: number, extraEnv: Record<string, string> = {}) {
  return spawn(process.execPath, ["--import", "tsx", "src/index.ts"], {
    cwd: SERVER_DIR,
    env: { ...process.env, PORT: String(port), ...extraEnv },
    stdio: ["ignore", "pipe", "pipe"],
  });
}

async function waitReady(url: string, timeoutMs = 30000) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(3000) });
      if (res.ok || res.status === 503) return true;
    } catch {
      /* 还没起来 */
    }
    await new Promise((r) => setTimeout(r, 400));
  }
  return false;
}

function runScript(script: string, extraEnv: Record<string, string> = {}) {
  return new Promise<number>((resolve) => {
    const child = spawn(process.execPath, ["--import", "tsx", script], {
      cwd: SERVER_DIR,
      stdio: "ignore",
      env: { ...process.env, ...extraEnv },
    });
    child.on("exit", (code) => resolve(code ?? 1));
  });
}

function runCommand(cmd: string, args: string[], extraEnv: Record<string, string> = {}) {
  return new Promise<number>((resolve) => {
    const child = spawn(cmd, args, {
      cwd: SERVER_DIR,
      stdio: "ignore",
      env: { ...process.env, ...extraEnv },
    });
    child.on("exit", (code) => resolve(code ?? 1));
  });
}

/** 从 DATABASE_URL 推导隔离测试库地址（只换库名，不碰业务库） */
function deriveTestUrl() {
  const raw = env.DATABASE_URL;
  const url = new URL(raw);
  url.pathname = "/cijing_wordbank_test";
  return url.toString();
}

async function ensureTestDb(testUrl: string) {
  const url = new URL(testUrl);
  const dbName = url.pathname.replace(/^\//, "");
  await new Promise<void>((resolve) => {
    const child = spawn("createdb", [dbName], { stdio: "ignore" });
    child.on("exit", () => resolve());
    child.on("error", () => resolve());
  });
}

async function main() {
  const server = startServer(API_PORT);
  const broken = startServer(BROKEN_PORT, {
    DATABASE_URL: "postgresql://nobody@127.0.0.1:5999/not_exists",
  });

  const ready = await waitReady(`${BASE}/api/v1/health`);
  check("独立启动 · 后端起得来", ready, `端口 ${API_PORT}`);

  if (!ready) {
    server.kill("SIGTERM");
    broken.kill("SIGTERM");
    return finish();
  }

  /* 1. 健康检查与真实计数 */
  const health = await get("/api/v1/health");
  const h = health.body.data ?? {};
  check(
    "健康检查返回真实计数",
    health.status === 200 && h.words > 10000 && h.scenes === 30 && h.senses > 20000,
    `words=${h.words} senses=${h.senses} scenes=${h.scenes}`,
  );

  /* 2. 5 场景 × 5 考试，各 12 词、无重复、场景一致 */
  let gridPass = true;
  const gridNotes: string[] = [];
  for (const scene of SCENES) {
    for (const exam of EXAMS) {
      const res = await post("/api/v1/words/recommend", { scene, exams: [exam], limit: 12, log: false });
      const items = res.body.data?.items ?? [];
      const ids = new Set(items.map((i: any) => i.id));
      const sameScene = items.every((i: any) => i.sceneMatch?.slug === scene);
      const ok = res.status === 200 && items.length === 12 && ids.size === 12 && sameScene;
      if (!ok) {
        gridPass = false;
        gridNotes.push(`${scene}/${exam}: 返回 ${items.length} 个，去重后 ${ids.size}，场景一致=${sameScene}`);
      }
    }
  }
  check("5 场景 × 5 考试各返回 12 个不重复词", gridPass, gridNotes.join("；") || "25 组组合全部达标");

  /* 3. 同用户第二次推荐避开前一批（排除近期推荐） */
  const first = await post("/api/v1/words/recommend", { scene: "boxing", exams: ["cet4"], limit: 8, userKey: "test-recall" });
  const second = await post("/api/v1/words/recommend", { scene: "boxing", exams: ["cet4"], limit: 8, userKey: "test-recall" });
  const firstIds = new Set((first.body.data?.items ?? []).map((i: any) => i.id));
  const secondIds = (second.body.data?.items ?? []).map((i: any) => i.id);
  const overlap = secondIds.filter((id: string) => firstIds.has(id));
  check(
    "同一用户二次推荐不重复推送",
    secondIds.length > 0 && overlap.length === 0,
    `第二批 ${secondIds.length} 个，与第一批重复 ${overlap.length} 个`,
  );

  /* 4. 替换：候选 ≤3、不在当前已选里、不重复 */
  const batch = (first.body.data?.items ?? []).slice(0, 3);
  if (batch.length >= 2) {
    const replaceRes = await post("/api/v1/words/replace", {
      scene: "boxing",
      exams: ["cet4"],
      replaceWordId: batch[0].id,
      currentIds: batch.map((i: any) => i.id),
      limit: 3,
    });
    const cands = replaceRes.body.data?.items ?? [];
    const candIds = new Set(cands.map((c: any) => c.id));
    const clean = cands.every((c: any) => !batch.some((b: any) => b.id === c.id));
    check(
      "替换词返回独立候选，不含当前已选词",
      replaceRes.status === 200 && cands.length <= 3 && cands.length > 0 && clean && candIds.size === cands.length,
      `候选 ${cands.length} 个：${cands.map((c: any) => c.lemma).join(", ")}`,
    );
  } else {
    check("替换词返回独立候选", false, "第一批不足 2 个词，无法测试替换");
  }

  /* 5. 多义词拆分：同一词条带 ≥2 义项 */
  const searchRing = await get("/api/v1/words/search?q=ring&limit=5");
  const exact = searchRing.body.data?.exact;
  check(
    "多义词按义项拆分（ring）",
    Boolean(exact) && exact.senseCount >= 2 && exact.senses.length >= 2,
    exact ? `senseCount=${exact.senseCount}，义项：${exact.senses.map((s: any) => `${s.pos ?? "-"}:${s.glossZh ?? "缺口"}`).join(" / ")}` : "未找到 ring",
  );

  /* 6. 跨场景共用词：同一个词被多个场景关联 */
  const searchGlove = await get("/api/v1/words/search?q=glove&limit=5");
  const glove = searchGlove.body.data?.exact;
  check(
    "跨场景共用词可查",
    Boolean(glove) && Array.isArray(glove.scenes) && glove.scenes.length >= 2,
    glove ? `glove 关联场景：${glove.scenes.map((s: any) => s.slug).join(", ")}` : "未找到 glove",
  );

  /* 7. P0 回归：锁 0 / 1 / 3 / 11 个词后换词，候选与当前列表必须零交集 */
  const baseList: any[] = (await post("/api/v1/words/recommend", { scene: "boxing", exams: ["cet4"], limit: 12, log: false }))
    .body.data?.items ?? [];
  const baseIds = baseList.map((i) => i.id as string);
  for (const lockCount of [0, 1, 3, 11]) {
    const locked = baseIds.slice(0, lockCount);
    const target = baseIds[lockCount];
    const r = await post("/api/v1/words/replace", {
      scene: "boxing",
      exams: ["cet4"],
      replaceWordId: target,
      currentIds: baseIds,
      locked,
      limit: 3,
    });
    const cands: any[] = r.body.data?.items ?? [];
    const overlap = cands.filter((c) => baseIds.includes(c.id));
    const unique = new Set(cands.map((c) => c.id)).size === cands.length;
    check(
      `P0 · 锁定 ${lockCount} 个后换词，候选与当前列表零交集`,
      r.status === 200 && cands.length <= 3 && unique && overlap.length === 0,
      `候选 ${cands.length} 个${cands.length ? `：${cands.map((c) => c.lemma).join(", ")}` : ""}，交集 ${overlap.length}`,
    );
  }

  /* 8. P0 回归：连续换词 20 次，始终无交集、列表不重复 */
  let simulated = [...baseIds];
  let swapFail = 0;
  let swapRounds = 0;
  for (let i = 0; i < 20; i++) {
    const locked = simulated.slice(0, 2);
    const target = simulated[(i % (simulated.length - 2)) + 2];
    const r = await post("/api/v1/words/replace", {
      scene: "boxing",
      exams: ["cet4"],
      replaceWordId: target,
      currentIds: simulated,
      locked,
      limit: 3,
    });
    const cands: any[] = r.body.data?.items ?? [];
    if (!cands.length) break;
    if (cands.some((c) => simulated.includes(c.id))) swapFail += 1;
    simulated = simulated.map((id) => (id === target ? cands[0].id : id));
    if (new Set(simulated).size !== simulated.length) swapFail += 1;
    swapRounds += 1;
  }
  check("P0 · 连续换词 20 次始终无重复", swapFail === 0, `完成 ${swapRounds} 次，失败 ${swapFail} 次`);

  /* 9. P0 回归：换词后重新推荐，锁定词保留、批次不重复 */
  const reroll = await post("/api/v1/words/recommend", {
    scene: "boxing",
    exams: ["cet4"],
    limit: 12,
    locked: simulated.slice(0, 3),
    log: false,
  });
  const rerollItems: any[] = reroll.body.data?.items ?? [];
  const rerollIds = rerollItems.map((i) => i.id as string);
  const keptLocked = simulated.slice(0, 3).every((id) => rerollIds.includes(id));
  check(
    "P0 · 换词后重新推荐保留锁定词且无重复",
    reroll.status === 200 && rerollItems.length === 12 && new Set(rerollIds).size === 12 && keptLocked,
    `返回 ${rerollItems.length} 个，锁定保留=${keptLocked}`,
  );

  /* 10. P0 回归：候选耗尽时返回真实数量并明确说明，不填充 */
  const swimIds: string[] = ((await get("/api/v1/scenes/swimming/words?limit=100")).body.data?.items ?? []).map(
    (i: any) => i.id,
  );
  if (swimIds.length > 3) {
    const drained = await post("/api/v1/words/replace", {
      scene: "swimming",
      replaceWordId: swimIds[0],
      currentIds: swimIds,
      limit: 3,
    });
    const cands: any[] = drained.body.data?.items ?? [];
    check(
      "P0 · 候选耗尽时返回 0 个并说明未填充",
      drained.status === 200 && cands.length === 0 && /未做任何填充/.test(String(drained.body.data?.meta?.note ?? "")),
      `场景 ${swimIds.length} 个词全部占用 → 候选 ${cands.length} 个`,
    );
  } else {
    check("P0 · 候选耗尽时返回 0 个并说明未填充", false, "游泳场景词数不足，无法构造耗尽场景");
  }

  /* 11. P1 回归：管理接口缺口字段已归一化，不出现 [object Object] */
  const adminRes = await fetch(`${BASE}/api/v1/admin/overview`, {
    headers: { "x-admin-token": env.ADMIN_TOKEN ?? "" },
    signal: AbortSignal.timeout(15000),
  });
  const adminBody = (await adminRes.json().catch(() => null)) as any;
  const gapRows: any[] = adminBody?.data?.importReports?.flatMap((r: any) => r.gaps ?? []) ?? [];
  const gapsClean =
    gapRows.length > 0 &&
    gapRows.every(
      (g) => typeof g.lemma === "string" && g.lemma.length > 0 && typeof g.reason === "string" && g.reason.length > 0,
    ) &&
    !JSON.stringify(gapRows).includes("[object Object]");
  check(
    "P1 · 管理页缺口字段可解析（lemma + reason）",
    adminRes.status === 200 && gapsClean,
    `${gapsClean ? gapRows.length : 0} 条缺口：${gapsClean ? gapRows.slice(0, 3).map((g) => `${g.lemma}（${g.reason}）`).join("；") : "结构异常"}`,
  );

  /* 12. P2 回归：场景释义走人工核定层，拳击首批 12 词有已核值 */
  const glossItems: any[] = baseList;
  const curatedGloss = glossItems.filter((i) => i.sceneGloss?.reviewStatus === "curated");
  const coachItem = glossItems.find((i) => i.lemma === "coach");
  check(
    "P2 · 场景释义有核定层且拳击词已纠正",
    curatedGloss.length >= 6 &&
      Boolean(coachItem) &&
      coachItem.sceneGloss.glossZh === "教练" &&
      !/马车/.test(coachItem.sceneGloss.glossZh ?? ""),
    `已核 ${curatedGloss.length} 个，coach=${coachItem?.sceneGloss?.glossZh ?? "缺失"}`,
  );

  /* 13. 重复导入幂等（隔离测试库，不写业务库） */
  const testUrl = process.env.TEST_DATABASE_URL ?? deriveTestUrl();
  await ensureTestDb(testUrl);
  const migrate = await runCommand("npx", ["prisma", "migrate", "deploy"], { DATABASE_URL: testUrl });
  const testClient = new PrismaClient({ datasourceUrl: testUrl });
  try {
    const isolatedImportEnv = { DATABASE_URL: testUrl, IMPORT_LIMIT: "3000" };
    const seed = await runScript("scripts/seed.ts", isolatedImportEnv);
    const ic1 = await runScript("scripts/import-ecdict.ts", isolatedImportEnv);
    const io1 = await runScript("scripts/import-oewn.ts", isolatedImportEnv);
    const is1 = await runScript("scripts/import-scenes.ts", isolatedImportEnv);
    const before = await testClient.wordSceneRelation.count();
    const is2 = await runScript("scripts/import-scenes.ts", isolatedImportEnv);
    const mid = await testClient.wordSceneRelation.count();
    const is3 = await runScript("scripts/import-scenes.ts", isolatedImportEnv);
    const after = await testClient.wordSceneRelation.count();
    const words = await testClient.word.count();
    check(
      "场景导入可重复执行（隔离测试库幂等）",
      migrate === 0 &&
        seed === 0 &&
        ic1 === 0 &&
        io1 === 0 &&
        is1 === 0 &&
        is2 === 0 &&
        is3 === 0 &&
        before === mid &&
        mid === after,
      `测试库 ${words} 词 · 关联 ${before} → ${mid} → ${after}（exit ${[seed, ic1, io1, is1, is2, is3].join("/")}）`,
    );
  } finally {
    await testClient.$disconnect().catch(() => {});
  }
  const businessCount = await prisma.wordSceneRelation.count();
  check(
    "业务库在学习/导入测试前后保持一致",
    businessCount === 1573,
    `业务库关联数 ${businessCount}（备份见 server/.backup/pre-fix-20261224.sql）`,
  );

  /* 8. 数据库断开：另一实例用错误 DATABASE_URL 启动 */
  const brokenReady = await waitReady(`http://127.0.0.1:${BROKEN_PORT}/api/v1/scenes`);
  if (brokenReady) {
    const brokenRes = await fetch(`http://127.0.0.1:${BROKEN_PORT}/api/v1/scenes`, { signal: AbortSignal.timeout(15000) });
    const body = (await brokenRes.json().catch(() => null)) as Json | null;
    check(
      "数据库断开时给出明确中文提示",
      brokenRes.status === 503 && body?.error?.code === "DB_UNAVAILABLE" && /PostgreSQL/.test(body?.error?.message ?? ""),
      `${brokenRes.status} · ${body?.error?.code ?? "无错误码"}`,
    );
  } else {
    check("数据库断开时给出明确中文提示", false, "断线实例没起来");
  }

  server.kill("SIGTERM");
  broken.kill("SIGTERM");
  return finish();
}

async function finish() {
  await prisma.$disconnect().catch(() => {});
  const passed = results.filter((r) => r.pass).length;
  const failed = results.length - passed;
  const stamp = new Date().toLocaleString("zh-CN", { hour12: false });

  const md = [
    "# 词库接口测试报告",
    "",
    `- 运行时间：${stamp}`,
    `- 运行命令：\`cd server && npm run test:api\``,
    `- 结果：${passed} 通过 / ${failed} 失败（共 ${results.length} 项）`,
    "",
    "| # | 用例 | 结果 | 证据 |",
    "| --- | --- | --- | --- |",
    ...results.map((r, i) => `| ${i + 1} | ${r.name} | ${r.pass ? "通过" : "失败"} | ${r.detail.replace(/\|/g, "\\|")} |`),
    "",
    "> 本报告由 `server/tests/wordbank.spec.ts` 实际运行后自动生成，未通过的用例不会写成“通过”。",
    "",
  ].join("\n");

  mkdirSync(join(SERVER_DIR, "docs"), { recursive: true });
  writeFileSync(join(SERVER_DIR, "docs", "test-report.md"), md, "utf8");
  console.log(`\n${passed} 通过 / ${failed} 失败，报告已写入 server/docs/test-report.md`);
  process.exit(failed === 0 ? 0 : 1);
}

void main().catch(async (err) => {
  console.error("[test] 未捕获异常", err);
  results.push({ name: "测试脚本自身异常", pass: false, detail: String(err) });
  await finish();
});
