import { describe, expect, it, vi } from "vitest";
import { createElement } from "react";
import { renderHtml } from "./helpers/render";
import { getDb } from "@/server/db";
import {
  MIESPI_COPY,
  MIESPI_INFO_URL,
  MIESPI_INFRA_SLUGS,
  MIESPI_SIGNUP_URL,
  PLACEMENTS,
  miespiGo,
  normalizePlacement,
  targetUrlFor
} from "@/lib/miespi";
import { GET } from "../app/git/miespi/route";
import { MiespiBlock } from "@/components/partner/MiespiBlock";
import { Footer } from "@/components/layout/Footer";
import { INFRA_SERVICES } from "@/data/infra-services";
import robots from "../app/robots";
import sitemap from "../app/sitemap";

vi.mock("next/navigation", () => ({ usePathname: () => "/" }));

const CHROME = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36";
const req = (q: string, init?: RequestInit) => new Request(`https://portzenai.com/git/miespi${q}`, init);

describe("miespi baglantilari ve yerlesim anahtarlari", () => {
  it("kayit ve bilgi URL'leri tam olarak istenen biçimde", () => {
    expect(MIESPI_SIGNUP_URL).toBe("https://miespi.com/kayit?ref=portzen&plan=business-free");
    expect(MIESPI_INFO_URL).toBe("https://miespi.com/business?ref=portzen");
  });
  it("bilinmeyen/bos/prototip anahtarlar 'diger' olur", () => {
    for (const k of [null, undefined, "", "x", "__proto__", "constructor", "toString"]) expect(normalizePlacement(k)).toBe("diger");
    expect(normalizePlacement("footer")).toBe("footer");
  });
  it("her '-bilgi' yerlesimi bilgi, digerleri (footer/diger haric) kayit hedefidir", () => {
    for (const [k, t] of Object.entries(PLACEMENTS)) {
      if (k.endsWith("-bilgi") || k === "footer" || k === "diger") expect(t).toBe("info");
      else expect(t).toBe("signup");
    }
    expect(targetUrlFor("altyapi-hub")).toBe(MIESPI_SIGNUP_URL);
    expect(targetUrlFor("footer")).toBe(MIESPI_INFO_URL);
  });
  it("miespi altyapi slug'lari gercek hizmetlerdir ve her biri yerlesim anahtarina sahiptir", () => {
    const slugs = new Set(INFRA_SERVICES.map((s) => s.slug));
    for (const s of MIESPI_INFRA_SLUGS) {
      expect(slugs.has(s)).toBe(true);
      expect(PLACEMENTS).toHaveProperty(`altyapi-${s}`);
      expect(PLACEMENTS).toHaveProperty(`altyapi-${s}-bilgi`);
    }
  });
});

describe("metin: yalniz izinli iddialar", () => {
  const all = Object.values(MIESPI_COPY).join(" ");
  it("istenen ifadeler var", () => {
    expect(MIESPI_COPY.heading).toBe("İşiniz için Miespi");
    expect(MIESPI_COPY.eyebrow).toBe("PORTZEN'in önerdiği dijital çalışma alanı");
    expect(MIESPI_COPY.cta).toBe("Miespi Business'ı ücretsiz deneyin");
    expect(MIESPI_COPY.footerTitle).toBe("Partner / Önerilen çözümler");
  });
  it("izinli iddialar geciyor; henuz olmayan ozellikler (ozel alan adi vb.) iddia edilmiyor", () => {
    expect(all).toContain("reklamsız");
    expect(all).toContain("Türkiye'deki kendi sunucularında");
    expect(all).toContain("kullanıcının anahtarıyla şifreli");
    expect(all).toContain("uçtan uca şifreleme");
    expect(all.toLowerCase()).not.toMatch(/özel alan|alan adı|custom domain|garanti|%100/);
  });
});

