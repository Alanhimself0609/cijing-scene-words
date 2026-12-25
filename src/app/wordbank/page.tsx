"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight, RotateCcw, Search, ServerCrash, X } from "lucide-react";
import { Button } from "@/components/ui";
import { cn } from "@/lib/cn";
import { GOAL_OPTIONS, readPrefs, writePrefs, type GoalKey } from "@/lib/prefs";
import { learningSummary, readLearning, recordsByLemma } from "@/lib/learning";
import { getExams, listWords, WordbankError, type ExamItem, type WordbankWord, type WordListPage } from "@/lib/wordbank-api";

type FilterKey = "all" | "new" | "known" | "unknown";
type Mark = "known" | "unknown";

const PAGE_SIZE = 20;

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: "all", label: "全部" },
  { key: "known", label: "会" },
  { key: "unknown", label: "不会" },
  { key: "new", label: "未学" },
];

const STATUS_STYLE: Record<Mark | "new", { label: string; className: string }> = {
  known: { label: "已认识", className: "border-forest/35 bg-forest-soft text-forest" },
  unknown: { label: "不会", className: "border-accent/40 bg-accent-soft text-accent" },
  new: { label: "未学习", className: "border-line bg-paper text-ink-3" },
};

function glossOf(word: WordbankWord): string | null {
  // 顶层 glossZh 取的是「主要词性」的义项，虚词常常错位；这里按义项顺序取真实中文
  const list = word.senses.map((s) => s.glossZh).filter((g): g is string => Boolean(g && g.trim()));
  const unique = [...new Set(list)];
  if (unique.length) return unique.slice(0, 2).join(" · ");
  return word.glossZh ?? null;
}

function WordRow({ word, mark }: { word: WordbankWord; mark: Mark | null }) {
  const st = STATUS_STYLE[mark ?? "new"];
  const gloss = glossOf(word);
  return (
    <Link
      href={`/wordbank/${word.id}`}
      data-lemma={word.lemma}
      className="flex h-16 items-center gap-3 border-b border-line/70 px-3 transition-colors last:border-b-0 hover:bg-paper/50 md:px-4"
    >
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
          <span className="font-en text-[18px] leading-none text-ink">{word.lemma}</span>
          {word.phoneticUk && <span className="font-mono text-[11px] text-ink-2">{word.phoneticUk}</span>}
        </div>
        <p className="mt-1 line-clamp-1 text-[12.5px] text-ink-2">
          {gloss ?? <span className="text-ink-3">这条记录没有中文释义</span>}
        </p>
      </div>
      {mark ? (
        <span
          className={cn(
            "shrink-0 rounded-[4px] border px-2 py-[3px] text-[10.5px] leading-none",
            st.className
          )}
        >
          {st.label}
        </span>
      ) : (
        <span className="shrink-0 text-[11px] leading-none text-ink-3/65">{st.label}</span>
      )}
    </Link>
  );
}

