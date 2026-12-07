"use client";

// 관리자 폼의 고르기 칸(분류 · 지역 · 테마). 서버(/bookstores/meta)의 목록을 써서 서버 검사와 어긋나지 않게 합니다.
import { useEffect, useState } from "react";
import { errorMessage, getBookstoreMeta } from "@/lib/api";
import type { BookstoreMeta } from "@/lib/types";

export function useBookstoreMeta() {
  const [meta, setMeta] = useState<BookstoreMeta | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    let cancelled = false;
    getBookstoreMeta().then(
      (m) => !cancelled && (setMeta(m), setError(null)),
      (e) => !cancelled && setError(errorMessage(e)),
    );
    return () => {
      cancelled = true;
    };
  }, [tick]);

  return { meta, error, retry: () => setTick((n) => n + 1) };
}
