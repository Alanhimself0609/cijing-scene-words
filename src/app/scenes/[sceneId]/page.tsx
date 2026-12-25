"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { AlertTriangle, ArrowLeft, Loader2 } from "lucide-react";
import Link from "next/link";
import { SceneView } from "@/components/scene-view";
import { SceneUnavailable } from "@/components/scene-unavailable";
import { aiSceneToEntry } from "@/data/scene-catalog";
import type { Word } from "@/data/scene";
import { SceneAiError, assetUrl, getAiScene, type AiScene } from "@/lib/scene-ai-api";
import { getLocalScene, saveLocalScene, sceneImages, type LocalScene } from "@/lib/local-scene-db";

/** AI 场景 → 学习页词表：字段一一映射，不补造任何义项/例句 */
function mapAiWords(ai: AiScene): Word[] {
  return ai.words.map((w) => ({
    id: w.wordId,
    index: w.index,
    lemma: w.lemma,
    pos: w.pos,
    ipa: w.phoneticUk ?? w.phoneticUs ?? "",
    ipaUS: w.phoneticUs ?? "",
    tags: w.examTags ?? [],
    life: { zh: w.life.zh, en: w.life.en ?? "", example: w.exampleLife ?? "", exampleZh: "" },
    exam: { zh: w.exam?.zh ?? "", en: w.exam?.en ?? "", example: w.exampleExam ?? "", exampleZh: "" },
    bridge: w.bridge ?? "",
    collocations: w.collocations ?? [],
    hotspot: w.hotspot,
    imageHint: w.imageHint,
    scene: "panorama",
  }));
}

type LoadState = {
  status: "loading" | "ready" | "missing";
  ai: AiScene | null;
  local: LocalScene | null;
  error: string | null;
};

export default function ScenePage() {
  const params = useParams<{ sceneId: string }>();
  const [state, setState] = useState<LoadState>({ status: "loading", ai: null, local: null, error: null });

  useEffect(() => {
    let alive = true;
    setState({ status: "loading", ai: null, local: null, error: null });
    (async () => {
      const local = await getLocalScene(params.sceneId);
      let ai: AiScene | null = null;
      let error: string | null = null;
      try {
        ai = await getAiScene(params.sceneId);
      } catch (err) {
        error = err instanceof SceneAiError ? err.message : "读取场景失败，请稍后再试";
      }
      if (!alive) return;
      if (ai) {
        // 打开成功就顺手备份到浏览器：服务端重启、/tmp 被清空后依然能打开
        setState({ status: "ready", ai, local, error: null });
        if (!local) void saveLocalScene(ai).catch(() => {});
        return;
      }
      if (local) {
        setState({ status: "ready", ai: local.scene, local, error: null });
        return;
      }
      setState({ status: "missing", ai: null, local: null, error });
    })();
    return () => {
      alive = false;
    };
  }, [params.sceneId]);

  if (state.status === "loading") {
    return (
      <div className="container-page pt-8">
        <p className="inline-flex items-center gap-2 text-[13px] text-ink-2">
          <Loader2 size={14} className="animate-spin" strokeWidth={1.7} />
          正在读取这个场景…
        </p>
      </div>
    );
  }

  if (state.status === "missing" || !state.ai) {
    return (
      <div className="container-page page-enter pt-3 md:pt-9">
        <Link
          href="/library"
          className="inline-flex h-8 items-center gap-1 rounded-[8px] pr-2 text-[12.5px] text-ink-2 transition-colors hover:text-ink"
        >
          <ArrowLeft size={15} strokeWidth={1.7} /> 场景馆
        </Link>
        <div className="mt-4 rounded-[8px] border border-line bg-card p-6 md:p-9">
          <div className="flex items-start gap-3">
            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px] border border-line bg-paper text-ink-3">
              <AlertTriangle size={16} strokeWidth={1.7} />
            </span>
            <div className="min-w-0">
              <h1 className="text-[22px] leading-snug text-ink md:text-[26px]">这个场景不在这里</h1>
              <p className="mt-1.5 text-[12.5px] leading-[1.7] text-ink-2">
                {state.error && !/404|不存在|NOT_FOUND/.test(state.error)
                  ? state.error
                  : "站内没有预置场景，也没有找到这个编号。旧链接里的示例场景已经撤掉了。"}
              </p>
            </div>
          </div>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              href="/create"
              className="inline-flex h-11 items-center gap-1 rounded-[8px] bg-forest px-4 text-[13px] font-medium text-paper hover:bg-[#2b4739]"
            >
              创建我自己的场景
            </Link>
            <Link
              href="/wordbank"
              className="inline-flex h-11 items-center gap-1 rounded-[8px] border border-line bg-card px-4 text-[13px] text-ink-2 hover:border-line-strong hover:text-ink"
            >
              先去逛 11,370 词库
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const ai = state.ai;
  const images = sceneImages(state.local, ai);
  const entry = aiSceneToEntry(ai, { panorama: images.panorama, atlas: images.atlas, atlases: images.atlases });
  const words = mapAiWords(ai);

  return (
    <div className="container-page page-enter pt-1 md:pt-8">
      <SceneView
        scene={entry}
        words={words}
        panoramaAspect={`${ai.panoramaSize.width} / ${ai.panoramaSize.height}`}
        detailHref={(wordId) => `/words/${wordId}`}
        sourceNotice={
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 rounded-[8px] border border-line bg-card px-3 py-2 text-[11.5px] text-ink-2">
            <span
              className={
                ai.degraded
                  ? "inline-flex items-center gap-1 rounded-[2px] border border-accent/35 bg-accent-soft/50 px-1.5 py-0.5 text-[11px] text-accent"
                  : "inline-flex items-center gap-1 rounded-[2px] border border-forest/35 bg-forest-soft/60 px-1.5 py-0.5 text-[11px] text-forest"
              }
            >
              {(ai.degraded || images.localBacked) && <AlertTriangle size={10} strokeWidth={1.9} />}
              {ai.degraded ? "部分能力降级" : images.localBacked ? "图片已备份在本机浏览器" : "AI 生成场景"}
            </span>
            <span>
              {ai.words.length} 个词来自真实词库 · 热点 精确 {ai.quality.visionCount}
              {ai.quality.visionLowCount ? ` / 参考 ${ai.quality.visionLowCount}` : ""} / 规则 {ai.quality.ruleCount}
            </span>
            <span className="w-full text-[11px] text-ink-3">
              {ai.quality.warnings.length > 0
                ? ai.quality.warnings.join("；")
                : "点在全景图上的序号可以看词；单词卡里可以标「会 / 不会」。"}
            </span>
            <span>
              图集{" "}
              {ai.atlasAssets?.length ? (
                ai.atlasAssets.map((asset, i) => (
                  <a
                    key={asset}
                    href={assetUrl(asset)}
                    target="_blank"
                    rel="noreferrer"
                    className="mr-2 text-forest underline underline-offset-2"
                  >
                    图集 {i + 1}
                  </a>
                ))
              ) : (
                <a href={assetUrl(ai.atlasAsset)} target="_blank" rel="noreferrer" className="text-forest underline underline-offset-2">
                  原始大图
                </a>
              )}
            </span>
          </div>
        }
      />
    </div>
  );
}
