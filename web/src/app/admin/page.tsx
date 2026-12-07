"use client";

// 관리자 화면(/admin): 문지기(AdminGate)를 통과하면 거르기 → 목록 → 더 보기, 그리고 추가 · 수정 창을 늘어놓습니다.
// 상태와 서버 부르기는 hooks/, 계산은 lib/ 에 있고, 이 파일은 부품을 잇기만 합니다.
import { useState } from "react";
import { AdminFilters } from "@/components/admin/AdminFilters";
import { AdminGate } from "@/components/admin/AdminGate";
import { BookstoreFormDialog } from "@/components/admin/BookstoreFormDialog";
import { BookstoreRows } from "@/components/admin/BookstoreRows";
import { btnOutline, btnPrimary } from "@/components/ui";
import { useAdminBookstores } from "@/hooks/useAdminBookstores";
import { useBookstoreMeta } from "@/hooks/useBookstoreMeta";
import { ALL_FILTER } from "@/lib/adminQuery";
import { errorMessage } from "@/lib/api";
import { ADMIN } from "@/lib/brand";
import type { AdminBookstore, AdminFilter } from "@/lib/types";

// 열린 창: 없음 / 새로 추가 / 이 책방 수정
type Dialog = { mode: "closed" } | { mode: "add" } | { mode: "edit"; bookstore: AdminBookstore };

function Manager({ token }: { token: string }) {
  const [filter, setFilter] = useState<AdminFilter>(ALL_FILTER);
  const { meta, error: metaError, retry: retryMeta } = useBookstoreMeta();
  const store = useAdminBookstores(token, filter);
  const [dialog, setDialog] = useState<Dialog>({ mode: "closed" });
  const [busyId, setBusyId] = useState<number | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  // 숨기기 · 다시 보이기 · 삭제: 한 줄씩 잠그고, 실패하면 위에 문구를 띄웁니다.
  async function act(b: AdminBookstore, job: () => Promise<void>) {
    setBusyId(b.id);
    setActionError(null);
    try {
      await job();
    } catch (e) {
      setActionError(errorMessage(e));
    } finally {
      setBusyId(null);
    }
  }
  const setHidden = (b: AdminBookstore, hidden: boolean) => {
    if (hidden && !window.confirm(ADMIN.confirmHide(b.title))) return;
    void act(b, () => store.update(b.id, { hidden }));
  };
  const remove = (b: AdminBookstore) => {
    if (!window.confirm(ADMIN.confirmDelete(b.title))) return;
    void act(b, () => store.remove(b.id));
  };

  const list = store.list;
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted" aria-live="polite">
          {list?.total != null && ADMIN.total(list.total)}
        </p>
        <button type="button" className={btnPrimary} disabled={!meta} onClick={() => setDialog({ mode: "add" })}>
          {ADMIN.add}
        </button>
      </div>

      {metaError && (
        <p role="alert" className="text-sm text-primary-dark">
          {metaError}{" "}
          <button type="button" className="underline" onClick={retryMeta}>{ADMIN.retry}</button>
        </p>
      )}

      <AdminFilters filter={filter} meta={meta} onChange={setFilter} />

      {actionError && <p role="alert" className="rounded-card bg-primary/10 p-3 text-sm text-primary-dark">{actionError}</p>}

      {list === null ? (
        <p role="status" className="py-10 text-center text-muted">{ADMIN.loading}</p>
      ) : list.items.length === 0 && list.error ? (
        <div className="space-y-3 py-10 text-center">
          <p role="alert" className="text-primary-dark">{list.error}</p>
          <button type="button" className={btnOutline} onClick={store.reload}>{ADMIN.retry}</button>
        </div>
      ) : list.items.length === 0 ? (
        <p className="py-10 text-center text-muted">{ADMIN.empty}</p>
      ) : (
        <>
          <BookstoreRows
            items={list.items}
            busyId={busyId}
            onEdit={(b) => setDialog({ mode: "edit", bookstore: b })}
            onSetHidden={setHidden}
            onDelete={remove}
          />
          {list.error && <p role="alert" className="text-center text-sm text-primary-dark">{list.error}</p>}
          {store.hasMore && (
            <div className="text-center">
              <button type="button" className={btnOutline} disabled={store.moreBusy} onClick={store.loadMore}>
                {store.moreBusy ? ADMIN.loading : ADMIN.more}
              </button>
            </div>
          )}
        </>
      )}

      {dialog.mode !== "closed" && meta && (
        <BookstoreFormDialog
          meta={meta}
          bookstore={dialog.mode === "edit" ? dialog.bookstore : null}
          onSave={(body) => (dialog.mode === "edit" ? store.update(dialog.bookstore.id, body) : store.add(body))}
          onClose={() => setDialog({ mode: "closed" })}
        />
      )}
    </div>
  );
}

export default function AdminPage() {
  return (
    <div className="space-y-6">
      <section className="space-y-2">
        <h1 className="text-3xl font-extrabold">{ADMIN.title}</h1>
        <p className="text-muted">{ADMIN.lead}</p>
      </section>
      <AdminGate>{(token) => <Manager token={token} />}</AdminGate>
    </div>
  );
}
