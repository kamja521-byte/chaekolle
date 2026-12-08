// 서비스 이름과 화면 문구를 한곳에 둡니다. 웹의 web/src/lib/brand.ts 와 같은 말을 씁니다.

class Brand {
  static const name = '책올레';
  // 수업에서 만든 결과물이라 실제 서비스로 오해하지 않게 화면 아래에 알립니다.
  static const footerNote = '이 서비스는 학습용 결과물입니다.';
}

class CourseText {
  static const title = '코스';
  static const lead = '하루에 책방 한 곳. 오전엔 근처를 구경하고, 점심을 먹고, 오후엔 책방에서 천천히 머물러 보세요.';
  // 근처 곳들은 블로그 · 맛집 사이트를 보고 고른 것이라, 그 사실과 확인할 것을 숨기지 않고 알립니다.
  static const notice =
      '근처 구경할 곳과 식당은 2026년 12월에 블로그 · 맛집 사이트 글을 보고 고른 거예요. 문을 닫았거나 쉬는 날일 수 있으니 가기 전에 지도 앱이나 전화로 꼭 확인해 주세요.';
  static String name(String bookstore) => '$bookstore 하루';
  // 책방이 대부분 10~11시에 열어서 책방을 오후에 둡니다.
  static const sights = '오전 · 근처 구경';
  static const meals = '점심 · 근처 식당';
  static const bookstore = '오후 · 책방';
  static const source = '근거 글';
  static const noPlaces = '근처 정보를 아직 모으는 중이에요.';
  static const loading = '코스를 불러오는 중…';
  static const loadFailed = '코스를 불러오지 못했어요.';
  static const retry = '다시 시도';
  static const empty = '아직 보여 줄 코스가 없어요.';
  static const linkFailed = '링크를 열지 못했어요.';
  // 위치가 있으면 카카오맵 핀, 없으면 네이버 지도 검색으로 열려서 지도 이름을 적지 않습니다(format.dart 의 mapUrl).
  static const mapLink = '지도에서 위치 보기';
}
