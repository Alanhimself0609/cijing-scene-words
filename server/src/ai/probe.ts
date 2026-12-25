import { chatRequest, probeImageGeneration } from "./live.js";
import type { CapabilityConfig, CapabilityKey } from "./runtime.js";

/**
 * 真实连接测试：走和正式生成完全同一套请求代码。
 * 结果只返回中文诊断，不回显密钥；生图必须先由用户确认才会真发请求。
 */

/** 1×1 透明 PNG，用来验证多模态接口能收图 */
const TINY_PNG =
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==";

export type ProbeResult =
  | { status: "passed"; message: string; sample: string | null }
  | { status: "need_confirm"; message: string };

export async function probeCapability(
  capability: CapabilityKey,
  cfg: CapabilityConfig,
  confirmImageCharge: boolean,
): Promise<ProbeResult> {
  if (capability === "text") {
    const sample = await chatRequest(
      cfg,
      [{ role: "user", content: "只回复两个字：可用" }],
      "文本模型连通测试",
      { maxTokens: 8 },
    );
    return { status: "passed", message: `文本模型连通（${cfg.model}）`, sample: sample.trim().slice(0, 40) };
  }

  if (capability === "vision") {
    const sample = await chatRequest(
      cfg,
      [
        {
          role: "user",
          content: [
            { type: "image_url", image_url: { url: `data:image/png;base64,${TINY_PNG}` } },
            { type: "text", text: "这张图里有几个像素？只回复数字。" },
          ],
        },
      ],
      "视觉模型连通测试",
      { maxTokens: 8 },
    );
    return { status: "passed", message: `视觉模型连通（${cfg.model}）`, sample: sample.trim().slice(0, 40) };
  }

  if (!confirmImageCharge) {
    return {
      status: "need_confirm",
      message: "配置格式已检查通过。生成 1 张最小测试图会向服务商真实计费，确认后才会发请求。",
    };
  }
  await probeImageGeneration(cfg);
  return { status: "passed", message: `图片生成权限正常（${cfg.model}），已产生 1 张最小测试图`, sample: null };
}
