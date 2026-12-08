// 화면 없이 테스트하는 작은 계산들. 웹의 web/src/lib/photo.ts 와 같은 규칙입니다.

/// 제주 섬이 들어가는 네모 범위. 좌표를 손으로 옮겨 적다 위도 · 경도를 바꿔 쓰면 이 범위를 벗어납니다.
bool hasJejuPosition(double? lat, double? lng) {
  if (lat == null || lng == null) return false;
  return lat >= 33.1 && lat <= 33.6 && lng >= 126.1 && lng <= 127.0;
}

/// "지도에서 위치 보기" 주소. 위치가 있으면 그 자리에 핀을 꽂은 카카오맵, 없으면 이름으로 네이버 지도 검색.
/// 틀린 좌표로 엉뚱한 곳을 가리키느니 검색으로 돌아갑니다.
String mapUrl({required String title, required String area, double? lat, double? lng}) {
  if (!hasJejuPosition(lat, lng)) {
    return 'https://map.naver.com/p/search/${Uri.encodeComponent('$area $title'.trim())}';
  }
  return 'https://map.kakao.com/link/map/${Uri.encodeComponent(title)},$lat,$lng';
}
