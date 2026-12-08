// 탐색 화면의 계산을 모은 순수 함수들입니다. 화면 없이 테스트할 수 있도록 화면 파일에서 따로 뺐습니다.
import type { Spot } from "./types";

export type ExploreQuery = {
  q?: string;
  theme?: string;
};

// 주소의 ?q= 는 "q=a&q=b" 처럼 여러 번 올 수도 있어서 값이 배열일 수 있습니다. 첫 값만 씁니다.
export function firstParam(value: string | string[] | undefined): string | undefined {
  const first = Array.isArray(value) ? value[0] : value;
  const trimmed = first?.trim();
  return trimmed ? trimmed : undefined;
}

// 검색어는 이름 · 한 줄 소개 · 소개 글 · 지역 · 분류 중 한 곳에만 들어 있어도 찾습니다.
// 테마는 theme_tags 에 그 이름이 그대로 있어야 합니다. 둘 다 주면 둘 다 맞는 곳만 남깁니다.
export function filterSpots(spots: readonly Spot[], { q, theme }: ExploreQuery): Spot[] {
  const keyword = q?.trim().toLowerCase();
  return spots.filter((spot) => {
    if (theme && !spot.theme_tags.includes(theme)) return false;
    if (!keyword) return true;
    // 외국어 화면에서도 한국어 이름 · 지역으로 찾을 수 있게 title_ko · area_ko 도 봅니다.
    const haystack = [spot.title, spot.title_ko, spot.one_liner, spot.overview, spot.area, spot.area_ko, spot.category]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();
    return haystack.includes(keyword);
  });
}

// 테마 칩 목록. 데이터에 실제로 있는 태그만, 처음 나온 순서대로 한 번씩 모읍니다.
// 목록을 손으로 적어 두면 데이터와 어긋나 "눌러도 결과 없는 칩"이 생겨서 데이터에서 뽑습니다.
export function collectThemes(spots: readonly Spot[]): string[] {
  return [...new Set(spots.flatMap((spot) => spot.theme_tags))];
}

// 탐색 화면 주소를 만듭니다. 빈 값은 주소에 넣지 않습니다. 예: { theme: "북카페" } → "/explore?theme=%EB%B6%81..."
export function buildExploreHref({ q, theme }: ExploreQuery): string {
  const params = new URLSearchParams();
  if (q?.trim()) params.set("q", q.trim());
  if (theme?.trim()) params.set("theme", theme.trim());
  const query = params.toString();
  return query ? `/explore?${query}` : "/explore";
}