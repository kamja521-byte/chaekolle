import { describe, expect, it } from "vitest";
import { photoCredit } from "./photo";
import { makeSpot } from "./testSpots";

describe("photoCredit", () => {
  it("사진과 출처 글이 있고 원본 주소가 http(s) 면 링크를 붙입니다", () => {
    const spot = makeSpot(1, {
      image_url: "/spots/1.jpg",
      image_credit: "소심한책방 제공",
      image_source_url: "https://www.instagram.com/p/abc/",
    });
    expect(photoCredit(spot)).toEqual({ text: "소심한책방 제공", href: "https://www.instagram.com/p/abc/" });
  });

  it("원본 주소가 없거나 http(s) 가 아니면 글자만 보여 줍니다", () => {
    const base = { image_url: "/spots/1.jpg", image_credit: "직접 촬영" };
    expect(photoCredit(makeSpot(1, { ...base, image_source_url: null }))).toEqual({ text: "직접 촬영", href: null });
    expect(photoCredit(makeSpot(1, { ...base, image_source_url: "javascript:alert(1)" }))).toEqual({
      text: "직접 촬영",
      href: null,
    });
  });

  it("사진이나 출처 글이 없으면 표시하지 않습니다", () => {
    expect(photoCredit(makeSpot(1, { image_url: null, image_credit: "소심한책방 제공" }))).toBeNull();
    expect(photoCredit(makeSpot(1, { image_url: "/spots/1.jpg", image_credit: "  " }))).toBeNull();
  });
});
