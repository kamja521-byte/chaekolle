"use client";

// 구글 로그인 상태(Supabase). 토큰은 서버(api)에 "나 누구"를 알릴 때만 씁니다.
// 관리자인지는 여기서 정하지 않고 서버의 /me 가 정합니다(useMe).
import { useEffect, useState } from "react";
import { getSupabase, supabaseConfigured } from "@/lib/supabase";

type Session = { token: string; userId: string; email: string | null };

export function useAuth() {
  // undefined = 아직 확인 중, null = 로그인 안 함
  const [session, setSession] = useState<Session | null | undefined>(supabaseConfigured ? undefined : null);

  useEffect(() => {
    const supabase = getSupabase();
    if (!supabase) return;
    const toSession = (s: { access_token: string; user: { id: string; email?: string } } | null): Session | null =>
      s ? { token: s.access_token, userId: s.user.id, email: s.user.email ?? null } : null;
    supabase.auth.getSession().then(({ data }) => setSession(toSession(data.session)));
    // 로그인 · 로그아웃 · 토큰 갱신(한 시간쯤마다) 때마다 새 값으로 바꿉니다.
    const { data } = supabase.auth.onAuthStateChange((_event, s) => setSession(toSession(s)));
    return () => data.subscription.unsubscribe();
  }, []);

  async function signIn() {
    // 로그인 뒤 다시 지금 화면(/admin)으로 돌아오게 합니다. 이 주소는 Supabase 의 Redirect URLs 에 있어야 합니다.
    await getSupabase()?.auth.signInWithOAuth({ provider: "google", options: { redirectTo: window.location.href } });
  }

  async function signOut() {
    await getSupabase()?.auth.signOut();
  }

  return { configured: supabaseConfigured, checking: session === undefined, session: session ?? null, signIn, signOut };
}
