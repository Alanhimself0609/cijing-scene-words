"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, BookOpen, Loader2, Volume2 } from "lucide-react";
import { Button } from "@/components/ui";
import { getLocalScene, sceneImages } from "@/lib/local-scene-db";
import { atlasCellPosition, resolveAtlasCell } from "@/lib/atlas";
import type { AiScene, AiSceneWord } from "@/lib/scene-ai-api";

type Found = { scene: AiScene; word: AiSceneWord; panorama: string; atlases: string[] };

/** 在「本机保存过的场景」里找这个词：服务端重启后依旧可用 */
async function findWord(wordId: string): Promise<Found | null> {
  const { listLocalScenes } = await import("@/lib/local-scene-db");
  const rows = await listLocalScenes();
  for (const row of rows) {
    const word = row.scene.words.find((w) => w.wordId === wordId);
    if (word) {
      const images = sceneImages(row, row.scene);
      return { scene: row.scene, word, panorama: images.panorama, atlases: images.atlases };
    }
  }
  return null;
}

export default function SceneWordPage() {
  const params = useParams<{ wordId: string }>();
  const [state, setState] = useState<"loading" | "found" | "missing">("loading");
  const [found, setFound] = useState<Found | null>(null);

  useEffect(() => {
    let alive = true;
    (async () => {
      const hit = await findWord(params.wordId);
      if (!alive) return;
      setFound(hit);
      setState(hit ? "found" : "missing");
    })();
    return () => {
      alive = false;
    };
  }, [params.wordId]);

  if (state === "loading") {
    return (
      <div className="container-page pt-8">
        <p className="inline-flex items-center gap-2 text-[13px] text-ink-2">
          <Loader2 size={14} className="animate-spin" strokeWidth={1.7} /> 正在找这个词…
        </p>
      </div>
    );
  }

  if (state === "missing" || !found) {
    return (
      <div className="container-page page-enter pt-3 md:pt-9">
        <Link href="/library" className="inline-flex h-11 items-center gap-1 text-[12.5px] text-ink-2 hover:text-ink md:h-8">
          <ArrowLeft size={15} strokeWidth={1.7} /> 场景馆
        </Link>
        <div className="mt-3 rounded-[8px] border border-line bg-card p-6">
          <h1 className="text-[22px] text-ink">这个词不在你生成过的场景里</h1>
          <p className="mt-1.5 text-[12.5px] leading-[1.7] text-ink-2">
            站内没有预置词条。你可以回到场景里学，或者直接去 11,370 词库查它。
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link href="/wordbank">
              <Button size="md">
                <BookOpen size={14} strokeWidth={1.8} /> 去词库查词
              </Button>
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

  const { word, scene, panorama, atlases } = found;
  const cell = resolveAtlasCell(word.index, atlases, scene.atlasGrid);
  const cellPos = atlasCellPosition(cell.index, cell.cols, cell.rows);
  const speak = () => {
    try {
      const u = new SpeechSynthesisUtterance(word.lemma);
      u.lang = "en-US";
      window.speechSynthesis.speak(u);
    } catch {}
  };

  return (
    <div className="container-page page-enter pt-2 pb-24 md:pt-8 md:pb-12">
      <div className="flex items-center justify-between gap-3">
        <Link href={`/scenes/${scene.sceneId}`} className="inline-flex h-11 items-center gap-1 text-[12.5px] text-ink-2 hover:text-ink md:h-8">
          <ArrowLeft size={15} strokeWidth={1.7} /> {scene.sceneName}
        </Link>
        <span className="font-mono text-[11px] text-ink-3">
          来自场景 · {scene.sceneName}
        </span>
      </div>

      <div className="mt-3 overflow-hidden rounded-[8px] border border-line bg-card">
        <div className="grid md:grid-cols-[minmax(0,1fr)_220px]">
          <div className="p-4 md:p-5">
            <div className="flex items-baseline gap-2">
              <h1 className="text-[28px] leading-tight text-ink md:text-[34px]">{word.lemma}</h1>
              <span className="font-mono text-[12px] text-ink-3">{word.pos}</span>
              <button onClick={speak} aria-label="朗读" className="ml-auto inline-flex h-9 w-9 items-center justify-center rounded-[8px] border border-line text-ink-2 hover:text-ink">
                <Volume2 size={14} strokeWidth={1.7} />
              </button>
            </div>
            {(word.phoneticUk || word.phoneticUs) && (
              <p className="mt-1 font-mono text-[12px] text-ink-3">
                UK {word.phoneticUk ?? "—"} / US {word.phoneticUs ?? "—"}
              </p>
            )}
            {word.examTags?.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-1">
                {word.examTags.map((t) => (
                  <span key={t} className="rounded-[2px] border border-line bg-paper px-1.5 py-0.5 text-[10.5px] text-ink-2">
                    {t}
                  </span>
                ))}
              </div>
            )}

            <div className="mt-4 border-t border-line pt-3">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-accent">场景含义 · IN THE SCENE</p>
              <p className="mt-1 text-[15px] leading-[1.6] text-ink">{word.life.zh}</p>
              {word.life.en && <p className="mt-0.5 text-[12.5px] text-ink-2">{word.life.en}</p>}
              {word.exampleLife && <p className="mt-2 text-[12.5px] leading-[1.7] text-ink-2">例：{word.exampleLife}</p>}
            </div>

            {(word.exam?.zh || word.exampleExam) && (
              <div className="mt-3 border-t border-line pt-3">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-ink-blue">延伸含义 · IN EXAMS</p>
                {word.exam?.zh && <p className="mt-1 text-[15px] leading-[1.6] text-ink">{word.exam.zh}</p>}
                {word.exam?.en && <p className="mt-0.5 text-[12.5px] text-ink-2">{word.exam.en}</p>}
                {word.exampleExam && <p className="mt-2 text-[12.5px] leading-[1.7] text-ink-2">例：{word.exampleExam}</p>}
              </div>
            )}

            {(word.bridge || (word.collocations?.length ?? 0) > 0) && (
              <div className="mt-3 space-y-2 border-t border-line pt-3">
                {word.bridge && (
                  <p className="rounded-[6px] bg-accent-soft/40 px-2.5 py-2 text-[12.5px] leading-[1.7] text-ink">
                    桥接：{word.bridge}
                  </p>
                )}
                {(word.collocations?.length ?? 0) > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {word.collocations!.map((c) => (
                      <span key={c.en} className="rounded-[2px] border border-line bg-paper px-1.5 py-0.5 text-[11px] text-ink-2">
                        {c.en} · {c.zh}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="border-t border-line md:border-l md:border-t-0">
            <div className="relative aspect-[4/3] overflow-hidden border-b border-line bg-[#EFEAE1] md:aspect-square">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={panorama} alt={`${scene.sceneName} 全景`} className="h-full w-full object-cover" />
              <span
                className="pointer-events-none absolute rounded-[3px] border-2 border-accent bg-accent/10"
                style={{
                  left: `${word.hotspot.x * 100}%`,
                  top: `${word.hotspot.y * 100}%`,
                  width: `${word.hotspot.w * 100}%`,
                  height: `${word.hotspot.h * 100}%`,
                }}
              />
            </div>
            <div className="p-3">
              <p className="font-mono text-[10.5px] text-ink-3">图集单格</p>
              <div
                className="mt-1 aspect-square rounded-[6px] border border-line bg-[#EFEAE1]"
                style={{
                  backgroundImage: `url(${cell.src})`,
                  backgroundSize: `${cell.cols * 100}% ${cell.rows * 100}%`,
                  backgroundPosition: `${cellPos.x}% ${cellPos.y}%`,
                }}
              />
              <Link href={`/scenes/${scene.sceneId}/wall`} className="mt-2 inline-flex h-9 items-center text-[11.5px] text-forest underline decoration-line-strong underline-offset-4">
                去图卡墙导出海报
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
