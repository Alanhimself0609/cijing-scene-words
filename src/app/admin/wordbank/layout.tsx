"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Lock } from "lucide-react";
import { Button } from "@/components/ui";
import { adminOverview, WordbankError } from "@/lib/wordbank-api";

/** 内部选词工作台的入口闸：必须先在 /admin 验证过管理令牌（令牌不落 URL、不落日志） */
const TOKEN_KEY = "sn.admin.token";

export default function AdminWordbankLayout({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<"checking" | "locked" | "open">("checking");
  const [draft, setDraft] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let alive = true;
    let token = "";
    try {
      token = sessionStorage.getItem(TOKEN_KEY) ?? "";
    } catch {}
    if (!token) {
      setState("locked");
      return;
    }
    adminOverview(token)
      .then(() => alive && setState("open"))
      .catch(() => {
        try {
          sessionStorage.removeItem(TOKEN_KEY);
        } catch {}
        if (alive) setState("locked");
      });
    return () => {
      alive = false;
    };
  }, []);

  const verify = async () => {
    const value = draft.trim();
    if (!value) return;
    setBusy(true);
    setError("");
    try {
      await adminOverview(value);
      try {
        sessionStorage.setItem(TOKEN_KEY, value);
      } catch {}
      setState("open");
    } catch (err) {
      setError(err instanceof WordbankError ? err.message : "令牌验证失败");
    } finally {
      setBusy(false);
    }
  };

  if (state === "open") return <>{children}</>;

  return (
    <div className="container-page page-enter max-w-[520px] py-12">
      <div className="flex items-center gap-1.5 text-[11.5px] text-ink-3">
        <Lock size={12} strokeWidth={1.8} /> 内部管理入口
      </div>
      <h1 className="mt-2 text-[22px] text-ink">词库选词工作台</h1>
      <p className="mt-1.5 text-[13px] leading-[1.7] text-ink-2">
        这里是开发用的算法权重、锁定与换词工具，普通用户不需要。先输入管理令牌才能进入。
      </p>
      {state === "checking" ? (
        <p className="mt-5 text-[12.5px] text-ink-3">正在确认权限…</p>
      ) : (
        <div className="mt-5 flex gap-2">
          <input
            type="password"
            value={draft}
            autoComplete="off"
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && void verify()}
            aria-label="管理令牌"
            placeholder="粘贴 x-admin-token"
            className="h-10 w-full min-w-0 rounded-[8px] border border-line bg-card px-3 font-mono text-[12.5px] text-ink outline-none focus:border-line-strong"
          />
          <Button onClick={() => void verify()} disabled={busy} className="shrink-0">
            {busy ? "验证中…" : "进入"}
          </Button>
        </div>
      )}
      {error && <p className="mt-3 break-words text-[12.5px] text-accent">{error}</p>}
      <Link href="/wordbank" className="mt-4 inline-block text-[12.5px] text-forest underline underline-offset-4">
        返回词库
      </Link>
    </div>
  );
}
