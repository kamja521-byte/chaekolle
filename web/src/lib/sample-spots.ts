// 실제 제주 책방 10곳. 서버(api)를 연결하기 전까지 화면에서 쓰는 데이터입니다.
// 2026-12-07 에 공개 자료(책방지도 bookshopmap.com, 비짓제주, flagtale)의 주소 · 운영시간 · 분류만 옮겼습니다.
// 자료에 없는 글은 지어내지 않았습니다. 각 책방 위의 주석이 출처입니다.
// - 문을 닫았다고 알려진 곳(책방무사)과 2017년 기사밖에 없는 곳은 뺐습니다.
// - 운영시간 · 주소는 바뀔 수 있어 소개 글 끝에 확인 안내를 붙였습니다.
// 테마 칩은 theme_tags 가 처음 나온 순서로 만들어집니다(lib/explore.ts 의 collectThemes).
// 사진과 위치(lat · lng)는 아직 없어 null 입니다(대체 그림으로 보임).
// 서버를 연결하면 이 파일 대신 lib/api.ts 의 함수로 받아 오고, 이 파일은 지웁니다.
import type { Spot } from "./types";

export const SAMPLE_SPOTS: Spot[] = [
  // 출처: https://www.bookshopmap.com/map/sosimbook
  {
    id: 1,
    title: "소심한책방",
    category: "독립서점",
    area: "제주시",
    address: "제주특별자치도 제주시 구좌읍 종달동길 29-6 (종달리)",
    // 위치는 사용자가 휴대폰 지도 앱에서 핀을 눌러 확인한 값(2026-12-08)
    lat: 33.49149,
    lng: 126.90311,
    // 사진은 책방에 허락받아 사용자가 보내 준 것(2026-12-08). 카드 비율(4:3)에 맞춰 위아래를 조금 자름
    image_url: "/spots/sosim.webp",
    image_credit: "소심한책방 제공",
    image_source_url: null,
    overview: "제주 동쪽 구좌읍 종달리에 있는 동네 책방입니다. 책방지도 기준 운영시간은 매일 10:00~18:00 입니다. 방문 전에 책방 SNS 나 전화로 영업 여부를 꼭 확인해 주세요.",
    one_liner: "구좌읍 종달리의 동네 책방",
    theme_tags: ["독립서점"],
    indoor: true,
    // 인스타그램 주소는 사용자가 직접 찾아 알려 준 것(2026-12-07)
    instagram_url: "https://www.instagram.com/sosimbook/",
  },
  // 출처: https://www.bookshopmap.com/map/labas_books
  {
    id: 2,
    title: "라바북스",
    category: "독립서점",
    area: "서귀포시",
    address: "제주특별자치도 서귀포시 남원읍 태위로 87 (위미리)",
    lat: null,
    lng: null,
    // 사진은 책방에 허락받아 사용자가 보내 준 것(2026-12-08). 카드 비율(4:3)에 맞춰 자름
    image_url: "/spots/labas.webp",
    image_credit: "라바북스 제공",
    image_source_url: null,
    overview: "서귀포시 남원읍 위미리에 있는 책방입니다. 책방지도 기준 목요일~화요일 11:00~18:00 에 열고 수요일에 쉽니다. 방문 전에 책방 SNS 나 전화로 영업 여부를 꼭 확인해 주세요.",
    one_liner: "남원읍 위미리의 동네 책방",
    theme_tags: ["독립서점"],
    indoor: true,
    // 인스타그램 주소는 사용자가 직접 찾아 알려 준 것(2026-12-07)
    instagram_url: "https://www.instagram.com/labas.book/",
  },
  // 출처: https://www.bookshopmap.com/map?id=a7a42a6f74e8c992326f4a9b52b00972b6e0503bad6170c5f0b7026e9de10e6a
  {
    id: 3,
    title: "어떤바람",
    category: "그림책방",
    area: "서귀포시",
    address: "제주특별자치도 서귀포시 안덕면 산방로 374 (사계리)",
    lat: null,
    lng: null,
    // 사진은 책방에 허락받아 사용자가 보내 준 것(2026-12-08). 담쟁이 덮인 가게 앞 사진으로 바꿈
    image_url: "/spots/windy.webp",
    image_credit: "어떤바람 제공",
    image_source_url: null,
    overview: "서귀포시 안덕면 사계리에 있는 그림책 책방입니다. 책방지도 기준 화요일~토요일 12:00~18:00 에 열고 일 · 월요일에 쉽니다. 방문 전에 책방 SNS 나 전화로 영업 여부를 꼭 확인해 주세요.",
    one_liner: "안덕면 사계리의 그림책 책방",
    theme_tags: ["그림책"],
    indoor: true,
    // 인스타그램 주소는 사용자가 직접 찾아 알려 준 것(2026-12-07)
    instagram_url: "https://www.instagram.com/jeju.windybooks/",
  },
  // 출처: https://www.bookshopmap.com/map/saiseoga
  {
    id: 4,
    title: "사이서가",
    category: "북카페",
    area: "서귀포시",
    address: "제주특별자치도 서귀포시 이중섭로 31 (서귀동)",
    lat: null,
    lng: null,
    // 사진은 책방에 허락받아 사용자가 보내 준 것(2026-12-08). 북스테이 방 안 사진으로 바꾸고, 책장이 보이게 오른쪽만 자름
    image_url: "/spots/sayi.webp",
    image_credit: "사이서가 제공",
    image_source_url: null,
    overview: "서귀포 시내 이중섭로에 있는 북카페 겸 북스테이입니다. 책방지도 기준 화요일~일요일 10:00~18:00 에 열고 월요일에 쉽니다. 방문 전에 책방 SNS 나 전화로 영업 여부를 꼭 확인해 주세요.",
    one_liner: "이중섭로의 북카페 겸 북스테이",
    theme_tags: ["북카페", "북스테이"],
    indoor: true,
    // 인스타그램 주소는 사용자가 직접 찾아 알려 준 것(2026-12-07)
    instagram_url: "https://www.instagram.com/sayiseoga/",
  },
  // 출처: https://www.bookshopmap.com/map?id=a45839bb5eb97222bc7ba28331ef3243a4ff64cd3dc56964ac31964c6cf786aa
  {
    id: 5,
    title: "만춘서점",
    category: "독립서점",
    area: "제주시",
    address: "제주특별자치도 제주시 조천읍 함덕로 9",
    lat: 33.54071,
    lng: 126.67343,
    // 사진은 책방에 허락받아 사용자가 보내 준 것(2026-12-08). 붉은 벽돌 건물 전체가 보이는 사진으로 바꿈
    image_url: "/spots/manchun.webp",
    image_credit: "만춘서점 제공",
    image_source_url: null,
    overview: "제주시 조천읍 함덕에 있는 책방입니다. 하얀 건물의 1호점과 붉은 벽돌 건물의 2호점이 가까이 있습니다. 책방지도 기준 운영시간은 매일 11:00~18:00 입니다. 방문 전에 책방 SNS 나 전화로 영업 여부를 꼭 확인해 주세요.",
    one_liner: "함덕의 하얀 1호점과 붉은 벽돌 2호점",
    theme_tags: ["독립서점"],
    indoor: true,
    // 인스타그램 주소는 사용자가 직접 찾아 알려 준 것(2026-12-07)
    instagram_url: "https://www.instagram.com/manchunbooks/",
  },
  // 출처: https://www.bookshopmap.com/map/bookshop_margo
  {
    id: 6,
    title: "책방마고",
    category: "독립서점",
    area: "제주시",
    address: "제주특별자치도 제주시 구좌읍 세화10길 13 (세화리)",
    lat: null,
    lng: null,
    // 사진은 책방에 허락받아 사용자가 보내 준 것(2026-12-08). 카드 비율(4:3)에 맞춰 자름
    image_url: "/spots/margo.webp",
    image_credit: "책방마고 제공",
    image_source_url: null,
    overview: "제주 동쪽 구좌읍 세화리에 있는 책방입니다. 책방지도 기준 수요일~일요일 11:00~18:00 에 열고 월 · 화요일에 쉽니다. 방문 전에 책방 SNS 나 전화로 영업 여부를 꼭 확인해 주세요.",
    one_liner: "구좌읍 세화리의 동네 책방",
    theme_tags: ["독립서점"],
    indoor: true,
    // 인스타그램 주소는 사용자가 직접 찾아 알려 준 것(2026-12-07)
    instagram_url: "https://www.instagram.com/bookshop_margo/",
  },
  // 출처: https://www.bookshopmap.com/map?id=37c95f7dfd60cb58f1ccc565add22fb8cf2e960ac20471c4c7c2a1526899a06f
  {
    id: 7,
    title: "북타임",
    category: "독립서점",
    area: "서귀포시",
    address: "제주특별자치도 서귀포시 남원읍 위미중앙로 160",
    lat: null,
    lng: null,
    // 사진은 책방에 허락받아 사용자가 보내 준 것(2026-12-08). 카드 비율(4:3)에 맞춰 자름
    image_url: "/spots/booktime.webp",
    image_credit: "북타임 제공",
    image_source_url: null,
    overview: "2020년에 서귀포시 서홍동에서 남원읍 위미중앙로로 옮긴 책방입니다. 책방지도 기준 화요일~일요일 10:00~19:00 에 열고 월요일에 쉽니다. 방문 전에 책방 SNS 나 전화로 영업 여부를 꼭 확인해 주세요.",
    one_liner: "남원읍 위미리로 옮겨 온 책방",
    theme_tags: ["독립서점"],
    indoor: true,
    // 인스타그램 주소는 사용자가 직접 찾아 알려 준 것(2026-12-07)
    instagram_url: "https://www.instagram.com/booktime_jeju/",
  },
  // 출처: https://www.visitjeju.net/kr/detail/view?contentsid=CNTS_300000000014018
  {
    id: 8,
    title: "책방 소리소문",
    category: "독립서점",
    area: "제주시",
    address: "제주특별자치도 제주시 한경면 저지동길 8-31",
    lat: null,
    lng: null,
    // 사진은 책방에 허락받아 사용자가 보내 준 것(2026-12-08). 처음엔 로고였다가 노란 길 안내 표지판 사진으로 바꿈
    image_url: "/spots/sorisomoon.webp",
    image_credit: "책방 소리소문 제공",
    image_source_url: null,
    overview: "제주 서쪽 한경면 저지리에 있는 책방입니다. 상명리에서 지금 자리로 옮겼고, 여러 방으로 나뉜 공간에 필사 자리가 있다고 소개됩니다. 방문 전에 책방 SNS 나 전화로 영업 여부를 꼭 확인해 주세요.",
    one_liner: "한경면 저지리의 방이 나뉜 책방",
    theme_tags: ["독립서점"],
    indoor: true,
    // 인스타그램 주소는 사용자가 직접 찾아 알려 준 것(2026-12-07)
    instagram_url: "https://www.instagram.com/sorisomoonbooks/",
  },
  // 출처: https://www.bookshopmap.com/map?taste_tag=community
  {
    id: 9,
    title: "농촌책방 완두콩",
    category: "독립서점",
    area: "서귀포시",
    address: "제주특별자치도 서귀포시 안덕면 화순로56번길 28",
    lat: null,
    lng: null,
    // 사진은 책방에 허락받아 사용자가 보내 준 것(2026-12-08). 카드 비율(4:3)에 맞춰 자름
    image_url: "/spots/wandu.webp",
    image_credit: "농촌책방 완두콩 제공",
    image_source_url: null,
    overview: "서귀포시 안덕면 화순리에 있는 책방입니다. 책방지도 기준 월요일~토요일 10:00~20:00 에 열고 일요일에 쉽니다. 방문 전에 책방 SNS 나 전화로 영업 여부를 꼭 확인해 주세요.",
    one_liner: "안덕면 화순리의 농촌 책방",
    theme_tags: ["독립서점"],
    indoor: true,
    // 인스타그램 주소는 사용자가 직접 찾아 알려 준 것(2026-12-07)
    instagram_url: "https://www.instagram.com/greenpeasbook/",
  },
  // 출처: https://flagtale.com/bookstore/1k8lbh6
  {
    id: 10,
    title: "어나더페이지",
    category: "독립서점",
    area: "서귀포시",
    address: "제주특별자치도 서귀포시 대정읍 동일하모로220번길 19",
    lat: null,
    lng: null,
    // 사진은 책방에 허락받아 사용자가 보내 준 것(2026-12-08). 로고 대신 파란 차양이 보이는 가게 앞 사진으로 바꿈
    image_url: "/spots/anotherpage.webp",
    image_credit: "어나더페이지 제공",
    image_source_url: null,
    overview: "서귀포시 대정읍에 있는 독립서점입니다. 소개 페이지 기준 월요일~토요일 10:00~19:00, 일요일 10:00~18:30 에 열고 목요일에 쉽니다. 방문 전에 책방 SNS 나 전화로 영업 여부를 꼭 확인해 주세요.",
    one_liner: "대정읍의 독립서점",
    theme_tags: ["독립서점"],
    indoor: true,
    // 인스타그램 주소는 사용자가 직접 찾아 알려 준 것(2026-12-07)
    instagram_url: "https://www.instagram.com/anotherpage_books/",
  },
];
