import 'package:chaekolle/controllers/course_controller.dart';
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
}
