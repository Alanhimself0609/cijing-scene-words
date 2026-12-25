"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, ServerCrash } from "lucide-react";
import { AudioButton } from "@/components/audio-button";
import { cn } from "@/lib/cn";
import { readLearning, recordsByLemma } from "@/lib/learning";
import { getWordDetail, WordbankError, type WordbankWord } from "@/lib/wordbank-api";

type Detail = WordbankWord & {
  sceneRelations: { slug: string; nameZh: string; groupNameZh: string; relevance: number }[];
};

export default function WordbankWordPage() {
  const params = useParams<{ wordId: string }>();
  const [word, setWord] = useState<Detail | null>(null);
  const [state, setState] = useState<"loading" | "ready" | "failed">("loading");
  const [error, setError] = useState("");
  const [mark, setMark] = useState<"known" | "unknown" | null>(null);

  useEffect(() => {
    let alive = true;
    setState("loading");
    getWordDetail(params.wordId)
      .then((res) => {
        if (!alive) return;
        setWord(res);
        setState("ready");
      })
      .catch((err) => {
        if (!alive) return;
        setError(err instanceof WordbankError ? err.message : "词条加载失败");
        setState("failed");
      });
    return () => {
      alive = false;
    };
  }, [params.wordId]);

  useEffect(() => {
    if (!word) return;
    setMark(recordsByLemma(readLearning())[word.lemma.toLowerCase()] ?? null);
  }, [word]);

  const senseSources = word
    ? [...new Map(word.senses.map((s) => [`${s.source.name}::${s.source.license}`, s.source])).values()]
    : [];

  return (
    <div className="page-enter mx-auto w-full max-w-[720px] px-4 pt-4 pb-16 md:px-6 md:pt-10">
      <div className="flex items-center justify-between gap-3">
        <Link
          href="/wordbank"
          aria-label="回到词库"
          className="inline-flex h-10 items-center gap-1.5 text-[13px] text-ink-2 transition-colors hover:text-ink"
        >
          <ArrowLeft size={15} strokeWidth={1.7} /> 返回词库
        </Link>
        <span className="text-[12px] text-ink-3">单词详情</span>
      </div>

      {state === "loading" && <p className="mt-8 text-[13px] text-ink-3">正在加载词条…</p>}

      {state === "failed" && (
        <div className="mt-8 flex flex-col items-start gap-2">
          <ServerCrash size={20} strokeWidth={1.6} className="text-accent" />
          <p className="text-[13.5px] text-ink">这个词条暂时打不开</p>
          <p className="break-words text-[12px] text-ink-3">{error}</p>
          <Link href="/wordbank" className="text-[12.5px] text-forest underline underline-offset-4">
            回词库继续找
          </Link>
        </div>
      )}

      {word && state === "ready" && (
        <>
          <div className="mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <h1 className="font-en text-[34px] leading-none text-ink md:text-[42px]">{word.lemma}</h1>
            {word.primaryPos && <span className="font-mono text-[12px] text-ink-3">{word.primaryPos}</span>}
            {word.phoneticUk && <span className="font-mono text-[13px] text-ink-2">{word.phoneticUk}</span>}
            <AudioButton text={word.lemma} variant="icon" ariaLabel={`播放 ${word.lemma} 的发音`} />
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-1.5">
            {mark === "known" && (
              <span className="rounded-[4px] border border-forest/35 bg-forest-soft px-2 py-[3px] text-[11px] text-forest">
                你标记过：会
              </span>
            )}
            {mark === "unknown" && (
              <span className="rounded-[4px] border border-accent/40 bg-accent-soft px-2 py-[3px] text-[11px] text-accent">
                你标记过：不会
              </span>
            )}
            {!mark && (
              <span className="rounded-[4px] border border-line bg-paper px-2 py-[3px] text-[11px] text-ink-3">
                还没标记
              </span>
            )}
            {word.examTags
              .filter((t) => t.slug !== "everyday")
              .map((t) => (
                <span key={t.slug} className="rounded-[4px] border border-line bg-card px-2 py-[3px] text-[11px] text-ink-2">
                  {t.nameZh}
                </span>
              ))}
          </div>

          <section className="mt-5 rounded-[8px] border border-line bg-card">
            <div className="border-b border-line px-4 py-2.5">
              <p className="text-[12.5px] font-semibold text-ink">
                释义（{word.senseCount} 个义项）
              </p>
            </div>
            <ul className="divide-y divide-line/70">
              {word.senses.length === 0 && (
                <li className="px-4 py-4 text-[12.5px] text-ink-3">这个词条还没有中文释义，留空不编造。</li>
              )}
              {word.senses.map((s) => (
                <li key={s.id} className="px-4 py-3">
                  <div className="flex flex-wrap items-baseline gap-2">
                    {s.pos && <span className="font-mono text-[11px] text-ink-3">{s.pos}</span>}
                    <span className="text-[13.5px] text-ink">
                      {s.glossZh ?? <span className="text-ink-3">中文待补</span>}
                    </span>
                  </div>
                  {s.definitionEn && (
                    <p className="mt-1 text-[12px] leading-[1.6] text-ink-2/85">{s.definitionEn}</p>
                  )}
                </li>
              ))}
            </ul>
          </section>

          {word.sceneRelations.length > 0 && (
            <section className="mt-3 rounded-[8px] border border-line bg-card px-4 py-3">
              <p className="text-[12.5px] font-semibold text-ink">出现在这些场景里</p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {word.sceneRelations.map((s) => (
                  <span key={s.slug} className="rounded-[4px] border border-line bg-paper px-2 py-[3px] text-[11.5px] text-ink-2">
                    {s.nameZh}
                    <span className="ml-1 font-mono text-[10px] text-ink-3">{s.groupNameZh}</span>
                  </span>
                ))}
              </div>
            </section>
          )}

          <p className={cn("mt-4 text-[11px] leading-[1.7] text-ink-3")}>
            来源：{word.source.name}（{word.source.license}）
            {senseSources.length > 0
              ? ` · 释义来自 ${senseSources.map((src) => `${src.name}（${src.license}）`).join("、")}`
              : ""}
            。考试标签来自 ECDICT 大纲标注（候选级），音标与释义均为数据库原值。
          </p>
        </>
      )}
    </div>
  );
}
