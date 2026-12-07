import { describe, expect, it } from "vitest";
import { shortDateTime } from "./date";

describe("shortDateTime", () => {
  it("UTC 시각을 서울 시각으로", () => {
    expect(shortDateTime("2026-12-07T06:20:00+00:00")).toBe("12월 7일 15:20");
  });
  it("없거나 엉뚱하면 -", () => {
    expect(shortDateTime(null)).toBe("-");
    expect(shortDateTime("abc")).toBe("-");
  });
});
