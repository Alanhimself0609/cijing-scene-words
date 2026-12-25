"use client";

import { useEffect, useState } from "react";
import { Volume2, Square } from "lucide-react";
import { cn } from "@/lib/cn";
import { speak, stopSpeech, subscribeSpeech } from "@/lib/speech";

type Props = {
  text: string;
  rate?: number;
  variant?: "icon" | "pill";
  label?: string;
  /** 答题模式等不能泄露单词的场景，用中性无障碍描述覆盖默认的「播放发音 xxx」 */
  ariaLabel?: string;
  className?: string;
};

export function AudioButton({ text, rate = 1, variant = "icon", label, ariaLabel, className }: Props) {
  const [speaking, setSpeaking] = useState(false);

  useEffect(
    () =>
      subscribeSpeech((s) => {
        setSpeaking(!!s && s.text === text);
      }),
    [text, rate]
  );

  const play = () => {
    if (speaking) {
      stopSpeech();
      return;
    }
    speak(text, rate);
  };

  if (variant === "pill") {
    return (
      <button
        type="button"
        onClick={play}
        className={cn(
          "inline-flex h-8 items-center gap-1.5 rounded-[3px] border border-line bg-card px-2.5 text-[12px] text-ink-2 transition-colors hover:border-line-strong hover:text-ink",
          speaking && "border-forest/40 text-forest",
          className
        )}
        aria-label={ariaLabel ?? `播放发音 ${text}`}
      >
        {speaking ? <Square size={12} strokeWidth={1.8} /> : <Volume2 size={13} strokeWidth={1.7} />}
        {label ?? "发音"}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={play}
      className={cn(
        "inline-flex h-10 w-10 items-center justify-center rounded-[6px] border border-line bg-card text-ink-2 transition-colors hover:border-line-strong hover:text-accent md:h-9 md:w-9",
        speaking && "border-forest/40 text-forest",
        className
      )}
      aria-label={ariaLabel ?? `播放发音 ${text}`}
      title="点击朗读（使用浏览器语音）"
    >
      {speaking ? <Square size={13} strokeWidth={1.8} /> : <Volume2 size={16} strokeWidth={1.6} />}
    </button>
  );
}
