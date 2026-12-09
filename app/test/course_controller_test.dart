import 'dart:async';
import 'dart:convert';

import 'package:chaekolle/api/api_client.dart';
import 'package:chaekolle/controllers/course_controller.dart';
import 'package:chaekolle/lang.dart';
import 'package:http/http.dart' as http;
import 'package:http/testing.dart';
import 'package:flutter_test/flutter_test.dart';

import 'fake_server.dart';

void main() {
  test('불러오면 코스가 차고 오류가 없다', () async {
    final controller = CourseController(FakeServer().client());
    await controller.load();
    expect(controller.loading, isFalse);
    expect(controller.error, isNull);
    expect(controller.courses, hasLength(2));
  });

  test('실패하면 오류 문구가 남고, 다시 시도해서 성공하면 오류가 지워진다', () async {
    final server = FakeServer()..unreachable = true;
    final controller = CourseController(server.client());
    await controller.load();
    expect(controller.error, isNotNull);
    expect(controller.courses, isEmpty);

    server.unreachable = false;
    await controller.load();
    expect(controller.error, isNull);
    expect(controller.courses, hasLength(2));
  });

  test('불러오는 중에 또 부르면 서버를 한 번만 부른다', () async {
    final server = FakeServer();
    final controller = CourseController(server.client());
    await Future.wait([controller.load(), controller.load()]);
    expect(server.calls, 1);
  });

  test('화면을 떠난(dispose) 뒤에 응답이 와도 죽지 않는다', () async {
    final controller = CourseController(FakeServer().client());
    final pending = controller.load();
    controller.dispose();
    await pending;
  });

  test('처음 언어로 부르고, 언어를 바꾸면 그 언어로 다시 부른다', () async {
    final server = FakeServer();
    final controller = CourseController(server.client(), AppLang.zh);
    await controller.load();
    expect(server.urls.last, endsWith('?lang=zh'));
    await controller.setLang(AppLang.en);
    expect(controller.lang, AppLang.en);
    expect(server.urls.last, endsWith('?lang=en'));
    await controller.setLang(AppLang.en); // 같은 언어면 다시 부르지 않음
    expect(server.calls, 2);
  });

  test('언어를 바꾼 뒤 옛 언어의 응답이 늦게 와도 새 언어 결과를 덮어쓰지 않는다', () async {
    final slow = Completer<void>();
    final api = ApiClient(
      baseUrl: 'http://test',
      client: MockClient((request) async {
        final isKo = request.url.query.contains('lang=ko');
        if (isKo) await slow.future; // 한국어 응답만 늦게
        final title = isKo ? '소심한책방' : 'Sosimhan Bookstore';
        return http.Response.bytes(
            utf8.encode(jsonEncode([
              {'bookstore_id': 1, 'bookstore': {'id': 1, 'title': title}, 'sights': [], 'meals': []}
            ])),
            200);
      }),
    );
    final controller = CourseController(api);
    final first = controller.load();
    await controller.setLang(AppLang.en);
    slow.complete();
    await first;
    expect(controller.courses.single.bookstore.title, 'Sosimhan Bookstore');
    expect(controller.loading, isFalse);
  });
}
