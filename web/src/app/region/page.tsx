// 지역 화면(/region): 지역(제주시 · 서귀포시)마다 동네(읍 · 면 · 동)별로 책방 카드를 늘어놓습니다.
// 묶는 계산은 lib/region.ts, 문구는 brand.ts 의 REGION 에 있습니다.
import Link from "next/link";
import { SpotCard } from "@/components/SpotCard";
import { REGION } from "@/lib/brand";
import { buildExploreHref } from "@/lib/explore";
import { groupByRegion } from "@/lib/region";
import { SAMPLE_SPOTS } from "@/lib/sample-spots";

// 서버를 연결하기 전이라 임시 데이터로 묶습니다.
const REGIONS = groupByRegion(SAMPLE_SPOTS);

export default function RegionPage() {
  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-2xl font-extrabold md:text-3xl">{REGION.title}</h1>
        <p className="text-muted">{REGION.lead}</p>
      </header>

      {REGIONS.length === 0 ? (
        <p className="rounded-card border border-line bg-surface p-8 text-center text-muted">{REGION.empty}</p>
      ) : (
        REGIONS.map((region) => (
          <section key={region.area} aria-label={region.area} className="space-y-4">
            <div className="flex items-baseline gap-3">
              <h2 className="text-xl font-bold">{region.area}</h2>
              <span className="text-sm text-muted">{REGION.count(region.count)}</span>
              {/* 탐색의 검색어는 지역 이름도 찾으므로, 지역 이름으로 탐색 화면을 엽니다. */}
              <Link
                href={buildExploreHref({ q: region.area })}
                className="ml-auto text-sm font-semibold text-secondary underline-offset-4 hover:underline"
              >
                {REGION.more}
              </Link>
            </div>
            {region.towns.map((town) => (
              <div key={town.town || "unknown"} className="space-y-2">
                <h3 className="text-sm font-semibold text-muted">{town.town || REGION.townUnknown}</h3>
                <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 lg:grid-cols-4">
                  {town.spots.map((spot) => (
                    <li key={spot.id}>
                      <SpotCard spot={spot} className="h-full" />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </section>
        ))
      )}
    </div>
  );
}
