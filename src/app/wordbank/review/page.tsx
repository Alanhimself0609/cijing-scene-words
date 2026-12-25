"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SceneCard, SceneGrid, type SceneCardData } from "@/components/scene-card";
import { readLearning, sceneUnknownCounts } from "@/lib/learning";
import { assetUrl } from "@/lib/scene-ai-api";
import { listLocalScenes, type LocalScene } from "@/lib/local-scene-db";

/** 按场景复习：只列还有「不会」单词的场景，卡片与场景库同一个组件 */
export default function SceneReviewPage() {
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [locals, setLocals] = useState<LocalScene[] | null>(null);

  useEffect(() => {
    setCounts(sceneUnknownCounts(readLearning()));
    void listLocalScenes().then(setLocals);
  }, []);

  const scenes = useMemo(
    () =>
      (locals ?? [])
        .filter((l) => (counts[l.sceneId] ?? 0) > 0)
        .slice()
        .sort((a, b) => (counts[b.sceneId] ?? 0) - (counts[a.sceneId] ?? 0)),
    [locals, counts]
  );

  const cards: SceneCardData[] = scenes.map((l) => ({
    sceneId: l.sceneId,
    sceneName: l.scene.sceneName,
    coverImage: l.panoramaDataUrl ?? assetUrl(l.scene.panoramaAsset),
    createdAt: l.scene.createdAt,
  }));

  return (
    <div className="container-page page-enter pt-4 md:pt-10">
      <div className="flex items-start gap-2.5">
        <Link
          href="/wordbank"
          aria-label="回到词库"
          className="mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line bg-card text-ink-2 hover:text-ink"
        >
          <ArrowLeft size={15} strokeWidth={1.7} />
        </Link>
        <div>
          <h1 className="text-[24px] leading-tight text-ink md:text-[30px]">按场景复习</h1>
          <p className="mt-1 text-[12.5px] text-ink-2">
            这些都是你标记过「不会」的单词所在的场景，点进去只看不会的那几张卡。
          </p>
        </div>
      </div>

      {cards.length > 0 ? (
        <div className="mt-4 md:mt-6">
          <SceneGrid>
            {cards.map((c) => (
              <SceneCard key={c.sceneId} scene={c} href={`/scenes/${c.sceneId}?review=unknown`} />
            ))}
          </SceneGrid>
        </div>
      ) : (
        <div
          className="mt-6 rounded-[8px] border border-dashed border-line-strong bg-card/60 px-6 py-12 text-center"
          data-testid="review-empty"
        >
          <p className="text-[16px] font-medium text-ink">
            {locals === null ? "正在读取本机场景…" : "还没有标记为「不会」的单词"}
          </p>
          <p className="mx-auto mt-1.5 max-w-[34ch] text-[13px] leading-[1.7] text-ink-2">
            {locals === null
              ? "稍等一下就好。"
              : "先进一个你自己生成的场景，在单词图卡上把不会的标出来，这里就会出现要复习的场景。"}
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
            <Link href="/library" className="text-[13px] text-forest underline underline-offset-4">
              去场景库 →
            </Link>
            <Link href="/wordbank" className="text-[13px] text-ink-2 underline underline-offset-4">
              先逛 11,370 词库
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
