import type { ReactNode, ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/cn";
import type { ExamTag } from "@/data/scene";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "outline" | "quiet";
  size?: "sm" | "md" | "lg";
};

export function Button({ variant = "primary", size = "md", className, ...rest }: ButtonProps) {
  return (
    <button
      {...rest}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-[8px] font-medium transition-colors duration-[var(--duration-fast)] disabled:cursor-not-allowed disabled:border-transparent disabled:bg-[var(--c-disabled-bg)] disabled:text-[var(--c-disabled-text)]",
        size === "sm" && "h-9 px-3 text-[13px]",
        size === "md" && "h-11 px-4 text-[14px] md:h-10",
        size === "lg" && "h-12 px-6 text-[15px]",
        variant === "primary" &&
          "bg-forest text-paper hover:bg-[#2b4739] active:bg-[#22402f]",
        variant === "outline" &&
          "border border-line-strong bg-card text-ink hover:border-ink hover:bg-card",
        variant === "quiet" &&
          "text-ink-2 hover:text-ink hover:underline underline-offset-4 decoration-line-strong",
        className
      )}
    />
  );
}

type ChipProps = ButtonHTMLAttributes<HTMLButtonElement> & { selected?: boolean };

export function Chip({ selected, className, ...rest }: ChipProps) {
  return (
    <button
      {...rest}
      aria-pressed={selected}
      className={cn(
        "min-h-10 rounded-[6px] border px-3.5 text-[13.5px] transition-colors duration-[var(--duration-fast)]",
        selected
          ? "border-forest bg-forest-soft text-forest"
          : "border-line bg-card text-ink-2 hover:border-line-strong hover:text-ink",
        className
      )}
    />
  );
}

const TAG_STYLE: Record<ExamTag, string> = {
  考研: "border-accent/30 bg-accent-soft/60 text-accent",
  四级: "border-forest/25 bg-forest-soft/70 text-forest",
  六级: "border-amber/30 bg-amber-soft/60 text-amber",
  雅思: "border-ink-blue/25 bg-ink-blue-soft text-ink-blue",
};

export function ExamTagChip({ tag }: { tag: ExamTag }) {
  return (
    <span
      className={cn(
        "inline-flex h-[21px] items-center rounded-[4px] border px-1.5 text-[11.5px] leading-none",
        TAG_STYLE[tag]
      )}
    >
      {tag}
    </span>
  );
}

export function Eyebrow({
  index,
  label,
  right,
  className,
}: {
  index?: string;
  label: string;
  right?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex items-baseline gap-3", className)}>
      {index && (
        <span className="font-mono text-[12px] tracking-[0.16em] text-accent">{index}</span>
      )}
      <span className="font-mono text-[12px] uppercase tracking-[0.18em] text-ink-3">
        {label}
      </span>
      {right && <span className="ml-auto text-[12px] text-ink-2">{right}</span>}
    </div>
  );
}

export function Rule({ className }: { className?: string }) {
  return <div className={cn("h-px w-full bg-line", className)} />;
}

export function MasteryBar({ value, className }: { value: number; className?: string }) {
  return (
    <div className={cn("h-[3px] w-full overflow-hidden rounded-full bg-line", className)}>
      <div
        className="h-full rounded-full bg-forest/80 transition-[width] duration-500"
        style={{ width: `${Math.max(2, value)}%` }}
      />
    </div>
  );
}

/** 四格复习阶段印记：■ ■ □ □，对应 0–3 档 */
export function StageMarks({ stage, className }: { stage: number; className?: string }) {
  return (
    <span
      className={cn("inline-flex items-center gap-[3px]", className)}
      aria-hidden="true"
    >
      {[0, 1, 2, 3].map((i) => (
        <span
          key={i}
          className={cn(
            "h-[7px] w-[7px] rounded-[1px]",
            i < stage ? "bg-forest" : "border border-line-strong bg-transparent"
          )}
        />
      ))}
    </span>
  );
}

/** 12 格本场词汇进度：已掌握实心、学过半实心、未开始空框 */
export function ProgressDots({
  stages,
  className,
}: {
  stages: Record<string, number>;
  className?: string;
}) {
  const total = 12;
  const mastered = Object.values(stages).filter((s) => s >= 3).length;
  return (
    <span
      className={cn("inline-flex items-center gap-[3px]", className)}
      aria-hidden="true"
    >
      {Array.from({ length: total }).map((_, i) => {
        const s = Object.values(stages)[i] ?? 0;
        return (
          <span
            key={i}
            className={cn(
              "h-[9px] w-[9px] rounded-[1px]",
              s >= 3 ? "bg-forest" : s >= 1 ? "bg-forest/30" : "border border-line-strong bg-card"
            )}
          />
        );
      })}
    </span>
  );
}

/** 12/12 掌握时的那枚克制完成印章 */
export function StampSeal({ className }: { className?: string }) {
  return (
    <span
      className={cn("inline-flex -rotate-[6deg] items-center gap-1.5 text-accent", className)}
      aria-label="12 个词全部掌握"
    >
      <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-accent/60 text-[11px] font-semibold leading-tight">
        12/12
      </span>
      <span className="font-zh text-[12px]">全掌握</span>
    </span>
  );
}

export function SecTitle({
  children,
  aside,
}: {
  children: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <div className="mb-3 flex items-baseline justify-between gap-4">
      <h2 className="text-[17px] font-semibold text-ink">{children}</h2>
      {aside && <span className="text-[12.5px] text-ink-2">{aside}</span>}
    </div>
  );
}
