"use client";

// 매거진 화면의 데이터: 테마 목록(/meta)과 관광지(/spots)를 함께 불러와 표지 · 테마 선반으로 나눕니다.
import { useCallback } from "react";
import { getMeta, getSpots } from "@/lib/api";
import { pickCover, shelvesByTheme } from "@/lib/magazine";
import { useAsync } from "./useAsync";

const PER_SHELF = 6; // 한 줄에 몇 곳 — 넓은 화면에서 3칸 × 2줄이 딱 맞습니다

export function useMagazine() {
  const load = useCallback(async () => {
    // 서버가 한 번에 주는 최대치(50)만 받습니다. 매거진은 "고른 몇 곳"을 보여 주는 화면이라 전부 필요하지 않습니다.
    const [meta, list] = await Promise.all([getMeta(), getSpots({ size: 50 })]);
    const cover = pickCover(list.items);
    return { cover, shelves: shelvesByTheme(list.items, meta.themes, PER_SHELF, cover?.id ?? null) };
  }, []);
  return useAsync(load);
}
