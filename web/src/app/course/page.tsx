"use client";

// 코스 화면(/course): 책방 하나를 중심으로 한 하루 코스들.
// 코스마다 오전(근처 구경) → 점심(근처 식당) → 오후(책방) 순서로 보여 줍니다.
// 근처 곳은 서버(/courses)에서 불러오고(hooks/useCourses), 책방과 짝짓는 계산은 lib/course.ts 에 있습니다.
// 서버가 꺼져 있어도 책방 칸은 보이고, 근처 곳 자리에 오류 안내와 "다시 시도"가 나옵니다.
import Link from "next/link";
import { useCourses } from "@/hooks/useCourses";
import { useLang } from "@/hooks/useLang";
import { useText } from "@/hooks/useText";
import { buildDayCourses } from "@/lib/course";
import { mapUrl } from "@/lib/photo";
import { SAMPLE_SPOTS } from "@/lib/sample-spots";
import { localizeSpots } from "@/lib/spot-i18n";
import type { CoursePlace } from "@/lib/types";

// 근처 곳 칸에 들어갈 내용: 불러오는 중 / 못 불러옴 / 없음 / 목록
type PlaceState = { loading: boolean; failed: boolean };

// 오전 · 점심 칸의 곳 목록. 근거 글이 있으면 작은 링크로 달아 사용자가 직접 확인할 수 있게 합니다.
// 외국어 화면에서는 지도 앱에서 찾을 수 있게 한국어 이름(name_ko)을 괄호로 붙입니다.
function PlaceList({ places, state }: { places: CoursePlace[]; state: PlaceState }) {
  const { COURSE } = useText();
  if (state.loading) return <p className="text-sm text-muted">{COURSE.loading}</p>;
  if (state.failed) return <p className="text-sm text-muted">{COURSE.loadFailed}</p>;
  if (places.length === 0) return <p className="text-sm text-muted">{COURSE.noPlaces}</p>;
  return (
    <ul className="space-y-1">
      {places.map((place) => (
        <li key={place.name} className="text-sm">
          <span className="font-semibold">{place.name}</span>
          {place.name_ko && place.name_ko !== place.name && (
            <span lang="ko" className="text-muted">
              {" "}
              ({place.name_ko})
            </span>
          )}
          <span className="text-muted"> — {place.note}</span>
          {place.source_url && (
            <a
              href={place.source_url}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-1 text-xs text-secondary underline underline-offset-2"
            >
              {COURSE.source}
            </a>
          )}
        </li>
      ))}
    </ul>
  );
}

function Step({ number, label, children }: { number: number; label: string; children: React.ReactNode }) {
  return (
    <li className="flex gap-3">
      <span
        aria-hidden="true"
        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-pill bg-primary text-sm font-bold text-surface"
      >
        {number}
      </span>
      <div className="min-w-0 space-y-1">
        <p className="text-xs font-semibold text-secondary">{label}</p>
        {children}
      </div>
    </li>
  );
}

export default function CoursePage() {
  const lang = useLang();
  const { BRAND, COURSE } = useText();
  const { courses, loading, error, retry } = useCourses(lang);
  const dayCourses = buildDayCourses(localizeSpots(SAMPLE_SPOTS, lang), courses ?? []);
  const state: PlaceState = { loading, failed: error !== null };

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-2xl font-extrabold md:text-3xl">{COURSE.title}</h1>
        <p className="text-muted">{COURSE.lead}</p>
        <p className="rounded-card bg-sand px-4 py-3 text-sm text-muted">{COURSE.notice}</p>
      </header>

      {error && (
        <div role="alert" className="flex flex-wrap items-center gap-3 rounded-card border border-line bg-surface px-4 py-3 text-sm">
          {/* 서버 · 연결 오류의 자세한 글(lib/api.ts)은 한국어로만 있어서, 외국어 화면에서는 짧은 안내만 보여 줍니다. */}
          <span>
            {COURSE.loadFailed} {lang === "ko" ? error : ""}
          </span>
          <button type="button" onClick={retry} className="rounded-pill bg-primary px-3 py-1 font-semibold text-surface">
            {COURSE.retry}
          </button>
        </div>
      )}

      {dayCourses.length === 0 ? (
        <p className="rounded-card border border-line bg-surface p-8 text-center text-muted">{COURSE.empty}</p>
      ) : (
        <ul className="grid gap-4 md:grid-cols-2">
          {dayCourses.map((course) => (
            <li key={course.id}>
              <article className="h-full space-y-4 rounded-card border border-line bg-surface p-5">
                <h2 className="text-lg font-bold">{COURSE.name(course.bookstore.title)}</h2>
                {/* 하루의 순서가 의미 있으므로 번호 목록(ol)으로 씁니다. */}
                <ol className="space-y-4">
                  <Step number={1} label={COURSE.slots.sights}>
                    <PlaceList places={course.sights} state={state} />
                  </Step>
                  <Step number={2} label={COURSE.slots.meals}>
                    <PlaceList places={course.meals} state={state} />
                  </Step>
                  <Step number={3} label={COURSE.slots.bookstore}>
                    <Link href={`/spots/${course.bookstore.id}`} className="font-bold underline-offset-4 hover:underline">
                      {course.bookstore.title}
                    </Link>
                    <p className="text-sm text-muted">{course.bookstore.one_liner}</p>
                    {/* 위치가 있으면 핀, 없으면 이름 검색(lib/photo.ts 의 mapUrl) */}
                    <a
                      href={mapUrl(course.bookstore)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block text-xs font-semibold text-secondary underline underline-offset-2"
                    >
                      {BRAND.spotMapLink}
                    </a>
                  </Step>
                </ol>
              </article>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
