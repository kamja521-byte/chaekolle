"use client";

// 지금 고른 언어의 화면 문구. 예: const { BRAND } = useText(); → BRAND.searchButton
import { useLang } from "./useLang";
import { MESSAGES } from "@/lib/messages";

export function useText() {
  return MESSAGES[useLang()];
}
