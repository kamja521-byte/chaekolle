import 'package:flutter/foundation.dart';

import '../api/api_client.dart';
import '../bookstores.dart';
import '../lang.dart';
import '../models/bookstore.dart';

/// 책방 화면들(홈 · 지역 · 테마 · 이야기 · 상세)이 함께 쓰는 상태: 언어 · 불러오는 중 · 오류 · 책방 목록,
/// 그리고 홈의 검색어 · 고른 테마. 책방이 10곳뿐이라 한 번 받아 두고 화면마다 다르게 묶어 보여 줍니다.
class BookstoreController extends ChangeNotifier {
  final ApiClient _api;

  BookstoreController(this._api, [this._lang = AppLang.ko]);

  AppLang _lang;
  List<Bookstore>? _bookstores;
  String? _error;
  bool _loading = false;
  bool _disposed = false;
  int _request = 0; // 언어를 바꾼 뒤 늦게 온 옛 언어 응답을 버리려고(CourseController 와 같음)
  String _query = '';
  String? _theme;

  AppLang get lang => _lang;
  List<Bookstore> get bookstores => _bookstores ?? const [];
  String? get error => _error;
  bool get loading => _loading;
  String get query => _query;
  String? get theme => _theme;

  /// 홈에 보일 책방: 검색어와 고른 테마로 거른 것.
  List<Bookstore> get visible => filterBookstores(bookstores, query: _query, theme: _theme);

  Bookstore? byId(int id) {
    for (final b in bookstores) {
      if (b.id == id) return b;
    }
    return null;
  }

  Future<void> load() async {
    if (_loading) return;
    await _fetch();
  }

  Future<void> setLang(AppLang lang) async {
    if (lang == _lang) return;
    _lang = lang;
    _bookstores = null;
    await _fetch();
  }

  void search(String query) {
    _query = query;
    _notify();
  }

  /// 같은 테마를 다시 누르면 풉니다.
  void toggleTheme(String? theme) {
    _theme = theme == _theme ? null : theme;
    _notify();
  }

  /// 테마 화면의 "모두 보기": 검색어를 비우고 그 테마만.
  void showTheme(String theme) {
    _query = '';
    _theme = theme;
    _notify();
  }

  Future<void> _fetch() async {
    final request = ++_request;
    _loading = true;
    _error = null;
    _notify();
    try {
      final found = await _api.getBookstores(lang: _lang);
      if (request == _request) _bookstores = found;
    } on ApiException catch (e) {
      if (request == _request) _error = e.message;
    } catch (_) {
      if (request == _request) _error = '알 수 없는 오류가 났어요. 잠시 뒤 다시 시도해 주세요.';
    } finally {
      if (request == _request) {
        _loading = false;
        _notify();
      }
    }
  }

  void _notify() {
    if (!_disposed) notifyListeners();
  }

  @override
  void dispose() {
    _disposed = true;
    super.dispose();
  }
}
