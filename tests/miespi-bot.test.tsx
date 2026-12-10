import { createHmac } from "node:crypto";
import { describe, expect, it, vi, beforeEach } from "vitest";
import { NextRequest } from "next/server";
import { PGlite } from "@electric-sql/pglite";
import { getDb } from "@/server/db";
import { MIGRATIONS } from "@/server/schema";
import { isBotRequest, isBotUserAgent } from "@/lib/bot-ua";
import { GET, HEAD } from "../app/git/miespi/route";
import robots from "../app/robots";
import { proxy, config as proxyConfig } from "../proxy";
import { renderHtml } from "./helpers/render";

const session = vi.hoisted(() => ({ value: null as null | { sub: string } }));
vi.mock("@/server/auth", () => ({ getSession: async () => session.value }));
vi.mock("next/navigation", () => ({
  usePathname: () => "/",
  redirect: (to: string) => {
    throw new Error(`NEXT_REDIRECT:${to}`);
  }
}));

const BROWSERS = {
  chromeWin: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36",
  chromeMac: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36",
  chromeAndroid: "Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Mobile Safari/537.36",
  chromeAndroidCubot: "Mozilla/5.0 (Linux; Android 11; Cubot X30) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36",
  safariMac: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Safari/605.1.15",
  safariIphone: "Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1",
  firefoxWin: "Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:128.0) Gecko/20100101 Firefox/128.0",
  firefoxAndroid: "Mozilla/5.0 (Android 14; Mobile; rv:128.0) Gecko/128.0 Firefox/128.0",
  edgeWin: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36 Edg/130.0.0.0"
};

const BOTS = {
  googlebot: "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)",
  googleMobile: "Mozilla/5.0 (Linux; Android 6.0.1; Nexus 5X Build/MMB29P) AppleWebKit/537.36 Chrome/130.0.0.0 Mobile Safari/537.36 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)",
  bingbot: "Mozilla/5.0 (compatible; bingbot/2.0; +http://www.bing.com/bingbot.htm)",
  applebot: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_5) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/13.1.1 Safari/605.1.15 (Applebot/0.1; +http://www.apple.com/go/applebot)",
  duck: "DuckDuckBot/1.1; (+http://duckduckgo.com/duckduckbot.html)",
  yandex: "Mozilla/5.0 (compatible; YandexBot/3.0; +http://yandex.com/bots)",
  baidu: "Mozilla/5.0 (compatible; Baiduspider/2.0; +http://www.baidu.com/search/spider.html)",
  ahrefs: "Mozilla/5.0 (compatible; AhrefsBot/7.0; +http://ahrefs.com/robot/)",
  semrush: "Mozilla/5.0 (compatible; SemrushBot/7~bl; +http://www.semrush.com/bot.html)",
  mj12: "Mozilla/5.0 (compatible; MJ12bot/v1.4.8; http://mj12bot.com/)",
  petal: "Mozilla/5.0 (compatible; PetalBot;+https://webmaster.petalsearch.com/site/petalbot)",
  gpt: "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; GPTBot/1.1; +https://openai.com/gptbot)",
  claude: "Mozilla/5.0 (compatible; ClaudeBot/1.0; +claudebot@anthropic.com)",
  ccbot: "CCBot/2.0 (https://commoncrawl.org/faq/)",
  perplexity: "Mozilla/5.0 (compatible; PerplexityBot/1.0; +https://perplexity.ai/perplexitybot)",
  facebook: "facebookexternalhit/1.1 (+http://www.facebook.com/externalhit_uatext.php)",
  twitter: "Twitterbot/1.0",
  linkedin: "LinkedInBot/1.0 (compatible; Mozilla/5.0; Apache-HttpClient +http://www.linkedin.com)",
  slack: "Slackbot-LinkExpanding 1.0 (+https://api.slack.com/robots)",
  whatsapp: "WhatsApp/2.23.20.0 A",
  telegram: "TelegramBot (like TwitterBot)",
  discord: "Mozilla/5.0 (compatible; Discordbot/2.0; +https://discordapp.com)",
  headless: "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/130.0.0.0 Safari/537.36",
  pyreq: "python-requests/2.31.0",
  curl: "curl/8.5.0",
  wget: "Wget/1.21.4",
  go: "Go-http-client/2.0",
  nodefetch: "node-fetch/1.0 (+https://github.com/bitinn/node-fetch)",
  axios: "axios/1.6.8",
  genericBot: "SomeNewBot/3.1",
  genericCrawler: "AcmeCrawler 1.0",
  genericSpider: "Mozilla/5.0 (compatible; FooSpider/1.0)",
  genericPreview: "LinkPreview Service",
  mystery: "Foobot/1.0"
};

