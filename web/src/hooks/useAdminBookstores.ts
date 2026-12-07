"use client";

// 관리자 책방 목록의 상태: 거르기(검색 · 지역 · 분류 · 숨김)에 맞는 목록, 더 보기, 추가 · 수정 · 숨김 · 삭제.
// 서버를 부르는 일은 lib/api.ts, 쿼리 만들기는 lib/adminQuery.ts, 목록 합치기는 lib/cursorList.ts 가 합니다.
import { useCallback } from "react";
import { filterKey } from "@/lib/adminQuery";
import { adminAddBookstore, adminDeleteBookstore, adminListBookstores, adminUpdateBookstore } from "@/lib/api";
import type { AdminFilter, BookstoreBody } from "@/lib/types";
import { useCursorList } from "./useCursorList";

export function useAdminBookstores(token: string, filter: AdminFilter) {
  const key = filterKey(filter);
  // filter 객체는 그릴 때마다 새로 만들어지므로, 글자 열쇠(key)가 바뀔 때만 새 함수를 만듭니다.
  const fetchPage = useCallback(
    (cursor: number | null) => adminListBookstores(token, JSON.parse(key) as AdminFilter, cursor),
    [token, key],
  );
  const list = useCursorList(key, fetchPage);

  return {
    ...list,
    /** 추가: 성공하면 맨 앞에 보이게 넣습니다. 실패하면 오류를 던져 폼이 문구를 보여 줍니다. */
    add: async (body: BookstoreBody) => list.prepend(await adminAddBookstore(token, body)),
    /** 수정 · 숨김 · 다시 보이기: 그 줄만 서버가 돌려준 값으로 바꿉니다. */
    update: async (id: number, body: BookstoreBody) => list.replace(await adminUpdateBookstore(token, id, body)),
    /** 삭제(숨긴 책방만): 성공하면 목록에서 뺍니다. */
    remove: async (id: number) => {
      await adminDeleteBookstore(token, id);
      list.remove(id);
    },
  };
}
