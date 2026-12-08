// 코스 화면(/course): 책방 하나를 중심으로 한 하루 코스들.
// 코스마다 오전(근처 구경) → 점심(근처 식당) → 오후(책방) 순서로 보여 줍니다.
// 코스를 만드는 계산은 lib/course.ts, 근처 곳 자료는 lib/course-places.ts 에 있습니다.
import Link from "next/link";
import { COURSE } from "@/lib/brand";
import { buildDayCourses } from "@/lib/course";
import { COURSE_PLACES, type CoursePlace } from "@/lib/course-places";
import { SAMPLE_SPOTS } from "@/lib/sample-spots";

const COURSES = buildDayCourses(SAMPLE_SPOTS, COURSE_PLACES);

// 오전 · 점심 칸의 곳 목록. 근거 글이 있으면 작은 링크로 달아 사용자가 직접 확인할 수 있게 합니다.
function PlaceList({ places }: { places: CoursePlace[] }) {
  if (places.length === 0) return <p className="text-sm text-muted">{COURSE.noPlaces}</p>;
  return (
    <ul className="space-y-1">
      {places.map((place) => (
        <li key={place.name} className="text-sm">
          <span className="font-semibold">{place.name}</span>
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
  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-2xl font-extrabold md:text-3xl">{COURSE.title}</h1>
        <p className="text-muted">{COURSE.lead}</p>
        <p className="rounded-card bg-sand px-4 py-3 text-sm text-muted">{COURSE.notice}</p>
      </header>

      {COURSES.length === 0 ? (
        <p className="rounded-card border border-line bg-surface p-8 text-center text-muted">{COURSE.empty}</p>
      ) : (
        <ul className="grid gap-4 md:grid-cols-2">
          {COURSES.map((course) => (
            <li key={course.id}>
              <article className="h-full space-y-4 rounded-card border border-line bg-surface p-5">
                <h2 className="text-lg font-bold">{COURSE.name(course.bookstore.title)}</h2>
                {/* 하루의 순서가 의미 있으므로 번호 목록(ol)으로 씁니다. */}
                <ol className="space-y-4">
                  <Step number={1} label={COURSE.slots.sights}>
                    <PlaceList places={course.sights} />
                  </Step>
                  <Step number={2} label={COURSE.slots.meals}>
                    <PlaceList places={course.meals} />
                  </Step>
                  <Step number={3} label={COURSE.slots.bookstore}>
                    <Link href={`/spots/${course.bookstore.id}`} className="font-bold underline-offset-4 hover:underline">
                      {course.bookstore.title}
                    </Link>
                    <p className="text-sm text-muted">{course.bookstore.one_liner}</p>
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
