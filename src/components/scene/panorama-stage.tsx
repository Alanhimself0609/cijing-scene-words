"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, Minus, Plus, RotateCcw, Volume2 } from "lucide-react";
import { cn } from "@/lib/cn";
import { speak, stopSpeech } from "@/lib/speech";
import type { Word } from "@/data/scene";

type Props = {
  image: string;
  imageAlt: string;
  words: Word[];
  showEnglish: boolean;
  focusId?: string | null;
  /** 画幅比例：默认 16:9；AI 场景按真实全景尺寸传 3:2 之类，热点才对得上 */
  aspect?: string;
  onOpenDetail: (wordId: string) => void;
};

/** 两个序号显示位置的最小中心距，保证 40px 命中区不重叠 */
const MIN_DIST = 44;
/** 距画布边缘的安全边距，保证命中区不被裁掉 */
const PAD = 24;

type Dot = { x: number; y: number; ax: number; ay: number; moved: boolean };

/**
 * 序号避让：物体锚点固定不动，序号显示位置做弹性松弛。
 * 相邻序号中心距不足 MIN_DIST 时左右推开，同时被锚点轻轻拉回；
 * 位移超过阈值就用一条细引线连回真实物体。
 */
function relax(anchors: { ax: number; ay: number }[], w: number, h: number): Dot[] {
  const pts = anchors.map((a) => ({ x: a.ax, y: a.ay, ax: a.ax, ay: a.ay }));

  const separate = () => {
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        const a = pts[i];
        const b = pts[j];
        let dx = b.x - a.x;
        let dy = b.y - a.y;
        let d = Math.hypot(dx, dy);
        if (d >= MIN_DIST) continue;
        if (d < 0.001) {
          dx = Math.cos(i * 2.4 + j * 1.7);
          dy = Math.sin(i * 2.4 + j * 1.7);
          d = 1;
        }
        const push = (MIN_DIST - d) / 2 + 0.3;
        a.x -= (dx / d) * push;
        a.y -= (dy / d) * push;
        b.x += (dx / d) * push;
        b.y += (dy / d) * push;
      }
    }
  };

  const clamp = () => {
    for (const p of pts) {
      p.x = Math.max(PAD, Math.min(w - PAD, p.x));
      p.y = Math.max(PAD, Math.min(h - PAD, p.y));
    }
  };

  for (let it = 0; it < 200; it++) {
    separate();
    const pull = it < 140 ? 0.08 : 0.01;
    for (const p of pts) {
      p.x += (p.ax - p.x) * pull;
      p.y += (p.ay - p.y) * pull;
    }
    clamp();
  }
  // 收尾：只推不拉，确保最终没有互相压住的命中区
  for (let it = 0; it < 40; it++) {
    separate();
    clamp();
  }

  return pts.map((p) => ({
    x: p.x,
    y: p.y,
    ax: p.ax,
    ay: p.ay,
    moved: Math.hypot(p.x - p.ax, p.y - p.ay) > 6,
  }));
}

