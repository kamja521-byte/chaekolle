import type { Metadata } from "next";

// 화면 파일(page.tsx)이 "use client" 라서, 제목·설명은 이 layout 에서 지정합니다.
export const metadata: Metadata = {
  title: "제주 매거진",
  description: "테마별로 고른 제주의 장소를 잡지처럼 넘겨 보는 화면입니다.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
