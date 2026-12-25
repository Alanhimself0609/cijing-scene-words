"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, Download, Loader2 } from "lucide-react";
import { Button } from "@/components/ui";
import { getAiScene, type AiScene } from "@/lib/scene-ai-api";
import { getLocalScene, sceneImages, type LocalScene } from "@/lib/local-scene-db";
import { downloadCanvas, renderPoster, renderWall, type PosterScene, type PosterWord } from "@/lib/card-export";
import { atlasCellPosition, resolveAtlasCell } from "@/lib/atlas";

/** AI 场景词 → 导出用词（不补造内容；没有的字段留空） */
function toPosterWords(ai: AiScene): PosterWord[] {
  return ai.words.map((w) => ({
    index: w.index,
    lemma: w.lemma,
    pos: w.pos,
    ipa: w.phoneticUk ?? w.phoneticUs ?? "",
    tags: w.examTags ?? [],
    life: { zh: w.life.zh, example: w.exampleLife ?? "" },
    exam: { zh: w.exam?.zh ?? "", example: w.exampleExam ?? "" },
  }));
}

export default function WallPage() {
  const params = useParams<{ sceneId: string }>();
  const [ai, setAi] = useState<AiScene | null>(null);
  const [local, setLocal] = useState<LocalScene | null>(null);
  const [state, setState] = useState<"loading" | "ready" | "missing">("loading");
  const [busy, setBusy] = useState<string | null>(null);

  useEffect(() => {
    let alive = true;
    (async () => {
      const l = await getLocalScene(params.sceneId);
      let s: AiScene | null = null;
      try {
        s = await getAiScene(params.sceneId);
      } catch {}
      if (!alive) return;
      setLocal(l);
      setAi(s ?? l?.scene ?? null);
      setState(s || l ? "ready" : "missing");
    })();
    return () => {
      alive = false;
    };
  }, [params.sceneId]);

  if (state === "loading") {
    return (
      <div className="container-page pt-8">
        <p className="inline-flex items-center gap-2 text-[13px] text-ink-2">
          <Loader2 size={14} className="animate-spin" strokeWidth={1.7} /> 正在读取图集…
        </p>
      </div>
    );
  }

  if (state === "missing" || !ai) {
    return (
      <div className="container-page page-enter pt-3 md:pt-9">
        <Link href="/library" className="inline-flex h-8 items-center gap-1 text-[12.5px] text-ink-2 hover:text-ink">
          <ArrowLeft size={15} strokeWidth={1.7} /> 场景馆
        </Link>
        <div className="mt-4 rounded-[8px] border border-line bg-card p-6">
          <h1 className="text-[22px] text-ink">这个场景没有找到</h1>
          <p className="mt-1.5 text-[12.5px] leading-[1.7] text-ink-2">
            站内没有预置场景；本机浏览器里也没有这个编号的备份。换个场景，或重新生成一个。
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link href="/create">
              <Button size="md">创建我自己的场景</Button>
            </Link>
            <Link href="/library">
              <Button variant="outline" size="md">
                回场景馆
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const images = sceneImages(local, ai);
  const words = toPosterWords(ai);
  const grid = ai.atlasGrid ?? { cols: 4, rows: 3, perSheet: 12 };
  const scene: PosterScene = { id: ai.sceneId, title: ai.sceneName, atlases: images.atlases, grid };

  const exportWall = async () => {
    setBusy("wall");
    try {
      const canvas = await renderWall(words, scene, {});
      downloadCanvas(canvas, `${ai.sceneName}-图卡墙.png`);
    } finally {
      setBusy(null);
    }
  };

  const exportPoster = async (word: PosterWord) => {
    setBusy(word.lemma);
    try {
      const canvas = await renderPoster(word, scene);
      downloadCanvas(canvas, `${word.lemma}-海报.png`);
    } finally {
      setBusy(null);
    }
  };

  return (
    <div className="container-page page-enter pt-2 pb-24 md:pt-8 md:pb-12">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link href={`/scenes/${ai.sceneId}`} className="inline-flex h-11 items-center gap-1 text-[12.5px] text-ink-2 hover:text-ink md:h-8">
          <ArrowLeft size={15} strokeWidth={1.7} /> {ai.sceneName}
        </Link>
        <Button variant="outline" onClick={() => void exportWall()} disabled={busy !== null} className="h-11 text-[12.5px] md:h-9">
          <Download size={13} strokeWidth={1.7} /> {busy === "wall" ? "正在导出…" : "导出整墙海报"}
        </Button>
      </div>

      <h1 className="mt-3 text-[20px] leading-tight text-ink md:text-[26px]">{words.length} 词图卡墙</h1>
      <p className="mt-1 text-[12px] leading-[1.7] text-ink-2">
        每格只放图不写字，卡片下方是场景义与延伸义。{images.localBacked ? "图片来自本机浏览器备份，服务端清空也能导出。" : "图片来自本次生成的图集。"}
      </p>

      <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4">
        {words.map((w) => {
          const cell = resolveAtlasCell(w.index, images.atlases, grid);
          const pos = atlasCellPosition(cell.index, cell.cols, cell.rows);
          return (
            <article key={`${w.index}-${w.lemma}`} className="overflow-hidden rounded-[8px] border border-line bg-card" data-word-card={w.index}>
              <div
                className="aspect-square border-b border-line bg-[#EFEAE1]"
                style={{
                  backgroundImage: `url(${cell.src})`,
                  backgroundSize: `${cell.cols * 100}% ${cell.rows * 100}%`,
                  backgroundPosition: `${pos.x}% ${pos.y}%`,
                }}
                role="img"
                aria-label={`${w.lemma} 的图集格`}
              />
              <div className="px-3 py-2.5">
                <p className="font-mono text-[10.5px] text-ink-3">
                  {String(w.index).padStart(2, "0")} · {w.pos} · {w.ipa}
                </p>
                <h2 className="mt-0.5 truncate text-[15px] font-semibold text-ink">{w.lemma}</h2>
                <p className="mt-1 line-clamp-2 text-[11.5px] leading-[1.6] text-accent">场景：{w.life.zh}</p>
                <p className="mt-0.5 line-clamp-2 text-[11.5px] leading-[1.6] text-ink-2">延伸：{w.exam.zh}</p>
                <button
                  onClick={() => void exportPoster(w)}
                  disabled={busy !== null}
                  className="mt-2 inline-flex h-9 items-center gap-1 rounded-[6px] border border-line px-2 text-[11.5px] text-ink-2 hover:border-line-strong hover:text-ink disabled:opacity-50"
                >
                  <Download size={11} strokeWidth={1.8} /> {busy === w.lemma ? "导出中…" : "单词海报"}
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
