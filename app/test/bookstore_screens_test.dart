import 'package:chaekolle/app.dart';
import 'package:chaekolle/brand.dart';
import 'package:chaekolle/lang.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

import 'fake_server.dart';

final ko = AppText.of(AppLang.ko);
final en = AppText.of(AppLang.en);

void useTallWindow(WidgetTester tester) {
  tester.view.physicalSize = const Size(800, 3000);
  tester.view.devicePixelRatio = 1;
  addTearDown(tester.view.reset);
}

Future<FakeServer> startApp(WidgetTester tester, {AppLang lang = AppLang.ko, List<String>? opened, FakeServer? server}) async {
  useTallWindow(tester);
  final s = server ?? FakeServer();
  await tester.pumpWidget(ChaekolleApp(
    lang: lang,
    api: s.client(),
    openLink: (url) async {
      opened?.add(url);
      return true;
    },
  ));
  await tester.pumpAndSettle();
  return s;
}

Future<void> openTab(WidgetTester tester, String label) async {
  await tester.tap(find.descendant(of: find.byType(NavigationBar), matching: find.text(label)));
  await tester.pumpAndSettle();
}

void main() {
  testWidgets('홈: 아래쪽 탭 다섯 칸, 책방 목록, 검색과 테마로 거르기', (tester) async {
    await startApp(tester);
    for (final label in [ko.tabHome, ko.tabRegion, ko.tabTheme, ko.title, ko.tabStory]) {
      expect(find.descendant(of: find.byType(NavigationBar), matching: find.text(label)), findsOneWidget);
    }
    expect(find.text(ko.greeting), findsOneWidget);
    expect(find.text(ko.resultCount(3)), findsOneWidget);
    expect(find.text('소심한책방'), findsOneWidget);

    await tester.enterText(find.byType(TextField), '함덕');
    await tester.pumpAndSettle();
    expect(find.text(ko.resultCount(1)), findsOneWidget);
    expect(find.text('만춘서점'), findsOneWidget);
    expect(find.text('소심한책방'), findsNothing);

    await tester.enterText(find.byType(TextField), '없는말');
    await tester.pumpAndSettle();
    expect(find.text(ko.searchEmpty), findsOneWidget);

    await tester.enterText(find.byType(TextField), '');
    await tester.tap(find.text('#그림책'));
    await tester.pumpAndSettle();
    expect(find.text(ko.resultCount(1)), findsOneWidget);
    expect(find.text('그림책방'), findsOneWidget);
  });

  testWidgets('지역: 지역마다 동네별로 묶어 보여 준다', (tester) async {
    await startApp(tester);
    await openTab(tester, ko.tabRegion);
    expect(find.text(ko.regionLead), findsOneWidget);
    expect(find.text('구좌읍'), findsOneWidget);
    expect(find.text('조천읍'), findsOneWidget);
    expect(find.text('서귀동'), findsOneWidget);
    expect(find.text(ko.regionCount(2)), findsOneWidget); // 제주시 2곳
  });

  testWidgets('테마: "모두 보기"를 누르면 홈에서 그 테마만 보인다', (tester) async {
    await startApp(tester);
    await tester.enterText(find.byType(TextField), '소심'); // 검색어가 남아 있어도 비워짐
    await openTab(tester, ko.tabTheme);
    expect(find.text(ko.themeCount(2)), findsNWidgets(2)); // 독립서점 2곳, 북카페 2곳
    await tester.tap(find.text(ko.themeMore).at(1)); // 두 번째 카드: #그림책
    await tester.pumpAndSettle();
    expect(find.text(ko.greeting), findsOneWidget);
    expect(find.text(ko.resultCount(1)), findsOneWidget);
    expect(find.text('그림책방'), findsOneWidget);
    expect(tester.widget<TextField>(find.byType(TextField)).controller!.text, '');
  });

  testWidgets('이야기: 소개 글이 있는 책방만, 누르면 상세로 가서 지도 · 인스타그램을 연다', (tester) async {
    final opened = <String>[];
    await startApp(tester, opened: opened);
    await openTab(tester, ko.tabStory);
    expect(find.text('작은 마을 책방'), findsOneWidget);
    expect(find.text('그림책이 많은 곳'), findsNothing); // 소개 글 없음
    expect(find.text(ko.storyMore), findsNWidgets(2));

    await tester.tap(find.text(ko.storyMore).first);
    await tester.pumpAndSettle();
    expect(find.text(ko.aboutTitle), findsOneWidget);
    expect(find.text('제주특별자치도 제주시 구좌읍 종달동길 29-6'), findsOneWidget);
    expect(find.text(ko.koreanName), findsNothing); // 한국어 화면에서는 한국어 이름 줄 없음

    await tester.tap(find.text(ko.mapLink));
    await tester.tap(find.text(ko.instagramLink));
    await tester.pump();
    expect(opened, ['https://map.kakao.com/link/map/${Uri.encodeComponent('소심한책방')},33.49149,126.90311',
        'https://www.instagram.com/1/']);

    await tester.pageBack();
    await tester.pumpAndSettle();
    expect(find.text(ko.storyLead), findsOneWidget);
  });

  testWidgets('영어로 바꾸면 책방도 영어로 다시 받고, 상세에 한국어 이름 · 주소 안내를 보여 준다', (tester) async {
    final opened = <String>[];
    final server = await startApp(tester, opened: opened);
    server.bookstoresBody = sampleBookstoresEn;
    server.body = sampleCoursesEn;
    await tester.tap(find.text(AppLang.ko.label));
    await tester.pumpAndSettle();
    await tester.tap(find.text(AppLang.en.label).last);
    await tester.pumpAndSettle();

    expect(server.urlsOf('/bookstores').last, endsWith('?lang=en&size=50'));
    expect(find.text(en.greeting), findsOneWidget);
    expect(find.text(en.tabHome), findsOneWidget);
    expect(find.text('#Independent'), findsOneWidget); // 테마 칩 이름도 영어

    await tester.tap(find.text('Sosimhan Bookstore'));
    await tester.pumpAndSettle();
    expect(find.text('${en.koreanName}: 소심한책방'), findsOneWidget);
    expect(find.text(en.addressNote), findsOneWidget);
    await tester.tap(find.text(en.mapLink));
    await tester.pump();
    expect(opened.last, contains(Uri.encodeComponent('소심한책방')));
  });

  testWidgets('서버가 꺼져 있으면 책방 탭마다 오류와 다시 시도, 다시 시도로 회복', (tester) async {
    final server = FakeServer()..unreachable = true;
    await startApp(tester, server: server);
    expect(find.text(ko.bookstoresFailed), findsOneWidget);
    expect(find.text(ko.footerNote), findsOneWidget);
    server.unreachable = false;
    await tester.tap(find.text(ko.retry));
    await tester.pumpAndSettle();
    expect(find.text('소심한책방'), findsOneWidget);
  });

  testWidgets('책방이 하나도 없으면 결과 없음 안내', (tester) async {
    final server = FakeServer()..bookstoresBody = {'items': <Object>[], 'next_cursor': null, 'total': 0};
    await startApp(tester, server: server);
    expect(find.text(ko.bookstoresEmpty), findsOneWidget);
    await openTab(tester, ko.tabStory);
    expect(find.text(ko.bookstoresEmpty), findsOneWidget);
  });
}
