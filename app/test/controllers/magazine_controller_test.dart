import 'package:flutter_test/flutter_test.dart';
import 'package:jeju_hanbakwi/controllers/magazine_controller.dart';
import 'package:jeju_hanbakwi/models/spot.dart';

import '../support.dart';

void main() {
  // FakeApi 의 테마는 ['바다', '오름'], spotJson 의 theme_tags 는 ['오름', '바다'].
  final spots = [
    Spot.fromJson(spotJson(id: 1, title: '사진 없는 곳')),
    Spot.fromJson(spotJson(id: 2, title: '사진 있는 곳', imageUrl: 'https://example.com/a.jpg')),
    Spot.fromJson(spotJson(id: 3, title: '또 한 곳')),
  ];

  test('load: 표지는 사진 있는 곳, 선반은 테마마다 표지를 뺀 곳', () async {
    final api = FakeApi(spots: spots);
    final c = MagazineController(api: api);
    expect(c.loading, true);

    await c.load();

    expect(c.loading, false);
    expect(c.error, isNull);
    expect(c.cover?.id, 2);
    expect(c.shelves.map((s) => s.theme), ['바다', '오름']);
    expect(c.shelves.first.spots.map((s) => s.id), [1, 3]);
    // 서버가 한 번에 주는 최대치 50곳을 요청한다.
    expect(api.spotCalls.single, containsPair('size', 50));
  });

  test('관광지가 하나도 없으면 표지도 선반도 없다', () async {
    final c = MagazineController(api: FakeApi());
    await c.load();
    expect(c.cover, isNull);
    expect(c.shelves, isEmpty);
  });

  test('서버 오류면 error 에 안내 문구, 다시 부르면 회복한다', () async {
    final api = FakeApi(spots: spots, failSpots: true);
    final c = MagazineController(api: api);
    await c.load();
    expect(c.error, contains('서버에 연결할 수 없어요'));
    expect(c.loading, false);

    api.failSpots = false;
    await c.load();
    expect(c.error, isNull);
    expect(c.cover?.id, 2);
  });

  test('화면이 닫힌 뒤 응답이 와도 오류가 나지 않는다', () async {
    final c = MagazineController(api: FakeApi(spots: spots));
    final pending = c.load();
    c.dispose();
    await pending;
  });
}
