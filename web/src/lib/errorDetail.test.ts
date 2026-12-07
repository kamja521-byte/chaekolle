import { describe, expect, it } from "vitest";
import { detailText } from "./errorDetail";

describe("detailText", () => {
  it("서버가 직접 낸 한 줄은 그대로", () => {
    expect(detailText({ detail: "먼저 숨긴 책방만 삭제할 수 있습니다." })).toBe("먼저 숨긴 책방만 삭제할 수 있습니다.");
  });
  it("검증 오류는 칸 이름을 한국어로 바꿔 모은다", () => {
    const data = { detail: [{ loc: ["body", "instagram_url"], msg: "형식이 틀림" }, { loc: ["body", "theme_tags", 0], msg: "x" }] };
    expect(detailText(data)).toBe("입력값을 확인해 주세요 — 인스타그램 주소: 형식이 틀림 / 테마: x");
  });
  it("정규식이 보이는 영어 문구는 쉬운 말로", () => {
    const data = { detail: [{ loc: ["body", "instagram_url"], msg: "String should match pattern '^https://...$'" }] };
    expect(detailText(data)).toBe("입력값을 확인해 주세요 — 인스타그램 주소: 주소 모양이 맞지 않아요");
  });
  it("모양을 모르면 null", () => {
    expect(detailText(null)).toBeNull();
    expect(detailText({ detail: [{}] })).toBeNull();
  });
});
