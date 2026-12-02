import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:jeju_hanbakwi/app.dart';
import 'package:jeju_hanbakwi/auth/auth_service.dart';
import 'package:jeju_hanbakwi/models/spot.dart';
import 'package:jeju_hanbakwi/screens/magazine_screen.dart';

import 'support.dart';

/// 폰 화면으로 앱을 띄우고, 홈의 "제주 매거진 펼쳐 보기" 를 눌러 매거진으로 들어갑니다.
Future<void> openMagazine(WidgetTester tester, FakeApi api) async {
  tester.view.physicalSize = const Size(400, 900);
  tester.view.devicePixelRatio = 1;
  addTearDown(tester.view.reset);
  await tester.pumpWidget(JejuApp(api: api, auth: AuthService.disabled()));
  await tester.pumpAndSettle();
  await tester.scrollUntilVisible(find.text('제주 매거진 펼쳐 보기'), 200, scrollable: find.byType(Scrollable).first);
  await tester.tap(find.text('제주 매거진 펼쳐 보기'));
  await tester.pumpAndSettle();
}

Finder inMagazine(Finder matching) => find.descendant(of: find.byType(MagazineScreen), matching: matching);

void main() {
  final spots = [for (var i = 1; i <= 3; i++) Spot.fromJson(spotJson(id: i, title: '관광지 $i'))];

  testWidgets('매거진: 홈에서 들어가면 표지와 테마 선반(01 바다, 02 오름)이 보인다', (tester) async {
    await openMagazine(tester, FakeApi(spots: spots));

    expect(find.byType(MagazineScreen), findsOneWidget);
    expect(inMagazine(find.text('Jeju Magazine · 이번 호 표지')), findsOneWidget);
    // 사진이 하나도 없으면 첫 곳이 표지.
    expect(inMagazine(find.text('관광지 1')), findsOneWidget);
    expect(inMagazine(find.text('이곳 자세히 보기')), findsOneWidget);

    await tester.scrollUntilVisible(
      inMagazine(find.text('모두 보기')).first,
      200,
      scrollable: inMagazine(find.byType(Scrollable)).first,
    );
    expect(inMagazine(find.textContaining('바다')), findsWidgets);
    expect(inMagazine(find.text('테마로 넘겨 보는 제주')), findsOneWidget);
  });

  testWidgets('매거진: "모두 보기"를 누르면 매거진을 닫고 탐색 탭에서 그 테마로 검색', (tester) async {
    final api = FakeApi(spots: spots);
    await openMagazine(tester, api);

    final seeAll = inMagazine(find.text('모두 보기')).first;
    await tester.scrollUntilVisible(seeAll, 200, scrollable: inMagazine(find.byType(Scrollable)).first);
    await tester.tap(seeAll);
    await tester.pumpAndSettle();

    expect(find.byType(MagazineScreen), findsNothing);
    expect(api.spotCalls.last, containsPair('theme', '바다'));
    expect(find.text('총 3곳'), findsOneWidget);
  });

  testWidgets('매거진: 관광지가 없으면 안내 문구', (tester) async {
    await openMagazine(tester, FakeApi());
    expect(inMagazine(find.text('아직 소개할 곳이 없어요')), findsOneWidget);
  });

  testWidgets('매거진: 서버 오류면 안내와 다시 시도, 누르면 다시 불러온다', (tester) async {
    final api = FakeApi(spots: spots);
    await openMagazine(tester, api);
    // 홈은 정상으로 띄운 뒤, 매거진을 다시 불러올 때만 실패하게 합니다.
    api.failSpots = true;
    await tester.pageBack();
    await tester.pumpAndSettle();
    await tester.tap(find.text('제주 매거진 펼쳐 보기'));
    await tester.pumpAndSettle();
    expect(inMagazine(find.text('다시 시도')), findsOneWidget);

    api.failSpots = false;
    await tester.tap(inMagazine(find.text('다시 시도')));
    await tester.pumpAndSettle();
    expect(inMagazine(find.text('이곳 자세히 보기')), findsOneWidget);
  });
}
