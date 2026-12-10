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
  // 아래쪽 탭 이름. 지역 · 테마 · 이야기 화면의 제목으로도 씁니다(코스 탭은 위의 title).
  final String tabHome;
  final String tabRegion;
  final String tabTheme;
  final String tabStory;
  // 홈(책방 목록 · 검색)
  final String greeting;
  final String intro;
  final String searchHint;
  final String themeTitle;
  final String Function(int n) resultCount;
  final String searchEmpty;
  final String bookstoresLoading;
  final String bookstoresFailed;
  final String bookstoresEmpty;
  // 지역 · 테마 · 이야기
  final String regionLead;
  final String Function(int n) regionCount;
  final String townUnknown;
  final String themeLead;
  final String Function(int n) themeCount;
  final String themeMore;
  final String storyLead;
  final String storyMore;
  // 책방 상세
  final String aboutTitle;
  final String tagsTitle;
  final String addressTitle;
  final String addressEmpty;
  // 외국어 화면에서 주소를 한국어 그대로 두는 이유(한국어 화면에서는 비움)
  final String addressNote;
  final String instagramLink;
  final String photoCredit;
  final String noPhoto;
  final String notFound;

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
    required this.tabHome,
    required this.tabRegion,
    required this.tabTheme,
    required this.tabStory,
    required this.greeting,
    required this.intro,
    required this.searchHint,
    required this.themeTitle,
    required this.resultCount,
    required this.searchEmpty,
    required this.bookstoresLoading,
    required this.bookstoresFailed,
    required this.bookstoresEmpty,
    required this.regionLead,
    required this.regionCount,
    required this.townUnknown,
    required this.themeLead,
    required this.themeCount,
    required this.themeMore,
    required this.storyLead,
    required this.storyMore,
    required this.aboutTitle,
    required this.tagsTitle,
    required this.addressTitle,
    required this.addressEmpty,
    required this.addressNote,
    required this.instagramLink,
    required this.photoCredit,
    required this.noPhoto,
    required this.notFound,
  });

  static AppText of(AppLang lang) => switch (lang) {
        AppLang.ko => _ko,
        AppLang.en => _en,
        AppLang.ja => _ja,
        AppLang.zh => _zh,
      };
}

