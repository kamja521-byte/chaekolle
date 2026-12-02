import 'package:flutter_test/flutter_test.dart';
import 'package:jeju_hanbakwi/magazine.dart';
import 'package:jeju_hanbakwi/models/spot.dart';

import 'support.dart';

// 웹 lib/magazine.test.ts 와 같은 경우를 앱에서도 확인합니다.
Spot spot(int id, List<String> tags, [String? image]) =>
    Spot.fromJson({...spotJson(id: id, imageUrl: image), 'theme_tags': tags});

void main() {
  group('pickCover', () {
    test('사진이 있는 첫 곳을 고른다', () {
      expect(pickCover([spot(1, []), spot(2, [], 'a.jpg'), spot(3, [], 'b.jpg')])?.id, 2);
    });

    test('사진이 하나도 없으면 첫 곳, 비면 null', () {
      expect(pickCover([spot(1, []), spot(2, [])])?.id, 1);
      expect(pickCover([]), isNull);
    });
  });

  group('shelvesByTheme', () {
    final spots = [
      spot(1, ['바다']),
      spot(2, ['바다', '오름'], 'x.jpg'),
      spot(3, ['바다'], 'y.jpg'),
      spot(4, ['숲']),
    ];

    test('테마 순서대로, 사진 있는 곳을 앞에, 개수는 perShelf 까지', () {
      final shelves = shelvesByTheme(spots, ['오름', '바다'], 2);
      expect(shelves.map((s) => s.theme), ['오름', '바다']);
      expect(shelves[1].spots.map((s) => s.id), [2, 3]);
    });

    test('표지로 쓴 곳은 빼고, 곳이 없는 테마는 줄을 만들지 않는다', () {
      expect(shelvesByTheme(spots, ['오름', '카페'], 5, coverId: 2), isEmpty);
    });

    test('사진 없는 곳끼리는 원래 순서를 지킨다', () {
      final shelves = shelvesByTheme(
        [
          spot(5, ['숲']),
          spot(6, ['숲']),
          spot(7, ['숲'], 'z.jpg'),
        ],
        ['숲'],
        3,
      );
      expect(shelves.single.spots.map((s) => s.id), [7, 5, 6]);
    });
  });
}
