import type { Metadata, Viewport } from "next";
import "./globals.css";
import { MobileTabBar, MobileTopBar, SiteHeader } from "@/components/site-nav";

export const metadata: Metadata = {
  title: "词境｜场景式单词速记",
  description: "生活场景插画记忆 · 覆盖四级 / 六级 / 考研 / 雅思核心词库",
};

export const viewport: Viewport = {
  themeColor: "#F4EFE4",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body className="min-h-screen bg-paper text-ink antialiased">
        <SiteHeader />
        <MobileTopBar />
        <main className="pad-tabbar md:pb-20">{children}</main>
        <MobileTabBar />
      </body>
    </html>
  );
}
