"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  AlertCircle,
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  Image as ImageIcon,
  Loader2,
  Lock,
  RotateCw,
  SkipForward,
  X,
} from "lucide-react";
import { Button, Eyebrow } from "@/components/ui";
import { cn } from "@/lib/cn";
import { STYLES } from "@/data/scene";
import {
  SceneAiError,
  assetUrl,
  getAiDraft,
  getAiScene,
  getJob,
  retryJob,
  type AiDraft,
  type AiJob,
  type AiScene,
  type AiStage,
} from "@/lib/scene-ai-api";
import { saveLocalScene } from "@/lib/local-scene-db";

const STATE_LABEL: Record<AiStage["state"], string> = {
  pending: "等待",
  running: "进行中",
  passed: "完成",
  degraded: "降级完成",
  failed: "失败",
  skipped: "未接入",
};

function StageIcon({ state, index }: { state: AiStage["state"]; index: number }) {
  if (state === "passed") return <Check size={11} strokeWidth={2} />;
  if (state === "running") return <Loader2 size={11} className="animate-spin" strokeWidth={2} />;
  if (state === "failed") return <X size={11} strokeWidth={2} />;
  if (state === "degraded") return <AlertTriangle size={11} strokeWidth={2} />;
  if (state === "skipped") return <SkipForward size={11} strokeWidth={2} />;
  return <>{index + 1}</>;
}

