"use client";

/**
 * 用户偏好（V2 第三阶段）：学习目标、默认画风、发音偏好。
 * - 只存在本机，换设备不同步。
 * - 词库页与「我的」读写同一份，避免两处设置互相打架。
 */

import { readStore, writeStore } from "@/lib/local-store";
import type { StyleSlug } from "@/data/scene";

export type GoalKey = "cet4" | "cet6" | "kaoyan" | "ielts";

export const GOAL_OPTIONS: { key: GoalKey; label: string }[] = [
  { key: "cet4", label: "四级" },
  { key: "cet6", label: "六级" },
  { key: "kaoyan", label: "考研" },
  { key: "ielts", label: "雅思" },
];

const GOAL_KEYS: GoalKey[] = GOAL_OPTIONS.map((g) => g.key);

export type Prefs = {
  goal: GoalKey;
  styleId: StyleSlug;
  accent: "us" | "uk";
  slow: boolean;
};

export const PREFS_KEY = "sn.prefs.v2";

const DEFAULT_PREFS: Prefs = {
  goal: "cet4",
  styleId: "oxford-line",
  accent: "us",
  slow: false,
};

export function readPrefs(): Prefs {
  const saved = readStore<Partial<Prefs>>(PREFS_KEY, {});
  // 白名单校验：老用户缓存里的 "everyday" 或其他非法值静默归一到「四级」
  const goal = GOAL_KEYS.includes(saved.goal as GoalKey) ? (saved.goal as GoalKey) : DEFAULT_PREFS.goal;
  return { ...DEFAULT_PREFS, ...saved, goal };
}

export function writePrefs(patch: Partial<Prefs>): Prefs {
  const next = { ...readPrefs(), ...patch };
  writeStore(PREFS_KEY, next);
  return next;
}

/** 发音通道读这份偏好：口音语言 + 慢速倍率 */
export function speechPrefs(): { lang: string; rateScale: number } {
  const p = readPrefs();
  return { lang: p.accent === "uk" ? "en-GB" : "en-US", rateScale: p.slow ? 0.82 : 1 };
}
