// 테마 화면(/theme)의 계산: 테마마다 책방 수, 있는 지역, 책방 목록을 모읍니다.
import { collectThemes } from "./explore";
import type { Spot } from "./types";

export type ThemeSummary = { theme: string; count: number; areas: string[]; spots: Spot[] };

// 테마 순서는 홈 · 탐색의 칩과 같게(collectThemes) 맞춥니다. 같은 테마가 화면마다 다른 차례로 보이지 않게요.
export function summarizeThemes(spots: readonly Spot[]): ThemeSummary[] {
  return collectThemes(spots).map((theme) => {
    const matched = spots.filter((spot) => spot.theme_tags.includes(theme));
    return {
      theme,
      count: matched.length,
      areas: [...new Set(matched.map((spot) => spot.area))],
      spots: matched,
    };
  });
}
