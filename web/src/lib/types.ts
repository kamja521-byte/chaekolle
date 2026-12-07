// 화면이 다루는 데이터의 모양. 서버(api)의 응답 모양(docs/api.md 의 Spot)과 같게 맞춰 둡니다.
// 나중에 임시 데이터 대신 서버를 부를 때도 이 모양은 그대로 씁니다.
export type Spot = {
  id: number;
  title: string;
  category: string;
  area: string;
  address: string;
  lat: number | null; // 위치가 없는 곳은 null
  lng: number | null;
  image_url: string | null; // 사진이 없으면 null → 대체 그림
  image_credit: string | null; // 사진 저작자·라이선스
  image_source_url: string | null; // 사진 원본 주소
  overview: string;
  one_liner: string;
  theme_tags: string[];
  indoor: boolean;
  instagram_url?: string | null; // 책방 인스타그램 계정. 웹 임시 데이터에만 있음(서버 Spot 에는 아직 없음)
};