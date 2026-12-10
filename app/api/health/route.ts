/**
 * Canlılık (liveness) kontrolü: Coolify/Docker HEALTHCHECK için. Veritabanına, ağa ya da gizli değerlere DOKUNMAZ
 * (DB geçici yavaşlığı konteyneri gereksiz yere "unhealthy" yapmasın). Yalnız süreç yanıt veriyor mu bakar.
 */
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export function GET() {
  return Response.json({ ok: true }, { headers: { "Cache-Control": "no-store" } });
}
