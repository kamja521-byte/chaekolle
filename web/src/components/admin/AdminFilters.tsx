"use client";

// 관리자 목록의 거르기: 검색어(확인을 눌러야 적용) · 지역 · 분류 · 숨김 여부(고르면 바로 적용).
import { useState, type FormEvent } from "react";
import { ADMIN } from "@/lib/brand";
import type { AdminFilter, BookstoreMeta } from "@/lib/types";
import { btnPrimary, inputClass } from "../ui";

type Props = { filter: AdminFilter; meta: BookstoreMeta | null; onChange: (next: AdminFilter) => void };

const selectClass = "rounded-pill border border-line bg-surface px-4 py-2.5 text-sm";

export function AdminFilters({ filter, meta, onChange }: Props) {
  const [q, setQ] = useState(filter.q);

  function submit(event: FormEvent) {
    event.preventDefault();
    onChange({ ...filter, q });
  }

  return (
    <div className="space-y-3">
      <form role="search" onSubmit={submit} className="flex gap-2">
        <label htmlFor="admin-q" className="sr-only">{ADMIN.searchLabel}</label>
        <input
          id="admin-q"
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={ADMIN.searchPlaceholder}
          className={inputClass}
        />
        <button type="submit" className={`${btnPrimary} shrink-0 whitespace-nowrap`}>{ADMIN.searchButton}</button>
      </form>
      <div className="flex flex-wrap gap-2">
        <select aria-label="지역" className={selectClass} value={filter.area} onChange={(e) => onChange({ ...filter, area: e.target.value })}>
          <option value="">{ADMIN.allAreas}</option>
          {meta?.areas.map((a) => <option key={a} value={a}>{a}</option>)}
        </select>
        <select aria-label="분류" className={selectClass} value={filter.category} onChange={(e) => onChange({ ...filter, category: e.target.value })}>
          <option value="">{ADMIN.allCategories}</option>
          {meta?.categories.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
        <select
          aria-label="숨김 여부"
          className={selectClass}
          value={filter.hidden}
          onChange={(e) => onChange({ ...filter, hidden: e.target.value as AdminFilter["hidden"] })}
        >
          {ADMIN.hiddenOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
      </div>
    </div>
  );
}
