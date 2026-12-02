import 'package:flutter/foundation.dart';

import '../api/api_client.dart';
import '../magazine.dart';
import '../models/spot.dart';
import 'safe_notifier.dart';

/// 제주 매거진 화면의 상태: 테마 목록(/meta)과 관광지(/spots)를 함께 불러와 표지 · 테마 선반으로 나눕니다.
class MagazineController extends ChangeNotifier with SafeNotifier {
  MagazineController({required this.api});

  final ApiClient api;

  /// 한 줄에 몇 곳 — 폰에서 2칸 × 3줄이 딱 맞습니다(웹과 같은 수).
  static const perShelf = 6;

  bool loading = true;
  String? error;
  Spot? cover;
  List<ThemeShelf> shelves = [];

  Future<void> load() async {
    loading = true;
    error = null;
    notifyListeners();
    try {
      // 서버가 한 번에 주는 최대치(50)만 받습니다. 매거진은 "고른 몇 곳"을 보여 주는 화면이라 전부 필요하지 않습니다.
      // 차례로 부릅니다. 둘 다 작은 응답이라, 동시에 보내는 복잡함보다 읽기 쉬운 쪽을 골랐습니다.
      final meta = await api.getMeta();
      final page = await api.getSpots(size: 50);
      if (isDisposed) return;
      cover = pickCover(page.items);
      shelves = shelvesByTheme(page.items, meta.themes, perShelf, coverId: cover?.id);
    } on ApiException catch (e) {
      if (isDisposed) return;
      error = e.message;
    }
    loading = false;
    notifyListeners();
  }
}
