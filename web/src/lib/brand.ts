// 서비스 이름과 화면 문구를 한 곳에 모았습니다. 문구를 바꾸려면 화면 파일이 아니라 여기만 고치세요.
// 영어 · 일본어 · 중국어는 brand.en.ts · brand.ja.ts · brand.zh.ts 에 같은 모양(Messages)으로 둡니다.
// 화면은 hooks/useText.ts 의 useText() 로 지금 언어의 문구를 받습니다. 관리자 화면(ADMIN)은 한국어만 둡니다.
// 테마 칩 목록은 여기 두지 않고, 데이터의 theme_tags 에서 뽑습니다(lib/explore.ts 의 collectThemes).
// 손으로 적은 목록은 데이터와 어긋나 "눌러도 결과 없는 칩"이 생길 수 있어서입니다.
export const BRAND = {
  name: "책올레",
  greeting: "어떤 책방으로 걸어 볼까요?",
  intro: "오름 사이, 돌담 너머, 작은 책방들이 당신을 기다리고 있어요.",
  searchPlaceholder: "책방 이름이나 동네를 검색해 보세요",
  searchButton: "검색",
  themeTitle: "테마로 찾기",
  spotsTitle: "지금 가기 좋은 곳",
  spotsEmpty: "아직 보여 드릴 곳이 없어요.",
  exploreTitle: "탐색",
  exploreLoading: "찾는 중…",
  exploreAll: "전체 보기",
  exploreEmpty: "찾는 곳이 없어요. 다른 낱말이나 테마로 찾아보세요.",
  spotLoading: "불러오는 중…",
  spotTagsTitle: "테마",
  spotOverviewTitle: "소개",
  spotAddressTitle: "주소",
  spotAddressEmpty: "주소 정보가 아직 없어요.",
  photoCreditPrefix: "사진:",
  // 위치가 있으면 카카오맵 핀, 없으면 네이버 지도 검색으로 열려서 지도 이름을 적지 않습니다(lib/photo.ts 의 mapUrl).
  spotMapLink: "지도에서 위치 보기 ↗",
  spotInstagramLink: "인스타그램에서 사진 보기 ↗",
  spotNotFoundTitle: "찾을 수 없어요",
  spotNotFoundBody: "주소의 번호가 맞는지 확인하거나, 탐색 화면에서 다시 찾아보세요.",
  spotNotFoundLink: "탐색 화면으로 가기",
  indoor: "실내",
  outdoor: "실외",
  noPhoto: "사진 없음",
  searchResults: "검색 결과",
  resultCount: (n: number) => `${n}곳`,
  // 외국어 화면에서 간판 · 지도 앱으로 찾을 수 있게 한국어 이름과 주소를 함께 보여 줍니다(한국어 화면에서는 쓰지 않음).
  koreanName: "한국어 이름",
  addressNote: "",
  photoCreditOf: (owner: string) => `${owner} 제공`,
  langLabel: "언어",
  // 수업에서 만든 결과물이라 실제 서비스로 오해하지 않게 모든 화면 아래에 알립니다.
  footerNote: "이 서비스는 학습용 결과물입니다.",
};

// 위쪽 메뉴(넓은 화면)와 아래쪽 탭(좁은 화면)이 함께 쓰는 목록입니다. 메뉴를 더하거나 빼려면 여기만 고치세요.
// 홈으로 가려면 왼쪽 글자 로고를 누릅니다.
export type NavItem = { href: string; label: string };
export const NAV_ITEMS: NavItem[] = [
  { href: "/region", label: "지역" },
  { href: "/theme", label: "테마" },
  { href: "/course", label: "코스" },
  { href: "/story", label: "이야기" },
];

// 메뉴 네 화면(지역 · 테마 · 코스 · 이야기)의 문구
export const REGION = {
  title: "지역",
  lead: "제주시와 서귀포시, 동네별로 책방을 모았어요.",
  count: (n: number) => `${n}곳`,
  townUnknown: "동네 미정",
  more: "이 지역 책방만 보기",
  empty: "아직 보여 드릴 책방이 없어요.",
};

export const THEME_PAGE = {
  title: "테마",
  lead: "어떤 책방을 좋아하세요? 테마를 골라 들어가 보세요.",
  count: (n: number) => `책방 ${n}곳`,
  more: "모두 보기",
  empty: "아직 테마가 붙은 책방이 없어요.",
};

