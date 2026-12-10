import 'package:chaekolle/app.dart';
import 'package:chaekolle/brand.dart';
import 'package:chaekolle/lang.dart';
import 'package:flutter/widgets.dart';
import 'package:flutter_test/flutter_test.dart';

import 'fake_server.dart';

/// 목록은 화면에 보이는 카드만 그려서, 두 카드가 모두 보이게 테스트 창을 세로로 길게 합니다.
void useTallWindow(WidgetTester tester) {
  tester.view.physicalSize = const Size(800, 3000);
  tester.view.devicePixelRatio = 1;
  addTearDown(tester.view.reset);
}

final ko = AppText.of(AppLang.ko);

/// 앱은 홈 탭에서 시작하므로 아래쪽 탭의 "코스"를 누릅니다.
Future<void> openCourseTab(WidgetTester tester, AppText text) async {
  await tester.pumpAndSettle();
  await tester.tap(find.text(text.title).last);
  await tester.pumpAndSettle();
}
final en = AppText.of(AppLang.en);

void main() {
  testWidgets('코스를 불러오면 책방마다 오전 · 점심 · 오후 칸과 근거 글 링크가 보인다', (tester) async {
    useTallWindow(tester);
    final opened = <String>[];
    await tester.pumpWidget(ChaekolleApp(
      lang: AppLang.ko,
      api: FakeServer().client(),
      openLink: (url) async {
        opened.add(url);
        return true;
      },
    ));
    await openCourseTab(tester, ko);

    expect(find.text(ko.name('소심한책방')), findsOneWidget);
    expect(find.text(ko.sights), findsNWidgets(2));
    expect(find.text(ko.noPlaces), findsOneWidget); // 라바북스는 구경할 곳이 아직 없음
    expect(find.text(ko.source), findsNWidgets(2)); // 근거 글이 있는 곳만 링크

    await tester.tap(find.text(ko.source).first);
    await tester.pump();
    expect(opened, ['https://example.com/a']);

    // 지도 버튼: 위치가 있는 책방은 카카오맵 핀, 없는 책방은 네이버 검색
    expect(find.text(ko.mapLink), findsNWidgets(2));
    expect(find.text(ko.footerNote), findsWidgets);
    await tester.tap(find.text(ko.mapLink).first);
    await tester.tap(find.text(ko.mapLink).last);
    await tester.pump();
    expect(opened[1], startsWith('https://map.kakao.com/link/map/'));
    expect(opened[2], startsWith('https://map.naver.com/p/search/'));
  });

  testWidgets('서버가 꺼져 있으면 오류 안내와 다시 시도가 보이고, 다시 시도로 불러온다', (tester) async {
    final server = FakeServer()..unreachable = true;
    await tester.pumpWidget(ChaekolleApp(lang: AppLang.ko, api: server.client(), openLink: (_) async => true));
    await openCourseTab(tester, ko);

    expect(find.text(ko.loadFailed), findsOneWidget);
    expect(find.text(ko.name('소심한책방')), findsNothing);

    server.unreachable = false;
    await tester.tap(find.text(ko.retry));
    await tester.pumpAndSettle();
    expect(find.text(ko.name('소심한책방')), findsOneWidget);
  });

  testWidgets('코스가 하나도 없으면 결과 없음 안내', (tester) async {
    final server = FakeServer()..body = <Object>[];
    await tester.pumpWidget(ChaekolleApp(lang: AppLang.ko, api: server.client(), openLink: (_) async => true));
    await openCourseTab(tester, ko);
    expect(find.text(ko.empty), findsOneWidget);
  });

  testWidgets('링크를 열지 못하면 알림이 뜬다', (tester) async {
    await tester.pumpWidget(ChaekolleApp(lang: AppLang.ko, api: FakeServer().client(), openLink: (_) async => false));
    await openCourseTab(tester, ko);
    await tester.tap(find.text(ko.source).first);
    await tester.pump();
    expect(find.text(ko.linkFailed), findsOneWidget);
  });

  testWidgets('언어 버튼으로 영어를 고르면 영어로 다시 불러오고, 한국어 이름을 함께 보여 준다', (tester) async {
    useTallWindow(tester);
    final server = FakeServer();
    final opened = <String>[];
    await tester.pumpWidget(ChaekolleApp(
      lang: AppLang.ko,
      api: server.client(),
      openLink: (url) async {
        opened.add(url);
        return true;
      },
    ));
    await openCourseTab(tester, ko);
    expect(server.urlsOf('/courses').last, endsWith('/courses?lang=ko'));

    server.body = sampleCoursesEn;
    server.bookstoresBody = sampleBookstoresEn;
    await tester.tap(find.text(AppLang.ko.label));
    await tester.pumpAndSettle();
    await tester.tap(find.text(AppLang.en.label).last);
    await tester.pumpAndSettle();

    expect(server.urlsOf('/courses').last, endsWith('/courses?lang=en'));
    expect(server.urlsOf('/bookstores').last, endsWith('/bookstores?lang=en&size=50')); // 책방 탭들도 함께
    expect(find.text(en.appName), findsOneWidget);
    expect(find.text(en.title), findsNWidgets(2)); // 코스 제목과 아래쪽 탭 이름
    expect(find.text(en.name('Sosimhan Bookstore')), findsOneWidget);
    expect(find.text('${en.koreanName}: 소심한책방'), findsOneWidget);
    expect(find.textContaining('(종달리해변)', findRichText: true), findsOneWidget);
    expect(find.text(en.footerNote), findsWidgets);
    expect(find.text(ko.title), findsNothing); // 한국어 글이 남아 섞이지 않음

    // 지도는 한국 지도 서비스라 한국어 이름으로 엽니다.
    await tester.tap(find.text(en.mapLink));
    await tester.pump();
    expect(opened.last, contains(Uri.encodeComponent('소심한책방')));
  });

  testWidgets('외국어 화면에서 서버가 꺼져 있으면 한국어 자세한 글 없이 안내만', (tester) async {
    final server = FakeServer()..unreachable = true;
    await tester.pumpWidget(ChaekolleApp(lang: AppLang.ja, api: server.client(), openLink: (_) async => true));
    final ja = AppText.of(AppLang.ja);
    await openCourseTab(tester, ja);
    expect(find.text(ja.loadFailed), findsOneWidget);
    expect(find.text(ja.retry), findsOneWidget);
    expect(find.textContaining('서버'), findsNothing);
  });
}
