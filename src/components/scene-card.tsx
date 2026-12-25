"use client";

import { useRef } from "react";
import Link from "next/link";
import { cn } from "@/lib/cn";

/**
 * 极简场景卡（V2 第三阶段）：只展示封面、名称、创建时间。
 * 场景库与「按场景复习」共用这一个组件，不各造一套。
 */

export type SceneCardData = {
  sceneId: string;
  sceneName: string;
  coverImage: string;
  createdAt: string;
};

function formatDate(iso: string) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, "0")}.${String(d.getDate()).padStart(2, "0")}`;
}

export function SceneCard({
  scene,
  href,
  onManage,
  className,
}: {
  scene: SceneCardData;
  href: string;
  onManage?: (scene: SceneCardData) => void;
  className?: string;
}) {
  const timer = useRef<number | null>(null);

  const clearTimer = () => {
    if (timer.current !== null) {
      window.clearTimeout(timer.current);
      timer.current = null;
    }
  };

  return (
    <Link
      href={href}
      data-scene={scene.sceneId}
      onContextMenu={(e) => {
        if (!onManage) return;
        e.preventDefault();
        onManage(scene);
      }}
      onTouchStart={() => {
        if (!onManage) return;
        clearTimer();
        timer.current = window.setTimeout(() => onManage(scene), 550);
      }}
      onTouchEnd={clearTimer}
      onTouchMove={clearTimer}
      className={cn(
        "group block overflow-hidden rounded-[8px] border border-line bg-card transition-colors duration-[var(--duration-hover)] hover:border-line-strong",
        className
      )}
    >
      <div className="aspect-[4/3] overflow-hidden bg-[#F1EBDF]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={scene.coverImage}
          alt={`${scene.sceneName} 封面`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-[var(--duration-hover)] ease-out group-hover:scale-[1.02]"
        />
      </div>
      <div className="px-3 py-2.5">
        <h3 className="truncate text-[15px] font-semibold leading-snug text-ink">{scene.sceneName}</h3>
        <p className="mt-0.5 font-mono text-[11px] tracking-[0.06em] text-ink-3">
          {formatDate(scene.createdAt)}
        </p>
      </div>
    </Link>
  );
}

/** 场景网格：桌面 4 列 / 平板 3 列 / 手机 2 列 */
export function SceneGrid({ children }: { children: React.ReactNode }) {
  return <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 xl:grid-cols-4">{children}</div>;
}
