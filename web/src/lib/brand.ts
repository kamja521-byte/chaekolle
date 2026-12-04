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
  spotNotFoundTitle: "찾을 수 없어요",
  spotNotFoundBody: "주소의 번호가 맞는지 확인하거나, 탐색 화면에서 다시 찾아보세요.",
  spotNotFoundLink: "탐색 화면으로 가기",
};

// 위쪽 메뉴(넓은 화면)와 아래쪽 탭(좁은 화면)이 함께 쓰는 목록입니다. 메뉴를 더하거나 빼려면 여기만 고치세요.
// 아직 이 주소들의 화면은 없어서, 누르면 "페이지 없음(404)"이 보입니다. 홈으로 가려면 왼쪽 글자 로고를 누릅니다.
export const NAV_ITEMS = [
  { href: "/region", label: "지역" },
  { href: "/theme", label: "테마" },
  { href: "/course", label: "코스" },
  { href: "/story", label: "이야기" },
] as const;