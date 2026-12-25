"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, Home, LibraryBig, User } from "lucide-react";
import { cn } from "@/lib/cn";
import { learningSummary } from "@/lib/learning";
import { connectionSummary, type ConnectionSummary } from "@/lib/byok-session";

/** 全站只保留四个一级页面；复习入口收进词库页，不再单独占导航 */
const PAGES = [
  { href: "/", label: "首页", icon: Home },
  { href: "/library", label: "场景库", icon: BookOpen },
  { href: "/wordbank", label: "词库", icon: LibraryBig },
  { href: "/settings", label: "我的", icon: User },
];

/** 进入具体场景时收起全站导航，让插画占满视野 */
const FOCUS_PREFIX = ["/scenes/", "/create/", "/words/"];

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Wordmark({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" className="group inline-flex items-baseline gap-2.5">
      <span
        className={cn(
          "font-zh font-semibold text-ink transition-colors group-hover:text-accent",
          compact ? "text-[19px]" : "text-[22px]"
        )}
      >
        词境
      </span>
      <span className="hidden font-mono text-[11px] uppercase tracking-[0.24em] text-ink-3 sm:inline">
        SCENE WORDS
      </span>
    </Link>
  );
}

/** 首页顶栏右侧的轻量 AI 状态胶囊：未配置引导接入，已配置显示服务商简名 */
export function AiCapsule({ testId = "ai-capsule" }: { testId?: string }) {
  const [summary, setSummary] = useState<ConnectionSummary | null>(null);
  useEffect(() => {
    setSummary(connectionSummary());
  }, []);
  const linked = Boolean(summary?.configured && summary?.applied);
  const shortName = (summary?.providerName ?? "").split(" / ")[0];
  return (
    <Link
      href={linked ? "/settings/ai" : "/settings/ai?returnTo=/create"}
      data-testid={testId}
      className={cn(
        "inline-flex h-8 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-[6px] border px-2.5 text-[12px] font-medium transition-colors",
        linked ? "border-[#4C6B4F]/30 bg-[#EEF3EE] text-[#2E4A36]" : "border-line bg-card text-ink-2 hover:border-line-strong",
      )}
    >
      <span aria-hidden="true" className={cn("h-1.5 w-1.5 rounded-full", linked ? "bg-forest" : "bg-amber")} />
      {linked ? shortName || "已接入" : "接入 AI ↗"}
    </Link>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  if (FOCUS_PREFIX.some((p) => pathname.startsWith(p))) return null;
  return (
    <header className="sticky top-0 z-40 hidden border-b border-line bg-paper md:block">
      <div
        className={cn(
          "mx-auto flex h-[64px] w-full items-center gap-8 px-6",
          pathname === "/" ? "max-w-[1200px]" : "max-w-[1120px]"
        )}
      >
        <Wordmark />
        {pathname === "/" && (
          <span className="hidden items-center gap-3 lg:inline-flex">
            <span aria-hidden="true" className="h-3.5 w-px bg-line-strong" />
            <span className="whitespace-nowrap font-mono text-[10.5px] uppercase tracking-[0.14em] text-ink-3">
              OPEN SOURCE · BYOK
            </span>
          </span>
        )}
        <nav className="flex items-center gap-1" aria-label="一级导航">
          {PAGES.map((p) => {
            const active = isActive(pathname, p.href);
            return (
              <Link
                key={p.href}
                href={p.href}
                className={cn(
                  "rounded-[8px] px-3 py-1.5 text-[13.5px] transition-colors duration-[var(--duration-fast)]",
                  active ? "bg-forest-soft text-forest" : "text-ink-2 hover:bg-card hover:text-ink"
                )}
              >
                {p.label}
              </Link>
            );
          })}
        </nav>
        {pathname === "/" && (
          <div className="ml-auto flex items-center gap-3.5">
            <Link href="/wordbank" className="whitespace-nowrap font-mono text-[11.5px] tabular-nums text-ink-2 hover:text-ink">
              词库 11,370
            </Link>
            <AiCapsule />
          </div>
        )}
      </div>
    </header>
  );
}

export function MobileTopBar() {
  const pathname = usePathname();
  // 场景学习页自己带返回和标题，全站顶栏让位给插画
  if (FOCUS_PREFIX.some((p) => pathname.startsWith(p))) return null;
  return (
    <div className="flex h-12 items-center justify-between gap-3 border-b border-line bg-paper px-4 md:hidden">
      <Wordmark compact />
      {pathname === "/" && <AiCapsule testId="ai-capsule-mobile" />}
    </div>
  );
}

export function MobileTabBar() {
  const pathname = usePathname();
  const [due, setDue] = useState(0);

  useEffect(() => {
    setDue(learningSummary().due);
  }, [pathname]);

  // 只在四个一级页面显示底栏：二级子页（/settings/ai、/create、/scenes 等）一律隐藏，避免压住表单
  if (!PAGES.some((p) => pathname === p.href)) return null;
  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-card/97 pb-[env(safe-area-inset-bottom)] md:hidden"
      aria-label="主导航"
    >
      <div className="grid grid-cols-4">
        {PAGES.map((t) => {
          const active = isActive(pathname, t.href);
          const Icon = t.icon;
          return (
            <Link
              key={t.href}
              href={t.href}
              data-tab={t.href}
              className={cn(
                "relative flex h-[56px] flex-col items-center justify-center gap-1 text-[11px] transition-colors",
                active ? "text-forest" : "text-ink-3"
              )}
            >
              <Icon size={19} strokeWidth={active ? 1.9 : 1.6} />
              {t.label}
              {t.href === "/wordbank" && due > 0 ? (
                <span className="absolute right-[calc(50%-24px)] top-[8px] inline-flex h-[15px] min-w-[15px] items-center justify-center rounded-full bg-accent px-1 font-mono text-[11px] leading-none text-paper">
                  {due}
                </span>
              ) : null}
              {active && <span className="absolute bottom-[6px] h-[2px] w-4 rounded-full bg-forest" />}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
