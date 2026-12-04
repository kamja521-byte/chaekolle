/// 서비스 이름과 화면 문구. 수강생이 자기 서비스로 바꿀 때 여기만 고치면 됩니다.
class Brand {
  static const String name = '제주 한 바퀴';
  static const String greeting = '어디로 한 바퀴 돌까요?';
  static const String searchHint = '가고 싶은 곳, 하고 싶은 것을 검색해 보세요';
  static const String aiCardTitle = 'AI에게 일정 맡기기';
  static const String aiCardBody = '누구와, 며칠, 어떤 여행인지만 알려 주세요.\n하루하루 코스를 짜 드려요.';
  static const String loginNeedTitle = '로그인이 필요해요';
  static const String loginNeedBody = '찜하기와 일정 저장은 로그인 후에 쓸 수 있어요.\n"내 여행" 탭에서 구글로 로그인해 주세요.';
  static const String loginNotReady = '로그인 설정이 아직 없어요';
  static const String recommendTitle = '지금 가기 좋은 곳';
  static const String recommendEmpty = '아직 보여 드릴 곳이 없어요.';
  static const String weatherFailed = '날씨를 불러오지 못했어요. 그래도 여행지는 둘러볼 수 있어요.';
  static const String indoorCourse = '실내 코스 보기';
}

/// 하단 탭(넓은 화면은 왼쪽 메뉴)의 이름. 웹 brand.ts 의 NAV_ITEMS 와 같은 자리입니다.
class TabText {
  static const String home = '홈';
  static const String explore = '탐색';
  static const String planner = 'AI 플래너';
  static const String topics = '기업 주제';
  static const String myTrips = '내 여행';
}

/// 제주 매거진 화면의 문구 (웹 brand.ts 의 MAGAZINE 과 같은 글).
class MagazineText {
  static const String issue = 'Jeju Magazine · 이번 호 표지';
  static const String title = '테마로 넘겨 보는 제주';
  static const String lead = '사진을 먼저 보고, 마음에 드는 곳을 눌러 자세히 보세요.';
  static const String coverCta = '이곳 자세히 보기';
  static const String homeLink = '제주 매거진 펼쳐 보기';
  static const String seeAll = '모두 보기';
  static const String empty = '아직 소개할 곳이 없어요';
  static const String emptyShelves = '테마로 묶을 곳이 아직 없어요';
}
