import 'package:chaekolle/api/api_client.dart';
import 'package:chaekolle/bookstores.dart';
import 'package:chaekolle/labels.dart';
import 'package:chaekolle/lang.dart';
import 'package:chaekolle/models/bookstore.dart';
import 'package:flutter_test/flutter_test.dart';

import 'fake_server.dart';

List<Bookstore> sample() => [
      for (final j in sampleBookstores['items'] as List) Bookstore.fromJson(j as Map<String, dynamic>),
    ];

void main() {
  test('검색어는 이름 · 지역 · 한 줄 소개 · 주소에서, 테마는 태그에서 찾는다', () {
    final all = sample();
    expect(filterBookstores(all).length, 3);
    expect(filterBookstores(all, query: '함덕').map((b) => b.id), [5]); // 주소 · 한 줄 소개
    expect(filterBookstores(all, query: '서귀포').map((b) => b.id), [4]); // 지역
    expect(filterBookstores(all, theme: '북카페').map((b) => b.id), [4, 5]);
    expect(filterBookstores(all, query: '만춘', theme: '그림책'), isEmpty);
  });

  test('외국어 목록에서도 한국어 이름으로 찾고, 영어는 대소문자를 가리지 않는다', () {
    final en = [for (final j in sampleBookstoresEn['items'] as List) Bookstore.fromJson(j as Map<String, dynamic>)];
    expect(filterBookstores(en, query: '소심').length, 1);
    expect(filterBookstores(en, query: 'sosimhan').length, 1);
  });

  test('테마 칩은 데이터에 있는 태그만, 처음 나온 차례로', () {
    expect(collectThemes(sample()), ['독립서점', '그림책', '북카페']);
  });

  test('동네는 주소의 세 번째 낱말(읍 · 면 · 동), 시내 주소는 괄호 안의 동', () {
    expect(townOf('제주특별자치도 제주시 구좌읍 종달동길 29-6'), '구좌읍');
    expect(townOf('제주특별자치도 서귀포시 이중섭로 31 (서귀동)'), '서귀동');
    expect(townOf('제주특별자치도 제주시 어딘가로 1'), '');
    expect(townOf(''), '');
  });

  test('지역 → 동네로 묶고 수를 센다', () {
    final regions = groupByRegion(sample());
    expect(regions.map((r) => r.area), ['제주시', '서귀포시']);
    expect(regions.first.count, 2);
    expect(regions.first.towns.map((t) => t.town), ['구좌읍', '조천읍']);
  });

  test('테마마다 책방과 지역을 모은다', () {
    final themes = summarizeThemes(sample());
    final cafe = themes.firstWhere((t) => t.theme == '북카페');
    expect(cafe.bookstores.map((b) => b.id), [4, 5]);
    expect(cafe.areas, ['서귀포시', '제주시']);
  });

  test('이야기는 소개 글이 있는 책방만', () {
    expect(withStories(sample()).map((b) => b.id), [1, 5]);
  });

  test('태그 · 동네 이름은 그 언어로, 표에 없으면 한국어 그대로', () {
    expect(tagLabel('북카페', AppLang.en), 'Book café');
    expect(tagLabel('북카페', AppLang.ko), '북카페');
    expect(townLabel('구좌읍', AppLang.ja), '旧左邑');
    expect(tagLabel('새테마', AppLang.zh), '새테마');
  });

  test('책방 응답 읽기: 한국어 이름이 없으면 이름 그대로, 빈 사진 주소는 없는 것으로', () {
    final b = Bookstore.fromJson({'id': 1, 'title': '가', 'area': '제주시', 'image_url': '', 'theme_tags': ['독립서점']});
    expect(b.titleKo, '가');
    expect(b.areaKo, '제주시');
    expect(b.imageUrl, isNull);
    expect(b.instagramUrl, isNull);
  });

  test('/bookstores 를 언어와 함께 한 번에 50곳까지 부른다', () async {
    final server = FakeServer()..bookstoresBody = sampleBookstoresEn;
    final list = await server.client().getBookstores(lang: AppLang.en);
    expect(server.urls.single, 'http://test/bookstores?lang=en&size=50');
    expect(list.single.title, 'Sosimhan Bookstore');
    expect(list.single.titleKo, '소심한책방');
  });

  test('책방 목록 서버 오류는 ApiException', () async {
    final server = FakeServer()..status = 500;
    expect(server.client().getBookstores(), throwsA(isA<ApiException>()));
  });
}