// 수를 넣는 문구(영어는 1곳일 때 단수로).
String _koResultCount(int n) => '$n곳';
String _koRegionCount(int n) => '$n곳';
String _koThemeCount(int n) => '책방 $n곳';
String _enResultCount(int n) => '$n ${n == 1 ? 'place' : 'places'}';
String _enRegionCount(int n) => '$n ${n == 1 ? 'place' : 'places'}';
String _enThemeCount(int n) => '$n ${n == 1 ? 'bookshop' : 'bookshops'}';
String _jaResultCount(int n) => '$n件';
String _jaRegionCount(int n) => '$n件';
String _jaThemeCount(int n) => '本屋 $n件';
String _zhResultCount(int n) => '$n处';
String _zhRegionCount(int n) => '$n处';
String _zhThemeCount(int n) => '书店 $n家';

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
  tabHome: '홈',
  tabRegion: '지역',
  tabTheme: '테마',
  tabStory: '이야기',
  greeting: '어떤 책방으로 걸어 볼까요?',
  intro: '오름 사이, 돌담 너머, 작은 책방들이 당신을 기다리고 있어요.',
  searchHint: '책방 이름이나 동네를 검색해 보세요',
  themeTitle: '테마로 찾기',
  resultCount: _koResultCount,
  searchEmpty: '찾는 곳이 없어요. 다른 낱말이나 테마로 찾아보세요.',
  bookstoresLoading: '책방을 불러오는 중…',
  bookstoresFailed: '책방을 불러오지 못했어요.',
  bookstoresEmpty: '아직 보여 드릴 책방이 없어요.',
  regionLead: '제주시와 서귀포시, 동네별로 책방을 모았어요.',
  regionCount: _koRegionCount,
  townUnknown: '동네 미정',
  themeLead: '어떤 책방을 좋아하세요? 테마를 골라 들어가 보세요.',
  themeCount: _koThemeCount,
  themeMore: '모두 보기',
  storyLead: '책방마다 품고 있는 이야기를 천천히 읽어 보세요.',
  storyMore: '이 책방 보러 가기',
  aboutTitle: '소개',
  tagsTitle: '테마',
  addressTitle: '주소',
  addressEmpty: '주소 정보가 아직 없어요.',
  addressNote: '',
  instagramLink: '인스타그램에서 사진 보기',
  photoCredit: '사진:',
  noPhoto: '사진 없음',
  notFound: '책방을 찾을 수 없어요.',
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
  tabHome: 'Home',
  tabRegion: 'Areas',
  tabTheme: 'Themes',
  tabStory: 'Stories',
  greeting: 'Which bookshop shall we walk to?',
  intro: 'Between the oreums and behind the stone walls, small bookshops are waiting for you.',
  searchHint: 'Search by bookshop or neighborhood',
  themeTitle: 'Browse by theme',
  resultCount: _enResultCount,
  searchEmpty: 'No matches. Try another word or theme.',
  bookstoresLoading: 'Loading bookshops…',
  bookstoresFailed: "Couldn't load bookshops.",
  bookstoresEmpty: 'No bookshops to show yet.',
  regionLead: 'Bookshops in Jeju City and Seogwipo, grouped by neighborhood.',
  regionCount: _enRegionCount,
  townUnknown: 'Neighborhood unknown',
  themeLead: 'What kind of bookshop do you like? Pick a theme.',
  themeCount: _enThemeCount,
  themeMore: 'See all',
  storyLead: 'Take your time reading the story each bookshop holds.',
  storyMore: 'Visit this bookshop',
  aboutTitle: 'About',
  tagsTitle: 'Themes',
  addressTitle: 'Address',
  addressEmpty: 'No address yet.',
  addressNote: 'Written in Korean so you can use it in map apps or show it to a taxi driver.',
  instagramLink: 'See photos on Instagram',
  photoCredit: 'Photo:',
  noPhoto: 'no photo',
  notFound: "Couldn't find this bookshop.",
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
  tabHome: 'ホーム',
  tabRegion: '地域',
  tabTheme: 'テーマ',
  tabStory: 'ストーリー',
  greeting: 'どの本屋まで歩いてみましょうか？',
  intro: 'オルムの間、石垣の向こうで、小さな本屋があなたを待っています。',
  searchHint: '本屋の名前や町で検索',
  themeTitle: 'テーマで探す',
  resultCount: _jaResultCount,
  searchEmpty: '見つかりませんでした。別の言葉やテーマで探してみてください。',
  bookstoresLoading: '本屋を読み込み中…',
  bookstoresFailed: '本屋を読み込めませんでした。',
  bookstoresEmpty: 'まだ表示できる本屋がありません。',
  regionLead: '済州市と西帰浦市、町ごとに本屋を集めました。',
  regionCount: _jaRegionCount,
  townUnknown: '町は未定',
  themeLead: 'どんな本屋が好きですか？テーマを選んでみてください。',
  themeCount: _jaThemeCount,
  themeMore: 'すべて見る',
  storyLead: '本屋それぞれの物語を、ゆっくり読んでみてください。',
  storyMore: 'この本屋を見に行く',
  aboutTitle: '紹介',
  tagsTitle: 'テーマ',
  addressTitle: '住所',
  addressEmpty: '住所はまだありません。',
  addressNote: '地図アプリやタクシーで使えるよう、韓国語のまま載せています。',
  instagramLink: 'Instagramで写真を見る',
  photoCredit: '写真:',
  noPhoto: '写真なし',
  notFound: '本屋が見つかりません。',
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
  tabHome: '首页',
  tabRegion: '地区',
  tabTheme: '主题',
  tabStory: '故事',
  greeting: '要走去哪家书店呢？',
  intro: '在小火山之间、石墙那边，小小的书店正在等你。',
  searchHint: '按书店名或街区搜索',
  themeTitle: '按主题查找',
  resultCount: _zhResultCount,
  searchEmpty: '没有找到。换个词或主题试试。',
  bookstoresLoading: '正在加载书店…',
  bookstoresFailed: '无法加载书店。',
  bookstoresEmpty: '暂时没有可显示的书店。',
  regionLead: '按济州市和西归浦市的街区整理了书店。',
  regionCount: _zhRegionCount,
  townUnknown: '街区未定',
  themeLead: '你喜欢什么样的书店？选一个主题看看吧。',
  themeCount: _zhThemeCount,
  themeMore: '查看全部',
  storyLead: '慢慢读一读每家书店的故事吧。',
  storyMore: '去看看这家书店',
  aboutTitle: '介绍',
  tagsTitle: '主题',
  addressTitle: '地址',
  addressEmpty: '暂无地址信息。',
  addressNote: '地址保留韩文，方便在地图应用中搜索或给出租车司机看。',
  instagramLink: '在 Instagram 上看照片',
  photoCredit: '照片:',
  noPhoto: '无照片',
  notFound: '找不到这家书店。',
);
