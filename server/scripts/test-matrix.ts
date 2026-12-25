/**
 * 150 组（30 场景 × 5 考试）推荐回归，结果写 preview/wordbank-fix/matrix.csv。
 * 只用公开接口，不写库、不改数据。
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const OUT = join(ROOT, "preview", "wordbank-fix");
const BASE = process.env.WORDBANK_BASE ?? "http://127.0.0.1:4000";
const EXAMS = ["cet4", "cet6", "kaoyan", "ielts", "everyday"];

type Row = {
  scene: string;
  sceneName: string;
  exam: string;
  requested: number;
  returned: number;
  unique: number;
  sceneMatch: number;
  examTagged: number;
  glossOk: number;
  structureOk: boolean;
  status: number;
  ms: number;
};

async function main() {
  const scenesRes = await fetch(`${BASE}/api/v1/scenes`);
  const scenes = ((await scenesRes.json()) as any).data.items as { slug: string; nameZh: string }[];
  const rows: Row[] = [];

  for (const scene of scenes) {
    for (const exam of EXAMS) {
      const t0 = Date.now();
      let status = 0;
      let items: any[] = [];
      try {
        const res = await fetch(`${BASE}/api/v1/words/recommend`, {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ scene: scene.slug, exams: [exam], limit: 12, log: false }),
        });
        status = res.status;
        const body = (await res.json()) as any;
        items = body?.data?.items ?? [];
      } catch {
        status = 0;
      }
      rows.push({
        scene: scene.slug,
        sceneName: scene.nameZh,
        exam,
        requested: 12,
        returned: items.length,
        unique: new Set(items.map((i) => i.id)).size,
        sceneMatch: items.filter((i) => i.sceneMatch?.slug === scene.slug).length,
        examTagged: items.filter((i) => i.examTags?.some((t: any) => t.slug === exam)).length,
        glossOk: items.filter((i) => Boolean(i.sceneGloss?.glossZh)).length,
        structureOk: items.every(
          (i) => typeof i.id === "string" && typeof i.lemma === "string" && i.sceneMatch && i.sceneGloss && Array.isArray(i.examTags),
        ),
        status,
        ms: Date.now() - t0,
      });
    }
  }

  const header = [
    "scene",
    "scene_name",
    "exam",
    "requested",
    "returned",
    "unique",
    "scene_matched",
    "exam_tagged",
    "scene_gloss_ok",
    "structure_ok",
    "http_status",
    "duration_ms",
  ].join(",");
  const body = rows
    .map((r) =>
      [
        r.scene,
        r.sceneName,
        r.exam,
        r.requested,
        r.returned,
        r.unique,
        r.sceneMatch,
        r.examTagged,
        r.glossOk,
        r.structureOk ? "true" : "false",
        r.status,
        r.ms,
      ].join(","),
    )
    .join("\n");

  mkdirSync(OUT, { recursive: true });
  writeFileSync(join(OUT, "matrix.csv"), `${header}\n${body}\n`, "utf8");

  const pass = rows.filter(
    (r) => r.status === 200 && r.returned === 12 && r.unique === 12 && r.sceneMatch === 12 && r.structureOk,
  );
  const short = rows.filter((r) => r.returned !== 12);
  const noGloss = rows.filter((r) => r.glossOk < 12);
  console.log(`[matrix] 共 ${rows.length} 组，全项通过 ${pass.length} 组`);
  console.log(`[matrix] 返回不足 12 个 ${short.length} 组${short.length ? "：" + short.map((r) => `${r.scene}/${r.exam}=${r.returned}`).join(", ") : ""}`);
  console.log(`[matrix] 场景释义缺失 ${noGloss.length} 组（每组合计缺口 ${noGloss.reduce((s, r) => s + (12 - r.glossOk), 0)} 词）`);
  console.log(`[matrix] 写入 preview/wordbank-fix/matrix.csv`);
}

void main().catch((err) => {
  console.error("[matrix] 失败", err);
  process.exit(1);
});
