/**
 * Varsayılan paylaşım görseli (SEO 28.12). Next, sayfa kendi `openGraph` nesnesini verdiğinde kökteki
 * `images` alanını devralmaz; bu yüzden openGraph tanımlayan sayfalar bu diziyi açıkça ekler.
 * Dosya: public/og-image.png (kök layout ile aynı görsel).
 */
export const OG_GORSEL = [
  { url: "https://portzenai.com/og-image.png", width: 1200, height: 630, alt: "PORTZEN" }
];
