// 서비스 이름과 화면 문구를 한 곳에 모았습니다. 문구를 바꾸려면 화면 파일이 아니라 여기만 고치세요.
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
  spotMapLink: "네이버 지도에서 사진 · 위치 보기 ↗",
  spotInstagramLink: "인스타그램에서 사진 보기 ↗",
  spotNotFoundTitle: "찾을 수 없어요",
  spotNotFoundBody: "주소의 번호가 맞는지 확인하거나, 탐색 화면에서 다시 찾아보세요.",
  spotNotFoundLink: "탐색 화면으로 가기",
};

// 위쪽 메뉴(넓은 화면)와 아래쪽 탭(좁은 화면)이 함께 쓰는 목록입니다. 메뉴를 더하거나 빼려면 여기만 고치세요.
// 홈으로 가려면 왼쪽 글자 로고를 누릅니다.
export const NAV_ITEMS = [
  { href: "/region", label: "지역" },
  { href: "/theme", label: "테마" },
  { href: "/course", label: "코스" },
  { href: "/story", label: "이야기" },
] as const;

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
  lead: "같은 지역, 같은 테마의 책방을 하루에 이어 걸어 보세요.",
  name: (area: string, theme: string) => `${area} ${theme} 코스`,
  stops: (n: number) => `${n}곳`,
  // 위치가 아직 없어 거리 순서가 아니라는 것을 숨기지 않고 알립니다.
  notice: "책방 위치를 아직 넣지 않아 들르는 순서는 거리순이 아니에요. 가기 전에 영업시간도 확인해 주세요.",
  empty: "아직 코스로 이을 만큼 책방이 모이지 않았어요.",
};

export const STORY = {
  title: "이야기",
  lead: "책방마다 품고 있는 이야기를 천천히 읽어 보세요.",
  more: "이 책방 보러 가기",
  empty: "아직 들려드릴 이야기가 없어요.",
};
