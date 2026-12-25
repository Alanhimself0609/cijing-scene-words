"use client";

/**
 * 统一学习记录（V2 单一数据源）
 *
 * 规则：
 * - 用户能操作的标记只有 known（会）/ unknown（不会），其余为 unmarked（未标记）。
 * - 记录按 wordId + senseId 存储：同一个词的不同含义分别记录，同一义项跨场景共享。
 * - 全局统计一律按 wordId 去重；unmarked 不算已掌握。
 * - 本机持久化；旧版 sn.progress（四档 stage）只做只读迁移，不删除旧键。
 */

import { readStore, writeStore } from "@/lib/local-store";

export type MarkStatus = "known" | "unknown" | "unmarked";
export type RecordStatus = "known" | "unknown";

export type LearningRecord = {
  userId: string;
  sceneId: string;
  wordId: string;
  senseId: string;
  status: RecordStatus;
  updatedAt: string;
  /** 词形（小写）。词库页用它把本机记录对到数据库词条；旧记录没有这个字段时按场景词表回填 */
  lemma?: string;
};

export type LearningMap = Record<string, LearningRecord>;

export const LEARNING_KEY = "sn.learning.v2";
/** 旧版四档进度，仅用于一次性迁移，不删除 */
export const LEGACY_PROGRESS_KEY = "sn.progress";
const USER_KEY = "sn.user.key";
const DEFAULT_SCENE = "boxing-gym";

const recordKey = (wordId: string, senseId: string) => `${wordId}::${senseId}`;

export function getUserId(): string {
  const saved = readStore<string>(USER_KEY, "");
  if (saved) return saved;
  const next = `device-${Math.random().toString(36).slice(2, 9)}`;
  writeStore(USER_KEY, next);
  return next;
}

type LegacyMap = Record<string, { stage?: number; last?: string; reviews?: number }>;

/** 旧四档 → 新二态：stage≥2 视为 known，其余视为 unknown；旧键保持原样 */
function migrateLegacy(): LearningMap {
  const legacy = readStore<LegacyMap>(LEGACY_PROGRESS_KEY, {});
  const userId = getUserId();
  const out: LearningMap = {};
  for (const [wordId, p] of Object.entries(legacy)) {
    if (!p || typeof p.stage !== "number") continue;
    out[recordKey(wordId, "word")] = {
      userId,
      sceneId: DEFAULT_SCENE,
      wordId,
      senseId: "word",
      status: p.stage >= 2 ? "known" : "unknown",
      updatedAt: p.last || new Date().toISOString(),
    };
  }
  if (Object.keys(out).length > 0) writeStore(LEARNING_KEY, out);
  return out;
}

export function readLearning(): LearningMap {
  const map = readStore<LearningMap>(LEARNING_KEY, {});
  if (Object.keys(map).length > 0) return map;
  return migrateLegacy();
}

function writeLearning(map: LearningMap) {
  return writeStore(LEARNING_KEY, map);
}

/** 写入/清除一条义项标记；unmarked 表示删掉这条记录（恢复未标记） */
export function markSense(input: {
  wordId: string;
  senseId: string;
  sceneId: string;
  status: MarkStatus;
  lemma?: string;
}): LearningMap {
  const map = readLearning();
  const key = recordKey(input.wordId, input.senseId);
  if (input.status === "unmarked") {
    delete map[key];
  } else {
    map[key] = {
      userId: getUserId(),
      sceneId: input.sceneId,
      wordId: input.wordId,
      senseId: input.senseId,
      status: input.status,
      updatedAt: new Date().toISOString(),
      lemma: input.lemma?.toLowerCase(),
    };
  }
  writeLearning(map);
  return map;
}

export function senseStatus(wordId: string, senseId: string, map = readLearning()): MarkStatus {
  return map[recordKey(wordId, senseId)]?.status ?? "unmarked";
}

export type WordLearning = {
  learned: boolean;
  /** 已学习且当前没有「不会」的义项 */
  known: boolean;
  /** 已学习且存在「不会」的义项 */
  due: boolean;
  knownSenses: number;
  unknownSenses: number;
};

const EMPTY_WORD: WordLearning = {
  learned: false,
  known: false,
  due: false,
  knownSenses: 0,
  unknownSenses: 0,
};

