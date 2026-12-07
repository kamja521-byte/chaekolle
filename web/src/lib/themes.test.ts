import { describe, expect, it } from "vitest";
import { summarizeThemes } from "./themes";
import { makeSpot } from "./testSpots";

describe("summarizeThemes", () => {
  it("테마마다 책방 수 · 지역 · 책방 목록을 모읍니다(테마 순서는 데이터에 처음 나온 차례)", () => {
    const spots = [
      makeSpot(1, { theme_tags: ["북카페"], area: "서귀포시" }),
      makeSpot(2, { theme_tags: ["독립서점", "북카페"], area: "제주시" }),
      makeSpot(3, { theme_tags: ["북카페"], area: "서귀포시" }),
    ];
    const summary = summarizeThemes(spots);
    expect(summary.map((s) => [s.theme, s.count, s.areas])).toEqual([
      ["북카페", 3, ["서귀포시", "제주시"]],
      ["독립서점", 1, ["제주시"]],
    ]);
    expect(summary[0].spots.map((s) => s.id)).toEqual([1, 2, 3]);
  });

  it("테마가 없는 책방만 있으면 빈 목록", () => {
    expect(summarizeThemes([makeSpot(1)])).toEqual([]);
  });
});
