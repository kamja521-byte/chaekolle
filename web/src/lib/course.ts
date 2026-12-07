// 코스 화면(/course)의 계산: 같은 지역 · 같은 테마의 책방을 하루 코스로 잇습니다.
// 위치(lat · lng)가 아직 없어 거리로 순서를 정할 수 없습니다. 그래서 "같은 지역"으로 동선을 좁히고,
// 순서는 데이터 차례를 따릅니다. 위치가 생기면 가까운 순서로 바꾸는 곳이 여기입니다.
import { collectThemes } from "./explore";
import type { Spot } from "./types";

// 하루에 들르는 곳은 세 곳까지. 책방은 오래 머무는 곳이라 더 넣으면 하루가 빠듯합니다.
export const COURSE_SLOTS = ["오전", "점심 뒤", "오후"] as const;

export type CourseStop = { slot: (typeof COURSE_SLOTS)[number]; spot: Spot };
export type Course = { id: string; area: string; theme: string; stops: CourseStop[] };

export function buildCourses(spots: readonly Spot[]): Course[] {
  const areas = [...new Set(spots.map((spot) => spot.area))];
  const themes = collectThemes(spots);
  const courses: Course[] = [];
  for (const area of areas) {
    for (const theme of themes) {
      const matched = spots.filter((spot) => spot.area === area && spot.theme_tags.includes(theme));
      if (matched.length < 2) continue; // 한 곳뿐이면 "코스"가 아니라 그냥 한 곳이라 뺍니다
      courses.push({
        id: `${area}-${theme}`,
        area,
        theme,
        stops: matched.slice(0, COURSE_SLOTS.length).map((spot, index) => ({ slot: COURSE_SLOTS[index], spot })),
      });
    }
  }
  return courses;
}
