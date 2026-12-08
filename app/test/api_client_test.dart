import 'package:chaekolle/api/api_client.dart';
import 'package:flutter_test/flutter_test.dart';

import 'fake_server.dart';

void main() {
  test('/courses 응답을 책방 요약 · 구경 · 식사로 읽는다', () async {
    final courses = await FakeServer().client().getCourses();
    expect(courses.map((c) => c.bookstore.title), ['소심한책방', '라바북스']);
    expect(courses.first.sights.map((p) => p.name), ['종달리해변', '성산일출봉']);
    expect(courses.first.sights.last.sourceUrl, isNull);
    expect(courses.first.meals.single.sourceUrl, 'https://example.com/b');
    expect(courses.last.sights, isEmpty);
    expect(courses.first.bookstore.lat, 33.49149);
    expect(courses.last.bookstore.lat, isNull);
  });

  test('서버가 이유(detail)를 보내면 그 문구를 오류로 쓴다', () async {
    final server = FakeServer()
      ..status = 500
      ..body = {'detail': '잠시 문제가 생겼어요.'};
    await expectLater(
      server.client().getCourses(),
      throwsA(isA<ApiException>().having((e) => e.message, 'message', '잠시 문제가 생겼어요.').having((e) => e.statusCode, 'status', 500)),
    );
  });

  test('서버에 닿지 못하면 연결 안내 문구', () async {
    final server = FakeServer()..unreachable = true;
    await expectLater(server.client().getCourses(), throwsA(isA<ApiException>().having((e) => e.statusCode, 'status', isNull)));
  });
}
