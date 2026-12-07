// 서비스 이름과 문구를 한 곳에 모았습니다. 브랜드를 바꾸려면 여기만 고치세요.
export const BRAND = {
  name: "책길",
  tagline: "동네 책방을 잇는 제주 여행",
  description:
    "날씨와 취향에 맞는 제주 관광지를 찾고, AI가 일자별 여행 일정을 짜 드려요.",
  greeting: "오늘은 어느 책방에 들를까요?",
};

// 홈 화면(/)의 소제목과 AI 안내 카드 문구
export const HOME = {
  themesTitle: "어떤 책방을 찾나요?",
  recommendedTitle: "지금 들르기 좋은 책방",
  aiCardTitle: "AI에게 책방 코스 맡기기",
  aiCardBody: "누구와, 며칠 다니는지만 알려 주세요. 날씨까지 생각해 책방을 잇는 하루 코스를 짜 드려요.",
  aiCardCta: "코스 짜러 가기",
};

// 기업 주제 화면 맨 위에 늘 보이는 표시. 서버(brief.notice)가 같은 글을 주지만, 서버를 못 불러와도 보여야 해서 여기에도 둡니다.
export const LEARNING_NOTICE = "학습용 결과물입니다. 공식 안내가 아닙니다.";

// 상단 메뉴·하단 탭에서 함께 쓰는 메뉴 목록
export const NAV_ITEMS = [
  { href: "/", label: "홈", icon: "home" },
  { href: "/explore", label: "탐색", icon: "compass" },
  { href: "/planner", label: "AI 플래너", icon: "sparkles" },
  { href: "/topics", label: "기업 주제", icon: "building" },
  { href: "/my", label: "내 여행", icon: "heart" },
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
