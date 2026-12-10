import { getDb } from "@/server/db";
import { normalizePlacement, targetUrlFor } from "@/lib/miespi";
import { isBotRequest } from "@/lib/bot-ua";

/**
 * Birinci taraf çıkış yönlendirmesi: /git/miespi?k=<yerleşim>
 * - Günlük + yerleşim başına TOPLU sayaç artırır: insan -> miespi_clicks, bot/önizleme/HEAD/ön-getirme -> miespi_bot_clicks.
 *   Botlar müşteri sayacına KARIŞMAZ. User-Agent yalnız bellekte sınıflandırılır; IP, çerez, UA, referer,
 *   kullanıcı tanımlayıcısı OKUNUP SAKLANMAZ.
 * - Sayaç/DB hatası yönlendirmeyi engellemez (herkes yine miespi'ye gider).
 * - 302 + X-Robots-Tag: noindex (sayfa değil, yalnız geçiş).
 */
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

async function handle(req: Request) {
  const k = normalizePlacement(new URL(req.url).searchParams.get("k"));
  const table = isBotRequest(req) ? "miespi_bot_clicks" : "miespi_clicks"; // sabit iki değer (enjeksiyon yok)
  try {
    const db = await getDb();
    await db.query(
      `insert into ${table} (day, placement, n) values ((now() at time zone 'Europe/Istanbul')::date, $1, 1)
       on conflict (day, placement) do update set n = ${table}.n + 1`,
      [k]
    );
  } catch (e) {
    console.error("[git/miespi] sayaç hatası:", e instanceof Error ? e.message : "bilinmiyor");
  }
  return new Response(null, {
    status: 302,
    headers: {
      Location: targetUrlFor(k),
      "X-Robots-Tag": "noindex, nofollow",
      "Cache-Control": "no-store",
      "Referrer-Policy": "no-referrer"
    }
  });
}

export const GET = handle;
export const HEAD = handle;
