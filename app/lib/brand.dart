// 서비스 이름과 화면 문구를 한곳에 둡니다. 웹의 web/src/lib/brand.ts · brand.en/ja/zh.ts 와 같은 말을 씁니다.
// 언어마다 같은 칸을 갖춘 AppText 하나씩. 칸이 빠지면 컴파일이 되지 않아 번역 빠뜨림을 잡아 줍니다.
// 영어 · 일본어 · 중국어는 Claude 가 옮긴 글입니다(원어민 확인 전).

import 'lang.dart';

class AppText {
  final String appName;
  final String footerNote; // 수업에서 만든 결과물이라 실제 서비스로 오해하지 않게 화면 아래에 알립니다.
  final String langLabel;
  final String koreanName; // 외국어 화면에서 간판 · 지도 앱으로 찾을 수 있게 한국어 이름을 함께 보여 줄 때
  final String title;
  final String lead;
  // 근처 곳들은 블로그 · 맛집 사이트를 보고 고른 것이라, 그 사실과 확인할 것을 숨기지 않고 알립니다.
  final String notice;
  final String Function(String bookstore) name;
  // 책방이 대부분 10~11시에 열어서 책방을 오후에 둡니다.
  final String sights;
  final String meals;
  final String bookstore;
  final String source;
  final String noPlaces;
  final String loading;
  final String loadFailed;
  final String retry;
  final String empty;
  final String linkFailed;
  // 위치가 있으면 카카오맵 핀, 없으면 네이버 지도 검색으로 열려서 지도 이름을 적지 않습니다(format.dart 의 mapUrl).
  final String mapLink;

  const AppText({
    required this.appName,
    required this.footerNote,
    required this.langLabel,
    required this.koreanName,
    required this.title,
    required this.lead,
    required this.notice,
    required this.name,
    required this.sights,
    required this.meals,
    required this.bookstore,
    required this.source,
    required this.noPlaces,
    required this.loading,
    required this.loadFailed,
    required this.retry,
    required this.empty,
    required this.linkFailed,
    required this.mapLink,
  });

  static AppText of(AppLang lang) => switch (lang) {
        AppLang.ko => _ko,
        AppLang.en => _en,
        AppLang.ja => _ja,
        AppLang.zh => _zh,
      };
}

String _koName(String b) => '$b 하루';
String _enName(String b) => 'A day at $b';
String _jaName(String b) => '$bの1日';
String _zhName(String b) => '$b的一天';

const _ko = AppText(
  appName: '책올레',
  footerNote: '이 서비스는 학습용 결과물입니다.',
  langLabel: '언어',
  koreanName: '한국어 이름',
  title: '코스',
  lead: '하루에 책방 한 곳. 오전엔 근처를 구경하고, 점심을 먹고, 오후엔 책방에서 천천히 머물러 보세요.',
  notice: '근처 구경할 곳과 식당은 2026년 12월에 블로그 · 맛집 사이트 글을 보고 고른 거예요. 문을 닫았거나 쉬는 날일 수 있으니 가기 전에 지도 앱이나 전화로 꼭 확인해 주세요.',
  name: _koName,
  sights: '오전 · 근처 구경',
  meals: '점심 · 근처 식당',
  bookstore: '오후 · 책방',
  source: '근거 글',
  noPlaces: '근처 정보를 아직 모으는 중이에요.',
  loading: '코스를 불러오는 중…',
  loadFailed: '코스를 불러오지 못했어요.',
  retry: '다시 시도',
  empty: '아직 보여 줄 코스가 없어요.',
  linkFailed: '링크를 열지 못했어요.',
  mapLink: '지도에서 위치 보기',
);

const _en = AppText(
  appName: 'Chaekolle',
  footerNote: 'This service is a learning project.',
  langLabel: 'Language',
  koreanName: 'Name in Korean',
  title: 'Day trips',
  lead: 'One bookshop a day. Look around nearby in the morning, have lunch, and spend a slow afternoon at the bookshop.',
  notice: 'The nearby sights and restaurants were chosen in December 2026 from blog posts and food sites. They may have closed or be on a day off, so please check with a map app or by phone before you go.',
  name: _enName,
  sights: 'Morning · nearby sights',
  meals: 'Lunch · nearby food',
  bookstore: 'Afternoon · bookshop',
  source: 'Source',
  noPlaces: "We're still gathering nearby places.",
  loading: 'Loading day trips…',
  loadFailed: "Couldn't load day trips.",
  retry: 'Try again',
  empty: 'No day trips to show yet.',
  linkFailed: "Couldn't open the link.",
  mapLink: 'View on map',
);

const _ja = AppText(
  appName: 'チェクオルレ',
  footerNote: 'このサービスは学習用の制作物です。',
  langLabel: '言語',
  koreanName: '韓国語の名前',
  title: 'コース',
  lead: '1日に本屋1軒。午前は近くを散策し、昼ごはんを食べて、午後は本屋でゆっくり過ごしてみてください。',
  notice: '近くの散策スポットと食堂は、2026年12月にブログやグルメサイトの記事をもとに選びました。閉店や定休日の場合もあるので、行く前に地図アプリや電話で必ず確認してください。',
  name: _jaName,
  sights: '午前・近くの散策',
  meals: '昼・近くの食堂',
  bookstore: '午後・本屋',
  source: '参考記事',
  noPlaces: '近くの情報はまだ集めているところです。',
  loading: 'コースを読み込み中…',
  loadFailed: 'コースを読み込めませんでした。',
  retry: 'もう一度試す',
  empty: 'まだ表示できるコースがありません。',
  linkFailed: 'リンクを開けませんでした。',
  mapLink: '地図で場所を見る',
);

const _zh = AppText(
  appName: '书偶来',
  footerNote: '本服务是学习用的作品。',
  langLabel: '语言',
  koreanName: '韩文名称',
  title: '路线',
  lead: '一天一家书店。上午在附近逛逛，吃个午饭，下午在书店里慢慢度过。',
  notice: '附近的游览地和餐厅是2026年12月根据博客和美食网站的文章挑选的。可能已经关门或正逢休息日，出发前请务必用地图应用或电话确认。',
  name: _zhName,
  sights: '上午 · 附近游览',
  meals: '午饭 · 附近餐厅',
  bookstore: '下午 · 书店',
  source: '参考文章',
  noPlaces: '附近信息还在收集中。',
  loading: '正在加载路线…',
  loadFailed: '无法加载路线。',
  retry: '重试',
  empty: '暂时没有可显示的路线。',
  linkFailed: '无法打开链接。',
  mapLink: '在地图上查看位置',
);
