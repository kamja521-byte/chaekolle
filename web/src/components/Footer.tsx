"use client";

// 모든 화면 맨 아래의 바닥글. 지금 언어로 "학습용 결과물" 안내를 보여 줍니다.
import { useText } from "@/hooks/useText";

export function Footer() {
  const { BRAND } = useText();
  return (
    // 좁은 화면에서는 하단 탭이 바닥글을 가리지 않도록 아래 여백(pb-24)을 넉넉히 둡니다.
    <footer className="mx-auto max-w-5xl px-4 pb-24 pt-10 text-center text-xs text-muted md:pb-12">{BRAND.footerNote}</footer>
  );
}
