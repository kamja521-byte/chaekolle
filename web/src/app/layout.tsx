// 모든 화면에 공통으로 씌우는 틀: 한국어 설정, 탭 제목, 머리줄(메뉴), 본문 폭, 바닥글.
import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { BRAND } from "@/lib/brand";
import "./globals.css";

export const metadata: Metadata = {
  title: BRAND.name,
  description: BRAND.intro,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className="h-full antialiased">
      <body className="min-h-full">
        <Header />
        <main className="mx-auto max-w-5xl px-4 pt-8 md:pt-12">{children}</main>
        {/* 좁은 화면에서는 하단 탭이 바닥글을 가리지 않도록 아래 여백(pb-24)을 넉넉히 둡니다. */}
        <footer className="mx-auto max-w-5xl px-4 pb-24 pt-10 text-center text-xs text-muted md:pb-12">
          {BRAND.footerNote}
        </footer>
      </body>
    </html>
  );
}