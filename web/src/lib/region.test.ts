import { describe, expect, it } from "vitest";
import { groupByRegion, townOf } from "./region";
import { makeSpot } from "./testSpots";

describe("townOf", () => {
  it("주소의 세 번째 낱말이 읍·면·동이면 동네로 씁니다", () => {
    expect(townOf("제주특별자치도 제주시 구좌읍 송당리 (예시 주소)")).toBe("구좌읍");
    expect(townOf("제주특별자치도 서귀포시 중문동")).toBe("중문동");
    expect(townOf("제주특별자치도 서귀포시 안덕면 (예시 주소)")).toBe("안덕면");
  });

  it("도로명 주소는 괄호 안의 동을 씁니다", () => {
    expect(townOf("제주특별자치도 서귀포시 이중섭로 31 (서귀동)")).toBe("서귀동");
    // 괄호 안이 리(里)면 앞의 읍·면이 이미 있으니 그쪽을 씁니다
    expect(townOf("제주특별자치도 제주시 구좌읍 세화10길 13 (세화리)")).toBe("구좌읍");
  });

  it("동네를 알 수 없으면 빈 글자", () => {
    expect(townOf("")).toBe("");
    expect(townOf("제주특별자치도 제주시")).toBe("");
    expect(townOf("제주특별자치도 제주시 어딘가길 3")).toBe("");
  });
});

describe("groupByRegion", () => {
  it("지역 → 동네 순서로, 데이터에 처음 나온 차례대로 묶습니다", () => {
    const spots = [
      makeSpot(1, { area: "제주시", address: "제주특별자치도 제주시 구좌읍" }),
      makeSpot(2, { area: "서귀포시", address: "제주특별자치도 서귀포시 남원읍" }),
      makeSpot(3, { area: "제주시", address: "제주특별자치도 제주시 애월읍" }),
      makeSpot(4, { area: "제주시", address: "제주특별자치도 제주시 구좌읍 송당리" }),
    ];
    const groups = groupByRegion(spots);
    expect(groups.map((g) => [g.area, g.count])).toEqual([
      ["제주시", 3],
      ["서귀포시", 1],
    ]);
    expect(groups[0].towns.map((t) => [t.town, t.spots.map((s) => s.id)])).toEqual([
      ["구좌읍", [1, 4]],
      ["애월읍", [3]],
    ]);
  });

  it("동네를 모르는 곳은 빈 이름의 묶음에 모입니다", () => {
    const groups = groupByRegion([makeSpot(1, { address: "" })]);
    expect(groups[0].towns).toEqual([{ town: "", spots: [expect.objectContaining({ id: 1 })] }]);
  });

  it("책방이 없으면 빈 목록", () => {
    expect(groupByRegion([])).toEqual([]);
  });
});
