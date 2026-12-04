// 주소의 번호(/spots/번호)로 책방 하나를 찾는 계산입니다. 화면 없이 테스트하려고 따로 둡니다.
import type { Spot } from "./types";

// 주소에서 온 번호는 글자라서 숫자로 바꿔야 합니다.
// "12abc", "1.5", "-3" 처럼 깔끔한 자연수가 아니면 없는 번호로 봅니다.
// (Number("12abc") 는 NaN 이지만 parseInt("12abc") 는 12 라서, 엉뚱한 곳이 열리지 않게 직접 검사합니다)
export function parseSpotId(raw: string): number | undefined {
  if (!/^\d+$/.test(raw)) return undefined;
  const id = Number(raw);
  return Number.isSafeInteger(id) && id > 0 ? id : undefined;
}

export function findSpotById(spots: readonly Spot[], raw: string): Spot | undefined {
  const id = parseSpotId(raw);
  if (id === undefined) return undefined;
  return spots.find((spot) => spot.id === id);
}