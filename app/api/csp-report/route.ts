import { createHash } from "node:crypto";
import { MAX_REPORT_BYTES, allow, summarize } from "@/server/csp-report";

/**
 * CSP Report-Only ihlal toplama noktası (herkese açık, yalnız POST).
 * - Gövde en fazla 8 KB; dakikada istemci başına 30 istek (IP özeti, açık IP saklanmaz/loglanmaz).
 * - Yalnız ihlal özeti loglanır (yönerge, engellenen alan adı, sayfa yolu). Veritabanına yazmaz.
 * - Yanıt her zaman gövdesiz 204 (başarı/başarısızlık sızdırmaz); hız sınırı aşımı 429.
 */
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const len = Number(req.headers.get("content-length") ?? "0");
  if (len > MAX_REPORT_BYTES) return new Response(null, { status: 413 });
  const ip = ((process.env.TRUST_CF_CONNECTING_IP === "1" ? req.headers.get("cf-connecting-ip") : null) ?? req.headers.get("x-forwarded-for")?.split(",")[0] ?? req.headers.get("x-real-ip") ?? "local").trim();
  const key = createHash("sha256").update(ip + (process.env.SESSION_SECRET ?? "")).digest("hex").slice(0, 16);
  if (!allow(key)) return new Response(null, { status: 429 });
  // Content-Length yoksa/yalansa bile en fazla MAX_REPORT_BYTES+1 bayt okunur (sınırsız gövde okunmaz).
  let raw = "";
  try {
    const reader = req.body?.getReader();
    if (reader) {
      const dec = new TextDecoder();
      let total = 0;
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        total += value.byteLength;
        if (total > MAX_REPORT_BYTES) {
          await reader.cancel();
          return new Response(null, { status: 413 });
        }
        raw += dec.decode(value, { stream: true });
      }
    }
  } catch {
    return new Response(null, { status: 204 });
  }
  for (const r of summarize(raw)) console.warn("[csp-report]", JSON.stringify(r));
  return new Response(null, { status: 204 });
}
