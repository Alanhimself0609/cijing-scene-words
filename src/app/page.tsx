"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";
import { SceneCard } from "@/components/scene-card";
import { INPUT_KEY } from "@/lib/mock-api";
import { connectionSummary, type ConnectionSummary } from "@/lib/byok-session";
import { assetUrl, listAiScenes } from "@/lib/scene-ai-api";
import { listLocalScenes } from "@/lib/local-scene-db";
import { GOAL_OPTIONS, writePrefs } from "@/lib/prefs";
import { getExams, getWordbankStats } from "@/lib/wordbank-api";
import { STYLES } from "@/data/scene";

const MAX_LEN = 600;
/** 词库真实总词数的兜底值：四类考试合计 11,370 词 */
const FALLBACK_TOTAL = 11370;

type RecentCard = { sceneId: string; name: string; cover: string; date: string };

const METHODS: { no: string; label: string; title: string; body: string }[] = [
  {
    no: "01",
    label: "写一段日常",
    title: "从你真正的生活里挑词",
    body: "系统识别地点、时间与动作，从四六级 / 考研 / 雅思真实词库挑出 12–16 个当下用得上的词。",
  },
  {
    no: "02",
    label: "绘 2.5D 全景",
    title: "一页画完，悬停即点读",
    body: "用你的生图接口画出纯净无字场景图，前端精准叠编号与悬停发音，像翻阅会发声的复古百科。",
  },
  {
    no: "03",
    label: "图卡直标复习",
    title: "同组词卡，标会或不会",
    body: "同一组词拆成整齐图卡墙，显隐英文自测、一键标会/不会，所有标记与插画均留在你本机。",
  },
];

/** 画框上的引线标本签：赤陶点 + 桌面细引线 + 纸白签 */
function Pin({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn("pointer-events-none absolute inline-flex -translate-x-1/2 -translate-y-1/2 items-center gap-1", className)}
    >
      <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
      <span aria-hidden="true" className="hidden h-px w-[18px] bg-accent/50 lg:block" />
      <span className="whitespace-nowrap rounded-[4px] border border-accent/45 bg-card/95 px-1.5 py-0.5 font-mono text-[9.5px] leading-none text-ink-2">
        {children}
      </span>
    </span>
  );
}

/** 章节眉标 + 二级标题 + 桌面右侧短注 */
function ChapterHead({ no, en, title, note }: { no: string; en: string; title: string; note: string }) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div className="min-w-0">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
          {no} · {en}
        </p>
        <h2 className="mt-1 text-[19px] font-semibold text-ink lg:text-[22px]">{title}</h2>
      </div>
      <p className="hidden shrink-0 text-[12.5px] text-ink-3 lg:inline">{note}</p>
    </div>
  );
}

