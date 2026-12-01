import { describe, expect, it } from "vitest";
import { pickCover, shelvesByTheme } from "./magazine";
import type { Spot } from "./types";

const spot = (id: number, tags: string[], image: string | null = null) =>
  ({ id, theme_tags: tags, image_url: image }) as Spot;

describe("pickCover", () => {
  it("사진이 있는 첫 곳을 고른다", () => {
    expect(pickCover([spot(1, []), spot(2, [], "a.jpg"), spot(3, [], "b.jpg")])?.id).toBe(2);
  });
  it("사진이 하나도 없으면 첫 곳, 비면 null", () => {
    expect(pickCover([spot(1, []), spot(2, [])])?.id).toBe(1);
    expect(pickCover([])).toBeNull();
  });
});

describe("shelvesByTheme", () => {
  const spots = [spot(1, ["바다"]), spot(2, ["바다", "오름"], "x.jpg"), spot(3, ["바다"], "y.jpg"), spot(4, ["숲"])];

  it("테마 순서대로, 사진 있는 곳을 앞에, 개수는 perShelf 까지", () => {
    const shelves = shelvesByTheme(spots, ["오름", "바다"], 2);
    expect(shelves.map((s) => s.theme)).toEqual(["오름", "바다"]);
    expect(shelves[1].spots.map((s) => s.id)).toEqual([2, 3]);
  });
  it("표지로 쓴 곳은 빼고, 곳이 없는 테마는 줄을 만들지 않는다", () => {
    const shelves = shelvesByTheme(spots, ["오름", "카페"], 5, 2);
    expect(shelves).toEqual([]);
  });
});
