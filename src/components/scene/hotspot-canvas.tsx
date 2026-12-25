"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, Minus, Plus, RotateCcw, Volume2 } from "lucide-react";
import { cn } from "@/lib/cn";
import { speak } from "@/lib/speech";
import type { Word } from "@/data/scene";

export type SenseMode = "life" | "exam";

type Props = {
  image: string;
  imageAlt: string;
  words: Word[];
  sense: SenseMode;
  aspect?: string;
  /** 桌面悬停自动发音；答题模式关掉 */
  autoSpeak?: boolean;
  /** 答题模式：点区域直接判题，不显示文字标签 */
  quiz?: boolean;
  revealId?: string | null;
  wrongId?: string | null;
  /** 从单词详情带回来的词：自动展开它的释义卡 */
  focusId?: string | null;
  onPick: (w: Word) => void;
  footerLeft: string;
  footerRight: string;
  className?: string;
};

const TIP_W = 190;

function TooltipBody({ word, sense }: { word: Word; sense: SenseMode }) {
  const s = sense === "life" ? word.life : word.exam;
  return (
    <>
      <div className="flex items-baseline gap-1.5">
        <span className="font-en text-[17px] leading-none text-ink">{word.lemma}</span>
        <span className="font-mono text-[11px] text-ink-3">{word.pos}</span>
      </div>
      <p className="mt-1 text-[12px] leading-[1.5] text-ink-2">{s.zh}</p>
      <p className="mt-1.5 border-t border-line pt-1.5 text-[11px] text-accent">点击进入这个词</p>
    </>
  );
}