export default function HomePage() {
  const router = useRouter();
  const noteRef = useRef<HTMLTextAreaElement | null>(null);
  const [note, setNote] = useState("");
  const [byok, setByok] = useState<ConnectionSummary | null>(null);
  const [recent, setRecent] = useState<RecentCard[] | null>(null);
  const [totalWords, setTotalWords] = useState<number | null>(null);
  const [examCounts, setExamCounts] = useState<Record<string, number>>({});

  const count = note.trim().length;
  const ready = count >= 6;
  const linked = Boolean(byok?.configured && byok?.applied);
  const total = totalWords ?? FALLBACK_TOTAL;

  useEffect(() => {
    setByok(connectionSummary());
    let alive = true;
    (async () => {
      const local = await listLocalScenes();
      let server: Awaited<ReturnType<typeof listAiScenes>>["items"] = [];
      try {
        server = (await listAiScenes()).items;
      } catch {
        server = [];
      }
      if (!alive) return;
      const localIds = new Set(local.map((l) => l.sceneId));
      const fromLocal: RecentCard[] = local.map((l) => ({
        sceneId: l.sceneId,
        name: l.scene.sceneName,
        cover: l.panoramaDataUrl ?? assetUrl(l.scene.panoramaAsset),
        date: l.scene.createdAt,
      }));
      const fromServer: RecentCard[] = server
        .filter((s) => !localIds.has(s.sceneId))
        .map((s) => ({ sceneId: s.sceneId, name: s.sceneName, cover: assetUrl(s.panoramaAsset), date: s.createdAt }));
      setRecent([...fromLocal, ...fromServer].sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 3));
    })();
    return () => {
      alive = false;
    };
  }, []);

  // 真实词数：优先读词库统计，接口连不上就退回 11,370，不造假
  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const stats = await getWordbankStats();
        if (alive) setTotalWords(stats.words.total);
      } catch {
        // 统计接口不可用时保留兜底值
      }
      try {
        const res = await getExams();
        if (!alive) return;
        const map: Record<string, number> = {};
        for (const item of res.items) map[item.slug] = item.tagCount;
        setExamCounts(map);
      } catch {
        // 考试接口不可用时显示「进入刷词」
      }
    })();
    return () => {
      alive = false;
    };
  }, []);

  const start = () => {
    if (!ready) return;
    try {
      localStorage.setItem(INPUT_KEY, JSON.stringify({ note: note.trim(), picked: [] }));
    } catch {}
    // 没配密钥先去接入，配好了直接进创建页
    router.push(linked ? "/create" : "/settings/ai?returnTo=/create");
  };

  const pickStyle = (slug: (typeof STYLES)[number]["slug"]) => {
    writePrefs({ styleId: slug });
    if (ready) {
      start();
      return;
    }
    noteRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    noteRef.current?.focus({ preventScroll: true });
  };

  const enterGoal = (key: (typeof GOAL_OPTIONS)[number]["key"]) => {
    writePrefs({ goal: key });
    router.push("/wordbank");
  };

  return (
    <div className="mx-auto w-full max-w-[1200px] px-4 pb-8 pt-3 lg:px-6 lg:pb-16 lg:pt-9">
      {/* 第一幕：对开主视觉 + 稿纸创作台 */}
      <div className="flex flex-col gap-2.5 lg:grid lg:grid-cols-[minmax(0,5.1fr)_minmax(0,6.9fr)] lg:items-center lg:gap-x-11">
        {/* 标题区 */}
        <section className="lg:col-start-1 lg:row-start-1 lg:self-end">
          <div className="flex items-center justify-between gap-3 lg:hidden">
            <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-ink-3">SCENE WORDS · 场景图解英语</span>
            <Link href="/wordbank" className="shrink-0 text-[11px] text-forest underline decoration-line-strong underline-offset-4">
              {total.toLocaleString("zh-CN")} 词库 ↗
            </Link>
          </div>
          <div className="hidden items-center gap-2 lg:inline-flex">
            <span aria-hidden="true" className="h-1.5 w-1.5 bg-accent" />
            <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-ink-3">NO. 01 · 场景式英语单词记忆法</span>
          </div>

          <h1 className="mt-1.5 text-[34px] leading-[1.15] text-ink lg:mt-3 lg:text-[52px] lg:leading-[1.12]">
            你最近在<span className="text-accent">干什么</span>？
          </h1>
          <p className="mt-1 text-[13px] leading-[1.5] text-ink-2 lg:mt-3 lg:text-[15.5px] lg:leading-[1.6]">
            写一段生活随笔，做一张场景式单词记忆卡片。
          </p>
        </section>

        {/* 概念主视觉画框 */}
        <div className="lg:col-start-2 lg:row-start-1 lg:row-span-2 lg:self-center">
          <div className="rounded-[8px] border border-line bg-card p-1.5 lg:p-3">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[6px] bg-paper lg:aspect-[3/2]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/hero-cijing-spread.png"
                alt="词境概念主视觉：从摊开的笔记本页生长出书桌、咖啡吧台与拳击健身角落的 2.5D 牛津清线微缩插画"
                className="block h-full w-full object-cover object-center"
              />

              <Pin className="left-[23%] top-[43%] lg:left-[25%] lg:top-[43%]">
                01 lamp<span className="hidden lg:inline"> · 台灯</span>
              </Pin>
              <Pin className="left-[76%] top-[41%] lg:left-[74%] lg:top-[41%]">
                02 gloves<span className="hidden lg:inline"> · 拳套</span>
              </Pin>
              <span className="pointer-events-none absolute left-[52%] top-[34%] hidden -translate-x-1/2 flex-col items-center gap-0.5 lg:flex">
                <span className="whitespace-nowrap rounded-[4px] border border-accent/45 bg-card/95 px-1.5 py-0.5 font-mono text-[9.5px] leading-none text-ink-2">
                  03 espresso · 浓缩咖啡
                </span>
                <span aria-hidden="true" className="h-[18px] w-px bg-accent/50" />
              </span>

              {/* 档案标本微卡：只在桌面出现，避开书角 */}
              <div className="absolute bottom-2 right-2 hidden w-[196px] rounded-[6px] border border-line-strong bg-card/95 px-2.5 py-2 lg:block">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-accent">SPECIMEN · 03</span>
                  <span className="rounded-[4px] border border-forest/25 bg-forest-soft px-1.5 py-0.5 text-[10px] leading-none text-forest">考研</span>
                </div>
                <div className="mt-1.5 flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                  <span className="font-en text-[15px] font-semibold text-ink">espresso</span>
                  <span className="font-mono text-[10px] text-ink-3">/eˈspres.əʊ/</span>
                </div>
                <p className="mt-1 truncate text-[11px] text-ink-2">场景：浓缩咖啡 · 延伸：快车/特快</p>
              </div>

              <span className="absolute bottom-2 left-2 rounded-[4px] border border-line bg-card/95 px-1.5 py-0.5 font-mono text-[10px] text-ink-2 lg:hidden">
                概念主视觉
              </span>
            </div>

            <div className="mt-2.5 hidden items-center justify-end border-t border-line/75 pt-2.5 text-[11px] lg:flex">
              <span className="flex items-center gap-1.5 text-ink-3">
                <span aria-hidden="true" className="flex items-center gap-1">
                  {["#B0522C", "#1A1A1A", "#8FA07E", "#E8B44F"].map((c) => (
                    <span key={c} className="h-[9px] w-[9px]" style={{ backgroundColor: c }} />
                  ))}
                </span>
                支持 4 套纸面收藏画风
              </span>
            </div>
          </div>
        </div>

        {/* 稿纸创作台 */}
        <section className="lg:col-start-1 lg:row-start-2 lg:mt-5 lg:self-start">
          <div className="overflow-hidden rounded-[8px] border border-line-strong bg-card">
            <div className="hidden items-center justify-between border-b border-line/85 bg-paper/55 px-4 py-2 font-mono text-[11px] tracking-[0.08em] text-ink-3 lg:flex">
              <span>MANUSCRIPT · 写下你的一天</span>
              <span className="tabular-nums">
                {count} / {MAX_LEN}
              </span>
            </div>
            <textarea
              ref={noteRef}
              aria-label="生活描述"
              value={note}
              maxLength={MAX_LEN}
              onChange={(e) => setNote(e.target.value)}
              placeholder="比如：周三下班去拳击馆练出拳，周末在咖啡馆准备考研阅读……"
              className="min-h-[76px] w-full resize-none bg-transparent px-3.5 py-3 text-[16px] leading-[1.6] text-ink outline-none placeholder:text-[#9A9184] lg:min-h-[108px] lg:px-4"
            />
            <div className="border-t border-line/75 px-3 py-1.5 lg:hidden">
              <span className="ml-auto block w-fit font-mono text-[11px] tabular-nums text-ink-3">
                {count} / {MAX_LEN}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={start}
            disabled={!ready}
            className="mt-2.5 inline-flex h-12 w-full items-center justify-center gap-2 rounded-[8px] bg-forest text-[15px] font-medium text-paper transition-colors hover:bg-forest/92 disabled:bg-[var(--c-disabled-bg)] disabled:text-[var(--c-disabled-text)] lg:mt-3 lg:h-[52px] lg:text-[15.5px]"
          >
            画一张场景词图 <ArrowRight size={16} strokeWidth={1.8} />
          </button>

          {count > 0 && !ready && <p className="mt-1.5 text-[11.5px] text-ink-3">再多写几个字就能开始（至少 6 个）</p>}
        </section>
      </div>

      {/* 4 列信任背书带 */}
      <div className="mt-3.5 grid grid-cols-2 overflow-hidden rounded-[8px] border border-line bg-card lg:mt-8 lg:grid-cols-4">
        {[
          {
            value: total.toLocaleString("zh-CN"),
            mobile: "四六级 · 考研 · 雅思",
            desktop: "四级 · 六级 · 考研 · 雅思真实词库",
          },
          { value: "4 套画风", mobile: "牛津 · 墨稿 · 陶土 · 像素", desktop: "牛津清线 · 寻物墨稿 · 手作陶土 · 暖阳像素" },
          { value: "2.5D + 词卡", mobile: "全景悬停 · 词卡复习", desktop: "全景悬停点读 · 词卡直接标会/不会" },
          { value: "BYOK 开源", mobile: "自带 Key · 本机存储", desktop: "自带 Key 直连服务商 · 数据全存本机" },
        ].map((item, i) => (
          <div
            key={item.value}
            className={cn(
              "px-3.5 py-3 lg:px-5 lg:py-4",
              i % 2 === 1 && "border-l border-line",
              i >= 2 && "border-t border-line lg:border-t-0",
              i > 0 && "lg:border-l lg:border-line"
            )}
          >
            <p className="font-mono text-[16px] leading-none tabular-nums text-ink lg:text-[19px]">{item.value}</p>
            <p className="mt-1 truncate text-[10.5px] text-ink-3 lg:hidden">{item.mobile}</p>
            <p className="mt-1 hidden truncate text-[11.5px] text-ink-3 lg:block">{item.desktop}</p>
          </div>
        ))}
      </div>

      {/* 回访区：只有真实场景才出现 */}
      {recent && recent.length > 0 && (
        <section className="mt-8 border-t border-line pt-6 lg:mt-12 lg:pt-8" data-testid="recent-scenes">
          <div className="flex items-baseline justify-between gap-3">
            <h2 className="text-[15px] font-semibold text-ink">最近生成的场景</h2>
            <Link
              href="/library"
              className="inline-flex items-center gap-1 text-[12px] text-forest underline-offset-4 hover:underline"
            >
              全部 <ArrowRight size={12} strokeWidth={1.8} />
            </Link>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2.5 lg:grid-cols-3 lg:gap-3">
            {recent.map((s) => (
              <SceneCard
                key={s.sceneId}
                scene={{ sceneId: s.sceneId, sceneName: s.name, coverImage: s.cover, createdAt: s.date }}
                href={`/scenes/${s.sceneId}`}
              />
            ))}
          </div>
        </section>
      )}

      {/* 第二幕：Method */}
      <section className="mt-9 border-t border-line pt-6 lg:mt-14 lg:pt-10">
        <ChapterHead
          no="Chapter 02"
          en="Method"
          title="三步，把随笔印成你的英语图鉴"
          note="写 → 绘 → 记，全部围绕你这一天"
        />
        <div className="mt-4 grid grid-cols-1 gap-3 lg:grid-cols-3 lg:gap-5">
          {METHODS.map((m) => (
            <article key={m.no} className="rounded-[8px] border border-line bg-card p-4 lg:p-6">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-ink-3">
                {m.no} · {m.label}
              </p>
              <h3 className="mt-1.5 text-[15.5px] font-semibold text-ink">{m.title}</h3>
              <p className="mt-1.5 text-[12.5px] leading-[1.7] text-ink-2">{m.body}</p>
            </article>
          ))}
        </div>
      </section>

      {/* 第二幕：Editions */}
      <section className="mt-9 border-t border-line pt-6 lg:mt-14 lg:pt-10">
        <ChapterHead no="Chapter 03" en="Editions" title="四种纸面收藏画风" note="点一张画风，就设成下次默认" />
        <div className="mt-4 grid grid-cols-2 gap-2.5 lg:grid-cols-4 lg:gap-3.5">
          {STYLES.map((style) => (
            <button
              key={style.slug}
              type="button"
              onClick={() => pickStyle(style.slug)}
              className="overflow-hidden rounded-[8px] border border-line bg-card text-left transition-colors hover:border-line-strong"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-paper">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={style.image} alt={`${style.nameZh}画风示例`} loading="lazy" className="h-full w-full scale-[1.08] object-cover" />
              </div>
              <div className="p-2.5 lg:p-3">
                <p className="text-[13px] font-medium text-ink">
                  {style.nameZh}
                  <span className="ml-1.5 hidden font-mono text-[10px] uppercase tracking-[0.08em] text-ink-3 lg:inline">
                    {style.nameEn}
                  </span>
                </p>
                <p className="mt-0.5 truncate text-[11.5px] text-ink-3">{style.summary}</p>
                <span aria-hidden="true" className="mt-1.5 flex items-center gap-1">
                  {style.palette.map((c) => (
                    <span key={c} className="h-[9px] w-[9px]" style={{ backgroundColor: c }} />
                  ))}
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 第二幕：Lexicon & BYOK */}
      <section className="mt-9 border-t border-line pt-6 lg:mt-14 lg:pt-10">
        <ChapterHead no="Chapter 04" en="Lexicon & BYOK" title="词库直达 + 开源诚实声明" note="不配密钥也能先刷词" />
        <div className="mt-4 grid grid-cols-1 gap-3.5 lg:grid-cols-[1.35fr_1fr] lg:gap-5">
          <div className="rounded-[8px] border border-line bg-card p-4 lg:p-5">
            <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-accent">LEXICON · 无需密钥即开即刷</p>
            <h3 className="mt-1.5 text-[15.5px] font-semibold text-ink">现在就能直接刷四类真实考试词库</h3>
            <div className="mt-3 grid grid-cols-2 gap-2.5">
              {GOAL_OPTIONS.map((goal) => (
                <button
                  key={goal.key}
                  type="button"
                  onClick={() => enterGoal(goal.key)}
                  className="rounded-[6px] border border-line bg-paper px-3 py-2.5 text-left transition-colors hover:border-line-strong"
                >
                  <p className="text-[13.5px] font-medium text-ink">{goal.label}</p>
                  <p className="mt-0.5 font-mono text-[11px] tabular-nums text-ink-3">
                    {examCounts[goal.key] ? `${examCounts[goal.key].toLocaleString("zh-CN")} 词` : "进入刷词"}
                  </p>
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-[8px] border border-line bg-card p-4 lg:p-5">
            <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-accent">OPEN SOURCE · BYOK</p>
            <h3 className="mt-1.5 text-[15.5px] font-semibold text-ink">你的密钥，只留在你手里</h3>
            <ul className="mt-3 divide-y divide-line/70 border-t border-line/70">
              {[
                "直连阿里云百炼 / 火山方舟 / 智谱 / OpenAI 等兼容接口。",
                "零订阅费与隐藏抽成，模型调用按服务商原价结算。",
                "场景图、词汇进度与配置全部本机存储，支持导出备份。",
              ].map((line) => (
                <li key={line} className="py-2.5 text-[12.5px] leading-[1.6] text-ink-2">
                  {line}
                </li>
              ))}
            </ul>
            <Link
              href="/settings/ai"
              className="mt-3 inline-flex h-11 w-full items-center justify-center rounded-[6px] border border-line-strong bg-card text-[13px] text-ink transition-colors hover:border-ink"
            >
              {linked ? "管理我的 AI 接口 →" : "配置我的 AI 接口 →"}
            </Link>
          </div>
        </div>
      </section>

      <footer className="mt-8 flex flex-col gap-1 border-t border-line pt-4 text-[11.5px] text-ink-3 lg:mt-12 lg:flex-row lg:items-center lg:justify-between">
        <p>词境 · Scene Words —— 把你在过的生活，编成一本只属于你的图解词典。</p>
        <p className="font-mono text-[11px]">ECDICT (MIT) · OEWN 2024 (CC BY 4.0)</p>
      </footer>
    </div>
  );
}
