import { describe, expect, it } from "vitest";
import { ALL_FILTER, adminListQuery, filterKey } from "./adminQuery";

describe("adminListQuery", () => {
  it("빈 필터는 size 만", () => {
    expect(adminListQuery(ALL_FILTER, null)).toBe("?size=20");
  });
  it("검색어 · 지역 · 숨김 · 커서를 붙인다", () => {
    const q = adminListQuery({ q: " 만춘 ", area: "제주시", category: "", hidden: "hidden" }, 20);
    expect(new URLSearchParams(q)).toEqual(new URLSearchParams("q=만춘&area=제주시&hidden=true&size=20&cursor=20"));
  });
  it("보이는 것만은 hidden=false", () => {
    expect(adminListQuery({ ...ALL_FILTER, hidden: "shown" }, null)).toContain("hidden=false");
  });
});

describe("filterKey", () => {
  it("검색어 앞뒤 빈칸은 같은 필터로 본다", () => {
    expect(filterKey({ ...ALL_FILTER, q: "만춘 " })).toBe(filterKey({ ...ALL_FILTER, q: "만춘" }));
  });
});
