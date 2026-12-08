import 'package:chaekolle/app.dart';
import 'package:chaekolle/brand.dart';
import 'package:flutter/widgets.dart';
import 'package:flutter_test/flutter_test.dart';

import 'fake_server.dart';

/// 목록은 화면에 보이는 카드만 그려서, 두 카드가 모두 보이게 테스트 창을 세로로 길게 합니다.
void useTallWindow(WidgetTester tester) {
  tester.view.physicalSize = const Size(800, 3000);
  tester.view.devicePixelRatio = 1;
  addTearDown(tester.view.reset);
}

void main() {
  testWidgets('코스를 불러오면 책방마다 오전 · 점심 · 오후 칸과 근거 글 링크가 보인다', (tester) async {
    useTallWindow(tester);
    final opened = <String>[];
    await tester.pumpWidget(ChaekolleApp(
      api: FakeServer().client(),
      openLink: (url) async {
        opened.add(url);
        return true;
      },
    ));
    await tester.pumpAndSettle();

    expect(find.text(CourseText.name('소심한책방')), findsOneWidget);
    expect(find.text(CourseText.sights), findsNWidgets(2));
    expect(find.text(CourseText.noPlaces), findsOneWidget); // 라바북스는 구경할 곳이 아직 없음
    expect(find.text(CourseText.source), findsNWidgets(2)); // 근거 글이 있는 곳만 링크

    await tester.tap(find.text(CourseText.source).first);
    await tester.pump();
    expect(opened, ['https://example.com/a']);

    // 지도 버튼: 위치가 있는 책방은 카카오맵 핀, 없는 책방은 네이버 검색
    expect(find.text(CourseText.mapLink), findsNWidgets(2));
    expect(find.text(Brand.footerNote), findsOneWidget);
    await tester.tap(find.text(CourseText.mapLink).first);
    await tester.tap(find.text(CourseText.mapLink).last);
    await tester.pump();
    expect(opened[1], startsWith('https://map.kakao.com/link/map/'));
    expect(opened[2], startsWith('https://map.naver.com/p/search/'));
  });

  testWidgets('서버가 꺼져 있으면 오류 안내와 다시 시도가 보이고, 다시 시도로 불러온다', (tester) async {
    final server = FakeServer()..unreachable = true;
    await tester.pumpWidget(ChaekolleApp(api: server.client(), openLink: (_) async => true));
    await tester.pumpAndSettle();

    expect(find.text(CourseText.loadFailed), findsOneWidget);
    expect(find.text(CourseText.name('소심한책방')), findsNothing);

    server.unreachable = false;
    await tester.tap(find.text(CourseText.retry));
    await tester.pumpAndSettle();
    expect(find.text(CourseText.name('소심한책방')), findsOneWidget);
  });

  testWidgets('코스가 하나도 없으면 결과 없음 안내', (tester) async {
    final server = FakeServer()..body = <Object>[];
    await tester.pumpWidget(ChaekolleApp(api: server.client(), openLink: (_) async => true));
    await tester.pumpAndSettle();
    expect(find.text(CourseText.empty), findsOneWidget);
  });

  testWidgets('링크를 열지 못하면 알림이 뜬다', (tester) async {
    await tester.pumpWidget(ChaekolleApp(api: FakeServer().client(), openLink: (_) async => false));
    await tester.pumpAndSettle();
    await tester.tap(find.text(CourseText.source).first);
    await tester.pump();
    expect(find.text(CourseText.linkFailed), findsOneWidget);
  });
}
