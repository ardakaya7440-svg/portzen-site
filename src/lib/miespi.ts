/**
 * PORTZEN × MIESPI ortaklığı: tek kaynak (bağlantılar, yerleşim anahtarları, metinler).
 *
 * Ölçüm: sayfalardaki bağlantılar doğrudan miespi.com'a değil, birinci taraf yönlendirmeye
 * (/git/miespi?k=<yerleşim>) gider; yönlendirme günlük/yerleşim başına TOPLU sayaç artırır
 * ve 302 ile miespi'ye geçirir. IP, çerez, kullanıcı tanımlayıcısı, User-Agent saklanmaz.
 */

export const MIESPI_SIGNUP_URL = "https://miespi.com/kayit?ref=portzen&plan=business-free";
export const MIESPI_INFO_URL = "https://miespi.com/business?ref=portzen";

export type PlacementTarget = "signup" | "info";

/** İzinli yerleşim anahtarları (sayaç etiketi). Bilinmeyen değer "diger" olarak sayılır. */
export const PLACEMENTS = {
  "hizmet-web-yazilim": "signup",
  "hizmet-web-yazilim-bilgi": "info",
  "altyapi-hub": "signup",
  "altyapi-hub-bilgi": "info",
  "altyapi-sunucu-bakim-guvenlik": "signup",
  "altyapi-sunucu-bakim-guvenlik-bilgi": "info",
  "altyapi-hosting-cozumleri": "signup",
  "altyapi-hosting-cozumleri-bilgi": "info",
  "altyapi-self-hosted-yazilim-kurulumu": "signup",
  "altyapi-self-hosted-yazilim-kurulumu-bilgi": "info",
  footer: "info",
  diger: "info"
} as const satisfies Record<string, PlacementTarget>;

export type PlacementKey = keyof typeof PLACEMENTS;

export function normalizePlacement(k: string | null | undefined): PlacementKey {
  return k && Object.prototype.hasOwnProperty.call(PLACEMENTS, k) ? (k as PlacementKey) : "diger";
}

export function targetUrlFor(k: PlacementKey): string {
  return PLACEMENTS[k] === "signup" ? MIESPI_SIGNUP_URL : MIESPI_INFO_URL;
}

/** Sayfadaki bağlantının href'i (birinci taraf yönlendirme). */
export function miespiGo(k: PlacementKey): string {
  return `/git/miespi?k=${k}`;
}

/** Hizmet sayfalarındaki "altyapı" slug'ları içinde bloğun gösterildiği olanlar. */
export const MIESPI_INFRA_SLUGS = ["sunucu-bakim-guvenlik", "hosting-cozumleri", "self-hosted-yazilim-kurulumu"] as const;

export const MIESPI_COPY = {
  heading: "İşiniz için Miespi",
  eyebrow: "PORTZEN'in önerdiği dijital çalışma alanı",
  value:
    "Kurumsal e-posta ve bulut depolama tek çalışma alanında: reklamsız, Türkiye'deki kendi sunucularında; saklanan postalar kullanıcının anahtarıyla şifreli, miespi kullanıcıları arasında uçtan uca şifreleme.",
  cta: "Miespi Business'ı ücretsiz deneyin",
  info: "Miespi Business hakkında",
  note: "Miespi ayrı bir üründür; PORTZEN müşterilerine önerir, bu öneri için sizden ek bir ücret alınmaz.",
  footerTitle: "Partner / Önerilen çözümler",
  footerLabel: "Miespi Business (ücretsiz başlayın)"
} as const;
