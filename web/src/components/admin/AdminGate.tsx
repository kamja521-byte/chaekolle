"use client";

// 관리자 화면의 문지기: 로그인 설정 → 로그인 → 서버가 "관리자"라고 답했는지를 차례로 보고,
// 통과하면 children(token) 을 그립니다. 진짜로 막는 일은 서버가 합니다(관리자 주소는 403).
import type { ReactNode } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useMe } from "@/hooks/useMe";
import { ADMIN } from "@/lib/brand";
import { btnOutline, btnPrimary, card } from "../ui";

function Notice({ children }: { children: ReactNode }) {
  return <div className={`${card} space-y-4 p-6 text-center`}>{children}</div>;
}

export function AdminGate({ children }: { children: (token: string) => ReactNode }) {
  const { configured, checking, session, signIn, signOut } = useAuth();
  const { me, loading, error, retry } = useMe(session?.token ?? null, session?.userId ?? null);

  if (!configured) return <Notice><p role="alert">{ADMIN.notConfigured}</p></Notice>;
  if (checking) return <Notice><p role="status">{ADMIN.checking}</p></Notice>;
  if (!session) {
    return (
      <Notice>
        <p>{ADMIN.loginNeeded}</p>
        <button type="button" className={btnPrimary} onClick={signIn}>{ADMIN.login}</button>
      </Notice>
    );
  }
  if (loading) return <Notice><p role="status">{ADMIN.meLoading}</p></Notice>;
  if (error) {
    return (
      <Notice>
        <p role="alert">{error}</p>
        <button type="button" className={btnOutline} onClick={retry}>{ADMIN.retry}</button>
      </Notice>
    );
  }
  if (!me?.is_admin) {
    return (
      <Notice>
        <p role="alert">{ADMIN.notAdmin(session.email)}</p>
        <button type="button" className={btnOutline} onClick={signOut}>{ADMIN.logout}</button>
      </Notice>
    );
  }
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-end gap-3 text-sm text-muted">
        <span>{ADMIN.signedInAs(session.email)}</span>
        <button type="button" className="font-semibold text-secondary underline-offset-4 hover:underline" onClick={signOut}>
          {ADMIN.logout}
        </button>
      </div>
      {children(session.token)}
    </div>
  );
}
