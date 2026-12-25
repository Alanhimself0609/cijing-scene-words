"use client";

import Link from "next/link";
import { ArrowLeft, ImageOff, Plus } from "lucide-react";
import type { SceneEntry } from "@/data/scene-catalog";

/** 未生成/不存在的场景占位：绝不渲染其它场景的全景与词表，避免路由串台 */
export function SceneUnavailable({ scene }: { scene?: SceneEntry }) {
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
            <ImageOff size={16} strokeWidth={1.7} />
          </span>
          <div className="min-w-0">
            <h1 className="text-[22px] leading-snug text-ink md:text-[26px]">
              {scene ? scene.sceneName : "没有找到这个场景"}
            </h1>
            <p className="mt-1.5 text-[12.5px] leading-[1.7] text-ink-2">
              {scene
                ? "这个场景还没有生成全景图与词集，所以这里不展示任何内容。"
                : "地址里的场景编号不存在，可能已被改名或删除。"}
            </p>
          </div>
        </div>

        {scene && (
          <dl className="mt-5 grid grid-cols-2 gap-2.5 border-t border-line pt-4 text-[11.5px] sm:grid-cols-4">
            {[
              ["场景编号", scene.sceneId],
              ["画风", scene.styleId],
              ["创建时间", scene.createdAt],
              ["生成状态", scene.generationStatus === "ready" ? "已生成" : "未生成"],
            ].map(([k, v]) => (
              <div key={k} className="min-w-0 rounded-[4px] border border-line bg-paper px-2.5 py-2">
                <dt className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-ink-3">{k}</dt>
                <dd className="mt-1 break-all font-mono text-[11.5px] text-ink-2">{v}</dd>
              </div>
            ))}
          </dl>
        )}

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <Link
            href="/library"
            className="inline-flex h-9 items-center gap-1 rounded-[8px] border border-line bg-card px-3 text-[12.5px] text-ink-2 hover:border-line-strong hover:text-ink"
          >
            回场景馆
          </Link>
          <Link
            href="/wordbank"
            className="inline-flex h-9 items-center gap-1 rounded-[8px] border border-line bg-card px-3 text-[12.5px] text-ink-2 hover:border-line-strong hover:text-ink"
          >
            先去逛 11,370 词库
          </Link>
          {scene?.origin === "user" && (
            <Link
              href="/create"
              className="inline-flex h-9 items-center gap-1 rounded-[8px] bg-forest px-3 text-[12.5px] font-medium text-paper hover:bg-[#2b4739]"
            >
              <Plus size={13} strokeWidth={2} /> 重新创建场景
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
