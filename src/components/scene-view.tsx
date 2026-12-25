"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, CheckCircle2, Languages } from "lucide-react";
import { cn } from "@/lib/cn";
import { readSession, writeSession } from "@/lib/local-store";
import { markSense, readLearning, senseStatus, type MarkStatus } from "@/lib/learning";
import { stopSpeech } from "@/lib/speech";
import type { SceneEntry } from "@/data/scene-catalog";
import type { Word } from "@/data/scene";
import { PanoramaStage } from "@/components/scene/panorama-stage";
import { WordCards, type CardFilter } from "@/components/scene/word-cards";

type View = "panorama" | "cards";

type SavedUi = {
  view: View;
  filter: CardFilter;
  showEnglish: boolean;
  scrollY: number;
};

const uiKey = (sceneId: string) => `sn.scene.v2.ui.${sceneId}`;

type Props = {
  scene: SceneEntry;
  /** 该场景的词表：固定体验场景来自本地，AI 场景来自服务端场景数据 */
  words: Word[];
  /** 全景画幅比例（默认 16:9；AI 场景按真实像素比例） */
  panoramaAspect?: string;
  /** 单词详情地址（AI 词条走 /wordbank/:id） */
  detailHref?: (wordId: string) => string;
  /** 场景来源提示（如「部分能力降级」「图片已备份在本机浏览器」），放在标题下 */
  sourceNotice?: React.ReactNode;
};

/**
 * 场景学习页（V2 第二阶段）：只保留两个视图。
 * 全景图 = 半透明序号热点 + 缩放平移；单词卡 = 独立插画 + 会 / 不会 标记。
 * 音标、双义、例句、联想、搭配、造句都在词条详情层，这里不重复。
 */
