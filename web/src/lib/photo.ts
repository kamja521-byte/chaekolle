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
