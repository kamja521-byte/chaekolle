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
/// /bookstores 로 시작하는 주소에는 [bookstoresBody], 그 밖(/courses)에는 [body] 를 돌려줍니다.
class FakeServer {
  int calls = 0;
  final urls = <String>[]; // 불린 주소(언어 값이 맞게 가는지 보려고)
  int status = 200;
  Object? body = sampleCourses;
  Object? bookstoresBody = sampleBookstores;
  bool unreachable = false;

  /// 그 주소로 불린 것만(코스 · 책방을 함께 부르는 화면에서 한쪽만 보려고).
  List<String> urlsOf(String path) => [for (final u in urls) if (Uri.parse(u).path == path) u];

  ApiClient client() => ApiClient(
        baseUrl: 'http://test',
        client: MockClient((request) async {
          calls++;
          urls.add(request.url.toString());
          if (unreachable) throw http.ClientException('연결 안 됨');
          final answer = request.url.path.startsWith('/bookstores') ? bookstoresBody : body;
          return http.Response.bytes(utf8.encode(jsonEncode(answer)), status,
              headers: {'content-type': 'application/json'});
        }),
      );
}

/// 서버가 lang=en 일 때 주는 모양(한국어 이름이 title_ko · name_ko 로 함께 옴).
final sampleCoursesEn = [
  {
    'bookstore_id': 1,
    'bookstore': {'id': 1, 'title': 'Sosimhan Bookstore', 'title_ko': '소심한책방', 'area': 'Jeju City',
      'one_liner': 'Neighborhood bookshop', 'lat': 33.49149, 'lng': 126.90311},
    'sights': [
      {'kind': '구경', 'name': 'Jongdal-ri Beach', 'name_ko': '종달리해변', 'note': 'Village shore', 'source_url': null},
    ],
    'meals': <Object>[],
  },
];

/// docs/api.md 의 GET /bookstores 응답 모양. 사진 주소는 비워 둡니다(테스트에서는 그림을 내려받지 못해서).
Map<String, dynamic> bookstoreJson(int id, String title, String area, String address, List<String> tags,
        {String oneLiner = '', String overview = '', String? titleKo, String? areaKo, double? lat, double? lng}) =>
    {
      'id': id, 'title': title, 'title_ko': ?titleKo, 'category': '독립서점', 'area': area,
      'area_ko': ?areaKo, 'address': address, 'lat': lat, 'lng': lng, 'image_url': null,
      'image_credit': null, 'image_source_url': null, 'overview': overview, 'one_liner': oneLiner,
      'theme_tags': tags, 'indoor': true, 'instagram_url': 'https://www.instagram.com/$id/',
    };

final sampleBookstores = {
  'items': [
    bookstoreJson(1, '소심한책방', '제주시', '제주특별자치도 제주시 구좌읍 종달동길 29-6', ['독립서점'],
        oneLiner: '종달리의 동네 책방', overview: '작은 마을 책방', lat: 33.49149, lng: 126.90311),
    bookstoreJson(4, '그림책방', '서귀포시', '제주특별자치도 서귀포시 이중섭로 31 (서귀동)', ['그림책', '북카페'],
        oneLiner: '그림책이 많은 곳'),
    bookstoreJson(5, '만춘서점', '제주시', '제주특별자치도 제주시 조천읍 함덕로 9', ['독립서점', '북카페'],
        oneLiner: '함덕의 하얀 책방', overview: '바다 앞 책방'),
  ],
  'next_cursor': null,
  'total': 3,
};

final sampleBookstoresEn = {
  'items': [
    bookstoreJson(1, 'Sosimhan Bookstore', 'Jeju City', '제주특별자치도 제주시 구좌읍 종달동길 29-6', ['독립서점'],
        titleKo: '소심한책방', areaKo: '제주시', oneLiner: 'Neighborhood bookshop', overview: 'A small village bookshop',
        lat: 33.49149, lng: 126.90311),
  ],
  'next_cursor': null,
  'total': 1,
};
