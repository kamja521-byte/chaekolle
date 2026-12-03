"use client";

// 알약 모양 검색창. 검색 결과를 줄 서버(api)가 아직 없어서, 지금은 입력과 버튼 모양까지만 만듭니다.
// 확인(Enter)을 눌러도 페이지가 새로 고쳐지지 않도록 기본 동작만 막아 둡니다.
import { BRAND } from "@/lib/brand";

export function SearchBar() {
  return (
    <form
      role="search"
      onSubmit={(event) => event.preventDefault()}
      className="flex items-center gap-2 rounded-pill border border-line bg-surface py-2 pl-5 pr-2 shadow-sm focus-within:border-primary"
    >
      <label htmlFor="search" className="sr-only">
        {BRAND.searchPlaceholder}
      </label>
      <input
        id="search"
        type="search"
        placeholder={BRAND.searchPlaceholder}
        className="min-w-0 flex-1 bg-transparent py-2 outline-none placeholder:text-muted"
      />
      <button
        type="submit"
        className="rounded-pill bg-primary px-5 py-2 font-semibold text-white transition-colors hover:bg-primary-dark"
      >
        {BRAND.searchButton}
      </button>
    </form>
  );
}