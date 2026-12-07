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
export function mapSearchUrl(spot: Pick<Spot, "title" | "area">): string {
  const query = `${spot.area} ${spot.title}`.trim();
  return `https://map.naver.com/p/search/${encodeURIComponent(query)}`;
}

// 책방이 직접 올린 사진은 그 책방 인스타그램에서 보게 링크만 겁니다(사진을 가져오지 않음).
// 데이터에 다른 사이트 주소가 잘못 들어가도 내보내지 않게, instagram.com 주소만 씁니다.
export function instagramUrl(spot: Pick<Spot, "instagram_url">): string | null {
  const url = spot.instagram_url ?? "";
  return /^https:\/\/(www\.)?instagram\.com\/[^/?#]+/i.test(url) ? url : null;
}
