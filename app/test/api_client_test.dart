import 'package:chaekolle/api/api_client.dart';
import 'package:chaekolle/lang.dart';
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

  test('한국어 이름이 따로 오면 titleKo · nameKo 에, 안 오면 이름을 그대로', () async {
    final server = FakeServer()..body = sampleCoursesEn;
    final en = await server.client().getCourses(lang: AppLang.en);
    expect(server.urls.single, 'http://test/courses?lang=en');
    expect(en.single.bookstore.title, 'Sosimhan Bookstore');
    expect(en.single.bookstore.titleKo, '소심한책방');
    expect(en.single.sights.single.nameKo, '종달리해변');

    final ko = await FakeServer().client().getCourses();
    expect(ko.first.bookstore.titleKo, '소심한책방');
    expect(ko.first.sights.first.nameKo, '종달리해변');
  });

  test('휴대폰 언어 코드로 언어를 고르고, 모르는 언어면 한국어', () {
    expect(AppLang.fromCode('ja'), AppLang.ja);
    expect(AppLang.fromCode('zh'), AppLang.zh);
    expect(AppLang.fromCode('fr'), AppLang.ko);
    expect(AppLang.fromCode(null), AppLang.ko);
  });
}
