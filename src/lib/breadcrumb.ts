/**
 * BreadcrumbList JSON-LD üretici. Google sitelinks belgesi: hiyerarşi ve kısa, doğru bağlantı metni.
 * Konum 1 her zaman ana sayfa ("Anasayfa"); sonraki öğeler yol ve ad ile verilir.
 */
export const SITE_BASE = "https://portzenai.com";

export type BreadcrumbItem = { name: string; path: string };

export function breadcrumbSchema(items: BreadcrumbItem[]) {
  const all: BreadcrumbItem[] = [{ name: "Anasayfa", path: "" }, ...items];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: all.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${SITE_BASE}${it.path}`
    }))
  };
}
