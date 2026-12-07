import { describe, expect, it } from "vitest";
import { instagramUrl, mapSearchUrl, photoCredit } from "./photo";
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

describe("mapSearchUrl", () => {
  it("지역과 책방 이름으로 네이버 지도 검색 주소를 만듭니다", () => {
    const spot = makeSpot(1, { title: "소심한책방", area: "제주시" });
    expect(mapSearchUrl(spot)).toBe(
      `https://map.naver.com/p/search/${encodeURIComponent("제주시 소심한책방")}`,
    );
  });

  it("이름에 띄어쓰기나 기호가 있어도 주소가 깨지지 않게 인코딩합니다", () => {
    const url = mapSearchUrl(makeSpot(1, { title: "책방 소리소문 #2/3", area: "제주시" }));
    expect(url).not.toContain(" ");
    expect(url).not.toContain("#");
    expect(decodeURIComponent(url.split("/search/")[1])).toBe("제주시 책방 소리소문 #2/3");
  });
});

describe("instagramUrl", () => {
  it("인스타그램 주소면 그대로 돌려줍니다", () => {
    const url = "https://www.instagram.com/sorisomoonbooks/";
    expect(instagramUrl(makeSpot(1, { instagram_url: url }))).toBe(url);
  });

  it("없거나 인스타그램이 아닌 주소면 null — 엉뚱한 사이트로 보내지 않습니다", () => {
    expect(instagramUrl(makeSpot(1, {}))).toBeNull();
    expect(instagramUrl(makeSpot(1, { instagram_url: null }))).toBeNull();
    expect(instagramUrl(makeSpot(1, { instagram_url: "https://evil.example/instagram.com/" }))).toBeNull();
    expect(instagramUrl(makeSpot(1, { instagram_url: "javascript:alert(1)" }))).toBeNull();
  });
});
