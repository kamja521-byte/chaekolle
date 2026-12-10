// 책방 목록으로 하는 계산(찾기 · 지역 묶기 · 테마 모으기). 화면 없이 테스트하려고 따로 둡니다.
// 웹의 web/src/lib/explore.ts · region.ts · themes.ts 와 같은 규칙입니다.

import 'models/bookstore.dart';

/// 검색어(이름 · 한국어 이름 · 지역 · 한 줄 소개 · 주소)와 테마로 거릅니다. 둘 다 비면 모두.
/// 외국어 화면에서도 한국어 이름 · 주소로 찾을 수 있게 한국어 칸도 함께 봅니다.
List<Bookstore> filterBookstores(List<Bookstore> all, {String query = '', String? theme}) {
  final word = query.trim().toLowerCase();
  return [
    for (final b in all)
      if ((theme == null || b.themeTags.contains(theme)) &&
          (word.isEmpty ||
              [b.title, b.titleKo, b.area, b.areaKo, b.oneLiner, b.address].any((t) => t.toLowerCase().contains(word))))
        b,
  ];
}

/// 테마 칩 목록. 데이터에 실제로 있는 태그만, 처음 나온 차례로(눌러도 결과 없는 칩이 생기지 않게).
List<String> collectThemes(List<Bookstore> all) => [
      ...{for (final b in all) ...b.themeTags},
    ];

/// 주소 "제주특별자치도 제주시 구좌읍 송당리" 의 세 번째 낱말(구좌읍)을 동네로 봅니다.
/// 시내 도로명 주소("서귀포시 이중섭로 31 (서귀동)")는 괄호 안의 동을 씁니다. 모르면 "".
String townOf(String address) {
  final words = address.trim().split(RegExp(r'\s+'));
  final word = words.length > 2 ? words[2] : '';
  if (RegExp(r'(읍|면|동)$').hasMatch(word)) return word;
  return RegExp(r'\(([^()\s]+동)\)').firstMatch(address)?.group(1) ?? '';
}

class TownGroup {
  final String town; // "" 이면 동네를 모르는 곳
  final List<Bookstore> bookstores;
  const TownGroup(this.town, this.bookstores);
}

class RegionGroup {
  final String area;
  final List<TownGroup> towns;
  const RegionGroup(this.area, this.towns);
  int get count => towns.fold(0, (sum, t) => sum + t.bookstores.length);
}

/// 지역 → 동네로 묶습니다. 순서는 데이터에 처음 나온 차례(손으로 적은 순서는 데이터와 어긋나기 쉬워서).
/// 동네는 늘 한국어인 주소에서 뽑으므로, 보이는 이름만 labels.dart 의 townLabel 로 바꿉니다.
List<RegionGroup> groupByRegion(List<Bookstore> all) {
  final regions = <String, Map<String, List<Bookstore>>>{};
  for (final b in all) {
    regions.putIfAbsent(b.area, () => {}).putIfAbsent(townOf(b.address), () => []).add(b);
  }
  return [
    for (final region in regions.entries)
      RegionGroup(region.key, [for (final town in region.value.entries) TownGroup(town.key, town.value)]),
  ];
}

class ThemeSummary {
  final String theme; // 한국어 태그(거르는 열쇠)
  final List<Bookstore> bookstores;
  final List<String> areas;
  const ThemeSummary(this.theme, this.bookstores, this.areas);
}

/// 테마마다 책방들과 있는 지역. 차례는 테마 칩과 같게(collectThemes).
List<ThemeSummary> summarizeThemes(List<Bookstore> all) => [
      for (final theme in collectThemes(all))
        () {
          final matched = filterBookstores(all, theme: theme);
          return ThemeSummary(theme, matched, {for (final b in matched) b.area}.toList());
        }(),
    ];

/// 이야기 화면: 소개 글이 있는 책방만(읽을 이야기가 없으면 뺍니다).
List<Bookstore> withStories(List<Bookstore> all) => [for (final b in all) if (b.overview.trim().isNotEmpty) b];
