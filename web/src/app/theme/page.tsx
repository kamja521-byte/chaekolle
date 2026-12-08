"use client";

// 테마 화면(/theme): 테마마다 카드 한 장 — 책방 수, 있는 지역, 책방 이름 몇 개, "모두 보기"(탐색 ?theme=).
// 테마 목록은 데이터에서 뽑습니다(lib/themes.ts). 손으로 적으면 "눌러도 결과 없는 테마"가 생길 수 있어서입니다.
import Link from "next/link";
import { useLang } from "@/hooks/useLang";
import { useText } from "@/hooks/useText";
import { buildExploreHref } from "@/lib/explore";
import { SAMPLE_SPOTS } from "@/lib/sample-spots";
import { localizeSpots, tagLabel } from "@/lib/spot-i18n";
import { summarizeThemes } from "@/lib/themes";

const PREVIEW = 3; // 카드에 이름을 보여 줄 책방 수

export default function ThemePage() {
  const lang = useLang();
  const { THEME_PAGE } = useText();
  const THEMES = summarizeThemes(localizeSpots(SAMPLE_SPOTS, lang));
  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-2xl font-extrabold md:text-3xl">{THEME_PAGE.title}</h1>
        <p className="text-muted">{THEME_PAGE.lead}</p>
      </header>

      {THEMES.length === 0 ? (
        <p className="rounded-card border border-line bg-surface p-8 text-center text-muted">{THEME_PAGE.empty}</p>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {THEMES.map((item) => (
            <li key={item.theme}>
              <article className="flex h-full flex-col gap-3 rounded-card border border-line bg-surface p-5">
                <div className="flex items-baseline justify-between gap-2">
                  <h2 className="text-lg font-bold">#{tagLabel(item.theme, lang)}</h2>
                  <span className="whitespace-nowrap text-sm text-muted">{THEME_PAGE.count(item.count)}</span>
                </div>
                <p className="text-sm text-muted">{item.areas.join(" · ")}</p>
                <ul className="space-y-1">
                  {item.spots.slice(0, PREVIEW).map((spot) => (
                    <li key={spot.id}>
                      <Link href={`/spots/${spot.id}`} className="font-semibold underline-offset-4 hover:underline">
                        {spot.title}
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link
                  href={buildExploreHref({ theme: item.theme })}
                  className="mt-auto self-start rounded-pill bg-primary px-4 py-2 text-sm font-semibold text-surface transition-colors hover:bg-primary-dark"
                >
                  {THEME_PAGE.more}
                </Link>
              </article>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
