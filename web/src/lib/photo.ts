// 사진 출처 표시. 남의 사진은 출처를 밝혀야 하고, 원본 주소가 있으면 링크로 이어 줍니다.
// 데이터에 실수로 "javascript:" 같은 주소가 들어가도 누르면 실행되지 않게, http(s) 주소만 링크로 씁니다.
import type { Spot } from "./types";

export type PhotoCredit = { text: string; href: string | null };

export function photoCredit(spot: Pick<Spot, "image_url" | "image_credit" | "image_source_url">): PhotoCredit | null {
  const text = spot.image_credit?.trim() ?? "";
  if (!spot.image_url || text === "") return null;
  const href = /^https?:\/\//i.test(spot.image_source_url ?? "") ? spot.image_source_url : null;
  return { text, href };
}

// 허락받은 사진이 없을 때, 실제 사진과 위치는 지도 서비스에서 보도록 검색 링크를 만듭니다.
// 확인하지 못한 가게 고유 주소(인스타그램 등)를 지어내지 않으려고, 이름과 지역만으로 검색합니다.
// 외국어 화면이어도 한국 지도 서비스에서 찾으므로 한국어 이름 · 지역(title_ko · area_ko)이 있으면 그것을 씁니다.
type Named = Pick<Spot, "title" | "area" | "title_ko" | "area_ko">;

export function mapSearchUrl(spot: Named): string {
  const query = `${spot.area_ko ?? spot.area} ${spot.title_ko ?? spot.title}`.trim();
  return `https://map.naver.com/p/search/${encodeURIComponent(query)}`;
}

// 제주 섬이 들어가는 네모 범위. 좌표를 손으로 옮겨 적다 위도 · 경도를 바꿔 쓰면 이 범위를 벗어납니다.
const JEJU = { minLat: 33.1, maxLat: 33.6, minLng: 126.1, maxLng: 127.0 };

/** 위치가 있고 제주 안이면 true. 틀린 좌표로 엉뚱한 곳을 가리키느니 이름 검색으로 돌아가려고 씁니다. */
export function hasJejuPosition(spot: Pick<Spot, "lat" | "lng">): boolean {
  const { lat, lng } = spot;
  if (lat === null || lng === null) return false;
  return lat >= JEJU.minLat && lat <= JEJU.maxLat && lng >= JEJU.minLng && lng <= JEJU.maxLng;
}

// "지도에서 보기" 주소. 위치(사용자가 지도 앱에서 확인한 좌표)가 있으면 그 자리에 핀을 꽂은 카카오맵을,
// 없으면 이름 검색(mapSearchUrl)을 엽니다. 카카오맵의 핀 링크는 키 없이 누구나 쓸 수 있는 주소 모양입니다.
export function mapUrl(spot: Named & Pick<Spot, "lat" | "lng">): string {
  if (!hasJejuPosition(spot)) return mapSearchUrl(spot);
  return `https://map.kakao.com/link/map/${encodeURIComponent(spot.title_ko ?? spot.title)},${spot.lat},${spot.lng}`;
}

// 책방이 직접 올린 사진은 그 책방 인스타그램에서 보게 링크만 겁니다(사진을 가져오지 않음).
// 데이터에 다른 사이트 주소가 잘못 들어가도 내보내지 않게, instagram.com 주소만 씁니다.
export function instagramUrl(spot: Pick<Spot, "instagram_url">): string | null {
  const url = spot.instagram_url ?? "";
  return /^https:\/\/(www\.)?instagram\.com\/[^/?#]+/i.test(url) ? url : null;
}
