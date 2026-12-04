// 테마 칩 가로 스크롤. 칩마다 탐색 화면 주소(/explore?theme=...)로 가는 링크입니다.
// 선택 상태를 주소가 들고 있으므로, 새로고침하거나 주소를 공유해도 같은 칩이 칠해집니다.
// 이미 고른 칩을 다시 누르면 테마를 풀고(검색어는 그대로) 보여 줍니다.
import Link from "next/link";
import { buildExploreHref } from "@/lib/explore";

type Props = {
  themes: readonly string[];
  selected?: string; // 지금 고른 테마(없으면 아무것도 칠하지 않음)
  query?: string; // 칩을 눌러도 지금 검색어를 지키려고 받습니다
};

export function ThemeChips({ themes, selected, query }: Props) {
  return (
    <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1">
      {themes.map((theme) => {
        const isSelected = selected === theme;
        return (
          <Link
            key={theme}
            href={buildExploreHref({ q: query, theme: isSelected ? undefined : theme })}
            aria-current={isSelected ? "true" : undefined}
            className={`shrink-0 rounded-pill border px-4 py-2 text-sm font-semibold transition-colors ${
              isSelected
                ? "border-primary bg-primary text-surface"
                : "border-line bg-surface text-ink hover:border-primary"
            }`}
          >
            {theme}
          </Link>
        );
      })}
    </div>
  );
}