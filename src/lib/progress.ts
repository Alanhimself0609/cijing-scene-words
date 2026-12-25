"use client";

/**
 * 兼容层：所有页面继续用原来的进度 API，但真实数据源已经切到 src/lib/learning.ts。
 * 四档 stage 只是展示映射，不再产生演示数据；新用户从 0 开始。
 */

import { WORDS } from "@/data/scene";
import {
  LEGACY_PROGRESS_KEY,
  lastLearningLabel,
  learningSummary,
  markSense,
  readLearning,
  wordLearning,
  wordStage,
  type LearningMap,
} from "@/lib/learning";

/** 展示档位：0 未标记 / 1 待巩固 / 2 保留 / 3 已认识 */
export type Stage = 0 | 1 | 2 | 3;

export type WordProgress = {
  stage: Stage;
  /** 最近一次标记的 ISO 时间 */
  last: string;
  reviews: number;
};

export type ProgressMap = Record<string, WordProgress>;

/** 旧键名保留给迁移逻辑使用 */
export const PROGRESS_KEY = LEGACY_PROGRESS_KEY;

/** 由统一学习记录推导出的每词展示进度 */
export function readProgress(map: LearningMap = readLearning()): ProgressMap {
  const out: ProgressMap = {};
  for (const w of WORDS) {
    out[w.id] = progressOf(w.id, map);
  }
  return out;
}

function progressOf(wordId: string, map: LearningMap): WordProgress {
  const w = wordLearning(wordId, map);
  const records = Object.values(map).filter((r) => r.wordId === wordId);
  const last = records.map((r) => r.updatedAt).sort().pop() ?? "";
  return {
    stage: wordStage(wordId, map) as Stage,
    last,
    reviews: records.length,
  };
}

export function writeProgress(_map: ProgressMap) {
  // 新结构下不再接受整体写入，避免旧页面把演示档位覆盖回本机
  return false;
}

export type Rating = "again" | "hard" | "good";

export const ratingLabels: Record<Rating, string> = {
  again: "忘了",
  hard: "模糊",
  good: "记得",
};

/** 评分 → 两态标记：记得记 known，其余记 unknown；写入统一学习记录 */
export function rateWord(wordId: string, rating: Rating): ProgressMap {
  const map = markSense({
    wordId,
    senseId: "word",
    sceneId: "boxing-gym",
    status: rating === "good" ? "known" : "unknown",
  });
  return { ...readProgress(map), [wordId]: progressOf(wordId, map) };
}

/** 读某个词的当前展示档位；没有真实记录就是 0 */
export function stageOf(wordId: string): Stage {
  return wordStage(wordId) as Stage;
}

export type ProgressView = {
  /** 每个词的展示档位（0–3），仅拳击体验场景的 12 个词 */
  stages: Record<string, Stage>;
  /** 已认识数量（全局按 wordId 去重） */
  mastered: number;
  /** 已学习数量（全局按 wordId 去重） */
  started: number;
  /** 已废弃：不再返回示例数据，恒为 false */
  demo: boolean;
};

export function localProgressView(): ProgressView {
  const map = readLearning();
  const stages: Record<string, Stage> = {};
  for (const w of WORDS) stages[w.id] = wordStage(w.id, map) as Stage;
  const summary = learningSummary(map);
  return { stages, mastered: summary.known, started: summary.learned, demo: false };
}

/** 待巩固：已学习且存在「不会」义项的词数（全局去重） */
export function dueCount(): number {
  return learningSummary().due;
}

/** 最近一次标记时间；没有记录返回空 */
export function lastLearned(): string {
  return lastLearningLabel();
}
