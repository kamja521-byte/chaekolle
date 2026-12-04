import type { Metadata } from "next";
import { FAVORITE, MY_MENU } from "@/lib/brand";

// 화면 파일(page.tsx)이 "use client" 라서, 제목·설명은 이 layout 에서 지정합니다.
export const metadata: Metadata = {
  title: MY_MENU,
  description: FAVORITE.pageDescription,
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
