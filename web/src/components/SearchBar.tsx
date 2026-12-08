"use client";

// 알약 모양 검색창. 확인(Enter·검색 버튼)을 누르면 탐색 화면 /explore?q=검색어 로 갑니다.
// next/form 의 Form 은 보통 form 처럼 주소에 ?q= 를 붙이되, 페이지 전체를 새로 받지 않고 화면만 바꿔 줍니다.
// 그래서 이 부품에는 상태(useState)나 이동 코드가 필요 없습니다.
import Form from "next/form";
import { useText } from "@/hooks/useText";

type Props = {
  defaultQuery?: string; // 탐색 화면에서 지금 검색어를 미리 채워 둘 때
  theme?: string; // 탐색 화면에서 고른 테마를 검색 뒤에도 그대로 두려고 함께 보냅니다
};

export function SearchBar({ defaultQuery = "", theme }: Props) {
  const { BRAND } = useText();
  return (
    <Form
      action="/explore"
      role="search"
      className="flex items-center gap-2 rounded-pill border border-line bg-surface py-2 pl-5 pr-2 shadow-sm focus-within:border-primary"
    >
      <label htmlFor="search" className="sr-only">
        {BRAND.searchPlaceholder}
      </label>
      <input
        // 검색어가 바뀌면 key 도 바뀌어 입력칸이 새 검색어로 다시 채워집니다.
        key={defaultQuery}
        id="search"
        name="q"
        type="search"
        defaultValue={defaultQuery}
        placeholder={BRAND.searchPlaceholder}
        className="min-w-0 flex-1 bg-transparent py-2 outline-none placeholder:text-muted"
      />
      {theme && <input type="hidden" name="theme" value={theme} />}
      <button
        type="submit"
        className="rounded-pill bg-primary px-5 py-2 font-semibold text-surface transition-colors hover:bg-primary-dark"
      >
        {BRAND.searchButton}
      </button>
    </Form>
  );
}