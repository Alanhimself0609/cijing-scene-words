"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { Lock, ShieldAlert } from "lucide-react";
import { Button, Eyebrow } from "@/components/ui";
import { cn } from "@/lib/cn";
import { adminOverview, WordbankError } from "@/lib/wordbank-api";

type GapItem = { lemma: string; reason: string };

type Overview = {
  words: {
    total: number;
    uniqueLemmas: number;
    polysemous: number;
    withSenses: number;
    missingPhoneticUk: number;
    missingUsPhonetic: number;
    missingChineseGloss: number;
    pendingReview: number;
  };
  scenes: { total: number };
  exams: {
    slug: string;
    nameZh: string;
    tagCount: number;
    verifiedCount: number;
    hasVerifiedList: boolean;
    hasRealFrequency: boolean;
    note: string | null;
  }[];
  senseTypes: { senseType: string | null; count: number }[];
  sources: {
    total: number;
    approved: number;
    list: {
      id: string;
      name: string;
      repoUrl: string | null;
      version: string | null;
      license: string;
      licenseUrl: string | null;
      originalAuthor: string | null;
      commercialStatus: string;
      attribution: string | null;
      fieldsUsed: string[];
      importedAt: string;
      notes: string | null;
      _count: { words: number; senses: number };
    }[];
  };
  sceneCoverage: { slug: string; nameZh: string; groupNameZh: string; wordCount: number; coverage: string }[];
  importReports: {
    sceneSlug: string;
    curatedCount: number;
    insertedCount: number;
    missingCount: number;
    coverage: string;
    gaps: GapItem[];
    importedAt: string;
  }[];
  learning: { stage: number; count: number }[];
};

const TOKEN_KEY = "sn.admin.token";

function Stat({ label, value, hint }: { label: string; value: string | number; hint?: string }) {
  return (
    <div className="min-w-0 rounded-[4px] border border-line bg-card px-3 py-2.5">
      <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-ink-3">{label}</p>
      <p className="mt-1 font-mono text-[20px] leading-none text-ink">{value}</p>
      {hint && <p className="mt-1 break-words text-[11px] leading-[1.5] text-ink-3">{hint}</p>}
    </div>
  );
}

