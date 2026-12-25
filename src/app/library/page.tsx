"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { AlertTriangle, Download, Plus, Trash2, Upload, X } from "lucide-react";
import { Button } from "@/components/ui";
import { SceneCard, SceneGrid, type SceneCardData } from "@/components/scene-card";
import { readStore, writeStore } from "@/lib/local-store";
import { assetUrl, listAiScenes } from "@/lib/scene-ai-api";
import {
  downloadText,
  exportScenePackage,
  importScenePackage,
  listLocalScenes,
  removeLocalScene,
  type LocalScene,
} from "@/lib/local-scene-db";

/** 服务端场景在库里被隐藏的 id（本地副本不删）；删除只是去掉入口 */
const HIDDEN_KEY = "sn.scenes.hidden.v1";

type LibCard = SceneCardData & { local: boolean };

export default function LibraryPage() {
  const [hidden, setHidden] = useState<string[]>([]);
  const [locals, setLocals] = useState<LocalScene[] | null>(null);
  const [serverCards, setServerCards] = useState<LibCard[]>([]);
  const [serverError, setServerError] = useState<string | null>(null);
  const [menu, setMenu] = useState<LibCard | null>(null);
  const [confirming, setConfirming] = useState<LibCard | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const load = () => {
    void listLocalScenes().then(setLocals);
    listAiScenes()
      .then((out) => {
        setServerCards(
          out.items.map((s) => ({
            sceneId: s.sceneId,
            sceneName: s.sceneName,
            coverImage: assetUrl(s.panoramaAsset),
            createdAt: s.createdAt,
            local: false,
          })),
        );
        setServerError(null);
      })
      .catch((err) => {
        setServerCards([]);
        setServerError(err && typeof err === "object" && "message" in err ? String((err as { message: unknown }).message) : "场景服务暂时连不上");
      });
  };

  useEffect(() => {
    setHidden(readStore<string[]>(HIDDEN_KEY, []));
    load();
  }, []);

  useEffect(() => {
    if (!notice) return;
    const t = setTimeout(() => setNotice(null), 2600);
    return () => clearTimeout(t);
  }, [notice]);

  const scenes = useMemo(() => {
    const localCards: LibCard[] = (locals ?? []).map((l) => ({
      sceneId: l.sceneId,
      sceneName: l.scene.sceneName,
      coverImage: l.panoramaDataUrl ?? assetUrl(l.scene.panoramaAsset),
      createdAt: l.scene.createdAt,
      local: true,
    }));
    const localIds = new Set(localCards.map((c) => c.sceneId));
    return [...localCards, ...serverCards.filter((c) => !localIds.has(c.sceneId))]
      .filter((s) => !hidden.includes(s.sceneId))
      .sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
  }, [locals, serverCards, hidden]);

  const remove = async (entry: LibCard) => {
    if (entry.local) {
      await removeLocalScene(entry.sceneId);
      void listLocalScenes().then(setLocals);
    }
    const next = [...hidden, entry.sceneId];
    setHidden(next);
    writeStore(HIDDEN_KEY, next);
    setConfirming(null);
    setMenu(null);
    setNotice(`已删除「${entry.sceneName}」的入口`);
  };

  const exportAll = async () => {
    const rows = await listLocalScenes();
    if (rows.length === 0) {
      setNotice("本机还没有已保存的场景，先生成一个再来导出");
      return;
    }
    downloadText(`cijing-scenes-${new Date().toISOString().slice(0, 10)}.json`, exportScenePackage(rows));
    setNotice(`已导出 ${rows.length} 个场景（含图片）`);
  };

  const importFile = async (file: File) => {
    try {
      const out = await importScenePackage(await file.text());
      void listLocalScenes().then(setLocals);
      setNotice(`导入 ${out.imported} 个场景${out.skipped ? `，跳过 ${out.skipped} 条` : ""}`);
    } catch (err) {
      setNotice(err instanceof Error ? err.message : "导入失败");
    }
  };

  const empty = locals !== null && scenes.length === 0;

  return (
    <div className="container-page page-enter pt-4 pb-6 md:pt-9 md:pb-0">
      <div className="flex items-center justify-between gap-3">
        <h1 className="text-[24px] leading-tight text-ink md:text-[30px]">我的场景</h1>
        <Link
          href="/create"
          className="inline-flex h-11 shrink-0 items-center gap-1 whitespace-nowrap rounded-[8px] bg-forest px-3.5 text-[13px] font-medium text-paper transition-colors hover:bg-[#2b4739] md:h-9"
        >
          <Plus size={14} strokeWidth={2} /> 新建
        </Link>
      </div>

      {!empty && locals !== null && (
        <div className="mt-3 flex flex-wrap gap-2">
          <Button variant="outline" onClick={() => fileRef.current?.click()} className="h-10 text-[12.5px]">
            <Upload size={13} strokeWidth={1.7} /> 导入
          </Button>
          <Button variant="outline" onClick={() => void exportAll()} className="h-10 text-[12.5px]">
            <Download size={13} strokeWidth={1.7} /> 导出全部场景包
          </Button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json,.json"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              e.target.value = "";
              if (file) void importFile(file);
            }}
          />
        </div>
      )}

      {serverError && (
        <div className="mt-3 flex items-start gap-2 rounded-[8px] border border-line bg-card px-3 py-2">
          <AlertTriangle size={13} className="mt-0.5 shrink-0 text-accent" strokeWidth={1.8} />
          <p className="text-[11.5px] leading-[1.6] text-ink-2">
            服务端这次没列出场景（{serverError}）。<strong className="font-medium">本机保存过的场景照常可以打开。</strong>
          </p>
        </div>
      )}

      {locals === null ? (
        <div className="mt-6 rounded-[8px] border border-line bg-card/60 px-6 py-12 text-center">
          <p className="text-[13px] text-ink-2">正在读取你的场景…</p>
        </div>
      ) : empty ? (
        <div className="flex flex-col items-center py-14 text-center" data-testid="library-empty">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/empty-book.jpg"
            alt=""
            aria-hidden="true"
            className="h-28 w-28 select-none object-contain mix-blend-multiply brightness-[1.03] contrast-[1.02] md:h-36 md:w-36"
          />
          <p className="mt-4 text-[15px] leading-[1.7] text-ink-2">把今天的生活，画成第一张词图吧。</p>
          <Link href="/create" className="mt-6">
            <Button className="h-12 px-6 text-[15px]">新建第一个场景</Button>
          </Link>
          <div className="mt-2 flex items-center gap-1 text-[13px] text-ink-3">
            <button onClick={() => fileRef.current?.click()} className="inline-flex h-11 items-center px-2 hover:text-ink">
              导入场景包
            </button>
            <span aria-hidden="true">·</span>
            <Link href="/wordbank" className="inline-flex h-11 items-center px-2 hover:text-ink">
              逛词库
            </Link>
          </div>
          <input
            ref={fileRef}
            type="file"
            accept="application/json,.json"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              e.target.value = "";
              if (file) void importFile(file);
            }}
          />
        </div>
      ) : (
        <div className="mt-4 md:mt-6">
          <SceneGrid>
            {scenes.map((s) => (
              <SceneCard
                key={s.sceneId}
                scene={s}
                href={`/scenes/${s.sceneId}`}
                onManage={(card) => {
                  const entry = scenes.find((x) => x.sceneId === card.sceneId) ?? null;
                  setMenu(entry);
                }}
              />
            ))}
          </SceneGrid>
        </div>
      )}

      {menu && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-ink/25 px-3 pb-4 md:items-center md:pb-0"
          onClick={() => setMenu(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`${menu.sceneName} 管理`}
        >
          <div className="sheet-enter w-full max-w-[380px] rounded-[8px] border border-line bg-card p-4 shadow-paper" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="truncate text-[15px] font-semibold text-ink">{menu.sceneName}</p>
                <p className="mt-0.5 font-mono text-[11px] text-ink-3">
                  {menu.createdAt.slice(0, 10)} · {menu.local ? "本机已备份" : "仅服务端"}
                </p>
              </div>
              <button
                onClick={() => setMenu(null)}
                aria-label="关闭"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px] text-ink-3 hover:bg-paper hover:text-ink"
              >
                <X size={15} />
              </button>
            </div>
            <div className="mt-3 space-y-1.5">
              <Link href={`/scenes/${menu.sceneId}`} className="flex h-11 items-center justify-center rounded-[8px] bg-forest text-[13.5px] font-medium text-paper">
                打开场景
              </Link>
              <Link href={`/scenes/${menu.sceneId}/wall`} className="flex h-11 items-center justify-center rounded-[8px] border border-line text-[13.5px] text-ink-2 hover:border-line-strong hover:text-ink">
                图卡墙与海报
              </Link>
              <button
                onClick={() => setConfirming(menu)}
                className="inline-flex h-11 w-full items-center justify-center gap-1.5 rounded-[8px] border border-line text-[13.5px] text-ink-2 hover:border-line-strong hover:text-ink"
              >
                <Trash2 size={13} strokeWidth={1.7} /> 删除
              </button>
            </div>
            <p className="mt-2.5 text-[11px] leading-[1.6] text-ink-3">
              删除会同时移除本机备份的图片，删除后无法找回；词库里的单词与复习记录不受影响。
            </p>
          </div>
        </div>
      )}

      {confirming && (
        <div className="fixed inset-0 z-[55] flex items-center justify-center bg-ink/35 px-4" role="dialog" aria-modal="true" aria-label="确认删除">
          <div className="sheet-enter w-full max-w-[340px] rounded-[8px] border border-line bg-card p-4 shadow-paper">
            <p className="text-[15px] font-semibold text-ink">删除「{confirming.sceneName}」？</p>
            <p className="mt-1 text-[12.5px] leading-[1.6] text-ink-2">本机备份的元数据与图片会一起删掉，无法恢复。</p>
            <div className="mt-4 grid grid-cols-2 gap-2">
              <Button variant="outline" size="md" onClick={() => setConfirming(null)}>
                取消
              </Button>
              <Button size="md" data-action="confirm-delete" onClick={() => void remove(confirming)}>
                确认删除
              </Button>
            </div>
          </div>
        </div>
      )}

      {notice && (
        <div className="pointer-events-none fixed inset-x-0 bottom-24 z-[60] flex justify-center px-4 md:bottom-8">
          <span className="fade-enter rounded-[6px] border border-line bg-card px-3 py-1.5 text-[12px] text-ink">{notice}</span>
        </div>
      )}
    </div>
  );
}