export const COURSE = {
  title: "코스",
  lead: "하루에 책방 한 곳. 오전엔 근처를 구경하고, 점심을 먹고, 오후엔 책방에서 천천히 머물러 보세요.",
  name: (bookstore: string) => `${bookstore} 하루`,
  // 책방이 대부분 10~11시에 열어서 책방을 오후에 둡니다(lib/course.ts).
  slots: { sights: "오전 · 근처 구경", meals: "점심 · 근처 식당", bookstore: "오후 · 책방" },
  // 근처 곳들은 블로그 · 맛집 사이트를 보고 고른 것이라, 그 사실과 확인할 것을 숨기지 않고 알립니다.
  notice: "근처 구경할 곳과 식당은 2026년 12월에 블로그 · 맛집 사이트 글을 보고 고른 거예요. 문을 닫았거나 쉬는 날일 수 있으니 가기 전에 지도 앱이나 전화로 꼭 확인해 주세요.",
  source: "근거 글",
  noPlaces: "근처 정보를 아직 모으는 중이에요.",
  // 근처 곳은 서버(/courses)에서 불러옵니다. 서버가 꺼져 있어도 책방 칸은 그대로 보여 줍니다.
  loading: "근처 곳을 불러오는 중…",
  loadFailed: "근처 곳을 불러오지 못했어요.",
  retry: "다시 시도",
  empty: "아직 코스로 보여 줄 책방이 없어요.",
};

export const STORY = {
  title: "이야기",
  lead: "책방마다 품고 있는 이야기를 천천히 읽어 보세요.",
  more: "이 책방 보러 가기",
  empty: "아직 들려드릴 이야기가 없어요.",
};

// 언어마다 같은 모양을 갖추게 하는 틀. 번역 파일에 칸이 빠지거나 남으면 tsc 가 알려 줍니다.
export type Messages = {
  BRAND: typeof BRAND;
  NAV_ITEMS: NavItem[];
  REGION: typeof REGION;
  THEME_PAGE: typeof THEME_PAGE;
  COURSE: typeof COURSE;
  STORY: typeof STORY;
};

export const KO: Messages = { BRAND, NAV_ITEMS, REGION, THEME_PAGE, COURSE, STORY };

// 관리자 화면(/admin)의 문구
export const ADMIN = {
  title: "책방 관리",
  lead: "책방을 추가하고, 고치고, 숨기거나 지울 수 있어요. 바꾼 내용은 서버에 바로 저장돼요.",
  notConfigured: "로그인 설정이 아직 없어요. web/.env.local 에 Supabase 주소와 공개 키를 넣어 주세요.",
  checking: "로그인 상태를 확인하는 중…",
  loginNeeded: "관리자만 들어올 수 있어요. 구글 계정으로 로그인해 주세요.",
  login: "구글로 로그인",
  logout: "로그아웃",
  meLoading: "관리자인지 확인하는 중…",
  notAdmin: (email: string | null) => `${email ?? "이 계정"}은(는) 관리자가 아니에요. 관리자 이메일은 서버의 ADMIN_EMAILS 에서 정해요.`,
  retry: "다시 시도",
  signedInAs: (email: string | null) => `${email ?? "관리자"}로 로그인함`,
  // 거르기
  searchLabel: "책방 찾기",
  searchPlaceholder: "이름 · 한 줄 소개 · 주소(동네)로 찾기",
  searchButton: "찾기",
  allAreas: "모든 지역",
  allCategories: "모든 분류",
  hiddenOptions: [
    { value: "all", label: "모두" },
    { value: "shown", label: "보이는 책방" },
    { value: "hidden", label: "숨긴 책방" },
  ] as const,
  total: (n: number) => `${n}곳`,
  add: "+ 책방 추가",
  loading: "불러오는 중…",
  empty: "조건에 맞는 책방이 없어요.",
  more: "더 보기",
  // 표
  colName: "책방",
  colKind: "분류 · 지역",
  colState: "상태",
  colUpdated: "고친 날",
  colActions: "관리",
  shown: "보임",
  hidden: "숨김",
  edit: "수정",
  hide: "숨기기",
  unhide: "다시 보이기",
  delete: "삭제",
  deleteHint: "삭제는 숨긴 책방만 할 수 있어요.",
  confirmHide: (title: string) => `'${title}'을(를) 숨길까요? 손님 화면에서 보이지 않게 돼요. 나중에 다시 보이게 할 수 있어요.`,
  confirmDelete: (title: string) => `'${title}'을(를) 완전히 삭제할까요? 되돌릴 수 없어요.`,
  // 폼
  formAddTitle: "책방 추가",
  formEditTitle: "책방 수정",
  fields: {
    title: "이름 *",
    category: "분류",
    area: "지역",
    address: "주소",
    one_liner: "한 줄 소개",
    overview: "소개 글",
    theme_tags: "테마 (5개까지)",
    indoor: "실내 공간이 있어요",
    image_url: "사진 주소 (https://… 또는 /photos/…)",
    image_credit: "사진 출처 (예: 직접 촬영, 책방 제공)",
    image_source_url: "사진 원본 주소 (https://…)",
    instagram_url: "인스타그램 주소 (https://www.instagram.com/계정/)",
  },
  photoRule: "사진은 직접 찍었거나 책방 · 공공누리 등 허락받은 것만 넣고, 출처를 꼭 적어 주세요.",
  save: "저장",
  saving: "저장하는 중…",
  cancel: "닫기",
  noChange: "바뀐 내용이 없어요.",
};
