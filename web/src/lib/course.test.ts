import { describe, expect, it } from "vitest";
import { buildCourses, COURSE_SLOTS } from "./course";
import { makeSpot } from "./testSpots";

describe("buildCourses", () => {
  it("같은 지역에서 같은 테마인 책방이 두 곳 이상이면 하루 코스 하나가 됩니다", () => {
    const spots = [
      makeSpot(1, { area: "제주시", theme_tags: ["독립서점"] }),
      makeSpot(2, { area: "서귀포시", theme_tags: ["독립서점"] }), // 지역이 달라 같은 코스가 아님
      makeSpot(3, { area: "제주시", theme_tags: ["독립서점", "그림책"] }),
      makeSpot(4, { area: "제주시", theme_tags: ["그림책"] }),
    ];
    const courses = buildCourses(spots);
    expect(courses.map((c) => [c.area, c.theme, c.stops.map((s) => s.spot.id)])).toEqual([
      ["제주시", "독립서점", [1, 3]],
      ["제주시", "그림책", [3, 4]],
    ]);
  });

  it("들르는 곳마다 시간대(오전 → 점심 뒤 → 오후)를 붙이고, 많으면 앞의 세 곳만 씁니다", () => {
    const spots = [1, 2, 3, 4].map((id) => makeSpot(id, { theme_tags: ["북카페"] }));
    const [course] = buildCourses(spots);
    expect(course.stops.map((s) => [s.slot, s.spot.id])).toEqual([
      [COURSE_SLOTS[0], 1],
      [COURSE_SLOTS[1], 2],
      [COURSE_SLOTS[2], 3],
    ]);
  });

  it("코스를 만들 수 없으면 빈 목록", () => {
    expect(buildCourses([makeSpot(1, { theme_tags: ["북카페"] })])).toEqual([]);
    expect(buildCourses([])).toEqual([]);
  });

  it("코스마다 겹치지 않는 id 가 있습니다(화면의 key 로 씀)", () => {
    const spots = [1, 2].map((id) => makeSpot(id, { theme_tags: ["북카페", "그림책"] }));
    const ids = buildCourses(spots).map((c) => c.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
});
