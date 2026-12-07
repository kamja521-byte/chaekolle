"use client";

// 로그인한 사람이 관리자인지 서버(/me)에 묻습니다. 화면이 "나는 관리자"라고 정하지 않으려는 것입니다.
import { useEffect, useState } from "react";
import { errorMessage, getMe } from "@/lib/api";
import type { Me } from "@/lib/types";

type State = { userId: string; me: Me | null; error: string | null };

export function useMe(token: string | null, userId: string | null) {
  const [state, setState] = useState<State | null>(null);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (!token || !userId) return;
    let cancelled = false;
    getMe(token).then(
      (me) => !cancelled && setState({ userId, me, error: null }),
      // 토큰이 갱신되며 잠깐 실패한 것이면 앞서 받은 값을 지킵니다(관리자 화면이 깜빡이지 않게).
      (e) => !cancelled && setState((prev) => (prev?.userId === userId && prev.me ? prev : { userId, me: null, error: errorMessage(e) })),
    );
    return () => {
      cancelled = true;
    };
  }, [token, userId, tick]);

  const current = userId && state?.userId === userId ? state : null;
  return {
    me: current?.me ?? null,
    loading: Boolean(token && userId) && current === null,
    error: current?.error ?? null,
    retry: () => setTick((n) => n + 1),
  };
}
