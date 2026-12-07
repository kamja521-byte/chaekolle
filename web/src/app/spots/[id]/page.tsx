// 책방 상세 화면(/spots/번호).
// 순서: 큰 사진(또는 대체 그림) → 분류·지역·실내/실외 → 제목 → 한 줄 소개 → 태그 → 소개 글 → 주소.
// 태그를 누르면 그 테마로 거른 탐색 화면(/explore?theme=…)으로 갑니다.
// 찜 버튼과 지도는 아직 없습니다(다음 기능에서 이 화면에 더합니다).
import Link from "next/link";
import { Suspense } from "react";
import { SpotImage } from "@/components/SpotImage";
import { BRAND } from "@/lib/brand";
import { buildExploreHref } from "@/lib/explore";
import { SAMPLE_SPOTS } from "@/lib/sample-spots";
import { instagramUrl, mapSearchUrl, photoCredit } from "@/lib/photo";
import { findSpotById } from "@/lib/spots";
import type { Spot } from "@/lib/types";

type Params = Promise<{ id: string }>;

// 지금 있는 번호들을 미리 알려 주면, 빌드할 때 그 화면들을 미리 만들어 둡니다.
// 없는 번호(/spots/9999)는 요청이 올 때 만들어지고, 아래의 "찾을 수 없어요"가 보입니다.
// (이것이 없으면 공통 헤더가 주소를 읽는 부분 때문에 npm run build 가 실패합니다)
export function generateStaticParams() {
  return SAMPLE_SPOTS.map((spot) => ({ id: String(spot.id) }));
}

export default function SpotPage({ params }: { params: Params }) {
  return (
    // 주소의 번호는 요청이 와야 알 수 있어서, 탐색 화면처럼 Suspense 로 감쌉니다.
    <Suspense
      fallback={<p className="text-sm text-muted">{BRAND.spotLoading}</p>}
    >
      <SpotLoader params={params} />
    </Suspense>
  );
}

async function SpotLoader({ params }: { params: Params }) {
  const { id } = await params;
  // 서버를 연결하기 전이라 임시 데이터에서 찾습니다.
  const spot = findSpotById(SAMPLE_SPOTS, id);
  return spot ? <SpotDetail spot={spot} /> : <SpotNotFound />;
}

function SpotDetail({ spot }: { spot: Spot }) {
  const credit = photoCredit(spot);
  const instagram = instagramUrl(spot);
  return (
    <article className="space-y-6">
      <figure className="space-y-1">
        {/* 좁은 화면은 4:3, 넓은 화면은 가로로 긴 16:9 로 크게 보여 줍니다. */}
        <SpotImage
          imageUrl={spot.image_url}
          title={spot.title}
          tags={spot.theme_tags}
          className="aspect-4/3 w-full rounded-card md:aspect-video"
          size="hero"
        />
        {/* 남의 사진은 출처를 밝혀야 해서, 사진이 있을 때만 출처를 작게 적고 원본이 있으면 새 탭 링크로 엽니다. */}
        {credit && (
          <figcaption className="text-right text-xs text-muted">
            {BRAND.photoCreditPrefix}{" "}
            {credit.href ? (
              <a
                href={credit.href}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-2 hover:text-ink"
              >
                {credit.text}
              </a>
            ) : (
              credit.text
            )}
          </figcaption>
        )}
      </figure>

      <header className="space-y-2">
        <div className="flex items-center gap-2 text-sm text-muted">
          <span>
            {spot.category} <span aria-hidden="true">·</span> {spot.area}
          </span>
          <span className="rounded-pill bg-secondary/10 px-2.5 py-0.5 text-xs font-semibold text-secondary">
            {spot.indoor ? "실내" : "실외"}
          </span>
        </div>
        <h1 className="text-3xl font-extrabold md:text-4xl">{spot.title}</h1>
        <p className="text-lg text-muted">{spot.one_liner}</p>
      </header>

      {spot.theme_tags.length > 0 && (
        <section aria-label={BRAND.spotTagsTitle}>
          <ul className="flex flex-wrap gap-2">
            {spot.theme_tags.map((tag) => (
              <li key={tag}>
                <Link
                  href={buildExploreHref({ theme: tag })}
                  className="inline-block rounded-pill border border-line bg-surface px-4 py-1.5 text-sm font-semibold text-ink transition-colors hover:border-primary"
                >
                  #{tag}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="space-y-2">
        <h2 className="text-lg font-bold">{BRAND.spotOverviewTitle}</h2>
        {/* 소개 글에 줄바꿈이 있으면 그대로 보이게 whitespace-pre-line 을 씁니다. */}
        <p className="whitespace-pre-line leading-relaxed">{spot.overview}</p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold">{BRAND.spotAddressTitle}</h2>
        <p className={spot.address ? "" : "text-muted"}>
          {spot.address || BRAND.spotAddressEmpty}
        </p>
        {/* 허락받은 사진이 없어, 실제 사진과 위치는 지도 · 인스타그램에서 보도록 새 탭으로 엽니다. */}
        <div className="flex flex-wrap gap-x-4 gap-y-1">
          <a
            href={mapSearchUrl(spot)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block text-sm font-semibold text-secondary underline-offset-4 hover:underline"
          >
            {BRAND.spotMapLink}
          </a>
          {instagram && (
            <a
              href={instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block text-sm font-semibold text-secondary underline-offset-4 hover:underline"
            >
              {BRAND.spotInstagramLink}
            </a>
          )}
        </div>
      </section>
    </article>
  );
}

// 없는 번호(/spots/9999)나 숫자가 아닌 주소(/spots/abc)일 때 보이는 안내입니다.
function SpotNotFound() {
  return (
    <div className="space-y-3 rounded-card border border-line bg-surface p-8 text-center">
      <h1 className="text-2xl font-extrabold">{BRAND.spotNotFoundTitle}</h1>
      <p className="text-muted">{BRAND.spotNotFoundBody}</p>
      <Link
        href="/explore"
        className="inline-block font-semibold text-secondary underline-offset-4 hover:underline"
      >
        {BRAND.spotNotFoundLink}
      </Link>
    </div>
  );
}