export default function GeneratingPage() {
  const router = useRouter();
  const params = useParams<{ draftId: string }>();
  const draftId = params.draftId;
  const [draft, setDraft] = useState<AiDraft | null>(null);
  const [job, setJob] = useState<AiJob | null>(null);
  const [scene, setScene] = useState<AiScene | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [retrying, setRetrying] = useState(false);

  useEffect(() => {
    getAiDraft(draftId)
      .then((d) => {
        setDraft(d);
        if (d.jobId) {
          getJob(d.jobId)
            .then(setJob)
            .catch((err) =>
              setLoadError(err instanceof SceneAiError ? err.message : "读取生成任务失败"),
            );
        }
      })
      .catch((err) =>
        setLoadError(err instanceof SceneAiError ? err.message : "读取创建草案失败，请重新创建"),
      );
  }, [draftId]);

  // 轮询：任务在 queued / running 时每 1.5 秒同步一次真实阶段状态
  useEffect(() => {
    if (!job) return;
    if (job.status === "ready" || job.status === "failed") return;
    const t = setTimeout(() => {
      getJob(job.id)
        .then(setJob)
        .catch(() => {
          /* 单次轮询失败不打断，下一轮继续；超过 150 秒服务端会标记中断 */
        });
    }, 1500);
    return () => clearTimeout(t);
  }, [job]);

  // 生成成功后取场景详情（拿全景图与词表），并立刻备份到本机浏览器
  useEffect(() => {
    if (job?.status !== "ready" || !job.sceneId) return;
    getAiScene(job.sceneId)
      .then((s) => {
        setScene(s);
        // 服务端只写 /tmp，实例重启会清空；这里存一份带图片的副本，用户自己的场景不会丢
        void saveLocalScene(s).catch(() => {});
      })
      .catch(() => setScene(null));
  }, [job?.status, job?.sceneId]);

  const retry = async () => {
    if (!job || retrying) return;
    setRetrying(true);
    try {
      const next = await retryJob(job.id);
      setJob(next);
      setScene(null);
    } catch (err) {
      setLoadError(err instanceof SceneAiError ? err.message : "重试失败，请稍后再试");
    } finally {
      setRetrying(false);
    }
  };

  if (loadError) {
    return (
      <div className="container-page page-enter pt-10">
        <div className="mx-auto max-w-[520px] rounded-[6px] border border-line bg-card p-6 shadow-paper">
          <h1 className="text-[20px] leading-snug text-ink">这条生成任务打不开</h1>
          <p className="mt-1.5 text-[13px] leading-[1.7] text-ink-2">{loadError}</p>
          <div className="mt-4 flex gap-2">
            <Link href="/create">
              <Button size="md">重新创建</Button>
            </Link>
            <Link href="/library">
              <Button variant="outline" size="md">
                回场景库
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (!draft) {
    return (
      <div className="container-page pt-10">
        <p className="inline-flex items-center gap-2 text-[13px] text-ink-2">
          <Loader2 size={14} className="animate-spin" strokeWidth={1.7} />
          正在恢复这条生成任务…
        </p>
      </div>
    );
  }

  if (!draft.jobId || !job) {
    return (
      <div className="container-page page-enter pt-10">
        <div className="mx-auto max-w-[560px] rounded-[6px] border border-line bg-card p-6 shadow-paper">
          <h1 className="text-[24px] leading-snug text-ink">这个场景还没提交生成</h1>
          <p className="mt-2 text-[13px] leading-[1.75] text-ink-2">
            只有点了「确认，开始生成」才会创建任务并开始画图，这一步会调用你自己的生图接口。
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <Button onClick={() => router.push("/create")}>
              回创建页确认
              <ArrowRight size={15} strokeWidth={1.7} />
            </Button>
            <Button variant="outline" onClick={() => router.push("/library")}>
              回场景库
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const style = STYLES.find((s) => s.slug === draft.styleSlug) ?? STYLES[0];
  const done = job.stages.filter((s) => ["passed", "degraded", "skipped"].includes(s.state)).length;
  const pct = Math.round((done / Math.max(1, job.stages.length)) * 100);
  const running = job.status === "queued" || job.status === "running";
  const ready = job.status === "ready";
  const failed = job.status === "failed";
  const active = job.stages.find((s) => s.state === "running") ?? job.stages.find((s) => s.state === "pending");

  return (
    <div className="container-page page-enter pt-6 md:pt-10">
      <div className="mb-6 flex items-center justify-between gap-3">
        <Link href="/create" className="inline-flex items-center gap-1.5 text-[12.5px] text-ink-2 hover:text-ink">
          <ArrowLeft size={14} strokeWidth={1.6} /> 回创建页
        </Link>
        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-3">
          {running ? (
            <Loader2 size={12} className="animate-spin" strokeWidth={1.7} />
          ) : ready ? (
            <Check size={12} strokeWidth={2} />
          ) : (
            <AlertCircle size={12} strokeWidth={1.8} />
          )}
          {running
            ? `生成中 · ${done} / ${job.stages.length}`
            : ready
              ? "已完成"
              : `任务失败 · 已尝试 ${job.attempts} 次`}
        </span>
      </div>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-12">
        {/* 生成结果 / 进度 */}
        <div>
              <Eyebrow
                index="04"
                label={ready ? "Result · 生成完成" : failed ? "Failed · 生成失败" : "Rendering · 正在生成"}
                className="mb-3"
                right={`${pct}%`}
              />
          <h1 className="text-[25px] leading-snug text-ink md:text-[30px]">
            {ready ? "画好了，进屋里看看" : failed ? "这一轮没画出来" : `正在画「${draft.spec.titleZh || draft.sceneNameZh}」`}
          </h1>
          <p className="mt-1.5 text-[13px] text-ink-2">
            {draft.goals.join(" · ")} · {draft.words.length} 个词 · 画风 {style.nameZh}（已锁定）
          </p>

          <div className="relative mt-5 overflow-hidden rounded-[6px] border border-line bg-card shadow-paper">
            <div className="relative aspect-[3/2] bg-paper">
              {scene ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={assetUrl(scene.panoramaAsset)}
                  alt={`${draft.spec.titleZh} 全景图`}
                  className="h-full w-full object-contain"
                />
              ) : (
                <>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={style.image}
                    alt="画风示例（不是本次生成结果）"
                    className="absolute inset-0 h-full w-full object-cover opacity-35 blur-[6px] saturate-[0.6]"
                  />
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-paper/40">
                    {failed ? (
                      <AlertCircle size={22} strokeWidth={1.7} className="text-accent" />
                    ) : (
                      <div className="grid grid-cols-4 grid-rows-3 gap-1 opacity-60">
                        {Array.from({ length: 12 }).map((_, i) => (
                          <span key={i} className="h-6 w-9 rounded-[1px] border border-line-strong/60" />
                        ))}
                      </div>
                    )}
                    <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-3">
                      {failed ? "没有生成图片" : active ? active.label : "画布准备中"}
                    </span>
                    {!failed && (
                      <span className="text-[11px] text-ink-3">真实生图通常 30–90 秒</span>
                    )}
                  </div>
                </>
              )}
            </div>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-line px-3 py-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-ink-3">
                <Lock size={10} strokeWidth={1.8} /> {style.nameZh} · {style.nameEn}
              </span>
              <span className="font-mono text-[11px] text-ink-3">
                {scene ? `${scene.panoramaSize.width} × ${scene.panoramaSize.height}` : "全景图 16:9"}
              </span>
              <span className="ml-auto inline-flex items-center gap-1.5 text-[11px] text-ink-2">
                <ImageIcon size={11} strokeWidth={1.6} />
                {scene
                  ? `全景 1 / 1 · 图集 ${scene.atlasAssets?.length ?? 1} / ${scene.atlasAssets?.length ?? 1}`
                  : `全景 0 / 1 · 图集 0 / ${Math.ceil(draft.words.length / 4)}`}
              </span>
            </div>
          </div>

          {job.degraded && (
            <div className="mt-4 flex items-start gap-2 rounded-[4px] border border-accent/35 bg-accent-soft/35 px-3 py-2.5">
              <AlertTriangle size={13} className="mt-0.5 shrink-0 text-accent" strokeWidth={1.8} />
              <p className="text-[12px] leading-[1.65] text-ink">
                部分阶段降级完成（见右侧每一步的说明），不是完全成功的生成。常见原因：没配图片识别模型、视觉定位失败或热点精确度不足。
              </p>
            </div>
          )}

          {failed && job.error && (
            <div className="mt-4 flex items-start gap-2 rounded-[4px] border border-line bg-card px-3 py-2.5">
              <AlertCircle size={13} className="mt-0.5 shrink-0 text-accent" strokeWidth={1.8} />
              <div className="min-w-0">
                <p className="text-[12.5px] leading-[1.65] text-ink">{job.error.message}</p>
                <p className="mt-0.5 font-mono text-[11px] text-ink-3">
                  错误码 {job.error.code} · 已尝试 {job.attempts} 次
                </p>
              </div>
            </div>
          )}

          {ready && scene && (
            <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
              <div className="rounded-[3px] border border-line bg-paper px-2.5 py-2 text-[11.5px] text-ink-2">
                全景图
                <span className="mt-0.5 block font-mono text-[10.5px] text-ink-3">
                  {scene.panoramaSize.width} × {scene.panoramaSize.height}
                </span>
              </div>
              <div className="rounded-[3px] border border-line bg-paper px-2.5 py-2 text-[11.5px] text-ink-2">
                单词图集
                <span className="mt-0.5 block font-mono text-[10.5px] text-ink-3">
                  {scene?.atlasGrid
                    ? `${scene.atlasGrid.cols} × ${scene.atlasGrid.rows} · ${scene.atlasGrid.perSheet} 格 / 张 · 共 ${scene.atlasAssets?.length ?? 1} 张`
                    : "4 × 3 · 12 格"}
                </span>
              </div>
              <div className="rounded-[3px] border border-line bg-paper px-2.5 py-2 text-[11.5px] text-ink-2">
                热点
                <span className="mt-0.5 block font-mono text-[10.5px] text-ink-3">
                  精确 {scene.quality.visionCount}
                  {scene.quality.visionLowCount ? ` / 参考 ${scene.quality.visionLowCount}` : ""} / 规则 {scene.quality.ruleCount}
                </span>
              </div>
            </div>
          )}
        </div>

        {/* 阶段列表：全部来自服务端 stages */}
        <aside className="lg:pt-11">
          <div className="rounded-[6px] border border-line bg-card p-4 shadow-paper md:p-5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-3">
                Pipeline · {job.stages.length} 步
              </span>
              <span className="font-mono text-[11px] text-ink-3">{pct}%</span>
            </div>
            <div className="mt-2 h-px w-full bg-line">
              <div
                className={cn("h-px transition-[width] duration-700", failed ? "bg-accent" : "bg-forest")}
                style={{ width: `${pct}%` }}
              />
            </div>

            <ol className="mt-4 space-y-0">
              {job.stages.map((s, i) => {
                const last = i === job.stages.length - 1;
                return (
                  <li key={s.key} className="flex gap-3">
                    <div className="flex w-5 flex-col items-center">
                      <span
                        className={cn(
                          "mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-[11px]",
                          s.state === "passed" && "border-forest/40 bg-forest-soft text-forest",
                          s.state === "degraded" && "border-accent/45 bg-accent-soft text-accent",
                          s.state === "failed" && "border-accent/60 bg-accent-soft text-accent",
                          s.state === "running" && "border-accent/50 bg-accent-soft text-accent",
                          s.state === "skipped" && "border-line bg-paper text-ink-3",
                          s.state === "pending" && "border-line bg-paper text-ink-3",
                        )}
                      >
                        <StageIcon state={s.state} index={i} />
                      </span>
                      {!last && <span className={cn("my-1 w-px flex-1", s.state === "passed" ? "bg-forest/35" : "bg-line")} />}
                    </div>
                    <div className={cn("pb-3.5", s.state === "pending" && "opacity-60")}>
                      <div className="flex flex-wrap items-baseline gap-2">
                        <p className="text-[13px] leading-tight text-ink">{s.label}</p>
                        <span className="font-mono text-[10.5px] text-ink-3">{STATE_LABEL[s.state]}</span>
                      </div>
                      {s.message && (
                        <p className="mt-0.5 text-[11px] leading-[1.5] text-ink-3">{s.message}</p>
                      )}
                    </div>
                  </li>
                );
              })}
            </ol>

            <div className="mt-1 rounded-[3px] border border-line bg-paper px-2.5 py-2 text-[11px] leading-[1.6] text-ink-3">
              provider：{job.provider.label}
              <span className="ml-1 font-mono">
                （{job.provider.text} / {job.provider.image} / {job.provider.vision}）
              </span>
            </div>

            {ready ? (
              <div className="mt-3 fade-enter space-y-2">
                <Button size="lg" className="w-full" onClick={() => router.push(`/scenes/${job.sceneId}`)}>
                  进入场景学习
                  <ArrowRight size={16} strokeWidth={1.7} />
                </Button>
                <Link href="/library" className="block">
                  <Button variant="outline" className="w-full">
                    回场景库看全部场景
                  </Button>
                </Link>
              </div>
            ) : failed ? (
              <div className="mt-3 space-y-2">
                <Button size="lg" className="w-full" disabled={retrying} onClick={() => void retry()}>
                  {retrying ? (
                    <>
                      <Loader2 size={15} className="animate-spin" strokeWidth={1.7} />
                      正在重试…
                    </>
                  ) : (
                    <>
                      <RotateCw size={14} strokeWidth={1.8} />
                      重试这一轮（最多 3 次）
                    </>
                  )}
                </Button>
                <Link href="/create">
                  <Button variant="outline" className="w-full">
                    回创建页重新描述
                  </Button>
                </Link>
              </div>
            ) : (
              <p className="mt-3 text-[11px] leading-[1.6] text-ink-3">
                可以关掉页面，任务在服务端继续；刷新会回到同一条任务，不会重复生成。
              </p>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
