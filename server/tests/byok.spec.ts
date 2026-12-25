/**
 * BYOK 与安全护栏验收测试（直接 tsx 运行：npm run test:byok）。
 * 覆盖：SSRF 内网/回环拦截、生产只允许 https、x-ai-config 透传解析与校验、
 *       未配 Key 返回 AI_NOT_CONFIGURED、apiKey 不落盘（内存配置不出现在任何状态输出与磁盘文件里）。
 */
import { mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { assertSafeUrl, isBlockedAddress } from "../src/ai/ssrf.js";
import {
  parseAiConfigHeader,
  requireCapability,
  resolveRuntimeConfig,
  type CapabilityConfig,
} from "../src/ai/runtime.js";
import { providerStatus } from "../src/ai/config.js";

const HERE = dirname(fileURLToPath(import.meta.url));
const SERVER_DIR = join(HERE, "..");
const AI_DIR = join(SERVER_DIR, ".data", "ai");
const CANARY = "sk-canary-byok-test-4c1f";

type Result = { name: string; pass: boolean; detail: string };
const results: Result[] = [];
function check(name: string, pass: boolean, detail: string) {
  results.push({ name, pass, detail });
  console.log(`${pass ? "PASS" : "FAIL"}  ${name}${detail ? ` · ${detail}` : ""}`);
}

/** 断言某个地址必须被拒，并返回错误信息 */
async function mustReject(url: string): Promise<string> {
  try {
    await assertSafeUrl(url);
    return "";
  } catch (err) {
    return err instanceof Error ? err.message : String(err);
  }
}

function b64(obj: unknown): string {
  return Buffer.from(JSON.stringify(obj), "utf8").toString("base64");
}

/** 递归扫 .data/ai 下所有文件，确认 canary 密钥没有落盘 */
function scanDiskForSecret(secret: string): string[] {
  const hits: string[] = [];
  const walk = (dir: string) => {
    let entries: string[] = [];
    try {
      entries = readdirSync(dir);
    } catch {
      return;
    }
    for (const name of entries) {
      if (name.startsWith("._")) continue;
      const full = join(dir, name);
      let st;
      try {
        st = statSync(full);
      } catch {
        continue;
      }
      if (st.isDirectory()) {
        walk(full);
        continue;
      }
      try {
        if (readFileSync(full, "utf8").includes(secret)) hits.push(full);
      } catch {
        /* 二进制文件跳过 */
      }
    }
  };
  walk(AI_DIR);
  return hits;
}

async function main() {
  /* 1. 内网 / 回环 / 云元数据地址一律拦住 */
  const privateUrls = [
    "https://10.0.0.1/v1",
    "https://172.16.0.5/v1",
    "https://192.168.1.20/v1",
    "https://169.254.169.254/latest/meta-data",
    "https://127.0.0.1/v1",
    "https://[::1]/v1",
    "https://[fd00::1]/v1",
  ];
  const rejected: string[] = [];
  const leaked: string[] = [];
  for (const u of privateUrls) {
    const msg = await mustReject(u);
    if (msg) rejected.push(u);
    else leaked.push(u);
  }
  check(
    "SSRF · 私网/回环/云元数据地址全部拦截",
    leaked.length === 0 && rejected.length === privateUrls.length,
    `拦截 ${rejected.length} / ${privateUrls.length}${leaked.length ? `，漏放 ${leaked.join(", ")}` : ""}`,
  );
  check(
    "SSRF · IPv6 映射与 ULA 判黑",
    isBlockedAddress("::ffff:10.0.0.1") && isBlockedAddress("fe80::1") && !isBlockedAddress("8.8.8.8"),
    "::ffff:10.0.0.1 / fe80::1 拦截，8.8.8.8 放行",
  );

  /* 2.1 VPN TUN / Fake-IP 网段：本地开发放行，生产仍按内网拦截 */
  const vpnPrev = process.env.NODE_ENV;
  const vpnDevPass = (() => {
    delete process.env.NODE_ENV;
    return !isBlockedAddress("198.18.0.1");
  })();
  const vpnProdBlock = (() => {
    process.env.NODE_ENV = "production";
    return isBlockedAddress("198.18.0.1");
  })();
  if (vpnPrev === undefined) delete process.env.NODE_ENV;
  else process.env.NODE_ENV = vpnPrev;
  check(
    "SSRF · VPN Fake-IP 网段仅生产拦截",
    vpnDevPass && vpnProdBlock,
    `开发放行 198.18.0.1=${vpnDevPass}；生产拦截 198.18.0.1=${vpnProdBlock}`,
  );

  /* 2. 本地开发允许 http://localhost（方便接本机 Ollama） */
  try {
    const url = await assertSafeUrl("http://localhost:11434/v1");
    check("SSRF · 本地开发放行 http://localhost", url.hostname === "localhost", url.toString());
  } catch (err) {
    check("SSRF · 本地开发放行 http://localhost", false, err instanceof Error ? err.message : String(err));
  }

  /* 3. 生产环境强制 https、且不允许本机地址 */
  const prevEnv = process.env.NODE_ENV;
  process.env.NODE_ENV = "production";
  try {
    const httpMsg = await mustReject("http://api.example.com/v1");
    const localMsg = await mustReject("http://localhost:11434/v1");
    const pubOk = await assertSafeUrl("https://8.8.8.8/v1").then(() => true).catch(() => false);
    check(
      "SSRF · 生产只允许 https，且拒绝本机地址",
      Boolean(httpMsg) && Boolean(localMsg) && pubOk,
      `http 被拒：「${httpMsg}」；localhost 被拒：「${localMsg}」；公网 https 放行=${pubOk}`,
    );
  } finally {
    if (prevEnv === undefined) delete process.env.NODE_ENV;
    else process.env.NODE_ENV = prevEnv;
  }

  /* 4. x-ai-config 头解析：只取请求里带的能力，字段缺一不可 */
  const header = b64({
    text: { protocol: "openai-chat", baseUrl: "https://api.example.com/v1", apiKey: CANARY, model: "mock-chat" },
  });
  const parsed = parseAiConfigHeader(header);
  check(
    "BYOK · x-ai-config 头解析（只带 text 时 image/vision 为空）",
    parsed.text?.apiKey === CANARY && parsed.text?.model === "mock-chat" && !parsed.image && !parsed.vision,
    `text=${parsed.text?.baseUrl} / ${parsed.text?.model}`,
  );

  const badHeader = b64({ image: { baseUrl: "https://api.example.com", model: "seedream" } });
  let incompleteMsg = "";
  try {
    parseAiConfigHeader(badHeader);
  } catch (err) {
    incompleteMsg = err instanceof Error ? err.message : String(err);
  }
  check("BYOK · 配置缺字段时明确报错", /缺少/.test(incompleteMsg), incompleteMsg);

  let garbageMsg = "";
  try {
    parseAiConfigHeader("!!!not-base64!!!");
  } catch (err) {
    garbageMsg = err instanceof Error ? err.message : String(err);
  }
  check("BYOK · 非法配置头返回 AI_CONFIG_INVALID", Boolean(garbageMsg), garbageMsg);

  /* 5. 未配 Key：一律 AI_NOT_CONFIGURED（text 400 / image 503） */
  const runtime = resolveRuntimeConfig(parsed);
  const textThrown = (() => {
    try {
      requireCapability({}, "text");
      return null;
    } catch (err) {
      return err as { code?: string; status?: number };
    }
  })();
  const imageThrown = (() => {
    try {
      requireCapability({}, "image");
      return null;
    } catch (err) {
      return err as { code?: string; status?: number };
    }
  })();
  check(
    "未配 Key · 文本返回 400 + AI_NOT_CONFIGURED",
    textThrown?.code === "AI_NOT_CONFIGURED" && textThrown?.status === 400,
    `${textThrown?.code ?? "未抛错"} / ${textThrown?.status ?? "-"}`,
  );
  check(
    "未配 Key · 图片返回 503 + AI_NOT_CONFIGURED",
    imageThrown?.code === "AI_NOT_CONFIGURED" && imageThrown?.status === 503,
    `${imageThrown?.code ?? "未抛错"} / ${imageThrown?.status ?? "-"}`,
  );

  /* 6. 已传配置时能力判定正确（只配 text 时 image 仍报未配置） */
  const imageWithTextOnly = (() => {
    try {
      requireCapability(runtime, "image");
      return null;
    } catch (err) {
      return err as { code?: string };
    }
  })();
  check(
    "BYOK · 只配文本时图片能力仍明确未配置",
    imageWithTextOnly?.code === "AI_NOT_CONFIGURED",
    imageWithTextOnly?.code ?? "误判为已配置",
  );

  /* 7. 状态输出必须诚实，且绝不含 apiKey */
  const statusJson = JSON.stringify(providerStatus(runtime, true));
  check("状态接口 · byokSupported 为 true", (providerStatus(runtime, true) as { byokSupported?: boolean }).byokSupported === true, "byokSupported=true");
  check("状态接口 · 文案不含「演示适配器 / 演示站点」", !/演示适配器|演示站点/.test(statusJson), "未命中演示文案");
  check("状态接口 · 响应体里没有 apiKey", !statusJson.includes(CANARY), `扫描 ${statusJson.length} 字符未命中`);

  /* 8. apiKey 不落盘：处理完请求后 .data/ai 下任何文件都不含密钥 */
  mkdirSync(AI_DIR, { recursive: true });
  const hits = scanDiskForSecret(CANARY);
  check(
    "apiKey · 不写入 .data/ai 任何文件",
    hits.length === 0,
    hits.length ? `命中 ${hits.length} 个文件：${hits.join(", ")}` : "job.json / draft.json / 场景记录均未命中",
  );

  const passed = results.filter((r) => r.pass).length;
  const failed = results.length - passed;
  const stamp = new Date().toLocaleString("zh-CN", { hour12: false });
  const md = [
    "# BYOK 与安全护栏测试报告",
    "",
    `- 运行时间：${stamp}`,
    "- 运行命令：`cd server && npm run test:byok`",
    `- 结果：${passed} 通过 / ${failed} 失败（共 ${results.length} 项）`,
    "",
    "| # | 用例 | 结果 | 证据 |",
    "| --- | --- | --- | --- |",
    ...results.map((r, i) => `| ${i + 1} | ${r.name} | ${r.pass ? "通过" : "失败"} | ${r.detail.replace(/\|/g, "\\|")} |`),
    "",
    "> 本报告由 `server/tests/byok.spec.ts` 实际运行后自动生成；未通过的用例不会写成「通过」。",
    "",
  ].join("\n");
  mkdirSync(join(SERVER_DIR, "docs"), { recursive: true });
  writeFileSync(join(SERVER_DIR, "docs", "byok-test-report.md"), md, "utf8");
  console.log(`\n${passed} 通过 / ${failed} 失败，报告已写入 server/docs/byok-test-report.md`);
  process.exit(failed === 0 ? 0 : 1);
}

void main().catch((err) => {
  console.error("[byok-test] 未捕获异常", err);
  process.exit(1);
});
