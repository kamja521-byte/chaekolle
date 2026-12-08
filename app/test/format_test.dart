import 'package:chaekolle/format.dart';
import 'package:flutter_test/flutter_test.dart';

void main() {
  test('제주 안의 위치가 있으면 카카오맵 핀 주소', () {
    expect(
      mapUrl(title: '소심한책방', area: '제주시', lat: 33.49149, lng: 126.90311),
      'https://map.kakao.com/link/map/${Uri.encodeComponent('소심한책방')},33.49149,126.90311',
    );
  });

  test('위치가 없으면 지역과 이름으로 네이버 지도 검색', () {
    expect(mapUrl(title: '라바북스', area: '서귀포시'),
        'https://map.naver.com/p/search/${Uri.encodeComponent('서귀포시 라바북스')}');
  });

  test('위도와 경도를 바꿔 적었거나 제주 밖이거나 한쪽만 있으면 믿지 않는다', () {
    expect(hasJejuPosition(126.90311, 33.49149), isFalse);
    expect(hasJejuPosition(37.5665, 126.978), isFalse); // 서울
    expect(hasJejuPosition(33.49149, null), isFalse);
    expect(hasJejuPosition(33.24, 126.56), isTrue); // 서귀포
  });
}
