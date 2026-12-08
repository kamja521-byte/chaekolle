import 'package:flutter/foundation.dart';

import '../api/api_client.dart';
import '../models/course.dart';

/// 코스 화면의 상태: 불러오는 중 · 오류 · 결과. 화면은 이 값만 보고 그립니다.
/// 서버 호출은 [ApiClient] 에 맡겨서, 테스트에서 가짜 서버를 넣어 화면 없이 확인할 수 있습니다.
class CourseController extends ChangeNotifier {
  final ApiClient _api;

  CourseController(this._api);

  List<BookstoreCourse>? _courses;
  String? _error;
  bool _loading = false;
  bool _disposed = false;

  List<BookstoreCourse> get courses => _courses ?? const [];
  String? get error => _error;
  bool get loading => _loading;

  /// 처음 불러오기와 "다시 시도"가 같은 함수를 씁니다. 이미 불러오는 중이면 겹쳐 부르지 않습니다.
  Future<void> load() async {
    if (_loading) return;
    _loading = true;
    _error = null;
    _notify();
    try {
      _courses = await _api.getCourses();
    } on ApiException catch (e) {
      _error = e.message;
    } catch (_) {
      _error = '알 수 없는 오류가 났어요. 잠시 뒤 다시 시도해 주세요.';
    } finally {
      _loading = false;
      _notify();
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
