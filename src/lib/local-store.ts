"use client";

/** 本地存档：造句、收藏、加入复习、场景浏览进度。只存在本机，不进代码 */

export function readStore<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

/** 写入成功返回 true；存储满或隐私模式被打断时返回 false，交给调用方如实提示 */
export function writeStore(key: string, value: unknown): boolean {
  if (typeof window === "undefined") return false;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export function readSession<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.sessionStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function writeSession(key: string, value: unknown) {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* 忽略 */
  }
}

export const KEYS = {
  favourite: "sn.words.favourite",
  sentences: "sn.words.sentences",
  addedReview: "sn.words.addedReview",
  sceneView: "sn.scene.view",
};

export const SCENE_STATE_KEY = (sceneId: string) => `${KEYS.sceneView}.${sceneId}`;
