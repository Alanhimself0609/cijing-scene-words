"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Check, ChevronDown, ChevronRight, Download, Trash2, Upload } from "lucide-react";
import { Button } from "@/components/ui";
import { cn } from "@/lib/cn";
import { STYLES } from "@/data/scene";
import { GOAL_OPTIONS, PREFS_KEY, readPrefs, writePrefs, type GoalKey } from "@/lib/prefs";
import { clearLearning, learningSummary, readLearning } from "@/lib/learning";
import { readStore } from "@/lib/local-store";
import { connectionSummary } from "@/lib/byok-session";
import { downloadText, exportScenePackage, importScenePackage, listLocalScenes } from "@/lib/local-scene-db";

function Card({ title, children }: { title?: string; children: React.ReactNode }) {
  return (
    <section className="rounded-[8px] border border-line bg-card">
      {title && <h2 className="border-b border-line px-4 py-2.5 text-[14px] font-medium text-ink">{title}</h2>}
      {children}
    </section>
  );
}

export default function SettingsPage() {
  const [goal, setGoal] = useState<GoalKey>("cet4");
  const [style, setStyle] = useState("oxford-line");
  const [accent, setAccent] = useState<"us" | "uk">("us");
  const [slow, setSlow] = useState(false);
  const [counts, setCounts] = useState({ learned: 0, due: 0, records: 0 });
  const [notice, setNotice] = useState("");
  const [asking, setAsking] = useState<null | "learning" | "view">(null);
  const [ai, setAi] = useState<ReturnType<typeof connectionSummary> | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const p = readPrefs();
    setGoal(p.goal);
    setStyle(p.styleId);
    setAccent(p.accent);
    setSlow(p.slow);
    const s = learningSummary();
    setCounts({ learned: s.learned, due: s.due, records: s.records });
    setAi(connectionSummary());
  }, []);

  useEffect(() => {
    if (!notice) return;
    const t = setTimeout(() => setNotice(""), 2400);
    return () => clearTimeout(t);
  }, [notice]);

  const refreshCounts = () => {
    const s = learningSummary(readLearning());
    setCounts({ learned: s.learned, due: s.due, records: s.records });
  };

  const exportLearning = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      prefs: readStore(PREFS_KEY, null),
      records: readLearning(),
    };
    downloadText(`cijing-learning-${new Date().toISOString().slice(0, 10)}.json`, JSON.stringify(payload, null, 2));
    setNotice("已导出学习记录");
  };

  const exportScenes = async () => {
    const rows = await listLocalScenes();
    if (!rows.length) {
      setNotice("本机还没有已保存的场景，先生成一个再来导出");
      return;
    }
    downloadText(`cijing-scenes-${new Date().toISOString().slice(0, 10)}.json`, exportScenePackage(rows));
    setNotice(`已导出 ${rows.length} 个场景（含图片）`);
  };

  const importScenes = async (file: File) => {
    try {
      const out = await importScenePackage(await file.text());
      setNotice(`导入 ${out.imported} 个场景${out.skipped ? `，跳过 ${out.skipped} 条` : ""}`);
    } catch (err) {
      setNotice(err instanceof Error ? err.message : "导入失败");
    }
  };

  const wipeLearning = () => {
    clearLearning();
    refreshCounts();
    setAsking(null);
    setNotice("学习记录已清空");
  };

  const wipeView = () => {
    try {
      const keys = Object.keys(sessionStorage).filter((k) => k.startsWith("sn.scene.v2.ui."));
      keys.forEach((k) => sessionStorage.removeItem(k));
    } catch {}
    setAsking(null);
    setNotice("浏览位置与视图偏好已清空");
  };

  const linked = Boolean(ai?.configured && ai?.applied);
  const providerShort = (ai?.providerName ?? "").split(" / ")[0];

  return (
    <div className="mx-auto w-full max-w-[680px] space-y-4 px-4 pb-6 pt-5 md:pb-0">
      <h1 className="text-[24px] leading-tight text-ink md:text-[28px]">我的</h1>

      {/* 1. AI 接口：置顶独立整卡 */}
      <Link
        href="/settings/ai"
        data-testid="settings-ai-entry"
        className="flex min-h-[54px] items-center justify-between gap-3 rounded-[8px] border border-line bg-card px-4 py-3 transition-colors hover:border-line-strong"
      >
        <span className="text-[15px] font-medium text-ink">AI 接口</span>
        <span className="inline-flex items-center gap-2">
          <span aria-hidden="true" className={cn("h-2 w-2 rounded-full", linked ? "bg-forest" : "bg-amber")} />
          <span className="text-[13px] text-ink-2">{linked ? providerShort || "已连接" : "未配置"}</span>
          <ChevronRight size={16} strokeWidth={1.6} className="text-ink-3" />
        </span>
      </Link>

      {/* 2. 学习目标 */}
      <Card title="学习目标">
        <div className="grid grid-cols-4 gap-2 p-4">
          {GOAL_OPTIONS.map((g) => (
            <button
              key={g.key}
              onClick={() => {
                writePrefs({ goal: g.key });
                setGoal(g.key);
                setNotice(`学习目标已切换为${g.label}`);
              }}
              aria-pressed={goal === g.key}
              data-goal={g.key}
              className={cn(
                "h-10 rounded-[6px] border text-[13.5px] transition-colors",
                goal === g.key
                  ? "border-[var(--c-accent)] bg-accent-soft font-medium text-ink"
                  : "border-line bg-paper text-ink-2 hover:border-line-strong",
              )}
            >
              {g.label}
            </button>
          ))}
        </div>
      </Card>

      {/* 3. 画风选择 */}
      <Card title="画风选择">
        <div className="grid grid-cols-2 gap-2 p-4">
          {STYLES.map((s) => {
            const on = style === s.slug;
            return (
              <button
                key={s.slug}
                onClick={() => {
                  writePrefs({ styleId: s.slug });
                  setStyle(s.slug);
                  setNotice(`新场景默认画风：${s.nameZh}`);
                }}
                aria-pressed={on}
                className={cn(
                  "flex items-center gap-2.5 rounded-[8px] border px-2.5 py-2 text-left transition-colors",
                  on ? "border-accent bg-accent-soft/45" : "border-line/70 bg-paper/65 hover:border-line-strong",
                )}
              >
                <div className="relative h-9 w-14 shrink-0 overflow-hidden rounded-[4px] border border-line/80 bg-paper">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={s.image} alt={`${s.nameZh}画风示例`} loading="lazy" className="h-full w-full scale-[1.08] object-cover" />
                  {/* 选中态只占缩略图右上角，不挤文字行宽 */}
                  {on && (
                    <span className="absolute right-0 top-0 flex h-[14px] w-[14px] items-center justify-center rounded-bl-[4px] bg-accent text-card">
                      <Check size={9} strokeWidth={3} />
                    </span>
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-[13px] font-medium text-ink">{s.nameZh}</div>
                  <div className="truncate text-[11px] text-ink-3">{s.tag}</div>
                </div>
              </button>
            );
          })}
        </div>
      </Card>

      {/* 4. 发音偏好 */}
      <Card title="发音偏好">
        <div className="divide-y divide-line/70">
          <div className="flex min-h-[52px] items-center justify-between gap-3 px-4">
            <span className="text-[14px] text-ink">口音</span>
            <div className="inline-flex rounded-[6px] border border-line bg-paper p-0.5">
              {[
                { k: "us" as const, label: "美音" },
                { k: "uk" as const, label: "英音" },
              ].map((o) => (
                <button
                  key={o.k}
                  onClick={() => {
                    writePrefs({ accent: o.k });
                    setAccent(o.k);
                  }}
                  aria-pressed={accent === o.k}
                  className={cn(
                    "h-8 rounded-[4px] px-3 text-[12.5px] transition-colors",
                    accent === o.k ? "bg-forest text-paper" : "text-ink-2 hover:text-ink",
                  )}
                >
                  {o.label}
                </button>
              ))}
            </div>
          </div>
          <div className="flex min-h-[52px] items-center justify-between gap-3 px-4">
            <span className="text-[14px] text-ink">默认慢速</span>
            <button
              role="switch"
              aria-checked={slow}
              aria-label="默认慢速"
              onClick={() => {
                writePrefs({ slow: !slow });
                setSlow(!slow);
              }}
              className={cn(
                "relative h-[23px] w-[40px] shrink-0 rounded-full border transition-colors",
                slow ? "border-forest bg-forest-soft" : "border-line-strong bg-paper",
              )}
            >
              <span
                className={cn(
                  "absolute top-[2px] h-[17px] w-[17px] rounded-full transition-all",
                  slow ? "left-[19px] bg-forest" : "left-[3px] bg-ink-3",
                )}
              />
            </button>
          </div>
        </div>
      </Card>

      {/* 5. 个人数据管理 */}
      <Card title="个人数据管理">
        <div className="divide-y divide-line/70">
          <button onClick={exportLearning} className="flex min-h-[48px] w-full items-center justify-between px-4 text-[14px] text-ink transition-colors hover:bg-paper">
            导出学习记录
            <Download size={15} strokeWidth={1.6} className="text-ink-3" />
          </button>
          <div className="flex min-h-[48px] items-center justify-between gap-3 px-4 text-[14px] text-ink">
            导入 / 导出场景包
            <span className="inline-flex items-center gap-3">
              <button onClick={() => fileRef.current?.click()} className="inline-flex items-center gap-1 text-[13px] text-ink-2 hover:text-ink">
                <Upload size={14} strokeWidth={1.6} /> 导入
              </button>
              <button onClick={() => void exportScenes()} className="inline-flex items-center gap-1 text-[13px] text-ink-2 hover:text-ink">
                <Download size={14} strokeWidth={1.6} /> 导出
              </button>
            </span>
          </div>
          <button
            onClick={() => setAsking("learning")}
            className="flex min-h-[48px] w-full items-center justify-between px-4 text-[14px] text-danger transition-colors hover:bg-paper"
          >
            清空学习记录
            <span className="font-mono text-[12px] text-danger/80">{counts.records} 条</span>
          </button>
          <button
            onClick={() => setAsking("view")}
            className="flex min-h-[48px] w-full items-center justify-between px-4 text-[14px] text-ink transition-colors hover:bg-paper"
          >
            重置浏览偏好
            <Trash2 size={14} strokeWidth={1.6} className="text-ink-3" />
          </button>
        </div>
      </Card>

      {/* 6. 隐私与帮助：折叠单卡 */}
      <details className="group rounded-[8px] border border-line bg-card">
        <summary className="flex min-h-[52px] cursor-pointer list-none items-center justify-between px-4 text-[14px] text-ink">
          隐私与帮助
          <ChevronDown size={15} strokeWidth={1.6} className="text-ink-3 transition-transform group-open:rotate-180" />
        </summary>
        <div className="space-y-1.5 border-t border-line px-4 pb-4 pt-3 text-[12.5px] leading-[1.7] text-ink-2">
          <p>· 学习标记、浏览位置、偏好、已生成场景与图片都存在这台设备的浏览器里，换设备不会同步。</p>
          <p>· 密钥默认只存在当前标签页，勾选「在本机记住」才留在本机；本站服务端不保存密钥。</p>
          <p>· 生图与模型调用的费用由你选择的服务商直接收取。</p>
          <p>· 词库源自 ECDICT / OEWN，考试标签为候选级标注。</p>
          <p>
            · 遇到问题或有建议，欢迎加 QQ 群 <span className="font-mono text-[12.5px] text-ink">1129539967</span>（在 QQ 里直接搜群号即可）。
          </p>
          <p className="pt-1 font-mono text-[11px] text-ink-3">词境 · v1</p>
        </div>
      </details>

      <input
        ref={fileRef}
        type="file"
        accept="application/json,.json"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          e.target.value = "";
          if (file) void importScenes(file);
        }}
      />

      {asking && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/30 px-4" role="dialog" aria-modal="true">
          <div className="sheet-enter w-full max-w-[340px] rounded-[8px] border border-line bg-card p-4">
            <p className="text-[15px] font-semibold text-ink">
              {asking === "learning" ? "清空全部学习记录？" : "重置浏览偏好？"}
            </p>
            <p className="mt-1 text-[12.5px] leading-[1.6] text-ink-2">
              {asking === "learning"
                ? "会/不会标记会全部消失，词库进度归零；场景插画与素材不会动。"
                : "只是重新回到每个场景的默认视图，学习标记不受影响。"}
            </p>
            <div className="mt-4 grid grid-cols-2 gap-2">
              <Button variant="outline" size="md" onClick={() => setAsking(null)}>
                取消
              </Button>
              <Button size="md" onClick={asking === "learning" ? wipeLearning : wipeView}>
                确认
              </Button>
            </div>
          </div>
        </div>
      )}

      {notice && (
        <div className="pointer-events-none fixed inset-x-0 bottom-24 z-[60] flex justify-center px-4 md:bottom-8">
          <span className="fade-enter rounded-[6px] border border-line bg-card px-3 py-1.5 text-[12px] text-ink">
            {notice}
          </span>
        </div>
      )}
    </div>
  );
}
