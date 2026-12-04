// 탐색 화면(/explore): 위에 검색바와 테마 칩, 아래에 카드 그리드.
// 검색어와 테마는 주소의 ?q= 와 ?theme= 에서 읽습니다. 주소가 상태를 들고 있으니
// 새로고침해도, 주소를 복사해 다른 사람에게 보내도 같은 결과가 나옵니다.
// 이 파일은 주소를 읽어 부품에 넘기기만 하고, 거르는 계산은 lib/explore.ts 에 둡니다.
import Link from "next/link";
import { Suspense } from "react";
import { SearchBar } from "@/components/SearchBar";
import { SpotCard } from "@/components/SpotCard";
import { ThemeChips } from "@/components/ThemeChips";
import { BRAND } from "@/lib/brand";
import { collectThemes, filterSpots, firstParam } from "@/lib/explore";
import { SAMPLE_SPOTS } from "@/lib/sample-spots";

const THEMES = collectThemes(SAMPLE_SPOTS);

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

export default function ExplorePage({ searchParams }: { searchParams: SearchParams }) {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-extrabold md:text-3xl">{BRAND.exploreTitle}</h1>
      {/*
        주소(?q=, ?theme=)는 요청이 와야 알 수 있습니다. Next.js 16 은 그런 부분을 Suspense 로 감싸라고 합니다.
        감싸 두면 제목은 바로 보이고, 결과 자리에는 그동안 "찾는 중" 안내가 잠깐 보입니다.
      */}
      <Suspense fallback={<p className="text-sm text-muted">{BRAND.exploreLoading}</p>}>
        <ExploreResults searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

async function ExploreResults({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const q = firstParam(params.q);
  const theme = firstParam(params.theme);
  const spots = filterSpots(SAMPLE_SPOTS, { q, theme });

  return (
    <>
      <SearchBar defaultQuery={q} theme={theme} />
      <ThemeChips themes={THEMES} selected={theme} query={q} />

      <section aria-label="검색 결과" className="space-y-3">
        <p className="text-sm text-muted">{spots.length}곳</p>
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
    </>
  );
}