export default function AdminPage() {
  const [token, setToken] = useState("");
  const [draft, setDraft] = useState("");
  const [data, setData] = useState<Overview | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [disabled, setDisabled] = useState(false);
  const [checking, setChecking] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);

  const clearToken = useCallback(() => {
    try {
      sessionStorage.removeItem(TOKEN_KEY);
    } catch {}
    setToken("");
    setData(null);
    setDraft("");
  }, []);

  /** 先验证再进视图；令牌不落 URL、不落日志、不落报告 */
  const verify = useCallback(
    async (raw: string, opts: { fromCache?: boolean } = {}) => {
      const value = raw.trim();
      if (!value) return;
      setChecking(true);
      setError(null);
      try {
        const res = (await adminOverview(value)) as Overview;
        try {
          sessionStorage.setItem(TOKEN_KEY, value);
        } catch {}
        setToken(value);
        setData(res);
        setDisabled(false);
        setDraft("");
      } catch (err) {
        try {
          sessionStorage.removeItem(TOKEN_KEY);
        } catch {}
        setToken("");
        setData(null);
        if (err instanceof WordbankError) {
          setDisabled(err.code === "ADMIN_DISABLED");
          setError(
            opts.fromCache && err.code === "UNAUTHORIZED"
              ? "上次保存的令牌已失效，已清除缓存，请重新输入。"
              : err.message
          );
        } else {
          setError("管理接口请求失败");
        }
      } finally {
        setChecking(false);
      }
    },
    []
  );

  /* 只在挂载时读一次缓存并立刻验证，失效的令牌不会反复提交 */
  useEffect(() => {
    let saved: string | null = null;
    try {
      saved = sessionStorage.getItem(TOKEN_KEY);
    } catch {}
    if (saved) void verify(saved, { fromCache: true });
  }, [verify]);

  if (disabled) {
    return (
      <div className="container-page page-enter max-w-[560px] py-12">
        <div className="flex items-start gap-2.5 rounded-[5px] border border-line bg-card px-3 py-3">
          <ShieldAlert size={16} className="mt-0.5 shrink-0 text-ink-3" />
          <div className="text-[12.5px] leading-[1.7] text-ink-2">
            <span className="font-medium text-ink">管理接口已关闭。</span>当前后端 ADMIN_ENABLED=0，这是生产环境的默认状态。
            {error && <span className="mt-1 block text-ink-3">{error}</span>}
          </div>
        </div>
        <Link href="/wordbank" className="mt-4 inline-block text-[12.5px] text-forest hover:underline">
          返回词库工作台
        </Link>
      </div>
    );
  }

  if (!token || (!data && checking)) {
    return (
      <div className="container-page page-enter w-full max-w-[520px] py-12" data-hydrated={hydrated ? "1" : "0"}>
        <Eyebrow index="ADM" label="Wordbank Admin" className="mb-3" />
        <h1 className="text-[24px] text-ink">词库开发管理页</h1>
        <p className="mt-2 text-[13px] leading-[1.7] text-ink-2">
          只在开发环境使用，需要 server/.env 里 <span className="font-mono text-ink">ADMIN_ENABLED=1</span> 和管理令牌。
          生产环境应关闭（ADMIN_ENABLED=0），接口会直接返回 404。
        </p>
        <div className="mt-5 flex w-full gap-2">
          <input
            type="password"
            data-testid="token-input"
            autoComplete="off"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && void verify(draft)}
            placeholder="粘贴 x-admin-token"
            aria-label="管理令牌"
            className="h-10 w-full min-w-0 rounded-[4px] border border-line bg-card px-3 font-mono text-[12.5px] text-ink outline-none focus:border-line-strong"
          />
          <Button data-action="verify" onClick={() => void verify(draft)} className="shrink-0" disabled={checking}>
            {checking ? "验证中…" : "进入"}
          </Button>
        </div>
        {error && (
          <p data-testid="admin-error" className="mt-3 break-words text-[12.5px] text-accent">
            {error}
          </p>
        )}
        {!error && <p className="mt-3 text-[11.5px] text-ink-3">令牌只存在本次会话内存里，验证通过才会写入 sessionStorage。</p>}
      </div>
    );
  }

  if (!data) {
    return (
      <div className="container-page page-enter w-full max-w-[560px] py-12">
        <p className="break-words text-[13px] text-accent">{error ?? "没有拿到数据"}</p>
        <button onClick={clearToken} className="mt-3 text-[12.5px] text-ink-2 underline underline-offset-4">
          换一个令牌
        </button>
      </div>
    );
  }

  const gapScenes = data.sceneCoverage.filter((s) => s.coverage !== "ok");
  const totalCurated = data.sceneCoverage.reduce((s, i) => s + i.wordCount, 0);
  const senseTotal = data.senseTypes.reduce((s, i) => s + i.count, 0);

  return (
    <div className="container-page page-enter w-full pb-16 pt-6 md:pt-10">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <Eyebrow index="ADM" label="Wordbank Admin · 开发环境" className="mb-2" />
          <h1 className="text-[24px] leading-snug text-ink md:text-[28px]">词库统计与来源追溯</h1>
        </div>
        <button
          data-action="logout"
          onClick={clearToken}
          className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-[4px] border border-line bg-card px-2.5 text-[12px] text-ink-2 hover:text-ink"
        >
          <Lock size={12} /> 退出并清除令牌
        </button>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-2.5 md:grid-cols-4" data-testid="admin-stats">
        <Stat label="词条总数" value={data.words.total} hint="真实写入数，无填充" />
        <Stat
          label="义项总数"
          value={senseTotal}
          hint={data.senseTypes.length ? data.senseTypes.map((s) => s.senseType ?? "未标注").join(" / ") : "—"}
        />
        <Stat label="多义词" value={data.words.polysemous} hint="≥2 义项" />
        <Stat label="场景" value={data.scenes.total} hint={`关联词 ${totalCurated}`} />
        <Stat label="缺音标" value={data.words.missingPhoneticUk} hint="美式口径相同" />
        <Stat label="缺中文释义" value={data.words.missingChineseGloss} hint="留空，不编造" />
        <Stat label="待审核词条" value={data.words.pendingReview} hint="需要人工抽检" />
        <Stat label="已批数据源" value={`${data.sources.approved} / ${data.sources.total}`} hint="商用状态" />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
        <section className="min-w-0 rounded-[6px] border border-line bg-card p-4 shadow-paper">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-3">Data sources · 来源</p>

          {/* 桌面：表格在卡片内部独立横向滚动，不裁切第五列 */}
          <div className="mt-3 hidden overflow-x-auto md:block" data-testid="sources-table">
            <table className="w-full min-w-[720px] border-collapse text-[12px]">
              <thead>
                <tr className="border-b border-line text-left text-ink-3">
                  <th className="whitespace-nowrap py-1.5 pr-3 font-normal">名称 / 版本</th>
                  <th className="whitespace-nowrap py-1.5 pr-3 font-normal">许可</th>
                  <th className="whitespace-nowrap py-1.5 pr-3 font-normal">商用</th>
                  <th className="whitespace-nowrap py-1.5 pr-3 font-normal">词 / 义项</th>
                  <th className="whitespace-nowrap py-1.5 font-normal">用到的字段</th>
                </tr>
              </thead>
              <tbody>
                {data.sources.list.map((s) => (
                  <tr key={s.id} className="border-b border-line/70 align-top">
                    <td className="max-w-[180px] py-2 pr-3">
                      <span className="block break-words text-ink">{s.name}</span>
                      <span className="mt-0.5 block break-all font-mono text-[10.5px] text-ink-3">{s.version ?? "—"}</span>
                    </td>
                    <td className="max-w-[190px] py-2 pr-3">
                      <span className="text-ink-2">{s.license}</span>
                      {s.licenseUrl && (
                        <a
                          href={s.licenseUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="mt-0.5 block break-all font-mono text-[10px] text-forest hover:underline"
                        >
                          {s.licenseUrl}
                        </a>
                      )}
                    </td>
                    <td className="whitespace-nowrap py-2 pr-3">
                      <span
                        className={cn(
                          "inline-flex rounded-[3px] border px-1.5 py-0.5 text-[10.5px]",
                          s.commercialStatus === "approved"
                            ? "border-forest/30 bg-forest-soft/60 text-forest"
                            : "border-amber/30 bg-amber-soft/60 text-amber"
                        )}
                      >
                        {s.commercialStatus}
                      </span>
                    </td>
                    <td className="whitespace-nowrap py-2 pr-3 font-mono text-[11px] text-ink-2">
                      {s._count.words} / {s._count.senses}
                    </td>
                    <td className="max-w-[220px] py-2 font-mono text-[10.5px] leading-[1.5] text-ink-3">
                      {(s.fieldsUsed ?? []).join(", ")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* 手机：同类信息改成卡片，避免整页横向溢出 */}
          <ul className="mt-3 space-y-2 md:hidden">
            {data.sources.list.map((s) => (
              <li key={s.id} className="min-w-0 rounded-[4px] border border-line bg-paper p-2.5">
                <div className="flex flex-wrap items-baseline justify-between gap-1">
                  <span className="min-w-0 break-words text-[12.5px] text-ink">{s.name}</span>
                  <span
                    className={cn(
                      "shrink-0 rounded-[3px] border px-1.5 py-0.5 text-[10px]",
                      s.commercialStatus === "approved"
                        ? "border-forest/30 bg-forest-soft/60 text-forest"
                        : "border-amber/30 bg-amber-soft/60 text-amber"
                    )}
                  >
                    {s.commercialStatus}
                  </span>
                </div>
                <dl className="mt-1.5 grid grid-cols-[auto,1fr] gap-x-2 gap-y-1 text-[11px]">
                  <dt className="text-ink-3">版本</dt>
                  <dd className="min-w-0 break-all font-mono text-ink-2">{s.version ?? "—"}</dd>
                  <dt className="text-ink-3">许可</dt>
                  <dd className="min-w-0 break-words text-ink-2">{s.license}</dd>
                  <dt className="text-ink-3">词 / 义项</dt>
                  <dd className="font-mono text-ink-2">
                    {s._count.words} / {s._count.senses}
                  </dd>
                  <dt className="text-ink-3">字段</dt>
                  <dd className="min-w-0 break-words font-mono text-[10.5px] text-ink-3">{(s.fieldsUsed ?? []).join(", ")}</dd>
                </dl>
                {s.licenseUrl && (
                  <a
                    href={s.licenseUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-1 block break-all font-mono text-[10px] text-forest hover:underline"
                  >
                    {s.licenseUrl}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </section>

        <section className="min-w-0 rounded-[6px] border border-line bg-card p-4 shadow-paper">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-3">Exam tags · 考试标签</p>
          <ul className="mt-2 divide-y divide-line">
            {data.exams.map((e) => (
              <li key={e.slug} className="py-2">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="text-[13px] text-ink">{e.nameZh}</span>
                  <span className="font-mono text-[11px] text-ink-2">
                    {e.tagCount} 标签 · 核验 {e.verifiedCount}
                  </span>
                </div>
                {e.note && <p className="mt-0.5 break-words text-[10.5px] leading-[1.55] text-ink-3">{e.note}</p>}
              </li>
            ))}
          </ul>
          <p className="mt-2 border-t border-line pt-2 text-[10.5px] leading-[1.6] text-ink-3">
            5 类考试目前都没有正式核验词表与真题频率，verifiedCount 为 0 是真实结果。
          </p>
        </section>
      </div>

      <section className="mt-6 min-w-0 rounded-[6px] border border-line bg-card p-4 shadow-paper">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-3">Scene coverage · 场景覆盖</p>
          <span className="text-[11px] text-ink-3">
            未达标 {gapScenes.length} 个（目标 50 / scene）
          </span>
        </div>
        <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {data.sceneCoverage.map((s) => (
            <div key={s.slug} className="min-w-0 rounded-[4px] border border-line bg-paper px-2.5 py-2">
              <div className="flex items-baseline justify-between gap-2">
                <span className="min-w-0 break-words text-[12.5px] text-ink">{s.nameZh}</span>
                <span
                  className={cn(
                    "font-mono text-[11px]",
                    s.coverage === "ok" ? "text-forest" : s.coverage === "thin" ? "text-amber" : "text-accent"
                  )}
                >
                  {s.wordCount}
                </span>
              </div>
              <div className="mt-1 h-[2px] w-full overflow-hidden rounded-full bg-line">
                <div
                  className={cn(
                    "h-full rounded-full",
                    s.coverage === "ok" ? "bg-forest/80" : s.coverage === "thin" ? "bg-amber/80" : "bg-accent/80"
                  )}
                  style={{ width: `${Math.min(100, (s.wordCount / 50) * 100)}%` }}
                />
              </div>
              <span className="mt-1 block font-mono text-[10px] uppercase tracking-[0.12em] text-ink-3">
                {s.groupNameZh} · {s.coverage}
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-6 min-w-0 rounded-[6px] border border-line bg-card p-4 shadow-paper">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-3">Import reports · 最近导入</p>
        {data.importReports.length === 0 ? (
          <p className="mt-2 text-[12px] text-ink-3">还没有导入记录，先跑一次 npm run data:scenes。</p>
        ) : (
          <div className="mt-2 divide-y divide-line" data-testid="import-reports">
            {data.importReports.map((r) => (
              <div key={`${r.sceneSlug}-${r.importedAt}`} className="min-w-0 py-2 text-[11.5px]">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="font-mono text-ink">{r.sceneSlug}</span>
                  <span className="text-ink-2">
                    策展 {r.curatedCount} · 入库 {r.insertedCount} · 缺 {r.missingCount}
                  </span>
                  <span className="font-mono text-ink-3">{r.coverage}</span>
                  <span className="ml-auto font-mono text-[10.5px] text-ink-3">
                    {new Date(r.importedAt).toLocaleString("zh-CN")}
                  </span>
                </div>
                {r.gaps.length > 0 && (
                  <ul className="mt-1 space-y-0.5">
                    {r.gaps.map((g, i) => (
                      <li
                        key={`${g.lemma}-${i}`}
                        data-testid="gap-item"
                        className="break-words text-[10.5px] leading-[1.55] text-accent"
                      >
                        缺口：{g.lemma} —— {g.reason}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