export function PanoramaStage({ image, imageAlt, words, showEnglish, focusId, aspect = "16 / 9", onOpenDetail }: Props) {
  const frameRef = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState({ w: 0, h: 0 });
  const [scale, setScale] = useState(1);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [hover, setHover] = useState<string | null>(null);
  const [active, setActive] = useState<string | null>(null);
  const [coarse, setCoarse] = useState(false);

  const spots = useMemo(() => words.filter((w) => w.scene === "panorama"), [words]);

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

  useEffect(() => stopSpeech, []);

  // 从单词详情带 ?focus 回来：直接展开这一条，并把画布滚到视野里
  useEffect(() => {
    if (!focusId) return;
    setActive(focusId);
    frameRef.current?.scrollIntoView({ block: "center", behavior: "smooth" });
  }, [focusId]);

  const layout = useMemo(() => {
    if (!box.w || !box.h) return [];
    const anchors = spots.map((w) => {
      const ax = (w.anchor?.x ?? w.hotspot.x + w.hotspot.w / 2) * box.w;
      const ay = (w.anchor?.y ?? w.hotspot.y + w.hotspot.h / 2) * box.h;
      return { ax, ay };
    });
    return relax(anchors, box.w, box.h);
  }, [spots, box.w, box.h]);

  const clampPos = useCallback(
    (s: number, x: number, y: number) => {
      const maxX = ((s - 1) * box.w) / 2;
      const maxY = ((s - 1) * box.h) / 2;
      return { x: Math.max(-maxX, Math.min(maxX, x)), y: Math.max(-maxY, Math.min(maxY, y)) };
    },
    [box.w, box.h]
  );

  const zoomTo = (next: number) => {
    const s = Math.max(1, Math.min(3, next));
    setScale(s);
    setPos((p) => clampPos(s, p.x, p.y));
  };

  useEffect(() => {
    setPos((p) => clampPos(scale, p.x, p.y));
  }, [scale, clampPos]);

  const reset = () => {
    setScale(1);
    setPos({ x: 0, y: 0 });
  };

  // 桌面滚轮缩放：只在画布内生效，不劫持页面滚动
  useEffect(() => {
    const el = frameRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      setScale((s) => {
        const next = Math.max(1, Math.min(3, s - Math.sign(e.deltaY) * 0.3));
        setPos((p) => clampPos(next, p.x, p.y));
        return next;
      });
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [clampPos]);

  // 双指缩放 / 放大后拖动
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
      setPos((p) => clampPos(s, p.x, p.y));
      suppressed.current = true;
      return;
    }

    if (drag.current) {
      const dx = e.clientX - drag.current.x;
      const dy = e.clientY - drag.current.y;
      drag.current.moved = Math.max(drag.current.moved, Math.hypot(dx, dy));
      if (drag.current.moved > 6) suppressed.current = true;
      setPos(clampPos(scale, drag.current.px + dx, drag.current.py + dy));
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

  // 桌面悬停：先出英文，停 250ms 再发音，扫过一片不会连珠炮
  const hoverTimer = useRef<number | null>(null);
  useEffect(
    () => () => {
      if (hoverTimer.current) window.clearTimeout(hoverTimer.current);
    },
    []
  );

  const enter = (w: Word) => {
    if (coarse) return;
    setHover(w.id);
    if (hoverTimer.current) window.clearTimeout(hoverTimer.current);
    hoverTimer.current = window.setTimeout(() => speak(w.lemma, 1), 250);
  };

  const leave = () => {
    setHover(null);
    if (hoverTimer.current) window.clearTimeout(hoverTimer.current);
    hoverTimer.current = null;
  };

  const tap = (w: Word) => {
    if (suppressed.current) return;
    if (!coarse) {
      onOpenDetail(w.id);
      return;
    }
    if (active === w.id) {
      setActive(null);
      stopSpeech();
      return;
    }
    setActive(w.id);
    speak(w.lemma, 1);
  };

  const activeWord = active ? words.find((w) => w.id === active) : undefined;

  return (
    <div>
      <div
        ref={frameRef}
        onClick={(e) => {
          if (!(e.target as Element).closest("button")) {
            setActive(null);
            leave();
          }
        }}
        className="relative overflow-hidden rounded-[8px] border border-line bg-paper shadow-paper"
        style={{ aspectRatio: aspect, touchAction: "none" }}
        data-testid="panorama-frame"
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        onPointerLeave={() => {
          pointers.current.clear();
          drag.current = null;
          pinch.current = null;
          leave();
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
            draggable={false}
            className="pointer-events-none h-full w-full select-none object-contain"
            data-testid="panorama-img"
          />

          {/* 引线层：物体锚点 → 被让开的序号显示位置 */}
          {box.w > 0 && (
            <svg
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              width="100%"
              height="100%"
              viewBox={`0 0 ${box.w} ${box.h}`}
            >
              {layout.map((d, i) =>
                d.moved ? (
                  <line
                    key={`ln-${spots[i].id}`}
                    x1={d.ax}
                    y1={d.ay}
                    x2={d.x}
                    y2={d.y}
                    stroke="rgba(37,35,31,0.42)"
                    strokeWidth={1.1 / scale}
                    strokeDasharray={`${3 / scale} ${2.5 / scale}`}
                  />
                ) : null
              )}
              {layout.map((d, i) =>
                d.moved ? (
                  <circle
                    key={`pt-${spots[i].id}`}
                    cx={d.ax}
                    cy={d.ay}
                    r={2.4 / scale}
                    fill="rgba(182,83,50,0.6)"
                  />
                ) : null
              )}
            </svg>
          )}

          {spots.map((w, i) => {
            const d = layout[i];
            if (!d) return null;
            const isHot = hover === w.id || active === w.id;
            const labelOn = showEnglish || isHot;
            // 标签贴边就翻到上下另一侧，避免被画布裁掉
            const below = d.y < 34 ? true : d.y > box.h - 34 ? false : i % 2 === 0;
            const align = d.x < box.w * 0.16 ? "left-0" : d.x > box.w * 0.84 ? "right-0" : "left-1/2 -translate-x-1/2";
            return (
              <button
                key={w.id}
                type="button"
                onPointerEnter={() => enter(w)}
                onPointerLeave={leave}
                onMouseEnter={() => enter(w)}
                onMouseLeave={leave}
                onFocus={() => enter(w)}
                onBlur={leave}
                onClick={() => tap(w)}
                data-word={w.id}
                data-index={w.index}
                style={{
                  left: `${d.x}px`,
                  top: `${d.y}px`,
                  transform: `translate(-50%, -50%) scale(${1 / scale})`,
                }}
                aria-label={`${String(w.index).padStart(2, "0")} ${w.lemma}：${w.life.zh}`}
                className="absolute z-10 inline-flex h-10 w-10 items-center justify-center rounded-full md:h-11 md:w-11"
              >
                <span
                  className={cn(
                    "inline-flex items-center justify-center rounded-full border font-mono leading-none transition-colors duration-[var(--duration-fast)]",
                    coarse ? "h-[20px] w-[20px] text-[11px]" : "h-[22px] w-[22px] text-[12px]",
                    isHot
                      ? "border-forest bg-forest text-paper"
                      : "border-ink/22 bg-paper/60 text-ink"
                  )}
                >
                  {String(w.index).padStart(2, "0")}
                </span>

                {labelOn && (
                  <span
                    className={cn(
                      "pointer-events-none absolute z-20 whitespace-nowrap rounded-[4px] border border-line bg-paper/95 px-1.5 py-[3px] font-en text-[11px] leading-none text-ink md:text-[12px]",
                      below ? "top-[calc(100%-2px)]" : "bottom-[calc(100%-2px)]",
                      align
                    )}
                  >
                    {w.lemma}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* 手机点序号后的词条：放在画布下方，不遮挡插画 */}
      {coarse && activeWord && (
        <div className="fade-enter mt-2 flex items-center gap-2.5 rounded-[8px] border border-line bg-card px-3 py-2">
          <button
            type="button"
            aria-label={`再读一遍 ${activeWord.lemma}`}
            onClick={() => speak(activeWord.lemma, 0.92)}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line bg-paper/60 text-accent"
          >
            <Volume2 size={14} strokeWidth={1.8} />
          </button>
          <div className="min-w-0 flex-1">
            <div className="flex items-baseline gap-2">
              <span className="font-mono text-[10.5px] text-ink-3">
                {String(activeWord.index).padStart(2, "0")}
              </span>
              <span className="font-en text-[20px] leading-none text-ink">{activeWord.lemma}</span>
              <span className="font-mono text-[11px] text-ink-3">{activeWord.ipa}</span>
            </div>
            <p className="mt-1 truncate text-[12.5px] text-ink-2">{activeWord.life.zh}</p>
          </div>
          <button
            type="button"
            onClick={() => onOpenDetail(activeWord.id)}
            className="inline-flex shrink-0 items-center gap-1 text-[12px] text-accent"
          >
            详情 <ArrowRight size={13} strokeWidth={1.8} />
          </button>
        </div>
      )}

      {/* 缩放条：始终在画布外，不压图片和序号 */}
      <div className="mt-2 flex items-center justify-between gap-3">
        <span className="text-[11px] text-ink-3">
          {coarse ? "点序号看词 · 双指缩放 · 放大后拖动" : "悬停序号发音 · 滚轮缩放 · 放大后拖动"}
        </span>
        <div className="flex items-center gap-0.5 rounded-[8px] border border-line bg-paper/95 p-0.5">
          <button
            type="button"
            onClick={() => zoomTo(scale - 0.5)}
            disabled={scale <= 1}
            aria-label="缩小"
            className="inline-flex h-9 w-9 items-center justify-center rounded-[8px] text-ink-2 transition-colors hover:bg-card hover:text-ink disabled:opacity-35 md:h-8 md:w-8"
          >
            <Minus size={13} strokeWidth={2} />
          </button>
          <span className="w-9 text-center font-mono text-[11px] text-ink-3">{Math.round(scale * 100)}%</span>
          <button
            type="button"
            onClick={() => zoomTo(scale + 0.5)}
            disabled={scale >= 3}
            aria-label="放大"
            className="inline-flex h-9 w-9 items-center justify-center rounded-[8px] text-ink-2 transition-colors hover:bg-card hover:text-ink disabled:opacity-35 md:h-8 md:w-8"
          >
            <Plus size={13} strokeWidth={2} />
          </button>
          <button
            type="button"
            onClick={reset}
            aria-label="复位"
            className="inline-flex h-9 w-9 items-center justify-center rounded-[8px] text-ink-2 transition-colors hover:bg-card hover:text-ink md:h-8 md:w-8"
          >
            <RotateCcw size={12} strokeWidth={2} />
          </button>
        </div>
      </div>
    </div>
  );
}