export function HotspotCanvas({
  image,
  imageAlt,
  words,
  sense,
  aspect = "16 / 9",
  autoSpeak = true,
  quiz = false,
  revealId,
  wrongId,
  focusId,
  onPick,
  footerLeft,
  footerRight,
  className,
}: Props) {
  const frameRef = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState({ w: 0, h: 0 });
  const [scale, setScale] = useState(1);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [hover, setHover] = useState<string | null>(null);
  const [peek, setPeek] = useState<string | null>(focusId ?? null);
  const [coarse, setCoarse] = useState(false);

  useEffect(() => {
    const el = frameRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      setBox({ w: entry.contentRect.width, h: entry.contentRect.height });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(pointer: coarse)");
    setCoarse(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setCoarse(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // 从详情页 ?focus=<wordId> 回来：高亮并展开这张卡
  useEffect(() => {
    if (focusId) {
      setPeek(focusId);
      if (quiz) return;
      frameRef.current?.scrollIntoView({ block: "center", behavior: "smooth" });
    }
  }, [focusId, quiz]);

  const clamp = (s: number, x: number, y: number) => {
    const maxX = ((s - 1) * box.w) / 2;
    const maxY = ((s - 1) * box.h) / 2;
    return {
      x: Math.max(-maxX, Math.min(maxX, x)),
      y: Math.max(-maxY, Math.min(maxY, y)),
    };
  };

  const zoomTo = (next: number) => {
    const s = Math.max(1, Math.min(3, next));
    setScale(s);
    setPos((p) => clamp(s, p.x, p.y));
  };

  const reset = () => {
    setScale(1);
    setPos({ x: 0, y: 0 });
  };

  // 双指缩放 / 放大后单指拖动
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const pinch = useRef<{ d0: number; s0: number } | null>(null);
  const drag = useRef<{ x: number; y: number; px: number; py: number; moved: number } | null>(null);
  const suppressed = useRef(false);

  const onDown = (e: React.PointerEvent) => {
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.current.size === 2) {
      const [a, b] = [...pointers.current.values()];
      pinch.current = { d0: Math.hypot(a.x - b.x, a.y - b.y) || 1, s0: scale };
      drag.current = null;
    } else if (pointers.current.size === 1 && scale > 1) {
      drag.current = { x: e.clientX, y: e.clientY, px: pos.x, py: pos.y, moved: 0 };
    }
  };

  const onMove = (e: React.PointerEvent) => {
    if (!pointers.current.has(e.pointerId)) return;
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (pointers.current.size >= 2 && pinch.current) {
      const [a, b] = [...pointers.current.values()];
      const d = Math.hypot(a.x - b.x, a.y - b.y) || 1;
      const s = Math.max(1, Math.min(3, (pinch.current.s0 * d) / pinch.current.d0));
      setScale(s);
      setPos((p) => clamp(s, p.x, p.y));
      suppressed.current = true;
      return;
    }

    if (drag.current) {
      const dx = e.clientX - drag.current.x;
      const dy = e.clientY - drag.current.y;
      drag.current.moved = Math.max(drag.current.moved, Math.hypot(dx, dy));
      if (drag.current.moved > 6) suppressed.current = true;
      setPos(clamp(scale, drag.current.px + dx, drag.current.py + dy));
    }
  };

  const onUp = (e: React.PointerEvent) => {
    pointers.current.delete(e.pointerId);
    if (pointers.current.size < 2) pinch.current = null;
    if (pointers.current.size === 0) {
      drag.current = null;
      window.setTimeout(() => {
        suppressed.current = false;
      }, 50);
    }
  };

  // 桌面悬停：先高亮，停一下再发音，扫过一片不会连珠炮
  const hoverTimer = useRef<number | null>(null);
  const clearHoverTimer = () => {
    if (hoverTimer.current) window.clearTimeout(hoverTimer.current);
    hoverTimer.current = null;
  };
  useEffect(() => clearHoverTimer, []);

  const enter = (w: Word) => {
    if (quiz) return;
    setHover(w.id);
    if (!autoSpeak || coarse) return;
    clearHoverTimer();
    hoverTimer.current = window.setTimeout(() => speak(w.lemma, 1), 250);
  };
  const leave = () => {
    setHover(null);
    clearHoverTimer();
  };

  const tapWord = (w: Word) => {
    if (suppressed.current) return;
    if (quiz) {
      onPick(w);
      return;
    }
    if (coarse) {
      if (peek === w.id) {
        onPick(w);
        return;
      }
      setPeek(w.id);
      speak(w.lemma, 1);
      return;
    }
    onPick(w);
  };

  const peekWord = !quiz && coarse ? words.find((w) => w.id === peek) : undefined;
  useEffect(() => {
    if (quiz) setPeek(null);
  }, [quiz]);
  const panorama = useMemo(() => words.filter((w) => w.scene === "panorama"), [words]);

  /** 气泡按画布尺寸夹住左右与上下，任何边缘都不截断 */
  const tipStyle = (ax: number, ay: number) => {
    const w = TIP_W;
    const estH = 92;
    const cx = Math.min(Math.max(ax * box.w, w / 2 + 8), Math.max(w / 2 + 8, box.w - w / 2 - 8));
    const above = ay * box.h - 22 - estH;
    const top = above > 4 ? above : Math.min(ay * box.h + 22, Math.max(4, box.h - estH - 4));
    return { left: cx, top, width: w };
  };

  return (
    <div className={cn("relative", className)}>
      <div
        ref={frameRef}
        onClick={(event) => {
          if (!(event.target as Element).closest("button")) {
            setPeek(null);
            leave();
          }
        }}
        className="relative overflow-hidden rounded-[8px] border border-line bg-card shadow-paper"
        style={{ aspectRatio: aspect, touchAction: "none" }}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        onPointerLeave={() => {
          pointers.current.clear();
          drag.current = null;
          pinch.current = null;
          leave();
          if (!coarse) setPeek(null);
        }}
      >
        <div
          className="absolute inset-0 will-change-transform"
          style={{
            transform: `translate(${pos.x}px, ${pos.y}px) scale(${scale})`,
            transformOrigin: "center center",
            transition: drag.current ? "none" : "transform 180ms cubic-bezier(0.22,1,0.36,1)",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={image}
            alt={imageAlt}
            className="pointer-events-none h-full w-full select-none object-cover"
            draggable={false}
          />

          {panorama.map((w) => {
            const h = w.hotspot;
            const ax = w.anchor?.x ?? h.x + h.w / 2;
            const ay = w.anchor?.y ?? h.y + h.h / 2;
            const active = (!coarse && hover === w.id) || (!quiz && peek === w.id) || revealId === w.id;
            const isWrong = wrongId === w.id;
            return (
              <div key={w.id}>
                {/* 视觉层：永远是细墨描边 + 微透暖白底，只做提示，不接管触控 */}
                <div
                  aria-hidden="true"
                  style={{
                    left: `${h.x * 100}%`,
                    top: `${h.y * 100}%`,
                    width: `${h.w * 100}%`,
                    height: `${h.h * 100}%`,
                  }}
                  className={cn(
                    "pointer-events-none absolute rounded-[8px] border transition-colors duration-[var(--duration-fast)]",
                    isWrong
                      ? "border-danger/70 bg-danger/12"
                      : revealId === w.id
                        ? "border-forest/80 bg-forest/14"
                        : active
                          ? "border-accent/80 bg-accent/14"
                          : "border-ink/15 bg-card/25"
                  )}
                />

                {/* 触控层：40px 圆，单手一定点得到；点圆点必然落在自己的词上 */}
                <button
                  type="button"
                  onPointerEnter={() => enter(w)}
                  onPointerLeave={leave}
                  onMouseEnter={() => enter(w)}
                  onMouseLeave={leave}
                  onFocus={() => enter(w)}
                  onBlur={leave}
                  onClick={() => tapWord(w)}
                  style={{
                    left: `${ax * 100}%`,
                    top: `${ay * 100}%`,
                    transform: `translate(-50%, -50%) scale(${1 / scale})`,
                  }}
                  aria-label={quiz ? "听音寻找：点这个位置判断" : `${w.lemma}：${sense === "life" ? w.life.zh : w.exam.zh}`}
                  className="absolute z-10 inline-flex h-10 w-10 items-center justify-center rounded-full md:h-11 md:w-11"
                >
                  <span
                    className={cn(
                      "inline-flex items-center justify-center rounded-full border font-mono leading-none transition-colors duration-[var(--duration-fast)]",
                      coarse ? "h-[18px] w-[18px] text-[10px]" : "h-[20px] w-[20px] text-[11px] md:h-[22px] md:w-[22px]",
                      active || isWrong
                        ? "border-accent bg-accent text-paper shadow-[0_1px_4px_rgba(182,83,50,0.35)]"
                        : revealId === w.id
                          ? "border-forest bg-forest text-paper"
                          : "border-ink/35 bg-paper/95 text-ink-2 shadow-[0_1px_2px_rgba(37,35,31,0.22)]"
                    )}
                  >
                    {String(w.index).padStart(2, "0")}
                  </span>
                </button>

                {!quiz && !coarse && active && (
                  <span
                    style={{
                      ...tipStyle(ax, ay),
                      transform: `scale(${1 / scale})`,
                      transformOrigin: "center center",
                    }}
                    className="fade-enter pointer-events-none absolute z-20 rounded-[8px] border border-line bg-card p-2.5 shadow-paper"
                  >
                    <TooltipBody word={w} sense={sense} />
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {peekWord && (
        <div
          role="button"
          tabIndex={0}
          onClick={() => onPick(peekWord)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              onPick(peekWord);
            }
          }}
          className="fade-enter mt-2 flex w-full cursor-pointer items-center gap-3 rounded-[8px] border border-line border-l-[3px] border-l-accent bg-card px-3 py-2.5 text-left shadow-paper transition-colors hover:border-line-strong"
        >
          <span className="min-w-0 flex-1 text-left">
            <span className="flex items-baseline gap-2">
              <span className="font-en text-[22px] leading-none text-ink">{peekWord.lemma}</span>
              <span className="font-mono text-[11px] text-ink-3">{peekWord.ipa}</span>
            </span>
            <span className="mt-1 block text-[13px] leading-[1.5] text-ink-2">
              {sense === "life" ? peekWord.life.zh : peekWord.exam.zh}
            </span>
          </span>
          <button
            type="button"
            aria-label="再读一遍这个单词"
            onClick={(e) => {
              e.stopPropagation();
              speak(peekWord.lemma, 0.92);
            }}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line bg-paper/60 text-accent transition-colors hover:border-accent/50"
          >
            <Volume2 size={14} strokeWidth={1.8} />
          </button>
          <span className="inline-flex shrink-0 items-center gap-1 text-[12px] text-accent">
            看详情 <ArrowRight size={13} strokeWidth={1.8} />
          </span>
        </div>
      )}

      {/* 缩放工具：手机放在画布下方，不压住任何一个热点 */}
      <div className="mt-2 flex items-center justify-between gap-3 md:absolute md:right-2 md:top-2 md:z-30 md:mt-0 md:justify-end">
        <span className="text-[11px] text-ink-3 md:hidden">双指缩放 · 放大后单指拖动</span>
        <div className="flex items-center gap-0.5 rounded-[8px] border border-line bg-paper/95 p-0.5 shadow-[0_1px_2px_rgba(37,35,31,0.08)]">
          <button
            type="button"
            onClick={() => zoomTo(scale - 0.5)}
            disabled={scale <= 1}
            aria-label="缩小"
            className="inline-flex h-9 w-9 items-center justify-center rounded-[8px] text-ink-2 transition-colors hover:bg-card hover:text-ink disabled:opacity-35 md:h-7 md:w-7"
          >
            <Minus size={13} strokeWidth={2} />
          </button>
          <span className="w-9 text-center font-mono text-[11px] text-ink-3">{Math.round(scale * 100)}%</span>
          <button
            type="button"
            onClick={() => zoomTo(scale + 0.5)}
            disabled={scale >= 3}
            aria-label="放大"
            className="inline-flex h-9 w-9 items-center justify-center rounded-[8px] text-ink-2 transition-colors hover:bg-card hover:text-ink disabled:opacity-35 md:h-7 md:w-7"
          >
            <Plus size={13} strokeWidth={2} />
          </button>
          <button
            type="button"
            onClick={reset}
            aria-label="复位"
            className="inline-flex h-9 w-9 items-center justify-center rounded-[8px] text-ink-2 transition-colors hover:bg-card hover:text-ink md:h-7 md:w-7"
          >
            <RotateCcw size={12} strokeWidth={2} />
          </button>
        </div>
      </div>

      <div className="mt-2 hidden items-center justify-between gap-3 font-mono text-[11px] md:flex">
        <span className="hidden uppercase tracking-[0.14em] text-ink-3 sm:inline">{footerLeft}</span>
        <span className="text-ink-2">{footerRight}</span>
      </div>
    </div>
  );
}
