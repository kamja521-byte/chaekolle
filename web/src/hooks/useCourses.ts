"use client";

// 코스 화면의 근처 구경할 곳 · 식당 자료를 서버(/courses)에서 불러옵니다.
// 불러오는 중 · 오류 상태를 함께 돌려줘서, 서버가 꺼져 있어도 화면은 안내와 "다시 시도"를 보여 줍니다.
import { useEffect, useState } from "react";
import { errorMessage, getCourses } from "@/lib/api";
import type { BookstoreCourse } from "@/lib/types";

export function useCourses() {
  const [courses, setCourses] = useState<BookstoreCourse[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    let cancelled = false;
    getCourses().then(
      (found) => !cancelled && (setCourses(found), setError(null)),
      (e) => !cancelled && setError(errorMessage(e)),
    );
    return () => {
      cancelled = true;
    };
  }, [tick]);

  const loading = courses === null && error === null;
  return { courses, loading, error, retry: () => (setError(null), setCourses(null), setTick((n) => n + 1)) };
}
