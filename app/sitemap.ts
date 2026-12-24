import type { MetadataRoute } from "next";
import { getActiveCategories, getAllPostsMeta, getExtraPageNumbers } from "@/lib/blog";
import { getAllSectorLandings } from "@/lib/landings";
import { INFRA_HUB_HREF, INFRA_SERVICES, infraHref } from "@/data/infra-services";

const BASE = "https://portzenai.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPostsMeta();
  // lastmod yalnız GERÇEK bir değişiklik tarihi varsa yazılır (blog front-matter updatedAt/publishedAt).
  // Statik sayfalar için güvenilir tarih kaynağı yok; her derlemede "şimdi" yazmak Google'ın lastmod
  // güvenini düşürür, bu yüzden alan atlanır.
  const tarih = (p: { updatedAt?: string; publishedAt: string }) => new Date(p.updatedAt ?? p.publishedAt);
  const sonTarih = (list: typeof posts): Date | undefined =>
    list.length ? new Date(Math.max(...list.map((p) => tarih(p).getTime()))) : undefined;
  const blogSon = sonTarih(posts);

  const staticPages: MetadataRoute.Sitemap = [
    { url: BASE, changeFrequency: "weekly", priority: 1 },
    { url: `${BASE}/fiyatlar`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/karsilastirma`, changeFrequency: "monthly", priority: 0.7 },
    // Niş SEO landing pages (transactional intent)
    { url: `${BASE}/eczane-whatsapp-stok-bildirim`, changeFrequency: "monthly", priority: 0.85 },
    { url: `${BASE}/veteriner-asi-hatirlatma-sistemi`, changeFrequency: "monthly", priority: 0.85 },
    { url: `${BASE}/klinik-randevu-unutulma-cozumu`, changeFrequency: "monthly", priority: 0.85 },
    { url: `${BASE}/oto-galeri-lead-sogutma-bot`, changeFrequency: "monthly", priority: 0.85 },
    { url: `${BASE}/avukat-dosya-takip-portali`, changeFrequency: "monthly", priority: 0.85 },
    { url: `${BASE}/hakkimizda`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/iletisim`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/blog`, ...(blogSon && { lastModified: blogSon }), changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE}/kvkk`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${BASE}/gizlilik-politikasi`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${BASE}/kullanim-sartlari`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${BASE}/kiloplay/privacy`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${BASE}/tr/kiloplay/gizlilik`, changeFrequency: "yearly", priority: 0.3 }
  ];

  // SEO landing pages (money pages — yüksek priority)
  const landingPages: MetadataRoute.Sitemap = [
    { url: `${BASE}/online-is-kurma-paketi`, changeFrequency: "monthly", priority: 0.95 },
    { url: `${BASE}/web-sitesi-tarzlari`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/whatsapp-ai-asistani`, changeFrequency: "monthly", priority: 0.95 },
    { url: `${BASE}/instagram-dm-otomasyonu`, changeFrequency: "monthly", priority: 0.95 },
    { url: `${BASE}/ai-reklam-videosu`, changeFrequency: "monthly", priority: 0.95 },
    { url: `${BASE}/web-tasarim`, changeFrequency: "monthly", priority: 0.95 },
    { url: `${BASE}/crm-otomasyonu`, changeFrequency: "monthly", priority: 0.95 },
    { url: `${BASE}/sosyal-medya-ajansi`, changeFrequency: "monthly", priority: 0.95 },
    { url: `${BASE}/meta-reklam-ajansi`, changeFrequency: "monthly", priority: 0.95 },
    { url: `${BASE}/yapay-zeka-video-uretimi`, changeFrequency: "monthly", priority: 0.95 },
    { url: `${BASE}/yapay-zeka-call-center`, changeFrequency: "monthly", priority: 0.95 },
    { url: `${BASE}/web-sitesi-tasarimi`, changeFrequency: "monthly", priority: 0.95 },
    { url: `${BASE}/sosyal-medya-yonetimi`, changeFrequency: "monthly", priority: 0.95 },
    { url: `${BASE}/sosyal-medya-viral-video`, changeFrequency: "monthly", priority: 0.95 },
    { url: `${BASE}/hizmetler/web-yazilim`, changeFrequency: "monthly", priority: 0.85 },
    { url: `${BASE}/hizmetler/mobil-uygulama`, changeFrequency: "monthly", priority: 0.85 },
    { url: `${BASE}/hizmetler/mobil-oyun`, changeFrequency: "monthly", priority: 0.85 }
  ];

  // Phase 4: Karşılaştırma + niş landing'ler
  const comparisonPages: MetadataRoute.Sitemap = [
    { url: `${BASE}/manychat-alternatifi`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/zapier-alternatifi`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/hubspot-alternatifi`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/tidio-alternatifi`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/intercom-alternatifi`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/sambapos-alternatifi`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/iyzico-alternatifi`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/ticimax-alternatifi`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/ideasoft-alternatifi`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/shopier-alternatifi`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/logo-yazilim-alternatifi`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/netgsm-alternatifi`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/mailchimp-alternatifi`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/klaviyo-alternatifi`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/salesforce-alternatifi`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/whatsapp-chatbot-fiyat`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/ai-chatbot-turkce`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/n8n-kurulum-hizmeti`, changeFrequency: "monthly", priority: 0.9 }
  ];

  // Sunucu ve dijital altyapı hizmetleri (hub + 15 hizmet)
  const infraPages: MetadataRoute.Sitemap = [
    { url: `${BASE}${INFRA_HUB_HREF}`, changeFrequency: "monthly", priority: 0.85 },
    ...INFRA_SERVICES.map((s) => ({
      url: `${BASE}${infraHref(s.slug)}`,
     
      changeFrequency: "monthly" as const,
      priority: 0.85
    }))
  ];

  const categoryPages: MetadataRoute.Sitemap = getActiveCategories().map((c) => ({
    url: `${BASE}/blog/kategori/${c.slug}`,
    ...(sonTarih(posts.filter((p) => p.category === c.slug)) && {
      lastModified: sonTarih(posts.filter((p) => p.category === c.slug))
    }),
    changeFrequency: "weekly" as const,
    priority: 0.7
  }));

  const articlePages: MetadataRoute.Sitemap = posts.map((p) => ({
    url: `${BASE}/blog/${p.slug}`,
    lastModified: tarih(p),
    changeFrequency: "monthly" as const,
    priority: 0.8
  }));

  // Sektörel landing'ler (programmatic SEO) — yüksek priority
  const sectorLandings: MetadataRoute.Sitemap = getAllSectorLandings().map((s) => ({
    url: `${BASE}/${s.service}/${s.sector}`,
   
    changeFrequency: "monthly" as const,
    priority: 0.9
  }));

  // Blog pagination ekstra sayfaları (sayfa 2, 3, ...)
  const blogPaginationPages: MetadataRoute.Sitemap = getExtraPageNumbers().map((n) => ({
    url: `${BASE}/blog/sayfa/${n}`,
   
    changeFrequency: "weekly" as const,
    priority: 0.6
  }));

  return [
    ...staticPages,
    ...landingPages,
    ...comparisonPages,
    ...infraPages,
    ...sectorLandings,
    ...categoryPages,
    ...articlePages,
    ...blogPaginationPages
  ];
}
