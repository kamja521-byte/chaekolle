// 관리자 목록 주소의 쿼리(?q=…&hidden=…&cursor=…)를 만드는 순수 함수. 빈 값은 붙이지 않습니다.
import type { AdminFilter } from "./types";

export const ALL_FILTER: AdminFilter = { q: "", area: "", category: "", hidden: "all" };

export function adminListQuery(filter: AdminFilter, cursor: number | null, size = 20): string {
  const params = new URLSearchParams();
  const q = filter.q.trim();
  if (q) params.set("q", q);
  if (filter.area) params.set("area", filter.area);
  if (filter.category) params.set("category", filter.category);
  if (filter.hidden !== "all") params.set("hidden", String(filter.hidden === "hidden"));
  params.set("size", String(size));
  if (cursor !== null) params.set("cursor", String(cursor));
  return `?${params.toString()}`;
}

/** 필터가 바뀌었는지 알아보는 열쇠. 바뀌면 커서를 버리고 처음부터 다시 받습니다. */
export function filterKey(filter: AdminFilter): string {
  return JSON.stringify({ ...filter, q: filter.q.trim() });
}
