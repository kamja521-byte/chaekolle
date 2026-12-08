// 언어 고르기와 책방 번역(순수 함수) 테스트. 화면 없이 돌립니다.
import { describe, expect, it } from "vitest";
import { filterSpots } from "./explore";
import { LANGS, parseLang } from "./i18n";
import { MESSAGES } from "./messages";
import { mapUrl } from "./photo";
import { SAMPLE_SPOTS } from "./sample-spots";
import { localizeSpot, localizeSpots, tagLabel, townLabel } from "./spot-i18n";

const SOSIM = SAMPLE_SPOTS[0];

describe("parseLang", () => {
  it("정해 둔 네 언어만 받고, 나머지는 한국어", () => {
    expect(parseLang("ja")).toBe("ja");
    expect(parseLang("fr")).toBe("ko");
    expect(parseLang(null)).toBe("ko");
  });
});

describe("localizeSpot", () => {
  it("한국어면 손대지 않는다", () => {
    expect(localizeSpot(SOSIM, "ko")).toBe(SOSIM);
  });

  it("이름 · 소개 · 분류 · 지역은 바꾸고, 주소 · 테마 값 · 위치는 한국어 그대로", () => {
    const en = localizeSpot(SOSIM, "en");
    expect(en.title).toBe("Sosimhan Bookstore");
    expect(en.title_ko).toBe("소심한책방");
    expect(en.area).toBe("Jeju City");
    expect(en.area_ko).toBe("제주시");
    expect(en.category).toBe("Independent bookshop");
    expect(en.address).toBe(SOSIM.address);
    expect(en.theme_tags).toEqual(SOSIM.theme_tags);
    expect([en.lat, en.lng]).toEqual([SOSIM.lat, SOSIM.lng]);
    expect(en.overview).toMatch(/before you visit/);
  });

  it("'○○ 제공' 사진 출처를 그 언어로", () => {
    expect(localizeSpot(SOSIM, "en").image_credit).toBe("Courtesy of Sosimhan Bookstore");
    expect(localizeSpot(SOSIM, "zh").image_credit).toBe("小心书店 提供");
  });

  it("번역이 없는 책방은 한국어 글 그대로(빈칸이 되지 않게)", () => {
    const unknown = { ...SOSIM, id: 999, title: "새 책방", category: "새 분류" };
    const ja = localizeSpot(unknown, "ja");
    expect(ja.title).toBe("새 책방");
    expect(ja.overview).toBe(SOSIM.overview);
    expect(ja.category).toBe("새 분류");
  });

  it("모든 책방이 세 언어 모두에서 한국어와 다른 이름 · 소개 글을 갖는다", () => {
    for (const lang of LANGS.filter((l) => l !== "ko")) {
      for (const spot of SAMPLE_SPOTS) {
        const done = localizeSpot(spot, lang);
        expect(done.overview, `${lang} ${spot.title}`).not.toBe(spot.overview);
        expect(done.one_liner, `${lang} ${spot.title}`).not.toBe(spot.one_liner);
        expect(done.category, `${lang} ${spot.category}`).not.toBe(spot.category);
        expect(done.area, `${lang} ${spot.area}`).not.toBe(spot.area);
        for (const tag of spot.theme_tags) expect(tagLabel(tag, lang), `${lang} ${tag}`).not.toBe(tag);
      }
    }
  });
});

describe("라벨", () => {
  it("표에 있으면 번역, 없으면 한국어 그대로", () => {
    expect(tagLabel("북카페", "ja")).toBe("ブックカフェ");
    expect(townLabel("구좌읍", "en")).toBe("Gujwa-eup");
    expect(townLabel("없는동", "en")).toBe("없는동");
    expect(tagLabel("북카페", "ko")).toBe("북카페");
  });
});

describe("외국어 화면에서도 한국 지도 · 한국어 검색이 된다", () => {
  it("지도 링크는 한국어 이름으로", () => {
    expect(mapUrl(localizeSpot(SOSIM, "en"))).toBe(mapUrl(SOSIM));
    const labas = SAMPLE_SPOTS[1];
    expect(mapUrl(localizeSpot(labas, "zh"))).toBe(mapUrl(labas)); // 위치가 없어 이름 검색인 경우
  });

  it("영어 화면에서 영어 · 한국어 이름 모두로 찾는다", () => {
    const spots = localizeSpots(SAMPLE_SPOTS, "en");
    expect(filterSpots(spots, { q: "manchun" }).map((s) => s.id)).toEqual([5]);
    expect(filterSpots(spots, { q: "만춘" }).map((s) => s.id)).toEqual([5]);
    expect(filterSpots(spots, { theme: "북카페" }).map((s) => s.id)).toEqual([4]); // 테마 값은 한국어 그대로
  });
});

describe("화면 문구", () => {
  it("모든 언어의 문구가 비어 있지 않다(한국어 전용 addressNote 빼고)", () => {
    for (const lang of LANGS) {
      const { BRAND, NAV_ITEMS, COURSE } = MESSAGES[lang];
      for (const [key, value] of Object.entries(BRAND)) {
        if (key === "addressNote" && lang === "ko") continue;
        // 숫자 · 이름을 받는 문구는 아무 값이나 넣어 글이 나오는지만 봅니다.
        const text = typeof value === "function" ? (value as unknown as (arg: unknown) => string)(2) : value;
        expect(String(text).trim(), `${lang}.${key}`).not.toBe("");
      }
      expect(NAV_ITEMS.map((item) => item.href)).toEqual(MESSAGES.ko.NAV_ITEMS.map((item) => item.href));
      expect(COURSE.name("X")).toContain("X");
    }
  });
});
