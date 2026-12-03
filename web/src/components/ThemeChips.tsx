"use client";

// 테마 칩 가로 스크롤. 누른 칩을 오렌지로 칠해 "선택됨"을 보여 줍니다. 한 번 더 누르면 선택이 풀립니다.
// 선택한 테마로 책방을 찾는 일은 서버가 생긴 뒤에 연결합니다.
import { useState } from "react";

type Props = {
  themes: readonly string[];
};

export function ThemeChips({ themes }: Props) {
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1">
      {themes.map((theme) => {
        const isSelected = selected === theme;
        return (
          <button
            key={theme}
            type="button"
            aria-pressed={isSelected}
            onClick={() => setSelected(isSelected ? null : theme)}
            className={`shrink-0 rounded-pill border px-4 py-2 text-sm font-semibold transition-colors ${
              isSelected
                ? "border-primary bg-primary text-white"
                : "border-line bg-surface text-ink hover:border-primary"
            }`}
          >
            {theme}
          </button>
        );
      })}
    </div>
  );
}