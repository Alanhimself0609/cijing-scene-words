"use client";

/** 全站唯一的发音通道：任何时刻只有一句话在响，避免悬停扫过时声音叠在一起 */

import { speechPrefs } from "@/lib/prefs";

type SpeechState = { text: string; rate: number } | null;

let current: SpeechState = null;
let seq = 0;
const listeners = new Set<(s: SpeechState) => void>();

function emit() {
  for (const fn of listeners) fn(current);
}

export function subscribeSpeech(fn: (s: SpeechState) => void) {
  listeners.add(fn);
  fn(current);
  return () => {
    listeners.delete(fn);
  };
}

function getSynth(): SpeechSynthesis | null {
  if (typeof window === "undefined") return null;
  return window.speechSynthesis ?? null;
}

function cancelled() {
  seq += 1;
  getSynth()?.cancel();
  current = null;
  emit();
}

export function stopSpeech() {
  cancelled();
}

/** 读一句；同一句正在读时不重复叠加 */
export function speak(text: string, rate = 1, onEnd?: () => void): boolean {
  const synth = getSynth();
  if (!synth || !text) return false;
  if (current && current.text === text && synth.speaking) {
    onEnd?.();
    return true;
  }
  cancelled();
  const mySeq = seq;
  const voice = speechPrefs();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = voice.lang;
  utter.rate = Math.max(0.4, rate * voice.rateScale);
  current = { text, rate: utter.rate };
  emit();
  utter.onend = () => {
    if (mySeq !== seq) return;
    current = null;
    emit();
    onEnd?.();
  };
  utter.onerror = () => {
    if (mySeq !== seq) return;
    current = null;
    emit();
    onEnd?.();
  };
  synth.speak(utter);
  return true;
}

/** 连读多句：用于动作链的连续播放 */
export function speakSequence(
  items: string[],
  opts: { rate?: number; gap?: number; onIndex?: (i: number) => void; onDone?: () => void } = {}
) {
  const mySeq = ++seq;
  getSynth()?.cancel();
  const step = (i: number) => {
    if (mySeq !== seq) return;
    if (i >= items.length) {
      current = null;
      emit();
      opts.onDone?.();
      return;
    }
    opts.onIndex?.(i);
    const text = items[i];
    const voice = speechPrefs();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = voice.lang;
    utter.rate = Math.max(0.4, (opts.rate ?? 0.92) * voice.rateScale);
    current = { text, rate: utter.rate };
    emit();
    utter.onend = () => {
      if (mySeq !== seq) return;
      setTimeout(() => step(i + 1), opts.gap ?? 420);
    };
    utter.onerror = () => {
      if (mySeq !== seq) return;
      setTimeout(() => step(i + 1), opts.gap ?? 420);
    };
    getSynth()?.speak(utter);
  };
  current = null;
  step(0);
  return () => {
    if (mySeq === seq) cancelled();
  };
}

export function isSpeechSupported() {
  return !!getSynth();
}
