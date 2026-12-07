import { describe, expect, it } from "vitest";
import { createBody, emptyForm, formFromBookstore, formProblem, patchBody, toggleTag } from "./bookstoreForm";
import type { AdminBookstore } from "./types";

const META = { categories: ["독립서점", "북카페"], areas: ["제주시", "서귀포시"], themes: ["독립서점", "북카페"] };

const STORE: AdminBookstore = {
  id: 5, title: "만춘서점", category: "독립서점", area: "제주시", address: "함덕로 9", lat: null, lng: null,
  image_url: "http://localhost:8000/photos/bookstores/manchun.webp", image_credit: "직접 촬영", image_source_url: null,
  overview: "소개", one_liner: "한 줄", theme_tags: ["독립서점"], indoor: true,
  instagram_url: "https://www.instagram.com/manchunbooks/", hidden: false, created_at: null, updated_at: null,
};

describe("emptyForm · formProblem", () => {
  it("새 폼은 첫 분류 · 지역으로 채우고, 이름이 비면 막는다", () => {
    const form = emptyForm(META);
    expect([form.category, form.area, form.indoor]).toEqual(["독립서점", "제주시", true]);
    expect(formProblem(form)).toBe("책방 이름을 적어 주세요.");
    expect(formProblem({ ...form, title: " 새 책방 " })).toBeNull();
  });
  it("테마가 5개를 넘으면 막는다", () => {
    expect(formProblem({ ...emptyForm(META), title: "a", theme_tags: ["1", "2", "3", "4", "5", "6"] })).not.toBeNull();
  });
});

describe("createBody", () => {
  it("앞뒤 빈칸을 지우고, 비운 선택 칸은 null 로 보낸다", () => {
    const body = createBody({ ...emptyForm(META), title: "  새 책방 ", instagram_url: " " });
    expect(body.title).toBe("새 책방");
    expect(body.instagram_url).toBeNull();
    expect(body.image_url).toBeNull();
  });
});

describe("patchBody", () => {
  it("아무것도 안 바꾸면 빈 사전 — 서버가 준 사진 주소를 다시 보내지 않는다", () => {
    const form = formFromBookstore(STORE);
    expect(patchBody(form, form)).toEqual({});
  });
  it("바뀐 칸만, 지운 칸은 빈 글자로 보낸다", () => {
    const before = formFromBookstore(STORE);
    const after = { ...before, one_liner: "새 한 줄", instagram_url: "", indoor: false };
    expect(patchBody(before, after)).toEqual({ one_liner: "새 한 줄", instagram_url: "", indoor: false });
  });
  it("테마는 목록이 달라졌을 때만", () => {
    const before = formFromBookstore(STORE);
    expect(patchBody(before, { ...before, theme_tags: ["독립서점", "북카페"] })).toEqual({ theme_tags: ["독립서점", "북카페"] });
  });
});

describe("toggleTag", () => {
  it("있으면 빼고 없으면 더한다", () => {
    expect(toggleTag(["a"], "b")).toEqual(["a", "b"]);
    expect(toggleTag(["a", "b"], "a")).toEqual(["b"]);
  });
});
