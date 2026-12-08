import { describe, expect, it } from "vitest";
import { buildDayCourses } from "./course";
import { COURSE_PLACES, type CoursePlace } from "./course-places";
import { SAMPLE_SPOTS } from "./sample-spots";
import { makeSpot } from "./testSpots";

const sight = (name: string): CoursePlace => ({ kind: "구경", name, note: "", source_url: null });
const meal = (name: string): CoursePlace => ({ kind: "식사", name, note: "", source_url: null });

describe("buildDayCourses", () => {
  it("책방 하나가 하루 코스 하나가 되고, 근처 곳은 구경과 식사로 나뉩니다", () => {
    const courses = buildDayCourses([makeSpot(1), makeSpot(2)], {
      1: [sight("바다"), meal("국수집"), sight("오름")],
      2: [meal("식당")],
    });
    expect(courses.map((c) => [c.bookstore.id, c.sights.map((p) => p.name), c.meals.map((p) => p.name)])).toEqual([
      [1, ["바다", "오름"], ["국수집"]],
      [2, [], ["식당"]],
    ]);
  });

  it("근처 정보가 없는 책방도 빠지지 않고 빈 목록으로 들어갑니다", () => {
    const [course] = buildDayCourses([makeSpot(3)], {});
    expect(course.sights).toEqual([]);
    expect(course.meals).toEqual([]);
  });

  it("코스마다 겹치지 않는 id 가 있습니다(화면의 key 로 씀)", () => {
    const ids = buildDayCourses([makeSpot(1), makeSpot(2)], {}).map((c) => c.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("지금 책방 열 곳 모두 근처 식당이 한 곳 이상 있습니다", () => {
    for (const course of buildDayCourses(SAMPLE_SPOTS, COURSE_PLACES)) {
      expect(course.meals.length, course.bookstore.title).toBeGreaterThan(0);
    }
  });

  it("근처 정보는 있는 책방 id 에만 붙어 있습니다(오타로 엉뚱한 책방에 붙지 않게)", () => {
    const ids = new Set(SAMPLE_SPOTS.map((spot) => String(spot.id)));
    for (const key of Object.keys(COURSE_PLACES)) expect(ids.has(key)).toBe(true);
  });
});
