import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:jeju_hanbakwi/app.dart';
import 'package:jeju_hanbakwi/models/cursor_page.dart';
import 'package:jeju_hanbakwi/models/itinerary.dart';
import 'package:jeju_hanbakwi/models/spot.dart';
import 'package:jeju_hanbakwi/models/trip.dart';

import 'support.dart';

/// 저장한 일정을 한 목록에 들고 있는 가짜 서버.
/// 웹과 앱은 같은 서버(`/me/trips`)를 부르므로, 이 목록에 먼저 들어 있는 일정은 "웹에서 저장한 일정" 입니다.
class TripServerApi extends PlanApi {
  TripServerApi({List<Trip> savedFromWeb = const []}) : server = [...savedFromWeb];
  final List<Trip> server;
  final deleteCalls = <int>[];

  @override
  Future<Trip> saveTrip({required String title, required List<ItineraryDay> itinerary}) async {
    saveCalls.add(title);
    final trip = Trip(id: 100 + server.length, title: title, itinerary: itinerary, createdAt: '2026-12-07T01:00:00+00:00');
    server.insert(0, trip); // 서버는 최근에 저장한 순으로 돌려줍니다.
    return trip;
  }

  @override
  Future<CursorPage<Trip>> getTrips({int? cursor, int size = 20}) async =>
      CursorPage(items: List.of(server), nextCursor: null);

  @override
  Future<void> deleteTrip(int id) async {
    deleteCalls.add(id);
    server.removeWhere((t) => t.id == id);
  }

  // "내 여행"의 찜한 곳 탭도 함께 그려지므로 빈 목록을 줍니다.
  @override
  Future<CursorPage<Spot>> getFavorites({int? cursor, int size = 20}) async =>
      const CursorPage(items: [], nextCursor: null);
}

const webTrip = Trip(id: 1, title: '웹에서 저장한 여행', itinerary: [planDay], createdAt: '2026-12-06T03:00:00+00:00');

Future<void> pumpWith(WidgetTester tester, TripServerApi api, FakeAuth auth) async {
  tester.view.physicalSize = const Size(400, 900);
  tester.view.devicePixelRatio = 1;
  addTearDown(tester.view.reset);
  await tester.pumpWidget(JejuApp(api: api, auth: auth));
  await tester.pumpAndSettle();
}

Future<void> makePlan(WidgetTester tester) async {
  await tester.tap(find.text('AI 플래너').last);
  await tester.pumpAndSettle();
  await tester.enterText(find.byType(TextField), '바다 보고 싶어요');
  await tester.tap(find.text('일정 짜기'));
  await tester.pumpAndSettle();
}

Future<void> openSavedTrips(WidgetTester tester) async {
  await tester.tap(find.text('내 여행').last);
  await tester.pumpAndSettle();
  await tester.tap(find.text('저장한 일정'));
  await tester.pumpAndSettle();
}

void main() {
  testWidgets('로그인 전에 "내 여행에 저장"을 누르면 로그인 안내만 뜨고 서버에 저장하지 않는다', (tester) async {
    final api = TripServerApi();
    await pumpWith(tester, api, FakeAuth());
    await makePlan(tester);

    await tester.tap(find.text('내 여행에 저장'));
    await tester.pumpAndSettle();

    expect(find.text('로그인이 필요해요'), findsOneWidget);
    expect(api.saveCalls, isEmpty);
  });

  testWidgets('웹에서 저장한 일정이 앱의 "저장한 일정"에 보이고, 앱에서 저장한 일정이 그 위에 더해진다', (tester) async {
    final api = TripServerApi(savedFromWeb: [webTrip]);
    await pumpWith(tester, api, FakeAuth(loggedIn: true));

    await openSavedTrips(tester);
    expect(find.text('웹에서 저장한 여행'), findsOneWidget);

    await makePlan(tester);
    await tester.tap(find.text('내 여행에 저장'));
    await tester.pumpAndSettle();
    await tester.enterText(find.widgetWithText(TextField, '바다 보고 싶어요').last, '앱에서 저장한 여행');
    await tester.tap(find.widgetWithText(FilledButton, '저장'));
    await tester.pumpAndSettle();
    expect(api.saveCalls, ['앱에서 저장한 여행']);

    // 저장하면 "내 여행"이 서버에서 목록을 다시 불러옵니다.
    await openSavedTrips(tester);
    expect(find.text('앱에서 저장한 여행'), findsOneWidget);
    expect(find.text('웹에서 저장한 여행'), findsOneWidget);
  });

  testWidgets('삭제는 "일정을 삭제할까요?"에서 취소하면 그대로, 삭제를 누르면 서버에서 지우고 목록에서 빠진다', (tester) async {
    final api = TripServerApi(savedFromWeb: [webTrip]);
    await pumpWith(tester, api, FakeAuth(loggedIn: true));
    await openSavedTrips(tester);

    await tester.tap(find.byTooltip('삭제'));
    await tester.pumpAndSettle();
    expect(find.text('일정을 삭제할까요?'), findsOneWidget);
    await tester.tap(find.text('취소'));
    await tester.pumpAndSettle();
    expect(api.deleteCalls, isEmpty);
    expect(find.text('웹에서 저장한 여행'), findsOneWidget);

    await tester.tap(find.byTooltip('삭제'));
    await tester.pumpAndSettle();
    await tester.tap(find.widgetWithText(FilledButton, '삭제'));
    await tester.pumpAndSettle();
    expect(api.deleteCalls, [1]);
    expect(find.text('웹에서 저장한 여행'), findsNothing);
    expect(find.textContaining('저장한 일정이 없어요'), findsOneWidget);
  });
}
