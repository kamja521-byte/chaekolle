// 매거진 화면의 계산. 화면 없이 테스트할 수 있게 순수 함수로 뺐습니다. (웹의 lib/magazine.ts 와 같은 규칙)
import 'models/spot.dart';

/// 테마 하나의 "선반" 한 줄.
class ThemeShelf {
  const ThemeShelf({required this.theme, required this.spots});
  final String theme;
  final List<Spot> spots;
}

bool _hasPhoto(Spot s) => s.imageUrl != null && s.imageUrl!.isNotEmpty;

/// 맨 위 큰 사진(표지)에 쓸 곳. 사진이 있는 곳을 먼저 고르고, 하나도 없으면 첫 곳, 목록이 비면 null.
Spot? pickCover(List<Spot> spots) {
  for (final s in spots) {
    if (_hasPhoto(s)) return s;
  }
  return spots.isEmpty ? null : spots.first;
}

/// 테마마다 선반 한 줄을 만듭니다. 표지로 쓴 곳([coverId])은 빼서 같은 사진이 두 번 나오지 않게 하고,
/// 사진이 있는 곳을 앞에 둡니다(잡지는 사진이 먼저 눈에 들어와야 하니까요). 곳이 없는 테마는 줄을 만들지 않습니다.
List<ThemeShelf> shelvesByTheme(List<Spot> spots, List<String> themes, int perShelf, {int? coverId}) {
  final shelves = <ThemeShelf>[];
  for (final theme in themes) {
    final inTheme = spots.where((s) => s.id != coverId && s.themeTags.contains(theme));
    // Dart 의 sort 는 같은 값끼리 순서를 지킨다는 보장이 없어서, 사진 있는 곳 · 없는 곳을 따로 모아 잇습니다.
    final withPhotoFirst = [...inTheme.where(_hasPhoto), ...inTheme.where((s) => !_hasPhoto(s))];
    if (withPhotoFirst.isNotEmpty) {
      shelves.add(ThemeShelf(theme: theme, spots: withPhotoFirst.take(perShelf).toList()));
    }
  }
  return shelves;
}
