"use client";

// 관리자 목록의 줄들. 좁은 화면에서도 읽히게 표 대신 카드 줄로 그립니다.
// 버튼을 누르면 위(admin/page.tsx)가 받은 함수를 부를 뿐, 서버를 직접 부르지 않습니다.
import { ADMIN } from "@/lib/brand";
import { shortDateTime } from "@/lib/date";
import type { AdminBookstore } from "@/lib/types";
import { btnSmall, card } from "../ui";

type Props = {
  items: AdminBookstore[];
  busyId: number | null; // 버튼을 누른 뒤 응답을 기다리는 줄(두 번 누르지 않게 잠급니다)
  onEdit: (b: AdminBookstore) => void;
  onSetHidden: (b: AdminBookstore, hidden: boolean) => void;
  onDelete: (b: AdminBookstore) => void;
};

export function BookstoreRows({ items, busyId, onEdit, onSetHidden, onDelete }: Props) {
  return (
    <ul className="space-y-3">
      {items.map((b) => {
        const busy = busyId === b.id;
        return (
          <li key={b.id} className={`${card} flex flex-col gap-3 p-4 md:flex-row md:items-center`}>
            <div className="min-w-0 flex-1 space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs text-muted">#{b.id}</span>
                <strong className={b.hidden ? "text-muted line-through" : ""}>{b.title}</strong>
                <span
                  className={`rounded-pill px-2 py-0.5 text-xs font-semibold ${
                    b.hidden ? "bg-primary/15 text-primary-dark" : "bg-secondary/10 text-secondary"
                  }`}
                >
                  {b.hidden ? ADMIN.hidden : ADMIN.shown}
                </span>
              </div>
              <p className="text-sm text-muted">
                {b.category} · {b.area} · {ADMIN.colUpdated} {shortDateTime(b.updated_at)}
              </p>
              {b.one_liner && <p className="truncate text-sm">{b.one_liner}</p>}
            </div>
            <div className="flex flex-wrap gap-2">
              <button type="button" className={btnSmall} disabled={busy} onClick={() => onEdit(b)}>
                {ADMIN.edit}
              </button>
              <button type="button" className={btnSmall} disabled={busy} onClick={() => onSetHidden(b, !b.hidden)}>
                {b.hidden ? ADMIN.unhide : ADMIN.hide}
              </button>
              {/* 삭제는 숨긴 책방만(서버도 같은 규칙, 보이는 책방이면 409) */}
              <button
                type="button"
                className={`${btnSmall} text-primary-dark`}
                disabled={busy || !b.hidden}
                title={b.hidden ? undefined : ADMIN.deleteHint}
                onClick={() => onDelete(b)}
              >
                {ADMIN.delete}
              </button>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
