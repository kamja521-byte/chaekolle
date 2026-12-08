"use client";

// 탐색 화면의 내용. 주소의 ?q= · ?theme= 를 읽어 지금 언어로 바꾼 책방을 거릅니다(lib/explore.ts).
// 검색어는 지금 언어의 글과 한국어 이름 · 지역을 함께 봅니다. 테마 값은 언어와 상관없이 한국어 그대로입니다.
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { SearchBar } from "@/components/SearchBar";
import { SpotCard } from "@/components/SpotCard";
import { ThemeChips } from "@/components/ThemeChips";
import { useLang } from "@/hooks/useLang";
import { useText } from "@/hooks/useText";
import { collectThemes, filterSpots, firstParam } from "@/lib/explore";
import { SAMPLE_SPOTS } from "@/lib/sample-spots";
import { localizeSpots } from "@/lib/spot-i18n";

const THEMES = collectThemes(SAMPLE_SPOTS);

export function ExploreView() {
  const params = useSearchParams();
  const lang = useLang();
  const { BRAND } = useText();
  const q = firstParam(params.getAll("q"));
  const theme = firstParam(params.getAll("theme"));
  const spots = filterSpots(localizeSpots(SAMPLE_SPOTS, lang), { q, theme });

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-extrabold md:text-3xl">{BRAND.exploreTitle}</h1>
      <SearchBar defaultQuery={q} theme={theme} />
      <ThemeChips themes={THEMES} selected={theme} query={q} />

      <section aria-label={BRAND.searchResults} className="space-y-3">
        <p className="text-sm text-muted">{BRAND.resultCount(spots.length)}</p>
        {spots.length === 0 ? (
          <div className="space-y-3 rounded-card border border-line bg-surface p-8 text-center">
            <p className="text-muted">{BRAND.exploreEmpty}</p>
            <Link href="/explore" className="inline-block font-semibold text-secondary underline-offset-4 hover:underline">
              {BRAND.exploreAll}
            </Link>
          </div>
        ) : (
          // 넓을수록 칸을 늘립니다: 폰 2칸 → 태블릿(md) 3칸 → 넓은 화면(lg) 4칸
          <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 lg:grid-cols-4">
            {spots.map((spot) => (
              <li key={spot.id}>
                <SpotCard spot={spot} className="h-full" />
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