describe("/git/miespi yonlendirmesi", () => {
  it("302, dogru hedef, noindex, onbellek yok", async () => {
    const r = await GET(req("?k=altyapi-hub"));
    expect(r.status).toBe(302);
    expect(r.headers.get("location")).toBe(MIESPI_SIGNUP_URL);
    expect(r.headers.get("x-robots-tag")).toBe("noindex, nofollow");
    expect(r.headers.get("cache-control")).toBe("no-store");
    expect(r.headers.get("set-cookie")).toBeNull();
    const f = await GET(req("?k=footer"));
    expect(f.headers.get("location")).toBe(MIESPI_INFO_URL);
  });
  it("hedef istekten gelmez: acik yonlendirme (open redirect) yok", async () => {
    const r = await GET(req("?k=https://evil.example&url=https://evil.example&to=//evil.example"));
    expect([MIESPI_SIGNUP_URL, MIESPI_INFO_URL]).toContain(r.headers.get("location"));
    expect(r.headers.get("location")).toMatch(/^https:\/\/miespi\.com\//);
  });
  it("gunluk+yerlesim sayaci artar; bilinmeyen anahtar 'diger'e yazilir; kisisel veri sutunu yok", async () => {
    const db = await getDb();
    await db.query(`delete from miespi_clicks`);
    for (let i = 0; i < 3; i++) await GET(req("?k=altyapi-hub", { headers: { "x-forwarded-for": "203.0.113.9", "user-agent": CHROME, cookie: "a=b" } }));
    await GET(req("?k=altyapi-hub-bilgi", { headers: { "user-agent": CHROME } }));
    await GET(req("?k=uydurma", { headers: { "user-agent": CHROME } }));
    const rows = (await db.query<{ placement: string; n: number }>(`select placement, n from miespi_clicks order by placement`)).rows;
    expect(rows.map((r) => [r.placement, Number(r.n)])).toEqual([
      ["altyapi-hub", 3],
      ["altyapi-hub-bilgi", 1],
      ["diger", 1]
    ]);
    const cols = (await db.query<{ column_name: string }>(`select column_name from information_schema.columns where table_name='miespi_clicks'`)).rows.map((r) => r.column_name).sort();
    expect(cols).toEqual(["day", "n", "placement"]);
    const dump = JSON.stringify((await db.query(`select * from miespi_clicks`)).rows);
    expect(dump).not.toMatch(/203\.0\.113|Mozilla|Chrome/);
  });
  it("DB hatasinda bile yonlendirir", async () => {
    const db = await getDb();
    await db.query(`alter table miespi_clicks rename to miespi_clicks_x`);
    try {
      const r = await GET(req("?k=footer", { headers: { "user-agent": CHROME } }));
      expect(r.status).toBe(302);
      expect(r.headers.get("location")).toBe(MIESPI_INFO_URL);
    } finally {
      await db.query(`alter table miespi_clicks_x rename to miespi_clicks`);
    }
  });
});

describe("yerlesimler (SSR HTML)", () => {
  it("blok: tek h2, h3 yok, h1 yok; baglantilar noopener ve /git/miespi uzerinden; dogrudan miespi.com yok", async () => {
    const html = await renderHtml(createElement(MiespiBlock, { placement: "altyapi-hub" }));
    expect(html.match(/<h2[ >]/g)).toHaveLength(1);
    expect(html).not.toMatch(/<h[13-6][ >]/);
    expect(html).toContain("İşiniz için Miespi");
    expect(html).toContain("PORTZEN&#x27;in önerdiği dijital çalışma alanı");
    expect(html).toContain("Miespi Business&#x27;ı ücretsiz deneyin");
    expect(html).toContain('href="/git/miespi?k=altyapi-hub"');
    expect(html).toContain('href="/git/miespi?k=altyapi-hub-bilgi"');
    expect(html.match(/<a [^>]*>/g)!.every((a) => a.includes('rel="noopener"'))).toBe(true);
    expect(html).not.toContain("miespi.com");
    expect(html).not.toMatch(/<script|onclick|popup|modal/i);
  });
  it("footer: 'Partner / Önerilen çözümler' + sayaclı bilgi baglantisi; mevcut footer baglantilari korunur", async () => {
    const html = await renderHtml(createElement(Footer));
    expect(html).toContain("Partner / Önerilen çözümler");
    expect(html).toMatch(/<a href="\/git\/miespi\?k=footer" rel="noopener"[^>]*>Miespi Business/);
    expect(html).toContain('href="/hizmetler/web-yazilim"');
    expect(html).toContain('href="/fiyatlar"');
    expect(html.match(/<h1[ >]/g)).toBeNull();
  });
  it("sayfalarda blok baglanmis (kaynak denetimi)", async () => {
    const fs = await import("node:fs");
    for (const f of ["app/hizmetler/web-yazilim/page.tsx", "app/hizmetler/sunucu-ve-altyapi/page.tsx", "app/hizmetler/[slug]/page.tsx"]) {
      expect(fs.readFileSync(f, "utf8")).toContain("<MiespiBlock");
    }
  });
});

describe("SEO", () => {
  it("/git/miespi sitemap'te yok; robots /git/ yolunu engeller (bot ayrimi: iyi niyetli tarayicilar takip etmesin), rota noindex basligi tasir", () => {
    expect(sitemap().some((u) => u.url.includes("/git/"))).toBe(false);
    const r = robots();
    const rules = (Array.isArray(r.rules) ? r.rules : [r.rules])[0];
    expect(rules.disallow).toContain("/git/");
  });
});