const req = (q: string, init?: RequestInit) => new Request(`https://portzenai.com/git/miespi${q}`, init);
const counts = async (table: string) =>
  (await (await getDb()).query<{ placement: string; n: number }>(`select placement, n from ${table} order by placement`)).rows.map((r) => [r.placement, Number(r.n)]);

describe("bot siniflandirici", () => {
  it("gercek tarayici UA'lari (Chrome/Safari/Firefox, mobil+masaustu) insan sayilir", () => {
    for (const [name, ua] of Object.entries(BROWSERS)) expect([name, isBotUserAgent(ua)]).toEqual([name, false]);
    expect(Object.keys(BROWSERS).length).toBeGreaterThanOrEqual(9);
  });
  it("bilinen bot/arac/onizleme UA'lari bot sayilir", () => {
    for (const [name, ua] of Object.entries(BOTS)) expect([name, isBotUserAgent(ua)]).toEqual([name, true]);
    expect(Object.keys(BOTS).length).toBeGreaterThanOrEqual(30);
  });
  it("bos / yok / bosluk UA bot", () => {
    for (const ua of ["", "   ", null, undefined]) expect(isBotUserAgent(ua)).toBe(true);
    expect(isBotRequest(req("?k=footer"))).toBe(true);
  });
  it("HEAD ve on-getirme basliklari bot (gercek tarayici UA'siyla bile)", () => {
    const ua = { "user-agent": BROWSERS.chromeWin };
    expect(isBotRequest(req("?k=footer", { headers: ua }))).toBe(false);
    expect(isBotRequest(req("?k=footer", { method: "HEAD", headers: ua }))).toBe(true);
    expect(isBotRequest(req("?k=footer", { headers: { ...ua, purpose: "prefetch" } }))).toBe(true);
    expect(isBotRequest(req("?k=footer", { headers: { ...ua, "sec-purpose": "prefetch" } }))).toBe(true);
    expect(isBotRequest(req("?k=footer", { headers: { ...ua, "sec-purpose": "prefetch;prerender" } }))).toBe(true);
  });
});

