// 하루 코스에서 책방과 함께 들를 "근처 구경할 곳"과 "점심 식당".
// 2026-12-08 에 블로그 · 맛집 사이트 글을 보고 고른 초안이고, 사용자가 목록을 보고 그대로 쓰기로 함.
// 가게는 문을 닫거나 쉬는 날이 바뀌기 쉬워서, 곳마다 근거로 삼은 글 주소(source_url)를 남깁니다.
// 근거 글 없이 넣은 곳은 누구나 아는 큰 바닷가 · 오름 · 항구뿐이고 source_url 이 null 입니다.
// 키는 책방 id(sample-spots.ts) 입니다.

export type PlaceKind = "구경" | "식사";
export type CoursePlace = { kind: PlaceKind; name: string; note: string; source_url: string | null };

const DC = "https://www.diningcode.com/profile.php?rid=";

export const COURSE_PLACES: Record<number, CoursePlace[]> = {
  // 소심한책방 (구좌읍 종달리)
  1: [
    { kind: "구경", name: "종달리해변", note: "책방과 함께 걷는 여행기가 많은 마을 바닷가", source_url: "https://dnwls5102.blog-korea.com/blog/CdlvePmWLvTc.html" },
    { kind: "구경", name: "성산일출봉", note: "종달리와 맞닿은 성산읍, 바다 위로 솟은 분화구", source_url: null },
    { kind: "식사", name: "종달수다뜰", note: "한정식 · 갈치조림", source_url: `${DC}eFFYEUWTBXlw` },
    { kind: "식사", name: "괜찮은술책", note: "고기국수, 저녁에는 이자카야", source_url: `${DC}Zr0gS5PEEJal` },
  ],
  // 라바북스 (남원읍 위미리)
  2: [
    { kind: "구경", name: "쇠소깍", note: "라바북스가 추천한 위미 근처 목록에 있는 계곡 하구", source_url: "https://tr.foursquare.com/whoshe/list/%EC%A0%9C%EC%A3%BC-%EC%9C%84%EB%AF%B8%EB%A6%AC-%EB%A7%9B%EC%A7%91%ED%88%AC%EC%96%B4" },
    { kind: "식사", name: "무주향", note: "보말죽 · 해초비빔밥", source_url: `${DC}yigksTVSQJEz` },
    { kind: "식사", name: "상희네흑돈숯불구이", note: "흑돼지 숯불구이", source_url: `${DC}ZIm8FeMaXspq` },
  ],
  // 어떤바람 (안덕면 사계리)
  3: [
    { kind: "구경", name: "사계해안 · 산방산", note: "형제섬과 산방산이 함께 보이는 바닷가", source_url: "https://www.visitjeju.net/kr/detail/view?contentsid=CNTS_000000000020119" },
    { kind: "구경", name: "사계생활", note: "옛 농협 건물을 살린 카페 겸 소품숍", source_url: "https://www.siksinhot.com/P/1090215" },
    { kind: "식사", name: "사계의시간", note: "장어덮밥, 하루 50인분 한정", source_url: "https://www.tlog.pe.kr/post/%EC%82%B0%EB%B0%A9%EC%82%B0-%EA%B7%BC%EC%B2%98-%EC%9E%A5%EC%96%B4%EB%8D%AE%EB%B0%A5-%EB%A7%9B%EC%A7%91-%EC%82%AC%EA%B3%84%EC%9D%98%EC%8B%9C%EA%B0%84-%ED%95%98%EB%A3%A8-50%EC%9D%B8%EB%B6%84/" },
    { kind: "식사", name: "사계바다 통갈치조림구이", note: "바다가 보이는 갈치조림 · 구이", source_url: "https://www.visitjeju.net/kr/detail/view?contentsid=CNTS_000000000020119" },
  ],
  // 사이서가 (서귀포 이중섭로)
  4: [
    { kind: "구경", name: "이중섭거리 · 이중섭미술관", note: "책방이 있는 거리, 화가 이중섭이 살던 곳", source_url: "https://www.artontok.kr/2025/09/best5.html" },
    { kind: "구경", name: "서귀포매일올레시장", note: "오메기떡 · 귤주스 같은 먹거리 시장", source_url: "https://www.artontok.kr/2025/09/best5.html" },
    { kind: "식사", name: "중섭이네식당", note: "해물라면, 월요일 쉼", source_url: `${DC}rLcqCeds9v9Y` },
    { kind: "식사", name: "무성향갈치조림", note: "이중섭미술관에서 걸어서 3분", source_url: "https://m.cafe.daum.net/softman00/kKit/929?listURI=%2Fsoftman00%2FkKit" },
  ],
  // 만춘서점 (조천읍 함덕)
  5: [
    { kind: "구경", name: "함덕해수욕장 · 서우봉", note: "책방에서 가까운 바다와 그 옆 오름", source_url: null },
    { kind: "식사", name: "함덕 연옥", note: "솥밥", source_url: "https://www.diningcode.com/list.dc?query=%ED%95%A8%EB%8D%95%EC%84%9C%EC%9A%B0%EB%B4%89%ED%95%B4%EB%B3%80+%EB%AC%BC%ED%9A%8C" },
    { kind: "식사", name: "해녀김밥 본점", note: "해수욕장이 보이는 테라스", source_url: "https://www.siksinhot.com/toplists/best/052001_Hamdeok" },
  ],
  // 책방마고 (구좌읍 세화리)
  6: [
    { kind: "구경", name: "세화해변", note: "카페와 식당이 늘어선 바닷가", source_url: null },
    { kind: "구경", name: "세화민속오일장", note: "5 · 10 으로 끝나는 날에 서는 장", source_url: "https://www.siksinhot.com/theme/magazine/14869" },
    { kind: "식사", name: "숙자네숟가락젓가락", note: "갈치조림, 오일장에서 걸어서 1분", source_url: "https://www.siksinhot.com/theme/magazine/14871" },
    { kind: "식사", name: "오는곳세화", note: "흑돼지 김치찜", source_url: "https://www.siksinhot.com/theme/magazine/14869" },
  ],
  // 북타임 (남원읍 위미중앙로)
  7: [
    { kind: "구경", name: "위미동백나무군락", note: "겨울에 동백꽃이 피는 돌담길 숲", source_url: "https://www.koreatriptips.com/location.html?mapX=126.4583815477&mapY=33.2544508767&page=74" },
    { kind: "구경", name: "동박낭", note: "동백 숲 풍경의 카페", source_url: `${DC}IpkYUZTzTjdo` },
    { kind: "식사", name: "위미국밥", note: "국밥 · 해장국, 책방과 같은 위미중앙로", source_url: "https://www.tabling.co.kr/place/677cd71166de5f0698921c75" },
  ],
  // 책방 소리소문 (한경면 저지리)
  8: [
    { kind: "구경", name: "저지오름", note: "짧은 길은 20분쯤 걷는 마을 오름", source_url: "https://m.kareumstay.com/villages/jeoji" },
    { kind: "구경", name: "유동룡미술관", note: "저지리에 있는 건축가 이타미 준의 미술관", source_url: "https://m.kareumstay.com/villages/jeoji" },
    { kind: "식사", name: "저지해장국", note: "저지오름 바로 앞, 해장국 · 내장탕", source_url: `${DC}pOX5mrVgPRUF` },
    { kind: "식사", name: "저지오름반점", note: "흑돼지 짜장면 · 탕수육", source_url: "https://www.keyzard.cc/jejujournal/nb/224108430422" },
  ],
  // 농촌책방 완두콩 (안덕면 화순리)
  9: [
    { kind: "구경", name: "화순금모래해변", note: "화순리 마을 바닷가", source_url: null },
    { kind: "구경", name: "안덕계곡", note: "숲 사이로 흐르는 계곡 산책길", source_url: "https://m.tripinfo.co.kr/info.html?content_id=126440&content_type_id=12" },
    { kind: "식사", name: "새물국수", note: "화순금모래해변 앞 고기국수", source_url: `${DC}ckQSj6sIeoOQ` },
    { kind: "식사", name: "화순한가네식당", note: "흑돼지김치찌개 · 돔베고기", source_url: `${DC}8NyZA5jTPxKf` },
  ],
  // 어나더페이지 (대정읍)
  10: [
    { kind: "구경", name: "모슬포항", note: "겨울 방어로 유명한 항구, 마라도 배가 뜨는 곳", source_url: null },
    { kind: "식사", name: "덕승식당", note: "고등어회 · 물회, 하모항구로", source_url: "https://064-794-0177.ezbuilder.co.kr/m/" },
    { kind: "식사", name: "미영이네식당", note: "고등어회, 수요일 쉼", source_url: "https://www.siksinhot.com/theme/magazine/14945" },
  ],
};
