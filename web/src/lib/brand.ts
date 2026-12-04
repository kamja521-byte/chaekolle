// 서비스 이름과 문구를 한 곳에 모았습니다. 브랜드를 바꾸려면 여기만 고치세요.
export const BRAND = {
  name: "제주 한 바퀴",
  tagline: "AI와 함께 짜는 나만의 제주 여행",
  description:
    "날씨와 취향에 맞는 제주 관광지를 찾고, AI가 일자별 여행 일정을 짜 드려요.",
  greeting: "어디로 한 바퀴 돌까요?",
};

// 기업 주제 화면 맨 위에 늘 보이는 표시. 서버(brief.notice)가 같은 글을 주지만, 서버를 못 불러와도 보여야 해서 여기에도 둡니다.
export const LEARNING_NOTICE = "학습용 결과물입니다. 공식 안내가 아닙니다.";

// "내 여행"(/my) 메뉴의 이름. 메뉴 · 화면 제목 · 다른 화면의 안내 문구가 모두 이 값을 씁니다.
export const MY_MENU = "내 책방 지도";

// 찜 기능의 화면 문구. 주소(/my, /me/favorites)는 그대로 두고 보이는 말만 내 주제(책방)에 맞춥니다.
export const FAVORITE = {
  add: "가 보고 싶어요",
  added: "가 보고 싶은 곳",
  tab: "가 보고 싶은 곳",
  remove: "목록에서 빼기",
  loginNeeded: "가 보고 싶은 책방을 모으려면 로그인이 필요해요.",
  myIntro: "로그인하면 가 보고 싶은 책방을 모아 두고, AI가 짠 일정을 저장해 둘 수 있어요.",
  emptyTitle: "아직 가 보고 싶은 곳이 없어요",
  emptyHint: "마음에 드는 책방에서 \"가 보고 싶어요\"를 눌러 보세요.",
  pageDescription: "가 보고 싶은 책방과 저장한 여행 일정을 한곳에서 확인하세요.",
};

// 상단 메뉴·하단 탭에서 함께 쓰는 메뉴 목록
export const NAV_ITEMS = [
  { href: "/", label: "홈", icon: "home" },
  { href: "/explore", label: "탐색", icon: "compass" },
  { href: "/planner", label: "AI 플래너", icon: "sparkles" },
  { href: "/topics", label: "기업 주제", icon: "building" },
  { href: "/my", label: MY_MENU, icon: "heart" },
] as const;

// 관리자(/me 의 is_admin)에게만 메뉴 끝에 더해 보이는 항목. 숨기는 것은 편의일 뿐, 막는 일은 서버가 합니다.
export const ADMIN_NAV_ITEM = { href: "/admin", label: "관리자", icon: "shield" } as const;

// 제주 매거진 화면(/magazine)의 문구
export const MAGAZINE = {
  issue: "Jeju Magazine · 이번 호 표지",
  title: "테마로 넘겨 보는 제주",
  lead: "사진을 먼저 보고, 마음에 드는 곳을 눌러 자세히 보세요.",
  coverCta: "이곳 자세히 보기",
  homeLink: "제주 매거진 펼쳐 보기",
};
