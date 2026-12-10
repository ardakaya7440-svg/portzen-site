import { getDb } from "@/server/db";
import { normalizePlacement, targetUrlFor } from "@/lib/miespi";

/**
 * Birinci taraf çıkış yönlendirmesi: /git/miespi?k=<yerleşim>
 * - Günlük + yerleşim başına TOPLU sayaç artırır (miespi_clicks). IP, çerez, User-Agent, referer,
 *   kullanıcı tanımlayıcısı OKUNMAZ ve SAKLANMAZ.
 * - Sayaç/DB hatası yönlendirmeyi engellemez (kullanıcı yine miespi'ye gider).
 * - 302 + X-Robots-Tag: noindex (sayfa değil, yalnız geçiş).
 */
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const k = normalizePlacement(new URL(req.url).searchParams.get("k"));
  try {
    const db = await getDb();
    await db.query(
      `insert into miespi_clicks (day, placement, n) values ((now() at time zone 'Europe/Istanbul')::date, $1, 1)
       on conflict (day, placement) do update set n = miespi_clicks.n + 1`,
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
