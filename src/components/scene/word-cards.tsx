"use client";

import { useMemo } from "react";
import { AtlasCell } from "@/components/atlas-cell";
import { AudioButton } from "@/components/audio-button";
import { cn } from "@/lib/cn";
import { resolveAtlasCell, type AtlasGrid } from "@/lib/atlas";
import type { MarkStatus } from "@/lib/learning";
import type { Word } from "@/data/scene";

export type CardFilter = "all" | "known" | "unknown";

const FILTERS: { k: CardFilter; label: string }[] = [
  { k: "all", label: "全部" },
  { k: "unknown", label: "不会" },
  { k: "known", label: "会" },
];

type Props = {
  words: Word[];
  /** 全部图集地址；每个词按 index 自动落到某一张的某一格 */
  atlases: string[];
  atlasGrid?: AtlasGrid;
  marks: Record<string, MarkStatus>;
  filter: CardFilter;
  onFilter: (f: CardFilter) => void;
  onMark: (wordId: string, status: "known" | "unknown") => void;
  onOpenDetail: (wordId: string) => void;
};

/** 单词图卡：10–20 张，每张一格独立插画；会 / 不会 原地标记，不跳页不发音 */
export function WordCards({ words, atlases, atlasGrid, marks, filter, onFilter, onMark, onOpenDetail }: Props) {
  const counts = useMemo(() => {
    const out = { all: words.length, known: 0, unknown: 0 };
    for (const w of words) {
      const s = marks[w.id] ?? "unmarked";
      if (s === "known") out.known += 1;
      else if (s === "unknown") out.unknown += 1;
    }
    return out;
  }, [words, marks]);

  const visible = useMemo(() => {
    if (filter === "all") return words;
    return words.filter((w) => (marks[w.id] ?? "unmarked") === filter);
  }, [words, filter, marks]);

  return (
    <div>
      {/* 轻量筛选：保留单词原始序号，不重排 */}
      <div className="mt-2 flex items-center gap-1.5">
        {FILTERS.map((f) => {
          const on = filter === f.k;
          return (
            <button
              key={f.k}
              type="button"
              onClick={() => onFilter(f.k)}
              aria-pressed={on}
              data-filter={f.k}
              className={cn(
                "inline-flex h-9 items-center gap-1.5 rounded-full border px-3 text-[12.5px] transition-colors duration-[var(--duration-fast)]",
                on
                  ? "border-forest/45 bg-forest-soft text-forest"
                  : "border-line bg-card text-ink-2 hover:border-line-strong hover:text-ink"
              )}
            >
              {f.label}
              <span className={cn("font-mono text-[10.5px]", on ? "text-forest/80" : "text-ink-3")}>
                {counts[f.k]}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-3 flex flex-wrap justify-center gap-3">
        {visible.map((w) => {
          const mark = marks[w.id] ?? "unmarked";
          const cell = resolveAtlasCell(w.index, atlases, atlasGrid);
          return (
            <article
              key={w.id}
              id={`word-${w.id}`}
              data-word={w.id}
              data-index={w.index}
              className="shrink-0 grow-0 basis-[calc(50%-6px)] scroll-mt-4 overflow-hidden rounded-[8px] border border-line bg-card shadow-[0_1px_2px_rgba(37,35,31,0.04)] md:basis-[calc(33.333%-8px)] lg:basis-[calc(25%-9px)]"
            >
              <button
                type="button"
                onClick={() => onOpenDetail(w.id)}
                aria-label={`查看 ${w.lemma} 的详情`}
                className="group block w-full text-left"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#F4EFE3]">
                  <AtlasCell
                    src={cell.src}
                    index={cell.index}
                    cols={cell.cols}
                    rows={cell.rows}
                    crop={w.crop}
                    alt={`${w.lemma} 插画`}
                    className="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                  <span className="absolute left-1.5 top-1.5 inline-flex h-[22px] min-w-[22px] items-center justify-center rounded-full border border-ink/15 bg-paper/75 px-1 font-mono text-[10.5px] leading-none text-ink">
                    {String(w.index).padStart(2, "0")}
                  </span>
                </div>

                <div className="flex items-baseline gap-1.5 px-2.5 pt-2">
                  <h3 className="min-w-0 truncate font-en text-[20px] leading-none text-ink md:text-[22px]">
                    {w.lemma}
                  </h3>
                  <span className="font-mono text-[10.5px] text-ink-3">{w.pos}</span>
                </div>
              </button>

              <div className="px-2.5 pb-2.5 pt-1">
                <div className="flex items-start gap-1.5">
                  <p className="line-clamp-2 min-w-0 flex-1 text-[12px] leading-[1.5] text-ink-2">{w.life.zh}</p>
                  <AudioButton
                    text={w.lemma}
                    ariaLabel={`播放发音 ${w.lemma}`}
                    className="h-8 w-8 shrink-0 border-transparent bg-transparent hover:bg-paper"
                  />
                </div>

                <div className="mt-1.5 grid grid-cols-2 gap-1.5">
                  <button
                    type="button"
                    aria-pressed={mark === "unknown"}
                    data-mark="unknown"
                    onClick={() => onMark(w.id, "unknown")}
                    className={cn(
                      "h-11 rounded-[8px] border text-[12.5px] transition-colors duration-[var(--duration-fast)] md:h-9",
                      mark === "unknown"
                        ? "border-accent/45 bg-accent-soft text-accent"
                        : "border-line bg-paper/45 text-ink-2 hover:border-line-strong hover:text-ink"
                    )}
                  >
                    不会
                  </button>
                  <button
                    type="button"
                    aria-pressed={mark === "known"}
                    data-mark="known"
                    onClick={() => onMark(w.id, "known")}
                    className={cn(
                      "h-11 rounded-[8px] border text-[12.5px] transition-colors duration-[var(--duration-fast)] md:h-9",
                      mark === "known"
                        ? "border-forest/40 bg-forest-soft text-forest"
                        : "border-line bg-paper/45 text-ink-2 hover:border-line-strong hover:text-ink"
                    )}
                  >
                    会
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {visible.length === 0 && (
        <p className="mt-6 text-center text-[13px] text-ink-2">
          这个筛选下还没有单词。切回「全部」看看，或直接在卡片上标记。
        </p>
      )}
    </div>
  );
}
