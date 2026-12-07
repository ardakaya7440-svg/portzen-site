import { describe, expect, it } from "vitest";
import sitemap from "../app/sitemap";
import { getAllPostsMeta } from "@/lib/blog";

describe("sitemap lastmod", () => {
  const entries = sitemap();
  it("URL sayisi degismez ve tekil", () => {
    expect(entries.length).toBeGreaterThan(400);
    expect(new Set(entries.map((e) => e.url)).size).toBe(entries.length);
  });
  it("iki cagri ayni sonucu verir (zamana bagli degil)", () => {
    expect(JSON.stringify(sitemap())).toBe(JSON.stringify(entries));
  });
  it("lastModified olan her kayit blog tarihlerinden biridir (statik sayfalarda yok)", () => {
    const tarihler = new Set(getAllPostsMeta().map((p) => new Date(p.updatedAt ?? p.publishedAt).getTime()));
    const nesne = entries.filter((e) => e.lastModified);
    for (const e of nesne) expect(tarihler.has(new Date(e.lastModified as Date).getTime())).toBe(true);
    const home = entries.find((e) => e.url === "https://portzenai.com")!;
    expect(home.lastModified).toBeUndefined();
  });
});