export function wordLearning(wordId: string, map = readLearning()): WordLearning {
  let knownSenses = 0;
  let unknownSenses = 0;
  for (const r of Object.values(map)) {
    if (r.wordId !== wordId) continue;
    if (r.status === "known") knownSenses += 1;
    else unknownSenses += 1;
  }
  if (knownSenses + unknownSenses === 0) return EMPTY_WORD;
  return {
    learned: true,
    known: unknownSenses === 0,
    due: unknownSenses > 0,
    knownSenses,
    unknownSenses,
  };
}

export type LearningSummary = {
  /** 已学习：至少一个义项被标记 */
  learned: number;
  /** 待巩固：存在被标记为不会的义项 */
  due: number;
  /** 已认识：有记录且当前没有不会 */
  known: number;
  /** 记录条数（义项级，仅供内部核对） */
  records: number;
};

/** 全局统计：按 wordId 去重 */
export function learningSummary(map = readLearning()): LearningSummary {
  const byWord: Record<string, { known: number; unknown: number }> = {};
  for (const r of Object.values(map)) {
    const bucket = (byWord[r.wordId] ??= { known: 0, unknown: 0 });
    if (r.status === "known") bucket.known += 1;
    else bucket.unknown += 1;
  }
  let learned = 0;
  let due = 0;
  let known = 0;
  const records = Object.keys(map).length;
  for (const bucket of Object.values(byWord)) {
    learned += 1;
    if (bucket.unknown > 0) due += 1;
    else known += 1;
  }
  return { learned, due, known, records };
}

/** 单词语义阶段：未标记 0 / 有待巩固 1 / 已认识 3（保留 StageMarks 的四档视觉） */
export function wordStage(wordId: string, map = readLearning()): 0 | 1 | 2 | 3 {
  const w = wordLearning(wordId, map);
  if (!w.learned) return 0;
  return w.due ? 1 : 3;
}

const dayKey = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

/** 连续学习天数：从今天（或昨天）往前数连续有记录的自然日 */
export function streakDays(map = readLearning()): number {
  const days = new Set(Object.values(map).map((r) => dayKey(new Date(r.updatedAt))));
  if (!days.size) return 0;
  const cursor = new Date();
  if (!days.has(dayKey(cursor))) {
    cursor.setDate(cursor.getDate() - 1);
    if (!days.has(dayKey(cursor))) return 0;
  }
  let n = 0;
  while (days.has(dayKey(cursor))) {
    n += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return n;
}

/** 最近一次标记时间，返回「X 月 X 日 HH:MM」；没有记录返回空 */
export function lastLearningLabel(map = readLearning()): string {
  const times = Object.values(map)
    .map((r) => r.updatedAt)
    .filter(Boolean)
    .sort();
  if (!times.length) return "";
  const d = new Date(times[times.length - 1]);
  if (Number.isNaN(d.getTime())) return "";
  return `${d.getMonth() + 1} 月 ${d.getDate()} 日 ${String(d.getHours()).padStart(2, "0")}:${String(
    d.getMinutes()
  ).padStart(2, "0")}`;
}

/** 每个场景里还有多少「不会」的单词（按场景复习列表用，只统计真实标记） */
export function sceneUnknownCounts(map = readLearning()): Record<string, number> {
  const out: Record<string, number> = {};
  const seen = new Set<string>();
  for (const r of Object.values(map)) {
    if (r.status !== "unknown") continue;
    const key = `${r.sceneId}::${r.wordId}`;
    if (seen.has(key)) continue;
    seen.add(key);
    out[r.sceneId] = (out[r.sceneId] ?? 0) + 1;
  }
  return out;
}

/** 本机记录按词形汇总（同一词形的多个义项合并），词库页对数据库词条用 */
export function recordsByLemma(map = readLearning()): Record<string, "known" | "unknown"> {
  const out: Record<string, "known" | "unknown"> = {};
  for (const r of Object.values(map)) {
    const lemma = r.lemma?.trim().toLowerCase();
    if (!lemma) continue;
    // 同一词形只要有一条「不会」，就算待巩固
    if (r.status === "unknown") out[lemma] = "unknown";
    else if (!out[lemma]) out[lemma] = "known";
  }
  return out;
}

/** 清空学习标记（二次确认后才会调用）；旧版 sn.progress 一并清掉，避免迁移回来 */
export function clearLearning() {
  writeLearning({});
  try {
    window.localStorage.removeItem(LEGACY_PROGRESS_KEY);
  } catch {
    /* 忽略 */
  }
}