describe("/git/miespi bot sayaci", () => {
  beforeEach(async () => {
    const db = await getDb();
    await db.query(`delete from miespi_clicks`);
    await db.query(`delete from miespi_bot_clicks`);
  });
  it("bot UA bot sayacina, Chrome UA insan sayacina yazar; herkese 302", async () => {
    const a = await GET(req("?k=altyapi-hub", { headers: { "user-agent": BOTS.googlebot } }));
    const b = await GET(req("?k=altyapi-hub", { headers: { "user-agent": BROWSERS.chromeWin } }));
    const c = await GET(req("?k=altyapi-hub", { headers: { "user-agent": BROWSERS.safariIphone } }));
    const d = await GET(req("?k=altyapi-hub"));
    for (const r of [a, b, c, d]) {
      expect(r.status).toBe(302);
      expect(r.headers.get("location")).toMatch(/^https:\/\/miespi\.com\//);
      expect(r.headers.get("x-robots-tag")).toBe("noindex, nofollow");
    }
    expect(await counts("miespi_clicks")).toEqual([["altyapi-hub", 2]]);
    expect(await counts("miespi_bot_clicks")).toEqual([["altyapi-hub", 2]]);
  });
  it("HEAD ve prefetch bot sayacina gider, insan sayacina degil", async () => {
    const ua = { "user-agent": BROWSERS.chromeWin };
    const h = await HEAD(req("?k=footer", { method: "HEAD", headers: ua }));
    await GET(req("?k=footer", { headers: { ...ua, purpose: "prefetch" } }));
    await GET(req("?k=footer", { headers: { ...ua, "sec-purpose": "prefetch" } }));
    expect(h.status).toBe(302);
    expect(await counts("miespi_clicks")).toEqual([]);
    expect(await counts("miespi_bot_clicks")).toEqual([["footer", 3]]);
  });
  it("User-Agent (ve IP/cerez) hicbir tabloda saklanmaz; bot tablosunda yalniz day/placement/n", async () => {
    const db = await getDb();
    await GET(req("?k=footer", { headers: { "user-agent": BOTS.claude, "x-forwarded-for": "203.0.113.77", cookie: "s=gizli" } }));
    await GET(req("?k=footer", { headers: { "user-agent": BROWSERS.firefoxWin, "x-forwarded-for": "203.0.113.78" } }));
    for (const t of ["miespi_clicks", "miespi_bot_clicks"]) {
      const cols = (await db.query<{ column_name: string }>(`select column_name from information_schema.columns where table_name='${t}'`)).rows.map((r) => r.column_name).sort();
      expect(cols).toEqual(["day", "n", "placement"]);
      const dump = JSON.stringify((await db.query(`select * from ${t}`)).rows);
      expect(dump).not.toMatch(/ClaudeBot|Firefox|Mozilla|203\.0\.113|gizli/i);
    }
  });
  it("kaynakta UA saklayan/loglayan kod yok", async () => {
    const fs = await import("node:fs");
    const src = fs.readFileSync("app/git/miespi/route.ts", "utf8") + fs.readFileSync("src/lib/bot-ua.ts", "utf8");
    expect(src).not.toMatch(/console\.(log|info|warn)\([^)]*(user-agent|ua)/i);
    expect(src).not.toMatch(/\[\s*k\s*,\s*[^\]]*(ua|user-agent)/i);
  });
});

describe("migrasyon 4 (mevcut veri uzerinde, yalniz ek)", () => {
  it("3 -> 4: mevcut miespi_clicks satirlari aynen kalir, bot tablosu bos olusur", async () => {
    const m3 = MIGRATIONS.find((m) => m.id === 3)!;
    const m4 = MIGRATIONS.find((m) => m.id === 4)!;
    expect(m4).toBeTruthy();
    expect(MIGRATIONS.map((m) => m.id)).toEqual([...MIGRATIONS.map((m) => m.id)].sort((x, y) => x - y));
    const pg = new PGlite("memory://miespi-mig4");
    for (const s of m3.sql) await pg.query(s);
    await pg.query(`insert into miespi_clicks (day, placement, n) values ('2026-12-09','altyapi-hub',1),('2026-12-09','altyapi-hub-bilgi',1),('2026-12-10','footer',1)`);
    const before = (await pg.query(`select day::text, placement, n from miespi_clicks order by placement`)).rows;
    for (const s of m4.sql) await pg.query(s);
    const after = (await pg.query(`select day::text, placement, n from miespi_clicks order by placement`)).rows;
    expect(after).toEqual(before);
    expect(after).toHaveLength(3);
    expect((await pg.query(`select count(*)::int as c from miespi_bot_clicks`)).rows[0]).toEqual({ c: 0 });
    const cols = (await pg.query<{ column_name: string }>(`select column_name from information_schema.columns where table_name='miespi_clicks'`)).rows.map((r) => r.column_name).sort();
    expect(cols).toEqual(["day", "n", "placement"]);
    expect(m4.sql.join(" ")).not.toMatch(/drop |delete |truncate |alter table miespi_clicks|update /i);
    await pg.close();
  });
  it("migrate() tam zincirde calisir: tablo var, schema_migrations'ta 4 kayitli", async () => {
    const db = await getDb();
    const ids = (await db.query<{ id: number }>(`select id from schema_migrations order by id`)).rows.map((r) => Number(r.id));
    expect(ids).toContain(4);
    expect((await db.query(`select 1 from miespi_bot_clicks limit 1`)).rows).toBeDefined();
  });
});

describe("robots", () => {
  it("production: /git/ Disallow; /api/ ve /admin korunur", () => {
    const r = robots();
    const rule = (Array.isArray(r.rules) ? r.rules : [r.rules])[0];
    expect(rule.disallow).toEqual(expect.arrayContaining(["/git/", "/api/", "/admin"]));
  });
});

describe("admin gorunumu: yetki ve icerik", () => {
  const secret = "test-secret-test-secret";
  const cookie = (sub: string, exp = Date.now() + 60_000) => {
    const payload = Buffer.from(JSON.stringify({ sub, exp })).toString("base64url");
    return `${payload}.${createHmac("sha256", secret).update(payload).digest("base64url")}`;
  };
  const nreq = (path: string, token?: string) =>
    new NextRequest(`https://portzenai.com${path}`, { headers: token ? { cookie: `pz_admin=${token}` } : {} });

  it("proxy matcher /admin/miespi'yi kapsar; cerezsiz ve sahte cerezli istek /admin/giris'e yonlenir", async () => {
    expect(proxyConfig.matcher).toContain("/admin/:path*");
    process.env.SESSION_SECRET = secret;
    process.env.ADMIN_EMAIL = "yonetici@example.test";
    for (const t of [undefined, "sahte.cerez", cookie("baska@example.test"), cookie("yonetici@example.test", Date.now() - 1000)]) {
      const r = await proxy(nreq("/admin/miespi", t));
      expect(r.status).toBe(307);
      expect(new URL(r.headers.get("location")!).pathname).toBe("/admin/giris");
    }
    const ok = await proxy(nreq("/admin/miespi", cookie("yonetici@example.test")));
    expect(ok.headers.get("location")).toBeNull();
    expect(ok.headers.get("x-robots-tag")).toBe("noindex, nofollow");
  });
  it("sayfa: oturumsuz /admin/giris'e yonlendirir; icerik okunmaz", async () => {
    const { default: Page } = await import("../app/admin/miespi/page");
    session.value = null;
    await expect(Page()).rejects.toThrow("NEXT_REDIRECT:/admin/giris");
  });
  it("sayfa: oturumlu, son 30 gun insan/bot tablosu; 30 gunden eski satir sayilmaz", async () => {
    const db = await getDb();
    await db.query(`delete from miespi_clicks`);
    await db.query(`delete from miespi_bot_clicks`);
    const today = `(now() at time zone 'Europe/Istanbul')::date`;
    await db.query(`insert into miespi_clicks values (${today},'altyapi-hub',5),(${today} - 29,'altyapi-hub',2),(${today} - 30,'altyapi-hub',100),(${today},'footer',1)`);
    await db.query(`insert into miespi_bot_clicks values (${today},'altyapi-hub',7),(${today} - 45,'footer',50),(${today},'diger',3)`);
    const { default: Page } = await import("../app/admin/miespi/page");
    session.value = { sub: "yonetici@example.test" };
    const html = await renderHtml(await Page());
    expect(html).toContain("Miespi tıklamaları");
    expect(html).toMatch(/altyapi-hub<\/th><td[^>]*>7<\/td><td[^>]*>7<\/td>/); // insan 5+2, bot 7
    expect(html).toMatch(/footer<\/th><td[^>]*>1<\/td><td[^>]*>0<\/td>/);
    expect(html).toMatch(/diger<\/th><td[^>]*>0<\/td><td[^>]*>3<\/td>/);
    expect(html).toMatch(/Toplam<\/th><td[^>]*>8<\/td><td[^>]*>10<\/td>/);
    expect(html).not.toMatch(/<form|<button|<input/); // salt okunur
  });
  it("sayfa salt okunur: yalniz select (kaynak denetimi)", async () => {
    const fs = await import("node:fs");
    const src = fs.readFileSync("src/server/miespi-stats.ts", "utf8");
    expect(src).not.toMatch(/\b(insert|update|delete|drop|alter)\b/i);
  });
});