export function SceneView({ scene, words, panoramaAspect, detailHref, sourceNotice }: Props) {
  const router = useRouter();

  const [view, setView] = useState<View>("panorama");
  const [filter, setFilter] = useState<CardFilter>("all");
  const [showEnglish, setShowEnglish] = useState(false);
  const [focusId, setFocusId] = useState<string | null>(null);
  const [marks, setMarks] = useState<Record<string, MarkStatus>>({});
  const [restored, setRestored] = useState(false);
  /** 从词库「按场景复习」进来：只看不会，标完给一次撤销机会 */
  const [reviewMode, setReviewMode] = useState(false);
  const [undo, setUndo] = useState<{ wordId: string; lemma: string } | null>(null);

  const scrollYRef = useRef(0);

  /* ---------- 恢复标记、视图与浏览位置 ---------- */
  useEffect(() => {
    const map = readLearning();
    const next: Record<string, MarkStatus> = {};
    for (const w of words) next[w.id] = senseStatus(w.id, "word", map);
    setMarks(next);

    const params = new URLSearchParams(window.location.search);
    const review = params.get("review");
    let savedScroll = 0;
    if (review === "unknown") {
      // 复习模式优先：直接进单词卡、只看不会
      setReviewMode(true);
      setView("cards");
      setFilter("unknown");
    } else {
      const saved = readSession<Partial<SavedUi>>(uiKey(scene.sceneId), {});
      if (saved.view === "panorama" || saved.view === "cards") setView(saved.view);
      if (saved.filter === "all" || saved.filter === "known" || saved.filter === "unknown") setFilter(saved.filter);
      if (typeof saved.showEnglish === "boolean") setShowEnglish(saved.showEnglish);
      if (typeof saved.scrollY === "number") savedScroll = saved.scrollY;
    }

    const f = params.get("focus");
    if (f && words.some((w) => w.id === f)) {
      setFocusId(f);
      setView("cards");
    } else if (review !== "unknown" && typeof savedScroll === "number" && savedScroll > 0) {
      window.setTimeout(() => window.scrollTo({ top: savedScroll, behavior: "auto" }), 60);
    }
    setRestored(true);
  }, [scene.sceneId, words]);

  /* 撤销提示 6 秒后自动收起 */
  useEffect(() => {
    if (!undo) return;
    const t = setTimeout(() => setUndo(null), 6000);
    return () => clearTimeout(t);
  }, [undo]);

  // 从详情页回来带 focus：滚到那张卡
  useEffect(() => {
    if (!restored || !focusId || view !== "cards") return;
    const el = document.getElementById(`word-${focusId}`);
    if (!el) return;
    window.setTimeout(() => el.scrollIntoView({ block: "center", behavior: "smooth" }), 80);
  }, [restored, focusId, view]);

  // 离开页面时收起还在读的发音
  useEffect(() => stopSpeech, []);

  const persist = useCallback(
    (withScroll: boolean) => {
      const data: SavedUi = {
        view,
        // 复习模式的一次性筛选不写进普通浏览状态，下次进来还是「全部」
        filter: reviewMode ? "all" : filter,
        showEnglish,
        scrollY: withScroll ? window.scrollY : scrollYRef.current,
      };
      writeSession(uiKey(scene.sceneId), data);
    },
    [view, filter, showEnglish, scene.sceneId, reviewMode]
  );

  useEffect(() => {
    if (!restored) return;
    persist(true);
    let last = 0;
    const onScroll = () => {
      const now = Date.now();
      if (now - last < 500) return;
      last = now;
      persist(true);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [restored, persist]);

  /** 进单词详情：先记住当前滚动位置，回来时原地继续 */
  const openDetail = (wordId: string) => {
    scrollYRef.current = window.scrollY;
    persist(true);
    stopSpeech();
    router.push(detailHref ? detailHref(wordId) : `/words/${wordId}`);
  };

  /** 会 / 不会：立即写本机、原地更新；再点同一个按钮即取消标记 */
  const mark = (wordId: string, status: "known" | "unknown") => {
    const word = words.find((w) => w.id === wordId);
    const current = senseStatus(wordId, "word");
    const next: MarkStatus = current === status ? "unmarked" : status;
    markSense({
      wordId,
      senseId: "word",
      sceneId: scene.sceneId,
      status: next,
      lemma: word?.lemma,
    });
    // 复习模式里把「不会」改成「会」，给一次短暂撤销
    if (reviewMode && status === "known" && current === "unknown") {
      setUndo({ wordId, lemma: word?.lemma ?? "" });
    }
    setMarks((prev) => ({ ...prev, [wordId]: next }));
  };

  const undoMark = () => {
    if (!undo) return;
    markSense({
      wordId: undo.wordId,
      senseId: "word",
      sceneId: scene.sceneId,
      status: "unknown",
      lemma: undo.lemma,
    });
    setMarks((prev) => ({ ...prev, [undo.wordId]: "unknown" }));
    setUndo(null);
  };

  const switchView = (next: View) => {
    stopSpeech();
    setView(next);
  };

  const unknownLeft = words.filter((w) => (marks[w.id] ?? "unmarked") === "unknown").length;

  return (
    <div>
      {/* 顶部：返回 / 场景名 / 显示英文；手机端整体压到 44 + 36 */}
      <div className="flex items-center gap-2">
        <Link
          href={reviewMode ? "/wordbank/review" : "/library"}
          aria-label={reviewMode ? "回到复习列表" : "回到场景库"}
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line bg-card text-ink-2 transition-colors hover:border-line-strong hover:text-ink"
        >
          <ArrowLeft size={16} strokeWidth={1.7} />
        </Link>
        <h1 className="min-w-0 flex-1 truncate text-[18px] leading-tight text-ink md:text-[26px]">
          {scene.sceneName}
        </h1>
        {view === "panorama" && (
          <button
            type="button"
            onClick={() => setShowEnglish((v) => !v)}
            aria-pressed={showEnglish}
            className={cn(
              "inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full border px-2.5 text-[11.5px] transition-colors duration-[var(--duration-fast)]",
              showEnglish
                ? "border-forest/45 bg-forest-soft text-forest"
                : "border-line bg-card text-ink-2 hover:border-line-strong hover:text-ink"
            )}
          >
            <Languages size={13} strokeWidth={1.8} /> 英文
          </button>
        )}
      </div>

      {/* 全景图 / 单词卡 */}
      {sourceNotice && <div className="mt-2">{sourceNotice}</div>}
      <div className="mt-1.5 grid grid-cols-2 gap-1 rounded-[11px] border border-line bg-card p-1">
        {([
          { k: "panorama" as View, label: "全景图" },
          { k: "cards" as View, label: "单词卡" },
        ]).map((t) => (
          <button
            key={t.k}
            type="button"
            onClick={() => switchView(t.k)}
            aria-pressed={view === t.k}
            data-view={t.k}
            className={cn(
              "h-9 rounded-[8px] text-[12.5px] transition-colors duration-[var(--duration-fast)]",
              view === t.k ? "bg-forest text-paper" : "text-ink-2 hover:bg-paper hover:text-ink"
            )}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="mt-2">
        {reviewMode && (
          <div className="mb-2 flex items-center justify-between gap-2 rounded-[8px] border border-line bg-card px-3 py-2 text-[11.5px] text-ink-2">
            <span>复习模式 · 只显示标记「不会」的单词</span>
            <button type="button" onClick={() => setFilter("all")} className="shrink-0 text-forest underline underline-offset-4">
              看全部
            </button>
          </div>
        )}
        {view === "panorama" ? (
          <PanoramaStage
            image={scene.panoramaImage ?? scene.coverImage}
            imageAlt={`${scene.sceneName} 2.5D 全景插画`}
            words={words}
            showEnglish={showEnglish}
            focusId={focusId}
            aspect={panoramaAspect}
            onOpenDetail={openDetail}
          />
        ) : reviewMode && filter === "unknown" && unknownLeft === 0 ? (
          <div className="rounded-[8px] border border-line bg-card px-5 py-9 text-center">
            <CheckCircle2 size={26} strokeWidth={1.5} className="mx-auto text-forest" />
            <p className="mt-3 text-[16px] font-semibold text-ink">这一场景里不会的词都标完了</p>
            <p className="mt-1 text-[12.5px] text-ink-2">
              标记已经保存，词库进度也更新了。
            </p>
            <div className="mt-4 flex flex-col items-center gap-2 sm:flex-row sm:justify-center">
              <Link
                href="/wordbank/review"
                className="inline-flex h-11 items-center justify-center rounded-[8px] bg-forest px-4 text-[13.5px] font-medium text-paper"
              >
                返回复习列表
              </Link>
              <button
                type="button"
                onClick={() => setFilter("all")}
                className="inline-flex h-11 items-center justify-center rounded-[8px] border border-line-strong bg-card px-4 text-[13.5px] text-ink"
              >
                看全部单词
              </button>
            </div>
          </div>
        ) : (
          <WordCards
            words={words}
            atlases={scene.wordAtlases?.length ? scene.wordAtlases : scene.wordAtlas ? [scene.wordAtlas] : []}
            atlasGrid={scene.atlasGrid}
            marks={marks}
            filter={filter}
            onFilter={setFilter}
            onMark={mark}
            onOpenDetail={openDetail}
          />
        )}
      </div>

      {/* 标成「会」之后的一次撤销机会 */}
      {undo && (
        <div className="pointer-events-none fixed inset-x-0 bottom-24 z-50 flex justify-center px-4 md:bottom-8">
          <div className="fade-enter pointer-events-auto inline-flex items-center gap-2 rounded-full border border-line bg-card px-3 py-1.5 text-[12px] text-ink shadow-paper">
            <span className="font-en text-[13px]">{undo.lemma}</span> 已标为「会」
            <button
              type="button"
              onClick={undoMark}
              className="rounded-full border border-line px-2 py-0.5 text-[11.5px] text-forest"
            >
              撤销
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
