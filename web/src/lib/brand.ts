// 서비스 이름과 화면 문구를 한 곳에 모았습니다. 문구를 바꾸려면 화면 파일이 아니라 여기만 고치세요.
export const BRAND = {
  name: "책올레",
  greeting: "어떤 책방으로 걸어 볼까요?",
  intro: "오름 사이, 돌담 너머, 작은 책방들이 당신을 기다리고 있어요.",
  searchPlaceholder: "책방 이름이나 동네를 검색해 보세요",
  searchButton: "검색",
  themeTitle: "테마로 찾기",
};

// 상단 메뉴(넓은 화면)와 하단 탭(좁은 화면)이 함께 쓰는 목록입니다.
// 아직 이 주소들의 화면은 없어서, 누르면 "페이지 없음(404)"이 보입니다. 화면은 기능마다 하나씩 만듭니다.
export const NAV_ITEMS = [
  { href: "/region", label: "지역" },
  { href: "/theme", label: "테마" },
  { href: "/course", label: "코스" },
  { href: "/story", label: "이야기" },
] as const;

// 첫 화면의 테마 칩. 서버(api)가 생기면 서버에서 받아 오도록 바꿀 자리입니다.
export const THEMES = ["독립서점", "북카페", "그림책", "바다 보이는", "오름 근처", "북스테이"] as const;