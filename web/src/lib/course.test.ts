import { describe, expect, it } from "vitest";
import { buildDayCourses } from "./course";
import { makeSpot } from "./testSpots";
import type { BookstoreCourse, CoursePlace } from "./types";

const sight = (name: string): CoursePlace => ({ kind: "구경", name, note: "", source_url: null });
const meal = (name: string): CoursePlace => ({ kind: "식사", name, note: "", source_url: null });
const summary = (id: number) => ({ id, title: `책방 ${id}`, area: "제주시", one_liner: "", lat: null, lng: null });

describe("buildDayCourses", () => {
  it("서버 자료를 bookstore_id 로 책방과 짝지어, 책방 차례로 하루 코스를 만듭니다", () => {
    const server: BookstoreCourse[] = [
      { bookstore_id: 2, bookstore: summary(2), sights: [], meals: [meal("식당")] },
      { bookstore_id: 1, bookstore: summary(1), sights: [sight("바다"), sight("오름")], meals: [meal("국수집")] },
    ];
    const courses = buildDayCourses([makeSpot(1), makeSpot(2)], server);
    expect(courses.map((c) => [c.bookstore.id, c.sights.map((p) => p.name), c.meals.map((p) => p.name)])).toEqual([
      [1, ["바다", "오름"], ["국수집"]],
      [2, [], ["식당"]],
    ]);
  });

  it("근처 정보가 없는 책방도 빠지지 않고 빈 목록으로 들어갑니다", () => {
    const [course] = buildDayCourses([makeSpot(3)], []);
    expect(course.sights).toEqual([]);
    expect(course.meals).toEqual([]);
  });

  it("모르는 책방 id 의 자료는 보여 주지 않습니다", () => {
    const courses = buildDayCourses([makeSpot(1)], [{ bookstore_id: 99, bookstore: summary(99), sights: [sight("바다")], meals: [] }]);
    expect(courses.map((c) => c.bookstore.id)).toEqual([1]);
    expect(courses[0].sights).toEqual([]);
  });

  it("코스마다 겹치지 않는 id 가 있습니다(화면의 key 로 씀)", () => {
    const ids = buildDayCourses([makeSpot(1), makeSpot(2)], []).map((c) => c.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
});
