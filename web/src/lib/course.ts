// 코스 화면(/course)의 계산: 책방 하나를 중심으로 한 하루 코스.
// 책방은 오래 머무는 곳이라 하루에 한 곳만 넣고, 그 둘레에서 오전에 구경하고 점심을 먹은 뒤 오후에 책방에 갑니다.
// 책방이 대부분 10~11시에 열어서 책방을 오후에 둡니다.
import type { CoursePlace } from "./course-places";
import type { Spot } from "./types";

export type DayCourse = {
  id: string;
  bookstore: Spot;
  sights: CoursePlace[]; // 오전: 근처 구경할 곳
  meals: CoursePlace[]; // 점심: 근처 식당
};

export function buildDayCourses(spots: readonly Spot[], places: Record<number, CoursePlace[]>): DayCourse[] {
  return spots.map((bookstore) => {
    const near = places[bookstore.id] ?? []; // 근처 정보가 아직 없는 책방도 코스에서 빼지 않습니다
    return {
      id: `day-${bookstore.id}`,
      bookstore,
      sights: near.filter((place) => place.kind === "구경"),
      meals: near.filter((place) => place.kind === "식사"),
    };
  });
}
