"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { Lock, LockOpen, RefreshCw, Sparkles, X } from "lucide-react";
import { Button } from "@/components/ui";
import { cn } from "@/lib/cn";
import {
  getExams,
  getScenes,
  recommendWords,
  replaceWord,
  WordbankError,
  type ExamItem,
  type RecommendMeta,
  type RecommendedWord,
  type SceneItem,
} from "@/lib/wordbank-api";

const LIMIT = 12;
const USER_KEY = "sn.admin.lab.user";

/** 内部选词工作台：算法权重、锁定、换词都在这里；普通用户页面不出现这些 */
export default function AdminWordbankLabPage() {
  const [scenes, setScenes] = useState<SceneItem[]>([]);
  const [groups, setGroups] = useState<{ slug: string; nameZh: string }[]>([]);
  const [exams, setExams] = useState<ExamItem[]>([]);
  const [scene, setScene] = useState("boxing");
  const [examSlugs, setExamSlugs] = useState<string[]>(["cet4"]);
  const [items, setItems] = useState<RecommendedWord[]>([]);
  const [meta, setMeta] = useState<RecommendMeta | null>(null);
  const [locked, setLocked] = useState<string[]>([]);
  const [state, setState] = useState<"loading" | "ready" | "failed">("loading");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [swap, setSwap] = useState<{ lemma: string; id: string; items: RecommendedWord[]; error: string | null } | null>(null);

  const edition = useMemo(() => {
    try {
      return localStorage.getItem(USER_KEY) ?? "admin-lab";
    } catch {
      return "admin-lab";
    }
  }, []);

  const load = useCallback(
    async (nextScene: string, nextExams: string[], keepLocked: string[]) => {
      setState("loading");
      setError("");
      try {
        const res = await recommendWords({ scene: nextScene, exams: nextExams, limit: LIMIT, userKey: edition, locked: keepLocked });
        setItems(res.items);
        setMeta(res.meta);
        setState("ready");
      } catch (err) {
        setItems([]);
        setMeta(null);
        setState("failed");
        setError(err instanceof WordbankError ? err.message : "推荐接口异常");
      }
    },
    [edition]
  );

  useEffect(() => {
    let alive = true;
    Promise.all([getScenes(), getExams()])
      .then(([s, e]) => {
        if (!alive) return;
        setScenes(s.items);
        setGroups(s.groups);
        setExams(e.items);
        void load("boxing", ["cet4"], []);
      })
      .catch((err) => {
        if (!alive) return;
        setState("failed");
        setError(err instanceof WordbankError ? err.message : "词库接口异常");
      });
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const reroll = async () => {
    setBusy(true);
    await load(scene, examSlugs, locked);
    setBusy(false);
  };

  const openSwap = async (word: RecommendedWord) => {
    setSwap({ lemma: word.lemma, id: word.id, items: [], error: null });
    try {
      const res = await replaceWord({
        scene,
        exams: examSlugs,
        replaceWordId: word.id,
        currentIds: items.map((i) => i.id),
        userKey: edition,
        locked,
        limit: 3,
      });
      const occupied = new Set([...items.map((i) => i.id), ...locked]);
      const cands = res.items.filter((c) => !occupied.has(c.id) && c.id !== word.id);
      setSwap({
        lemma: word.lemma,
        id: word.id,
        items: cands,
        error: cands.length ? null : "同场景没有可替换候选，未做填充。",
      });
    } catch (err) {
      setSwap({ lemma: word.lemma, id: word.id, items: [], error: err instanceof WordbankError ? err.message : "换词失败" });
    }
  };

  const applySwap = (candidate: RecommendedWord) => {
    if (!swap) return;
    setItems((prev) => prev.map((w) => (w.id === swap.id ? candidate : w)));
    setSwap(null);
  };

  return (
    <div className="container-page page-enter pb-16 pt-6 md:pt-10">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-3">Internal · 内部工具</p>
          <h1 className="mt-1 text-[24px] leading-snug text-ink md:text-[28px]">算法权重与调试选词</h1>
        </div>
        <Button variant="outline" size="sm" onClick={() => void reroll()} disabled={busy}>
          <Sparkles size={13} /> {busy ? "推荐中…" : "重新推荐未锁定"}
        </Button>
      </div>

      <p className="mt-2 max-w-[70ch] text-[12.5px] leading-[1.7] text-ink-2">
        权重固定为 场景 35 / 考试 25 / 多义 15 / 可视化 15 / 词频 10，全部走本地数据库，不调用任何付费模型。
        这个页面只给内部核对用，不属于普通用户产品路径。
      </p>

      <div className="mt-4 flex flex-wrap items-center gap-2.5 rounded-[8px] border border-line bg-card p-3">
        <label htmlFor="scene" className="text-[12px] text-ink-3">
          场景
        </label>
        <select
          id="scene"
          value={scene}
          onChange={(e) => {
            setScene(e.target.value);
            setLocked([]);
            void load(e.target.value, examSlugs, []);
          }}
          className="h-9 min-w-[160px] max-w-[240px] rounded-[6px] border border-line bg-paper px-2 text-[13px] text-ink"
        >
          {groups.map((g) => (
            <optgroup key={g.slug} label={g.nameZh}>
              {scenes
                .filter((s) => s.groupSlug === g.slug)
                .map((s) => (
                  <option key={s.slug} value={s.slug}>
                    {s.nameZh} · {s.wordCount} 词
                  </option>
                ))}
            </optgroup>
          ))}
        </select>
        <div className="flex flex-wrap gap-1.5">
          {exams.map((e) => {
            const on = examSlugs.includes(e.slug);
            return (
              <button
                key={e.slug}
                onClick={() => {
                  const next = on ? examSlugs.filter((s) => s !== e.slug) : [...examSlugs, e.slug];
                  setExamSlugs(next);
                  void load(scene, next, locked);
                }}
                aria-pressed={on}
                className={cn(
                  "h-8 rounded-[6px] border px-2 text-[11.5px] transition-colors",
                  on ? "border-forest/40 bg-forest-soft text-forest" : "border-line bg-paper text-ink-2 hover:text-ink"
                )}
              >
                {e.nameZh}
                <span className="ml-1 font-mono text-[10px] text-ink-3">{e.tagCount}</span>
              </button>
            );
          })}
        </div>
        <span className="ml-auto font-mono text-[10.5px] text-ink-3">
          {meta ? `候选 ${meta.sceneCandidateTotal} · 打分 ${meta.evaluated}` : "—"}
        </span>
      </div>

      {state === "failed" && (
        <p className="mt-3 rounded-[8px] border border-accent/35 bg-accent-soft/40 px-3 py-2 text-[12px] text-accent">
          {error || "词库未连接"}（这里不放假数据，后端恢复后再试）
        </p>
      )}

      <div className="mt-3 overflow-hidden rounded-[8px] border border-line bg-card">
        <div className="flex items-center justify-between border-b border-line bg-paper/50 px-3 py-2">
          <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-3">
            {items.length} / {LIMIT} words · 锁定 {locked.length}
          </span>
          <span className="text-[11px] text-ink-3">换词只改文本，不生成图片</span>
        </div>
        <ul className="divide-y divide-line/70">
          {state === "loading" && (
            <li className="px-3 py-6 text-[12.5px] text-ink-3">正在取词…</li>
          )}
          {items.map((w, i) => {
            const on = locked.includes(w.id);
            return (
              <li key={w.id} className="flex items-start gap-2 px-3 py-2.5">
                <span className="mt-1 w-5 shrink-0 font-mono text-[11px] text-ink-3">{String(i + 1).padStart(2, "0")}</span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                    <span className="font-en text-[18px] leading-none text-ink">{w.lemma}</span>
                    {w.phoneticUk && <span className="font-mono text-[11px] text-ink-2">{w.phoneticUk}</span>}
                    {w.matchScore != null && <span className="font-mono text-[10.5px] text-ink-3">{w.matchScore} 分</span>}
                    {on && <span className="rounded-[3px] border border-accent/30 bg-accent-soft px-1 text-[10.5px] text-accent">锁定</span>}
                  </div>
                  <p className="mt-1 text-[12px] text-ink-2">
                    {w.sceneGloss.glossZh ?? w.glossZh ?? "释义待补"}
                    {w.sceneGloss.reviewStatus === "pending" && (
                      <span className="ml-1 text-[10.5px] text-amber">待审</span>
                    )}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-1">
                  <button
                    onClick={() => setLocked((prev) => (on ? prev.filter((x) => x !== w.id) : [...prev, w.id]))}
                    aria-label={on ? `解锁 ${w.lemma}` : `锁定 ${w.lemma}`}
                    className={cn("inline-flex h-9 w-9 items-center justify-center rounded-[6px]", on ? "text-accent" : "text-ink-3 hover:text-ink")}
                  >
                    {on ? <Lock size={14} /> : <LockOpen size={14} />}
                  </button>
                  <button
                    onClick={() => void openSwap(w)}
                    disabled={on}
                    className="inline-flex h-9 items-center gap-1 rounded-[6px] px-2 text-[11.5px] text-ink-3 hover:text-accent disabled:opacity-35"
                  >
                    <RefreshCw size={12} /> 换词
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      {swap &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-ink/25 px-3"
            role="dialog"
            aria-modal="true"
            aria-label={`换掉 ${swap.lemma}`}
            onClick={() => setSwap(null)}
          >
            <div
              className="sheet-enter w-full max-w-[460px] rounded-[8px] border border-line bg-card p-4 shadow-paper"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-[16px] font-semibold text-ink">
                  换掉 <span className="font-en font-normal">{swap.lemma}</span>
                </h3>
                <button onClick={() => setSwap(null)} aria-label="关闭" className="text-ink-3 hover:text-ink">
                  <X size={15} />
                </button>
              </div>
              {swap.error && <p className="mt-3 text-[12px] text-accent">{swap.error}</p>}
              {!swap.error && swap.items.length === 0 && <p className="mt-3 text-[12px] text-ink-3">正在找候选…</p>}
              <ul className="mt-3 space-y-2">
                {swap.items.map((c) => (
                  <li key={c.id}>
                    <button
                      onClick={() => applySwap(c)}
                      className="w-full rounded-[8px] border border-line bg-paper/60 px-3 py-2 text-left hover:border-line-strong"
                    >
                      <span className="font-en text-[16px] text-ink">{c.lemma}</span>
                      {c.matchScore != null && <span className="ml-2 font-mono text-[10.5px] text-ink-3">{c.matchScore} 分</span>}
                      <p className="mt-0.5 text-[12px] text-ink-2">{c.sceneGloss.glossZh ?? "释义待补"}</p>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
