"use client";

// 서버 화면 파일의 Suspense 가 잠깐 보여 주는 "찾는 중 / 불러오는 중" 글. 지금 언어로 보여 주려고 따로 둡니다.
import { useText } from "@/hooks/useText";

export function LoadingText({ which }: { which: "explore" | "spot" }) {
  const { BRAND } = useText();
  return <p className="text-sm text-muted">{which === "explore" ? BRAND.exploreLoading : BRAND.spotLoading}</p>;
}
