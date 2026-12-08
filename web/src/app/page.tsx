"use client";

// 첫 화면(/): 인사와 한 줄 소개 → 알약 검색창 → 테마 칩 → "지금 가기 좋은 곳" 카드 줄.
// 검색창과 테마 칩은 탐색 화면(/explore?q=…, ?theme=…)으로 데려갑니다.
// 이 파일은 부품을 늘어놓기만 하고, 문구는 brand.ts, 동작은 components/ 에 둡니다.
// 서비스 이름은 공통 헤더의 로고가 보여 주므로, 이 화면에는 따로 제목으로 두지 않습니다.
// 고른 언어(브라우저에 저장)를 읽어야 해서 "use client" 로 만듭니다.
import { SearchBar } from "@/components/SearchBar";
import { SpotCard } from "@/components/SpotCard";
import { ThemeChips } from "@/components/ThemeChips";
import { useLang } from "@/hooks/useLang";
import { useText } from "@/hooks/useText";
import { collectThemes } from "@/lib/explore";
import { SAMPLE_SPOTS } from "@/lib/sample-spots";
import { localizeSpots } from "@/lib/spot-i18n";

// 서버를 연결하기 전이라 임시 데이터의 앞쪽 6곳을 보여 줍니다.
const RECOMMENDED = SAMPLE_SPOTS.slice(0, 6);
// 테마 칩은 데이터에 실제로 있는 태그로 만듭니다. 칩을 누르면 탐색 화면으로 갑니다.
const THEMES = collectThemes(SAMPLE_SPOTS);

export default function HomePage() {
  const lang = useLang();
  const { BRAND } = useText();
  const spots = localizeSpots(RECOMMENDED, lang);
  return (
    <div className="space-y-8">
      <section className="space-y-3">
        <h1 className="text-3xl font-extrabold md:text-4xl">{BRAND.greeting}</h1>
        <p className="text-muted">{BRAND.intro}</p>
      </section>

      <SearchBar />

      <section aria-label={BRAND.themeTitle} className="space-y-3">
        <h2 className="text-lg font-bold">{BRAND.themeTitle}</h2>
        <ThemeChips themes={THEMES} />
      </section>

      <section aria-label={BRAND.spotsTitle} className="space-y-3">
        <h2 className="text-lg font-bold">{BRAND.spotsTitle}</h2>
        {spots.length === 0 ? (
          <p className="rounded-card border border-line bg-surface p-6 text-center text-muted">{BRAND.spotsEmpty}</p>
        ) : (
          // 화면 끝까지 밀어 넘길 수 있게 좌우 여백만큼 바깥으로 넓히고(-mx-4), 카드마다 멈추게(snap) 합니다.
          // scroll-px-4 가 없으면 멈출 때 카드가 왼쪽 여백 없이 화면 끝에 붙습니다.
          <ul className="-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pb-2">
            {spots.map((spot) => (
              <li key={spot.id} className="w-60 shrink-0 snap-start">
                <SpotCard spot={spot} className="h-full" />
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}