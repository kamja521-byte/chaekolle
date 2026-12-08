"use client";

// 책방 상세 화면의 내용(/spots/번호). app/spots/[id]/page.tsx 가 주소의 번호를 넘겨 줍니다.
// 순서: 큰 사진(또는 대체 그림) → 분류·지역·실내/실외 → 제목 → 한 줄 소개 → 태그 → 소개 글 → 주소.
// 태그를 누르면 그 테마로 거른 탐색 화면(/explore?theme=…)으로 갑니다.
// 외국어 화면에서는 간판 · 지도 앱에서 찾을 수 있게 한국어 이름을 함께 보여 주고, 주소는 한국어 그대로 둡니다.
import Link from "next/link";
import { SpotImage } from "@/components/SpotImage";
import { useLang } from "@/hooks/useLang";
import { useText } from "@/hooks/useText";
import { buildExploreHref } from "@/lib/explore";
import { instagramUrl, mapUrl, photoCredit } from "@/lib/photo";
import { SAMPLE_SPOTS } from "@/lib/sample-spots";
import { localizeSpot, tagLabel } from "@/lib/spot-i18n";
import { findSpotById } from "@/lib/spots";
import type { Spot } from "@/lib/types";

export function SpotView({ id }: { id: string }) {
  const lang = useLang();
  // 서버를 연결하기 전이라 임시 데이터에서 찾습니다.
  const found = findSpotById(SAMPLE_SPOTS, id);
  return found ? <SpotDetail spot={localizeSpot(found, lang)} /> : <SpotNotFound />;
}

function SpotDetail({ spot }: { spot: Spot }) {
  const lang = useLang();
  const { BRAND } = useText();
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
            {spot.indoor ? BRAND.indoor : BRAND.outdoor}
          </span>
        </div>
        <h1 className="text-3xl font-extrabold md:text-4xl">{spot.title}</h1>
        {spot.title_ko && spot.title_ko !== spot.title && (
          <p className="text-sm text-muted">
            {BRAND.koreanName}: <span lang="ko">{spot.title_ko}</span>
          </p>
        )}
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
                  #{tagLabel(tag, lang)}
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
        <p lang={spot.address ? "ko" : undefined} className={spot.address ? "" : "text-muted"}>
          {spot.address || BRAND.spotAddressEmpty}
        </p>
        {spot.address && BRAND.addressNote && <p className="text-xs text-muted">{BRAND.addressNote}</p>}
        {/* 위치가 있으면 그 자리의 핀을, 없으면 이름 검색을 새 탭으로 엽니다(lib/photo.ts 의 mapUrl). */}
        <div className="flex flex-wrap gap-x-4 gap-y-1">
          <a
            href={mapUrl(spot)}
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
  const { BRAND } = useText();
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