export default function WordbankPage() {
  const [goal, setGoal] = useState<GoalKey>("cet4");
  const [exams, setExams] = useState<ExamItem[]>([]);
  const [metaState, setMetaState] = useState<"loading" | "ready" | "failed">("loading");

  const [input, setInput] = useState("");
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<FilterKey>("all");
  const [page, setPage] = useState(0);

  const [list, setList] = useState<WordListPage | null>(null);
  const [listState, setListState] = useState<"loading" | "ready" | "failed">("loading");
  const [listError, setListError] = useState("");

  const [marks, setMarks] = useState<Record<string, Mark>>({});
  /** 本机标记过的词在数据库里的真实条目（用于「已认识 / 不会」列表与目标进度） */
  const [markedWords, setMarkedWords] = useState<WordbankWord[]>([]);
  const [markedState, setMarkedState] = useState<"idle" | "loading" | "ready">("idle");
  const [reloadKey, setReloadKey] = useState(0);

  const reloadLocal = useCallback(() => {
    const map = readLearning();
    setMarks(recordsByLemma(map));
    // 进度只用到 已学/待巩固 两项，学习汇总在「我的」里展示
    learningSummary(map);
  }, []);

  useEffect(() => {
    setGoal(readPrefs().goal);
    reloadLocal();
  }, [reloadLocal]);

  useEffect(() => {
    let alive = true;
    setMetaState("loading");
    getExams()
      .then((res) => {
        if (!alive) return;
        setExams(res.items);
        setMetaState("ready");
      })
      .catch(() => alive && setMetaState("failed"));
    return () => {
      alive = false;
    };
  }, [reloadKey]);

  /* 输入防抖，避免每敲一个字都打一次接口 */
  useEffect(() => {
    const t = setTimeout(() => {
      setQuery(input.trim());
      setPage(0);
    }, 320);
    return () => clearTimeout(t);
  }, [input]);

  /* 本机标记 → 数据库真实词条（词形对齐，数量很少，一次解决） */
  useEffect(() => {
    const lemmas = Object.keys(marks);
    if (!lemmas.length) {
      setMarkedWords([]);
      setMarkedState("ready");
      return;
    }
    let alive = true;
    setMarkedState("loading");
    Promise.all(lemmas.map((lemma) => listWords({ q: lemma, take: 4 }).catch(() => null)))
      .then((pages) => {
        if (!alive) return;
        const found = pages
          .map((p, i) => p?.items.find((w) => w.lemma.toLowerCase() === lemmas[i]) ?? null)
          .filter((w): w is WordbankWord => Boolean(w));
        setMarkedWords(found);
        setMarkedState("ready");
      })
      .catch(() => alive && setMarkedState("ready"));
    return () => {
      alive = false;
    };
  }, [marks, reloadKey]);

  /* 远程列表：全部 / 未学习 走服务端分页 */
  const needServer = filter === "all" || filter === "new";
  useEffect(() => {
    if (!needServer) return;
    let alive = true;
    setListState("loading");
    listWords({
      // 搜索时放开学习目标的限制，避免明明词库里有却搜不到
      exam: query ? undefined : goal,
      q: query || undefined,
      take: PAGE_SIZE,
      skip: page * PAGE_SIZE,
    })
      .then((res) => {
        if (!alive) return;
        setList(res);
        setListState("ready");
        setListError("");
      })
      .catch((err) => {
        if (!alive) return;
        setList(null);
        setListState("failed");
        setListError(err instanceof WordbankError ? err.message : "词库请求失败");
      });
    return () => {
      alive = false;
    };
  }, [needServer, goal, query, page, reloadKey]);

  const goalTotal = exams.find((e) => e.slug === goal)?.tagCount ?? 0;
  const goalLabel = GOAL_OPTIONS.find((g) => g.key === goal)?.label ?? "四级";

  /* 真实进度：总词数来自数据库，已学/会/不会来自本机记录，两者按词形对齐 */
  const progress = useMemo(() => {
    const inGoal = markedWords.filter((w) => w.examTags.some((t) => t.slug === goal));
    const learned = inGoal.length;
    const known = inGoal.filter((w) => marks[w.lemma.toLowerCase()] === "known").length;
    const due = inGoal.filter((w) => marks[w.lemma.toLowerCase()] === "unknown").length;
    return {
      total: goalTotal,
      learned,
      known,
      due,
      unlearned: Math.max(0, goalTotal - learned),
      percent: goalTotal ? (learned / goalTotal) * 100 : 0,
    };
  }, [markedWords, marks, goal, goalTotal]);

  const localList = useMemo(() => {
    const wanted: Mark = filter === "known" ? "known" : "unknown";
    return markedWords.filter((w) => {
      if (marks[w.lemma.toLowerCase()] !== wanted) return false;
      if (!w.examTags.some((t) => t.slug === goal)) return false;
      if (!query) return true;
      const q = query.toLowerCase();
      return w.lemma.toLowerCase().includes(q) || (w.glossZh ?? "").includes(query);
    });
  }, [markedWords, marks, filter, goal, query]);

  const rows = useMemo(() => {
    if (!needServer || !list) return [];
    // 过滤掉没有任何中文释义的异常词条，保证首屏干净可读
    const readable = list.items.filter((w) => {
      const glosses = w.senses.map((s) => s.glossZh).filter((g) => g && g.trim());
      return Boolean(w.glossZh?.trim() || glosses.length);
    });
    if (filter === "new") return readable.filter((w) => !marks[w.lemma.toLowerCase()]);
    return readable;
  }, [needServer, list, filter, marks]);

  const hiddenCount = needServer && list && filter === "new" ? list.items.length - rows.length : 0;

  const chooseGoal = (key: GoalKey) => {
    writePrefs({ goal: key });
    setGoal(key);
    setPage(0);
  };

  const markOf = (w: WordbankWord): Mark | null => marks[w.lemma.toLowerCase()] ?? null;

  return (
    <div className="container-page page-enter pt-4 md:pt-10">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <h1 className="text-[24px] leading-tight text-ink md:text-[30px]">词库</h1>
        <div className="flex items-center gap-2">
          <Link
            href="/wordbank/review"
            className="inline-flex h-10 items-center gap-1.5 rounded-[8px] border border-line-strong bg-card px-3 text-[12.5px] text-ink transition-colors hover:border-ink"
          >
            <RotateCcw size={13} strokeWidth={1.7} /> 按场景复习
          </Link>
        </div>
      </div>

      {/* 学习目标：4 类单行，375px 零换行 */}
      <div className="mt-4 grid grid-cols-4 gap-2">
        {GOAL_OPTIONS.map((g) => {
          const on = goal === g.key;
          return (
            <button
              key={g.key}
              onClick={() => chooseGoal(g.key)}
              aria-pressed={on}
              data-goal={g.key}
              className={cn(
                "h-10 rounded-[6px] border text-[13.5px] transition-colors",
                on
                  ? "border-[var(--c-accent)] bg-accent-soft font-medium text-ink"
                  : "border-line bg-card text-ink-2 hover:border-line-strong hover:text-ink"
              )}
            >
              {g.label}
            </button>
          );
        })}
      </div>

      {/* 真实进度：一行说明 + 一条 4px 进度条 */}
      <section className="mt-3">
        <div className="flex items-baseline justify-between gap-3">
          <p className="text-[13px] text-ink">
            <span className="font-medium">{goalLabel}词库</span>
            <span className="text-ink-2"> · 共 {metaState === "ready" ? progress.total.toLocaleString("zh-CN") : "…"} 词</span>
          </p>
          <p className="shrink-0 font-mono text-[11px] text-ink-3">
            已学 {markedState === "loading" ? "…" : progress.learned} · 待巩固 {markedState === "loading" ? "…" : progress.due}
          </p>
        </div>
        <div className="mt-2 h-1 w-full overflow-hidden rounded-[2px] bg-line">
          <div
            className="h-full rounded-[2px] bg-forest/80 transition-[width] duration-500"
            style={{ width: `${Math.min(100, Math.max(progress.percent > 0 ? 1 : 0, progress.percent))}%` }}
          />
        </div>
        {metaState === "failed" && (
          <p className="mt-2 text-[11.5px] text-accent">
            词库服务暂时连不上，总数先不显示。
            <button onClick={() => setReloadKey((n) => n + 1)} className="ml-1 underline underline-offset-4">
              重试
            </button>
          </p>
        )}
      </section>

      {/* 搜索 + 状态筛选：手机上吸顶，滚动时一直能用 */}
      <div className="sticky top-0 z-20 -mx-4 mt-3 border-b border-line/60 bg-paper px-4 py-2 md:static md:mx-0 md:border-b-0 md:px-0 md:py-0">
        <div className="flex flex-col gap-2 md:flex-row md:items-center">
          <div className="flex h-11 min-w-0 flex-1 items-center gap-2 rounded-[6px] border border-line bg-card px-3 focus-within:border-forest/60 md:h-10">
            <Search size={14} strokeWidth={1.7} className="shrink-0 text-ink-3" />
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              aria-label="搜索单词或中文释义"
              placeholder="搜单词或中文，如 regret / 后悔"
              className="h-full min-w-0 flex-1 bg-transparent text-[16px] text-ink outline-none placeholder:text-ink-3 md:text-[13px]"
            />
            {!!input && (
              <button onClick={() => setInput("")} aria-label="清空搜索" className="shrink-0 text-ink-3 hover:text-ink">
                <X size={13} />
              </button>
            )}
          </div>
          <div className="flex gap-1.5 overflow-x-auto">
            {FILTERS.map((f) => {
              const on = filter === f.key;
              return (
                <button
                  key={f.key}
                  onClick={() => {
                    setFilter(f.key);
                    setPage(0);
                  }}
                  aria-pressed={on}
                  data-filter={f.key}
                  className={cn(
                    "h-10 shrink-0 rounded-[6px] border px-3 text-[12.5px] transition-colors md:h-9",
                    on
                      ? "border-forest/45 bg-forest-soft text-forest"
                      : "border-line bg-card text-ink-2 hover:border-line-strong hover:text-ink"
                  )}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 列表 */}
      <section className="mt-3 overflow-hidden rounded-[8px] border border-line bg-card">
        {needServer ? (
          <>
            {listState === "failed" ? (
              <div className="flex flex-col items-center gap-2 px-4 py-10 text-center">
                <ServerCrash size={20} strokeWidth={1.6} className="text-accent" />
                <p className="text-[13px] text-ink">词库服务暂时连不上</p>
                <p className="max-w-[36ch] break-words text-[11.5px] text-ink-3">{listError || "稍后再试一次"}</p>
                <Button variant="outline" size="sm" onClick={() => setReloadKey((n) => n + 1)}>
                  重新加载
                </Button>
              </div>
            ) : listState === "loading" && !list ? (
              <p className="px-4 py-10 text-center text-[12.5px] text-ink-3">正在从词库取词…</p>
            ) : rows.length === 0 ? (
              <div className="px-4 py-10 text-center">
                <p className="text-[13px] text-ink">
                  {query ? `没有找到「${query}」` : filter === "new" ? "这个目标下的词都标记过了" : "这个目标下暂时没有词"}
                </p>
                {!!query && (
                  <p className="mt-1 text-[11.5px] text-ink-3">换个英文单词或中文释义试试，也支持词形变化。</p>
                )}
              </div>
            ) : (
              <div className={cn(listState === "loading" && "opacity-60")}>
                {rows.map((w) => (
                  <WordRow key={w.id} word={w} mark={markOf(w)} />
                ))}
              </div>
            )}
            {(query || hiddenCount > 0) && listState === "ready" && rows.length > 0 && (
              <p className="border-t border-line bg-paper/40 px-3 py-2 text-[11px] text-ink-3">
                {query && `搜索「${query}」不受学习目标限制 · `}
                {hiddenCount > 0 && `本页已隐藏 ${hiddenCount} 个标记过的词 · `}
                共 {list?.total.toLocaleString("zh-CN") ?? 0} 条
              </p>
            )}
          </>
        ) : (
          <>
            {markedState === "loading" ? (
              <p className="px-4 py-10 text-center text-[12.5px] text-ink-3">正在核对你的标记…</p>
            ) : localList.length === 0 ? (
              <div className="px-4 py-10 text-center">
                <p className="text-[13px] text-ink">
                  {filter === "known" ? "这个目标下还没有标记为「会」的词" : "这个目标下还没有标记为「不会」的词"}
                </p>
                <p className="mt-1 text-[11.5px] text-ink-3">去场景里的单词图卡上标一下，这里会立刻出现。</p>
                <Link href="/library" className="mt-3 inline-block">
                  <Button variant="outline" size="sm">
                    去场景库 <ArrowRight size={12} />
                  </Button>
                </Link>
              </div>
            ) : (
              localList.map((w) => <WordRow key={w.id} word={w} mark={markOf(w)} />)
            )}
          </>
        )}
      </section>

      {/* 分页：只在服务端列表里出现 */}
      {needServer && listState === "ready" && list && list.totalPages > 1 && (
        <div className="mt-3 flex items-center justify-between gap-3">
          <button
            onClick={() => setPage((p) => Math.max(0, p - 1))}
            disabled={page === 0}
            className="inline-flex h-10 items-center gap-1 rounded-[6px] border border-line bg-card px-3 text-[12px] text-ink-2 disabled:cursor-not-allowed disabled:border-transparent disabled:bg-[var(--c-disabled-bg)] disabled:text-[var(--c-disabled-text)] md:h-9"
          >
            <ChevronLeft size={13} /> 上一页
          </button>
          <span className="font-mono text-[11.5px] text-ink-3">
            {page + 1} / {list.totalPages}
          </span>
          <button
            onClick={() => setPage((p) => Math.min(list.totalPages - 1, p + 1))}
            disabled={page >= list.totalPages - 1}
            className="inline-flex h-10 items-center gap-1 rounded-[6px] border border-line bg-card px-3 text-[12px] text-ink-2 disabled:cursor-not-allowed disabled:border-transparent disabled:bg-[var(--c-disabled-bg)] disabled:text-[var(--c-disabled-text)] md:h-9"
          >
            下一页 <ChevronRight size={13} />
          </button>
        </div>
      )}

      <p className="mt-4 text-[11px] leading-[1.6] text-ink-3">标记只存在本机；词库来源与口径见「我的 → 隐私与帮助」。</p>
    </div>
  );
}
