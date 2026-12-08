// 화면이 다루는 데이터의 모양. 서버(api)의 응답 모양(docs/api.md 의 Spot)과 같게 맞춰 둡니다.
// 나중에 임시 데이터 대신 서버를 부를 때도 이 모양은 그대로 씁니다.
export type Spot = {
  id: number;
  title: string;
  category: string;
  area: string;
  address: string;
  lat: number | null; // 위치가 없는 곳은 null
  lng: number | null;
  image_url: string | null; // 사진이 없으면 null → 대체 그림
  image_credit: string | null; // 사진 저작자·라이선스
  image_source_url: string | null; // 사진 원본 주소
  overview: string;
  one_liner: string;
  theme_tags: string[];
  indoor: boolean;
  instagram_url?: string | null; // 책방 인스타그램 계정 (서버 Bookstore 의 instagram_url)
  // 외국어 화면에서만 채워지는 한국어 이름 · 지역(lib/spot-i18n.ts 의 localizeSpot). 간판 · 지도 검색에 씁니다.
  title_ko?: string;
  area_ko?: string;
};
// ---------------------------------------------------------------- 서버 응답 모양 (docs/api.md "책올레 책방")

/** 커서로 나눠 받는 목록 한 묶음. next_cursor 가 null 이면 끝입니다. */
export type CursorPage<T> = { items: T[]; next_cursor: number | null };

/** 관리자 목록의 한 줄: 책방에 숨김 여부와 만든 · 고친 시각이 더해집니다. */
export type AdminBookstore = Spot & { hidden: boolean; created_at: string | null; updated_at: string | null };

export type AdminBookstorePage = CursorPage<AdminBookstore> & { total: number | null };

/** 관리자 목록의 거르기. hidden 은 "all"(모두) · "shown"(보이는 것만) · "hidden"(숨긴 것만). */
export type AdminFilter = { q: string; area: string; category: string; hidden: "all" | "shown" | "hidden" };

export type BookstoreMeta = { categories: string[]; areas: string[]; themes: string[] };

/** GET /me — 서버가 판단한 "관리자인가" */
export type Me = { id: string; email: string | null; is_admin: boolean; suspended: boolean };

/** 추가 · 수정 때 서버로 보내는 칸. 수정은 바뀐 칸만 보냅니다(lib/bookstoreForm.ts). */
export type BookstoreBody = Partial<{
  title: string;
  category: string;
  area: string;
  address: string;
  one_liner: string;
  overview: string;
  theme_tags: string[];
  indoor: boolean;
  hidden: boolean;
  image_url: string | null;
  image_credit: string | null;
  image_source_url: string | null;
  instagram_url: string | null;
}>;

// ---------------------------------------------------------------- 하루 한 책방 코스 (docs/api.md "GET /courses")

/** 책방과 함께 들르는 곳. kind 가 "구경"이면 오전, "식사"면 점심. source_url 은 고를 때 근거로 삼은 글. */
/** name_ko 는 언어와 상관없이 늘 한국어 이름(서버가 줌, 2026-12-08 더함). */
export type CoursePlace = { kind: "구경" | "식사"; name: string; name_ko?: string; note: string; source_url: string | null };

/** 서버가 주는 책방 하나의 하루 코스 자료. 책방 정보는 bookstore_id 로 찾습니다. */
/** 코스에 붙는 책방 요약. 웹은 책방 자료(sample-spots)를 따로 갖고 있어 bookstore_id 로 짝짓고, 앱은 이것을 씁니다. */
export type CourseBookstore = {
  id: number;
  title: string;
  title_ko?: string; // 언어와 상관없이 늘 한국어 이름
  area: string;
  one_liner: string;
  lat: number | null; // 책방 위치. 아직 모르면 null
  lng: number | null;
};

export type BookstoreCourse = {
  bookstore_id: number;
  bookstore: CourseBookstore;
  sights: CoursePlace[];
  meals: CoursePlace[];
};
