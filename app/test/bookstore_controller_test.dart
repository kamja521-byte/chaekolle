import 'dart:async';

import 'package:chaekolle/api/api_client.dart';
import 'package:chaekolle/controllers/bookstore_controller.dart';
import 'package:chaekolle/lang.dart';
import 'package:chaekolle/models/bookstore.dart';
import 'package:flutter_test/flutter_test.dart';

import 'fake_server.dart';

/// 응답을 손으로 늦게 돌려주는 서버(늦게 온 옛 언어 응답을 시험하려고).
class _SlowApi extends ApiClient {
  final waiting = <AppLang, Completer<List<Bookstore>>>{};
  _SlowApi() : super(baseUrl: 'http://test');

  @override
  Future<List<Bookstore>> getBookstores({AppLang lang = AppLang.ko}) =>
      (waiting[lang] = Completer<List<Bookstore>>()).future;
}

void main() {
  test('불러오면 목록이 차고, 검색 · 테마로 보이는 것이 줄고, 같은 테마를 다시 누르면 풀린다', () async {
    final c = BookstoreController(FakeServer().client());
    await c.load();
    expect(c.bookstores.length, 3);
    expect(c.error, isNull);

    c.search('함덕');
    expect(c.visible.map((b) => b.id), [5]);
    c.search('');
    c.toggleTheme('북카페');
    expect(c.visible.map((b) => b.id), [4, 5]);
    c.toggleTheme('북카페');
    expect(c.theme, isNull);

    c.search('없는말');
    c.showTheme('그림책'); // 테마 화면의 "모두 보기": 검색어를 비우고 그 테마만
    expect(c.query, '');
    expect(c.visible.map((b) => b.id), [4]);
    expect(c.byId(5)?.title, '만춘서점');
    expect(c.byId(99), isNull);
  });

  test('서버가 꺼져 있으면 오류, 다시 부르면 회복', () async {
    final server = FakeServer()..unreachable = true;
    final c = BookstoreController(server.client());
    await c.load();
    expect(c.error, isNotNull);
    expect(c.bookstores, isEmpty);
    server.unreachable = false;
    await c.load();
    expect(c.error, isNull);
    expect(c.bookstores.length, 3);
  });

  test('언어를 바꾸면 그 언어로 다시 부르고, 같은 언어면 부르지 않는다', () async {
    final server = FakeServer();
    final c = BookstoreController(server.client());
    await c.load();
    await c.setLang(AppLang.ko);
    expect(server.calls, 1);
    await c.setLang(AppLang.ja);
    expect(server.urls.last, endsWith('?lang=ja&size=50'));
    expect(server.calls, 2);
  });

  test('늦게 온 옛 언어 응답은 버린다', () async {
    final api = _SlowApi();
    final c = BookstoreController(api);
    final first = c.load();
    final second = c.setLang(AppLang.en);
    api.waiting[AppLang.en]!.complete([const Bookstore(id: 1, title: 'Sosimhan')]);
    await second;
    api.waiting[AppLang.ko]!.complete([const Bookstore(id: 1, title: '소심한책방')]);
    await first;
    expect(c.bookstores.single.title, 'Sosimhan');
    expect(c.loading, isFalse);
  });
}
