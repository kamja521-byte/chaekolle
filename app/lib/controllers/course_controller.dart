import 'package:flutter/foundation.dart';

import '../api/api_client.dart';
import '../lang.dart';
import '../models/course.dart';

/// 코스 화면의 상태: 언어 · 불러오는 중 · 오류 · 결과. 화면은 이 값만 보고 그립니다.
/// 서버 호출은 [ApiClient] 에 맡겨서, 테스트에서 가짜 서버를 넣어 화면 없이 확인할 수 있습니다.
class CourseController extends ChangeNotifier {
  final ApiClient _api;

  /// 두 번째 값은 처음 언어(없으면 한국어).
  CourseController(this._api, [this._lang = AppLang.ko]);

  AppLang _lang;
  List<BookstoreCourse>? _courses;
  String? _error;
  bool _loading = false;
  bool _disposed = false;
  // 몇 번째 요청인지. 언어를 바꿔 새로 부른 뒤에 옛 언어의 응답이 늦게 와도 덮어쓰지 않게 합니다.
  int _request = 0;

  AppLang get lang => _lang;
  List<BookstoreCourse> get courses => _courses ?? const [];
  String? get error => _error;
  bool get loading => _loading;

  /// 처음 불러오기와 "다시 시도"가 같은 함수를 씁니다. 이미 불러오는 중이면 겹쳐 부르지 않습니다.
  Future<void> load() async {
    if (_loading) return;
    await _fetch();
  }

  /// 언어를 바꾸면 그 언어로 다시 불러옵니다. 옛 언어의 글은 바로 지워 섞여 보이지 않게 합니다.
  Future<void> setLang(AppLang lang) async {
    if (lang == _lang) return;
    _lang = lang;
    _courses = null;
    await _fetch();
  }

  Future<void> _fetch() async {
    final request = ++_request;
    _loading = true;
    _error = null;
    _notify();
    try {
      final found = await _api.getCourses(lang: _lang);
      if (request == _request) _courses = found;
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

  // 화면을 떠난 뒤에 응답이 와도 죽지 않게 합니다.
  void _notify() {
    if (!_disposed) notifyListeners();
  }

  @override
  void dispose() {
    _disposed = true;
    super.dispose();
  }
}
