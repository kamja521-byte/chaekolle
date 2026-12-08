"use client";

// 코스 화면의 근처 구경할 곳 · 식당 자료를 서버(/courses)에서 불러옵니다.
// 불러오는 중 · 오류 상태를 함께 돌려줘서, 서버가 꺼져 있어도 화면은 안내와 "다시 시도"를 보여 줍니다.
// 언어를 바꾸면 그 언어로 다시 불러옵니다.
import { useEffect, useState } from "react";
import { errorMessage, getCourses } from "@/lib/api";
import type { Lang } from "@/lib/i18n";
import type { BookstoreCourse } from "@/lib/types";

// 받은 결과가 "어느 요청(언어 · 다시 시도 횟수)의 것인지"를 함께 적어 둡니다.
// 언어를 바꾼 직후에는 지금 요청과 이름표가 달라서 옛 언어의 글 대신 "불러오는 중"이 보입니다.
type Result = { key: string; courses: BookstoreCourse[] | null; error: string | null };

export function useCourses(lang: Lang) {
  const [tick, setTick] = useState(0);
  const [result, setResult] = useState<Result | null>(null);
  const key = `${lang}:${tick}`;

  useEffect(() => {
    let cancelled = false;
    getCourses(lang).then(
      (courses) => !cancelled && setResult({ key, courses, error: null }),
      (e) => !cancelled && setResult({ key, courses: null, error: errorMessage(e) }),
    );
    return () => {
      cancelled = true;
    };
  }, [lang, key]);

  const current = result?.key === key ? result : null;
  return {
    courses: current?.courses ?? null,
    loading: current === null,
    error: current?.error ?? null,
    retry: () => setTick((n) => n + 1),
  };
}
