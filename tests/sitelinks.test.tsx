import { describe, expect, it, vi } from "vitest";
import { createElement } from "react";
import { renderHtml } from "./helpers/render";
import sitemap from "../app/sitemap";
import { breadcrumbSchema } from "@/lib/breadcrumb";
import { hizmetMetadata } from "@/lib/service-meta";
import { metadata as iletisimMeta } from "../app/iletisim/layout";
import { metadata as webYazilimMeta } from "../app/hizmetler/web-yazilim/layout";
import { metadata as mobilUygMeta } from "../app/hizmetler/mobil-uygulama/layout";
import { metadata as mobilOyunMeta } from "../app/hizmetler/mobil-oyun/layout";
import { metadata as hakkimizdaMeta } from "../app/hakkimizda/page";
import { metadata as blogMeta } from "../app/blog/page";
import { BreadcrumbJsonLd } from "@/components/layout/BreadcrumbJsonLd";

vi.mock("next/navigation", () => ({ usePathname: () => "/" }));

const canon = (m: { alternates?: { canonical?: unknown } }) => String(m.alternates?.canonical);
const titleOf = (m: { title?: unknown }) => String((m.title as { absolute?: string })?.absolute ?? m.title);

describe("BreadcrumbList uretici", () => {
  const s = breadcrumbSchema([{ name: "Fiyatlar", path: "/fiyatlar" }]);
  it("sekil: Anasayfa(1) + sayfa(2), mutlak https URL", () => {
    expect(s["@type"]).toBe("BreadcrumbList");
    expect(s.itemListElement.map((x) => x.position)).toEqual([1, 2]);
    expect(s.itemListElement[0]).toMatchObject({ name: "Anasayfa", item: "https://portzenai.com" });
    expect(s.itemListElement[1]).toMatchObject({ name: "Fiyatlar", item: "https://portzenai.com/fiyatlar" });
  });
  it("sayfaya basilan JSON-LD ayrisir", async () => {
    const html = await renderHtml(createElement(BreadcrumbJsonLd, { items: [{ name: "Blog", path: "/blog" }] }));
    const m = html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s);
    expect(m).toBeTruthy();
    expect(JSON.parse(m![1].replace(/&quot;/g, '"'))["@type"]).toBe("BreadcrumbList");
  });
});

describe("kendine isaret eden canonical ve ayri basliklar", () => {
  const sayfalar: [string, { title?: unknown; alternates?: { canonical?: unknown } }][] = [
    ["/iletisim", iletisimMeta],
    ["/hizmetler/web-yazilim", webYazilimMeta],
    ["/hizmetler/mobil-uygulama", mobilUygMeta],
    ["/hizmetler/mobil-oyun", mobilOyunMeta],
    ["/hakkimizda", hakkimizdaMeta],
    ["/blog", blogMeta]
  ];
  it.each(sayfalar)("%s canonical kendisi", (yol, m) => {
    expect(canon(m)).toBe(`https://portzenai.com${yol}`);
  });
  it("basliklar tekil ve ana sayfa basligi degil", () => {
    const t = sayfalar.map(([, m]) => titleOf(m));
    expect(new Set(t).size).toBe(t.length);
    for (const x of t) expect(x).not.toMatch(/Sosyal medya yönetimi ve kişiye özel yazılım \| İzmir/);
  });
  it("hizmetMetadata bilinmeyen slug icin bos", () => {
    expect(hizmetMetadata("yok")).toEqual({});
  });
});

describe("sitemap anahtar sayfalar", () => {
  const urls = sitemap().map((e) => e.url);
  it.each(["", "/fiyatlar", "/iletisim", "/hakkimizda", "/blog", "/web-tasarim", "/sosyal-medya-yonetimi",
    "/hizmetler/web-yazilim", "/hizmetler/mobil-uygulama", "/hizmetler/mobil-oyun"])("%s sitemap'te", (yol) => {
    expect(urls).toContain(`https://portzenai.com${yol}`);
  });
  it("hepsi mutlak https, sonda egik cizgi yok", () => {
    for (const u of urls) {
      expect(u.startsWith("https://portzenai.com")).toBe(true);
      expect(u.endsWith("/")).toBe(false);
    }
  });
});

describe("navbar taranabilir <a href> baglantilari", () => {
  it("ana menu ve hizmet baglantilari SSR HTML'de href olarak var", async () => {
    const { Navbar } = await import("@/components/navbar/Navbar");
    const html = await renderHtml(createElement(Navbar));
    const hrefs = new Set([...html.matchAll(/<a [^>]*href="([^"]+)"/g)].map((m) => m[1]));
    for (const yol of ["/fiyatlar", "/hakkimizda", "/blog", "/iletisim", "/web-tasarim", "/sosyal-medya-yonetimi",
      "/hizmetler/web-yazilim", "/hizmetler/mobil-uygulama"]) {
      expect(hrefs.has(yol), yol).toBe(true);
    }
  });
});
