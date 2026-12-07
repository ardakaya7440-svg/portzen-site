import { describe, expect, it } from "vitest";
import { brandAlt } from "@/components/cms/BrandStrip";

describe("brandAlt", () => {
  it("rakam/kisa adlar icin bos alt dondurur", () => {
    for (const n of ["1", "9", "12", "ab", "", "  ", null, undefined]) expect(brandAlt(n as string)).toBe("");
  });
  it("gercek marka adini korur", () => {
    expect(brandAlt("Acme Ltd")).toBe("Acme Ltd");
  });
  it("gizli (cogaltilmis) satirda her zaman bos", () => {
    expect(brandAlt("Acme Ltd", true)).toBe("");
  });
});
