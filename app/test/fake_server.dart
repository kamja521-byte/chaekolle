import 'dart:convert';

import 'package:chaekolle/api/api_client.dart';
import 'package:http/http.dart' as http;
import 'package:http/testing.dart';

/// docs/api.md 의 GET /courses 응답 예시와 같은 모양의 가짜 자료.
final sampleCourses = [
  {
    'bookstore_id': 1,
    'bookstore': {'id': 1, 'title': '소심한책방', 'area': '제주시', 'one_liner': '구좌읍 종달리의 동네 책방', 'lat': 33.49149, 'lng': 126.90311},
    'sights': [
      {'kind': '구경', 'name': '종달리해변', 'note': '마을 바닷가', 'source_url': 'https://example.com/a'},
      {'kind': '구경', 'name': '성산일출봉', 'note': '분화구', 'source_url': null},
    ],
    'meals': [
      {'kind': '식사', 'name': '종달수다뜰', 'note': '한정식', 'source_url': 'https://example.com/b'},
    ],
  },
  {
    'bookstore_id': 2,
    'bookstore': {'id': 2, 'title': '라바북스', 'area': '서귀포시', 'one_liner': '위미리의 동네 책방', 'lat': null, 'lng': null},
    'sights': <Object>[],
    'meals': [
      {'kind': '식사', 'name': '무주향', 'note': '보말죽', 'source_url': null},
    ],
  },
];

/// 주소별로 정해 둔 응답을 돌려주는 가짜 서버. calls 로 몇 번 불렸는지 셉니다.
class FakeServer {
  int calls = 0;
  int status = 200;
  Object? body = sampleCourses;
  bool unreachable = false;

  ApiClient client() => ApiClient(
        baseUrl: 'http://test',
        client: MockClient((request) async {
          calls++;
          if (unreachable) throw http.ClientException('연결 안 됨');
          return http.Response.bytes(utf8.encode(jsonEncode(body)), status,
              headers: {'content-type': 'application/json'});
        }),
      );
}
