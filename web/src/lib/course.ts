// 코스 화면(/course)의 계산: 책방 하나를 중심으로 한 하루 코스.
// 책방은 오래 머무는 곳이라 하루에 한 곳만 넣고, 그 둘레에서 오전에 구경하고 점심을 먹은 뒤 오후에 책방에 갑니다.
// 책방이 대부분 10~11시에 열어서 책방을 오후에 둡니다.
// 근처 곳 자료는 서버(GET /courses)가 주고, 여기서는 책방 정보와 짝만 맞춥니다.
import type { BookstoreCourse, CoursePlace, Spot } from "./types";

export type DayCourse = {
  id: string;
  bookstore: Spot;
  sights: CoursePlace[]; // 오전: 근처 구경할 곳
  meals: CoursePlace[]; // 점심: 근처 식당
};

export function buildDayCourses(spots: readonly Spot[], courses: readonly BookstoreCourse[]): DayCourse[] {
  const byBookstore = new Map(courses.map((course) => [course.bookstore_id, course]));
  // 책방 차례를 따르고, 근처 정보가 아직 없는 책방도 빼지 않습니다(화면이 "모으는 중"이라고 알림).
  // 반대로 우리가 모르는 책방 id 의 자료는 짝이 없으니 보여 주지 않습니다.
  return spots.map((bookstore) => {
    const found = byBookstore.get(bookstore.id);
    return { id: `day-${bookstore.id}`, bookstore, sights: found?.sights ?? [], meals: found?.meals ?? [] };
  });
}
