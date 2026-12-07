// 코스 화면(/course): 같은 지역 · 같은 테마의 책방을 이은 하루 코스들.
// 코스마다 들르는 순서(오전 → 점심 뒤 → 오후)와 책방 이름 · 한 줄 소개를 보여 주고, 이름을 누르면 상세 화면으로 갑니다.
// 코스를 만드는 계산은 lib/course.ts 에 있습니다.
import Link from "next/link";
import { COURSE } from "@/lib/brand";
import { buildCourses } from "@/lib/course";
import { SAMPLE_SPOTS } from "@/lib/sample-spots";

const COURSES = buildCourses(SAMPLE_SPOTS);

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
                <div className="flex items-baseline justify-between gap-2">
                  <h2 className="text-lg font-bold">{COURSE.name(course.area, course.theme)}</h2>
                  <span className="whitespace-nowrap text-sm text-muted">{COURSE.stops(course.stops.length)}</span>
                </div>
                {/* 들르는 순서가 의미 있으므로 번호 목록(ol)으로 씁니다. */}
                <ol className="space-y-3">
                  {course.stops.map((stop, index) => (
                    <li key={stop.spot.id} className="flex gap-3">
                      <span
                        aria-hidden="true"
                        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-pill bg-primary text-sm font-bold text-surface"
                      >
                        {index + 1}
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-secondary">{stop.slot}</p>
                        <Link href={`/spots/${stop.spot.id}`} className="font-bold underline-offset-4 hover:underline">
                          {stop.spot.title}
                        </Link>
                        <p className="text-sm text-muted">{stop.spot.one_liner}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </article>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
