#!/usr/bin/env node
/**
 * Ticari hazırlık e2e (24.12): form -> /api/leads -> leads tablosu -> /admin/talepler zinciri,
 * bot tuzağı, hız sınırı, origin denetimi ve zorlayıcı CSP altında sayfa/ihlal taraması.
 * Yalnız TEST veritabanına yazar. Gerekli ortam:
 *   E2E_BASE (örn. http://127.0.0.1:3947), PORTZEN_DATABASE_URL (test DB), E2E_ADMIN_EMAIL, E2E_ADMIN_PASSWORD,
 *   PLAYWRIGHT_MODULE (playwright paketinin yolu), E2E_SHOTS (ekran görüntüsü klasörü)
 * Uygulama TRUST_CF_CONNECTING_IP=1 ile başlatılmış olmalı (hız sınırı testi cf-connecting-ip ile istemci ayırır).
 */
import { createRequire } from "node:module";
import { mkdirSync } from "node:fs";
const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || "playwright");
const { Client } = require("pg");

const BASE = process.env.E2E_BASE;
const SHOTS = process.env.E2E_SHOTS || "/tmp/e2e-shots";
mkdirSync(SHOTS, { recursive: true });
const results = [];
const ok = (name, cond, extra = "") => { results.push({ name, pass: !!cond, extra }); console.log(`${cond ? "GECTI" : "KALDI"}  ${name} ${extra}`); };

const db = new Client({ connectionString: process.env.PORTZEN_DATABASE_URL });
await db.connect();
const count = async (where = "true", p = []) => Number((await db.query(`select count(*)::int n from leads where ${where}`, p)).rows[0].n);

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
const page = await ctx.newPage();
const violations = [];
page.on("console", (m) => { if (/Content Security Policy|Refused to/i.test(m.text())) violations.push(m.text().slice(0, 200)); });
page.on("pageerror", (e) => violations.push("pageerror: " + String(e).slice(0, 150)));

// 0) CSP başlığı zorlayıcı mı
const home = await page.goto(BASE + "/", { waitUntil: "networkidle" });
const h = home.headers();
ok("CSP zorlayıcı başlık var", !!h["content-security-policy"], "");
ok("Report-Only başlık yok", !h["content-security-policy-report-only"]);

// 1) form -> kayıt
const marker = "e2e-" + Date.now();
await page.goto(BASE + "/iletisim", { waitUntil: "networkidle" });
await page.fill('input[name="name"]', "E2E Test " + marker);
await page.fill('input[name="email"]', marker + "@example.test");
await page.fill('input[name="phone"]', "05550000000");
await page.fill('textarea[name="message"]', "Uçtan uca test " + marker);
const popup = ctx.waitForEvent("page", { timeout: 3000 }).catch(() => null);
const respP = page.waitForResponse((r) => r.url().endsWith("/api/leads") && r.request().method() === "POST");
await page.click('button:has-text("Teklif isteyin")');
const resp = await respP;
ok("POST /api/leads 200 ve {ok:true}", resp.status() === 200 && (await resp.json()).ok === true, `durum=${resp.status()}`);
await page.waitForSelector("text=Talebiniz hazır");
await page.screenshot({ path: `${SHOTS}/form-gonderildi.png` });
const p2 = await popup; if (p2) await p2.close().catch(() => {});
ok("leads tablosunda kayıt var", (await count("name = $1", ["E2E Test " + marker])) === 1);
const row = (await db.query(`select email, ip_hash, status from leads where name = $1`, ["E2E Test " + marker])).rows[0];
ok("kayıt alanları doğru, ip_hash özet (açık IP değil)", row && row.email === marker + "@example.test" && /^[0-9a-f]{32}$/.test(row.ip_hash) && row.status === "new");

// 2) panel
await page.goto(BASE + "/admin/talepler", { waitUntil: "networkidle" });
ok("giriş yapılmadan /admin/talepler girişe yönlendirir", new URL(page.url()).pathname === "/admin/giris");
await page.fill('input[name="email"]', process.env.E2E_ADMIN_EMAIL);
await page.fill('input[name="password"]', process.env.E2E_ADMIN_PASSWORD);
await page.click('button[type="submit"]');
await page.waitForURL((u) => u.pathname === "/admin", { timeout: 15000 });
await page.goto(BASE + "/admin/talepler", { waitUntil: "networkidle" });
ok("talep panelde görünüyor", await page.locator(`text=E2E Test ${marker}`).count() > 0);
await page.screenshot({ path: `${SHOTS}/panel-talepler.png`, fullPage: true });

// 3) bot tuzağı
const post = (body, headers = {}) => fetch(BASE + "/api/leads", { method: "POST", headers: { "content-type": "application/json", ...headers }, body: JSON.stringify(body) });
const before = await count();
let r = await post({ name: "Bot", email: "bot@example.test", website: "http://spam.example" }, { "cf-connecting-ip": "203.0.113.50" });
ok("bot tuzağı: 200 döner ama kayıt yok", r.status === 200 && (await count()) === before);

// 4) origin denetimi
r = await post({ name: "Evil", email: "e@example.test" }, { origin: "https://evil.example", "cf-connecting-ip": "203.0.113.51" });
ok("yabancı Origin 403", r.status === 403);
ok("yabancı Origin kayıt yazmadı", (await count("name = 'Evil'")) === 0);
r = await post({ name: "Ayni", email: "ayni@example.test" }, { origin: BASE, "cf-connecting-ip": "203.0.113.52" });
ok("aynı Origin kabul", r.status === 200);
r = await post({ name: "Gecersiz", email: "bozuk" }, { "cf-connecting-ip": "203.0.113.53" });
ok("geçersiz e-posta 400", r.status === 400);
r = await post({ email: "x@example.test" }, { "cf-connecting-ip": "203.0.113.54" });
ok("ad yok 400", r.status === 400);

// 5) hız sınırı: aynı istemciden saatte 10, 11. 429; başka istemci etkilenmez
let last = 0;
for (let i = 1; i <= 11; i++) last = (await post({ name: "Hiz " + i, email: `hiz${i}@example.test` }, { "cf-connecting-ip": "203.0.113.99" })).status;
ok("hız sınırı: 11. istek 429", last === 429, `son durum=${last}`);
ok("hız sınırı: yalnız 10 kayıt yazıldı", (await count("name like 'Hiz %'")) === 10);
r = await post({ name: "Baska", email: "baska@example.test" }, { "cf-connecting-ip": "203.0.113.100" });
ok("başka istemci etkilenmedi", r.status === 200);

// 6) zorlayıcı CSP altında sayfalar
for (const [p, f] of [["/", "ana"], ["/fiyatlar", "fiyatlar"], ["/blog", "blog"], ["/web-tasarim", "web-tasarim"]]) {
  violations.length = 0;
  const x = await page.goto(BASE + p, { waitUntil: "networkidle" });
  await page.waitForTimeout(800);
  await page.screenshot({ path: `${SHOTS}/csp-${f}.png` });
  ok(`CSP altında ${p} 200 ve ihlal yok`, x.status() === 200 && violations.length === 0, violations.join(" | "));
}

// 7) yönetim: oturumsuz sunucu eylemi/sayfa erişimi
const anon = await fetch(BASE + "/admin/talepler", { redirect: "manual" });
ok("oturumsuz /admin/talepler yönlendirir", anon.status >= 300 && anon.status < 400);

await browser.close(); await db.end();
const kalan = results.filter((x) => !x.pass).length;
console.log(`\nSONUC: ${results.length - kalan} geçti, ${kalan} kaldı`);
process.exit(kalan ? 1 : 0);
