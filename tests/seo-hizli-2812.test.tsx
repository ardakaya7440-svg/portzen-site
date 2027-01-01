import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it, vi } from "vitest";
import { createElement } from "react";
import { renderHtml } from "./helpers/render";
import { ANA_SAYFA_H1, HeroKimlik } from "@/components/home/HeroKimlik";
import { IZMIR_ADRES, KAZAN_ADRES, ORG_ADRESLER, ORG_KONUMLAR } from "@/data/org-konumlar";
import { OFFICES } from "@/data/offices";
import { OG_GORSEL } from "@/lib/og-gorsel";
import { metadata as blogMeta } from "../app/blog/page";
import { generateMetadata as fiyatMetaUret } from "../app/fiyatlar/page";
import { metadata as waMeta } from "../app/whatsapp-ai-asistani/page";

const oku = (p: string) => readFileSync(join(process.cwd(), p), "utf8");
/** Kök şablon: "%s — PORTZEN" */
const sablon = (t: string) => `${t} — PORTZEN`;
const markaSay = (t: string) => (t.match(/PORTZEN/gi) ?? []).length;

describe("ana sayfa H1: hizmet cümlesi", () => {
  it("HeroKimlik tek H1 üretir; H1 hizmet cümlesidir, marka <p>'de", async () => {
    const html = await renderHtml(createElement(HeroKimlik, { cta: createElement("a", { href: "#x" }, "w") }));
    const h1ler = [...html.matchAll(/<h1[^>]*>(.*?)<\/h1>/gs)].map((m) => m[1].replace(/<[^>]+>/g, ""));
    expect(h1ler).toHaveLength(1);
    expect(h1ler[0].replace(/&#x27;|&#39;/g, "'")).toBe(ANA_SAYFA_H1);
    expect(h1ler[0]).not.toBe("PORTZEN");
    expect(html).toMatch(/<p[^>]*>PORTZEN<\/p>/);
    expect(html).not.toMatch(/<h1[^>]*>\s*PORTZEN\s*<\/h1>/);
  });
  it("H1 yeni iddia içermez: yalnız sitedeki hizmet ve konum ifadeleri", () => {
    expect(ANA_SAYFA_H1).toMatch(/İzmir/);
    expect(ANA_SAYFA_H1).toMatch(/sosyal medya/i);
    expect(ANA_SAYFA_H1).toMatch(/otomasyon/i);
    expect(ANA_SAYFA_H1).not.toMatch(/yazılım|eğitim|danışmanlık/i);
    expect(ANA_SAYFA_H1).toMatch(/ajans/i);
    expect(ANA_SAYFA_H1).not.toMatch(/WhatsApp|sunucu|bot|onion/i); // ikinci plan hizmetler H1'de değil
    expect(ANA_SAYFA_H1.length).toBeLessThanOrEqual(90);
    // Her anahtar ifade site metinlerinde zaten geçiyor
    const sayfa = oku("app/page.tsx") + oku("app/layout.tsx");
    for (const k of ["sosyal medya", "otomasyon", "ajans"]) expect(sayfa.toLowerCase()).toContain(k.toLowerCase());
  });
  it("ana sayfa kaynağı H1'i HeroKimlik'ten alır; sayfada ikinci H1 yok", () => {
    const src = oku("app/page.tsx");
    expect(src).toMatch(/<HeroKimlik/);
    expect(src.match(/<h1/g) ?? []).toHaveLength(0);
  });
  it("kök başlık/açıklama sosyal medya + otomasyon yönünde (01.01.2027)", () => {
    // app/layout.tsx next/font/local yüzünden vitest'te import edilemez; kaynaktan doğrulanır.
    const src = oku("app/layout.tsx");
    expect(src).toContain('default: "PORTZEN — Sosyal medya yönetimi ve iş otomasyonu | İzmir"');
    expect(src).toContain('template: "%s — PORTZEN"');
    expect(src).toMatch(/Kazan/);
    expect(src).toMatch(/alternateName: \["PORTZEN AI", "PORTZEN"\]/);
    expect(src).toContain("address: ORG_ADRESLER");
  });
});

describe("blog başlıkları: marka bir kez", () => {
  const kaynaklar = ["app/blog/[slug]/page.tsx", "app/blog/kategori/[kategori]/page.tsx", "app/blog/sayfa/[number]/page.tsx"];
  it("şablonla birleşen <title> değerlerinde PORTZEN tek geçer", () => {
    for (const k of kaynaklar) {
      const src = oku(k);
      // title alanları (openGraph.title hariç: onlara şablon uygulanmaz)
      const basliklar = [...src.matchAll(/^\s{2,4}title: (`[^`]*`|"[^"]*")/gm)].map((m) => m[1].slice(1, -1));
      if (!k.includes("[slug]")) expect(basliklar.length, k).toBeGreaterThan(0); // [slug]: başlık post.title değişkeni (aşağıda ayrıca doğrulanır)
      for (const b of basliklar) expect(markaSay(sablon(b)), `${k}: ${b}`).toBe(1);
    }
    expect(oku(kaynaklar[0])).toMatch(/: post\.title,/);
  });
  it("blog dizin sayfası absolute başlıkta marka bir kez", () => {
    const t = (blogMeta.title as { absolute: string }).absolute;
    expect(markaSay(t)).toBe(1);
  });
  it("seoTitle'lı yazılar absolute: marka bir kez ('PORTZEN Blog')", () => {
    expect(oku(kaynaklar[0])).toMatch(/absolute: `\$\{post\.seoTitle\} — PORTZEN Blog`/);
  });
});

describe("og:image: openGraph tanımlayan sayfalar görsel taşır", () => {
  it("OG_GORSEL gerçek dosyaya işaret eder", () => {
    expect(OG_GORSEL[0].url).toBe("https://portzenai.com/og-image.png");
    expect(() => readFileSync(join(process.cwd(), "public/og-image.png"))).not.toThrow();
  });
  it("metadata nesneleri", async () => {
    const fiyatMeta = await fiyatMetaUret();
    for (const m of [blogMeta, fiyatMeta, waMeta]) expect((m.openGraph as { images?: unknown }).images).toEqual(OG_GORSEL);
  });
  it.each([
    "app/whatsapp-ai-asistani/[sektor]/page.tsx",
    "app/web-tasarim/[sektor]/page.tsx",
    "app/crm-otomasyonu/[sektor]/page.tsx",
    "app/instagram-dm-otomasyonu/[sektor]/page.tsx",
    "app/ai-reklam-videosu/[sektor]/page.tsx",
    "app/blog/kategori/[kategori]/page.tsx",
    "app/blog/sayfa/[number]/page.tsx"
  ])("%s openGraph.images ekli", (f) => {
    expect(oku(f)).toMatch(/openGraph: \{\n\s+images: OG_GORSEL,/);
  });
});

describe("yapılandırma", () => {
  it("x-powered-by kapalı", () => {
    expect(oku("next.config.mjs")).toMatch(/poweredByHeader: false/);
  });
});

describe("Organization konumları (İzmir + Kazan)", () => {
  it("adresler önceki şemadaki metinlerle aynı; location iki ayrı Place", () => {
    expect(IZMIR_ADRES.streetAddress).toBe("Adatepe Mah., Doğuş Cd. No:207 D:Z, Merkez Yerleşke");
    expect(IZMIR_ADRES.addressLocality).toBe("Buca");
    expect(KAZAN_ADRES.streetAddress).toBe("IT Park, Peterburgskaya ul. 52");
    expect(KAZAN_ADRES.addressCountry).toBe("RU");
    expect(ORG_ADRESLER).toHaveLength(2);
    expect(ORG_KONUMLAR.map((k) => k["@type"])).toEqual(["Place", "Place"]);
    expect(ORG_KONUMLAR.map((k) => k.address.addressLocality)).toEqual(["İzmir", "Kazan"]);
    expect(() => JSON.parse(JSON.stringify(ORG_KONUMLAR))).not.toThrow();
  });
  it("C2: Place düğümlerinde @id var, yalnız şehir/ülke bilgisi var (sokak, posta kodu, telefon yok)", () => {
    expect(ORG_KONUMLAR.map((k) => k["@id"])).toEqual([
      "https://portzenai.com/#ofis-izmir",
      "https://portzenai.com/#ofis-kazan"
    ]);
    for (const k of ORG_KONUMLAR) {
      expect(Object.keys(k.address).sort()).toEqual(["@type", "addressCountry", "addressLocality"]);
      expect(k).not.toHaveProperty("telephone");
    }
  });
  it("layout şeması location kullanır; ofis listesiyle (OFFICES) tutarlı", () => {
    expect(oku("app/layout.tsx")).toContain("location: ORG_KONUMLAR");
    expect(OFFICES.map((o) => o.city)).toEqual(["İzmir", "Kazan"]);
  });
});

describe("robots: AI botlarına açık izin, gizli yollar korunur", () => {
  it("üretimde * ve AI grubu aynı disallow'u taşır; hazırlıkta hepsi kapalı", async () => {
    vi.resetModules();
    vi.doMock("@/lib/site-env", () => ({ IS_PRODUCTION_SITE: true }));
    const prod = (await import("../app/robots")).default();
    const kurallar = prod.rules as { userAgent: string | string[]; allow?: string; disallow?: string[] }[];
    expect(kurallar).toHaveLength(2);
    expect(kurallar[0].userAgent).toBe("*");
    expect(kurallar[1].userAgent).toEqual(expect.arrayContaining(["GPTBot", "ClaudeBot", "PerplexityBot", "Google-Extended"]));
    expect(kurallar[1].disallow).toEqual(kurallar[0].disallow);
    expect(kurallar[1].disallow).toEqual(["/api/", "/admin", "/git/"]);
    expect(prod.sitemap).toBe("https://portzenai.com/sitemap.xml");
    vi.resetModules();
    vi.doMock("@/lib/site-env", () => ({ IS_PRODUCTION_SITE: false }));
    const stg = (await import("../app/robots")).default();
    expect(stg.rules).toEqual([{ userAgent: "*", disallow: "/" }]);
    vi.doUnmock("@/lib/site-env");
  });
});

describe("C1: title, description ve anahtar kelimeler", () => {
  const src = oku("app/layout.tsx");
  const title = /default: "([^"]+)"/.exec(src)![1];
  const desc = /  description:\s*\n?\s*"([^"]+)"/.exec(src)![1];
  it("title < 60, description < 160; sosyal medya + otomasyon; eğitim/danışmanlık yok", () => {
    expect(title.length).toBeLessThan(60);
    expect(desc.length).toBeLessThan(160);
    for (const t of [title, desc]) {
      expect(t).toMatch(/sosyal medya/i);
      expect(t).toMatch(/otomasyon/i);
      expect(t).not.toMatch(/eğitim|danışmanlık/i);
    }
  });
});

describe("C3: llms.txt", () => {
  const txt = oku("public/llms.txt");
  const basliklar = [...txt.matchAll(/^## (.+)$/gm)].map((m) => m[1]);
  it("bölüm sırası: sosyal medya, otomasyon, fiyatlar, web ve yazılım önde", () => {
    expect(basliklar.slice(0, 4)).toEqual(["Sosyal medya hizmetleri", "Otomasyon hizmetleri", "Fiyatlar", "Web ve yazılım"]);
  });
  it("iki ofis var; eğitim/danışmanlık/7 kişi yok; sunucu/onion yalnız 'Diğer hizmetler' bölümünde (sonda)", () => {
    expect(txt).toMatch(/İzmir/);
    expect(txt).toMatch(/Kazan/);
    expect(txt).not.toMatch(/eğitim|danışmanlık|7 kişi/i);
    const diger = txt.indexOf("## Diğer hizmetler");
    expect(diger).toBeGreaterThan(txt.indexOf("## Ofisler"));
    expect(txt.slice(0, diger)).not.toMatch(/onion|sunucu|Coolify/i);
    expect(txt.slice(diger)).toMatch(/onion-web-sitesi/);
  });
  it("production'daki tüm bağlantılar korunur (92 satır + ek bölüm bağlantıları)", () => {
    const linkler = (txt.match(/https:\/\/portzenai\.com\//g) ?? []).length;
    expect(linkler).toBeGreaterThanOrEqual(92);
  });
});
