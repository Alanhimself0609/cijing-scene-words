"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

type Props = {
  src: string;
  /** 这张图集的总行列与这张卡对应第几格（从 1 开始） */
  index: number;
  cols?: number;
  rows?: number;
  /** 单格裁切微调：dx / dy 以格宽（格高）为 1，scale 为放大倍数 */
  crop?: { dx?: number; dy?: number; scale?: number };
  className?: string;
  alt?: string;
};

/**
 * 把「cols × rows」图集裁成单格。
 * 按容器的真实像素尺寸算缩放：整格完整放进卡片（多出来的边用纸色补），不拉伸、不切掉插画。
 */
export function AtlasCell({ src, index, cols = 4, rows = 3, crop, className, alt }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [nat, setNat] = useState<{ w: number; h: number } | null>(null);
  const [box, setBox] = useState<{ w: number; h: number } | null>(null);

  useEffect(() => {
    let alive = true;
    const img = new Image();
    img.onload = () => {
      if (alive) setNat({ w: img.naturalWidth, h: img.naturalHeight });
    };
    img.src = src;
    return () => {
      alive = false;
    };
  }, [src]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => setBox({ w: el.clientWidth, h: el.clientHeight });
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const col = ((index - 1) % cols) + (crop?.dx ?? 0);
  const row = Math.floor((index - 1) / cols) + (crop?.dy ?? 0);
  const zoom = crop?.scale ?? 1;

  const cellW = nat ? nat.w / cols : 0;
  const cellH = nat ? nat.h / rows : 0;
  const scale =
    nat && box && cellW > 0 && cellH > 0
      ? Math.min(box.w / cellW, box.h / cellH) * zoom
      : 0;

  return (
    <div
      ref={ref}
      role="img"
      aria-label={alt}
      className={cn("relative h-full w-full overflow-hidden bg-[#F4EFE3]", className)}
    >
      {scale > 0 && nat && box && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt=""
          aria-hidden="true"
          draggable={false}
          className="pointer-events-none absolute max-w-none select-none"
          style={{
            width: nat.w * scale,
            height: nat.h * scale,
            left: box.w / 2 - (col + 0.5) * cellW * scale,
            top: box.h / 2 - (row + 0.5) * cellH * scale,
          }}
        />
      )}
    </div>
  );
}
