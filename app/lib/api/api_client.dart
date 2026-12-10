// 서버와 통하는 유일한 문: 화면과 컨트롤러는 http 를 직접 부르지 않고 여기 메서드만 씁니다.
// 새 서버 주소를 쓰려면 docs/api.md 를 먼저 고치고 이 파일에 메서드를 하나 더하세요.

import 'dart:convert';

import 'package:http/http.dart' as http;

import '../config.dart';
import '../lang.dart';
import '../models/bookstore.dart';
import '../models/course.dart';

/// 서버가 돌려준 오류(또는 서버에 닿지 못한 상황)를 한국어 메시지로 담습니다.
class ApiException implements Exception {
  final String message;
  final int? statusCode; // 서버에 닿지 못했으면 null

  const ApiException(this.message, {this.statusCode});

  @override
  String toString() => message;
}

/// 책올레 서버(FastAPI)와 통하는 문. [client] 를 밖에서 넣을 수 있어 테스트에서 가짜 서버를 꽂습니다.
class ApiClient {
  final http.Client _client;
  final String baseUrl;

  ApiClient({http.Client? client, String? baseUrl})
      : _client = client ?? http.Client(),
        baseUrl = baseUrl ?? Config.apiUrl;

  /// GET /courses?lang= — 책방마다 하루 코스(근처 구경할 곳 · 점심 식당).
  /// lang 이 ko 가 아니면 서버가 미리 적어 둔 번역으로 이름 · 설명을 돌려줍니다(docs/api.md).
  Future<List<BookstoreCourse>> getCourses({AppLang lang = AppLang.ko}) async {
    final body = await _get('/courses?lang=${lang.code}') as List<dynamic>;
    return body.map((e) => BookstoreCourse.fromJson(e as Map<String, dynamic>)).toList();
  }

  /// GET /bookstores?lang=&size=50 — 책방 목록(숨긴 곳 빼고). 지금은 10곳이라 한 번(최대 50곳)에 받습니다.
  /// 50곳을 넘게 되면 next_cursor 로 이어 받도록 고쳐야 합니다(docs/api.md "목록을 나눠 받기").
  Future<List<Bookstore>> getBookstores({AppLang lang = AppLang.ko}) async {
    final body = await _get('/bookstores?lang=${lang.code}&size=50') as Map<String, dynamic>;
    return (body['items'] as List<dynamic>).map((e) => Bookstore.fromJson(e as Map<String, dynamic>)).toList();
  }

  Future<Object?> _get(String path) async {
    final http.Response response;
    try {
      response = await _client.get(Uri.parse('$baseUrl$path')).timeout(const Duration(seconds: 15));
    } catch (_) {
      // 서버가 꺼져 있거나, 주소가 틀리거나, 너무 오래 걸리면 여기로 옵니다.
      throw const ApiException('서버에 연결할 수 없어요. 인터넷이나 서버 주소를 확인해 주세요.');
    }
    if (response.statusCode >= 400) {
      throw ApiException(_detailOf(response), statusCode: response.statusCode);
    }
    try {
      return jsonDecode(utf8.decode(response.bodyBytes));
    } catch (_) {
      throw const ApiException('서버 응답을 읽지 못했어요.');
    }
  }

  // 서버가 {"detail": "..."} 로 이유를 보내면 그것을, 아니면 상태 코드에 맞는 문구를 씁니다.
  String _detailOf(http.Response response) {
    try {
      final detail = (jsonDecode(utf8.decode(response.bodyBytes)) as Map<String, dynamic>)['detail'];
      if (detail is String && detail.isNotEmpty) return detail;
    } catch (_) {}
    if (response.statusCode == 404) return '찾을 수 없어요.';
    return '서버에서 오류가 났어요. (${response.statusCode})';
  }
}
