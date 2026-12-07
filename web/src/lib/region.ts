// 지역 화면(/region)의 계산: 책방을 지역(제주시 · 서귀포시) → 동네(읍 · 면 · 동)로 묶습니다.
// 화면 없이 테스트하려고 따로 둡니다.
import type { Spot } from "./types";

export type TownGroup = { town: string; spots: Spot[] }; // town 이 "" 이면 동네를 모르는 곳
export type RegionGroup = { area: string; count: number; towns: TownGroup[] };

// 주소 "제주특별자치도 제주시 구좌읍 송당리" 의 세 번째 낱말(구좌읍)을 동네로 봅니다.
// 위치(lat · lng)가 아직 없어서 주소 글자로 나눕니다. 읍 · 면 · 동으로 끝나지 않으면 모르는 것으로 둡니다.
// 시내의 도로명 주소("서귀포시 이중섭로 31 (서귀동)")는 세 번째 낱말이 길 이름이라, 괄호 안의 동을 씁니다.
export function townOf(address: string): string {
  const word = address.trim().split(/\s+/)[2] ?? "";
  if (/(읍|면|동)$/.test(word)) return word;
  return address.match(/\(([^()\s]+동)\)/)?.[1] ?? "";
}

// 지역과 동네의 순서는 데이터에 처음 나온 차례를 따릅니다. (손으로 순서를 적으면 데이터와 어긋나기 쉬워서)
export function groupByRegion(spots: readonly Spot[]): RegionGroup[] {
  const regions = new Map<string, Map<string, Spot[]>>();
  for (const spot of spots) {
    const towns = regions.get(spot.area) ?? new Map<string, Spot[]>();
    regions.set(spot.area, towns);
    const town = townOf(spot.address);
    towns.set(town, [...(towns.get(town) ?? []), spot]);
  }
  return [...regions].map(([area, towns]) => ({
    area,
    count: [...towns.values()].reduce((sum, list) => sum + list.length, 0),
    towns: [...towns].map(([town, list]) => ({ town, spots: list })),
  }));
}
