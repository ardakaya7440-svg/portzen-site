/**
 * Bot / önizleme / otomasyon sınıflandırması (yalnız bellekte; User-Agent SAKLANMAZ, kaydedilmez, loglanmaz).
 * Dönüş yalnız boolean: true = bot (insan sayacına yazılmaz, bot sayacına yazılır).
 */

const BOT_TOKENS = [
  "googlebot", "bingbot", "applebot", "duckduckbot", "yandex", "baiduspider", "ahrefs", "semrush", "mj12bot", "petalbot",
  "gptbot", "claudebot", "ccbot", "perplexitybot", "facebookexternalhit", "twitterbot", "linkedinbot", "slackbot",
  "whatsapp", "telegrambot", "discordbot", "headlesschrome", "python-requests", "curl", "wget", "go-http-client",
  "node-fetch", "axios"
] as const;

// Genel kalıplar: "bot" ayrı sözcük olarak (Cubot gibi cihaz adları yanlış eşleşmesin), "<ad>bot/1.0", crawl, spider, preview
const GENERIC = /(?:^|[^a-z0-9])bot(?:[^a-z0-9]|$)|[a-z]bot\/\d|crawl|spider|preview/i;

export function isBotUserAgent(ua: string | null | undefined): boolean {
  const s = (ua ?? "").trim().toLowerCase();
  if (!s) return true; // boş UA = bot
  for (const t of BOT_TOKENS) if (s.includes(t)) return true;
  return GENERIC.test(s);
}

/** İstek bot mu: HEAD, ön-getirme başlıkları, boş/bot UA. Başlık değerleri okunur ama saklanmaz. */
export function isBotRequest(req: Request): boolean {
  if (req.method === "HEAD") return true;
  const prefetch = (v: string | null) => /prefetch|prerender/i.test(v ?? "");
  if (prefetch(req.headers.get("purpose")) || prefetch(req.headers.get("sec-purpose"))) return true;
  return isBotUserAgent(req.headers.get("user-agent"));
}
