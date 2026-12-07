// 테스트에서만 쓰는 가짜 책방을 만드는 도우미입니다. 필요한 칸만 바꿔 씁니다.
import type { Spot } from "./types";

export function makeSpot(id: number, changes: Partial<Spot> = {}): Spot {
  return {
    id,
    title: `책방 ${id}`,
    category: "독립서점",
    area: "제주시",
    address: "제주특별자치도 제주시 삼도동 (예시 주소)",
    lat: null,
    lng: null,
    image_url: null,
    image_credit: null,
    image_source_url: null,
    overview: "소개 글",
    one_liner: "한 줄 소개",
    theme_tags: [],
    indoor: true,
    ...changes,
  };
}
