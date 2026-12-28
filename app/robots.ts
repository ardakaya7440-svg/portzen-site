import type { MetadataRoute } from "next";
import { IS_PRODUCTION_SITE } from "@/lib/site-env";

const GIZLI = ["/api/", "/admin", "/git/"];
export const AI_BOTLARI = [
  "GPTBot",
  "ChatGPT-User",
  "OAI-SearchBot",
  "ClaudeBot",
  "Claude-SearchBot",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended"
];

export default function robots(): MetadataRoute.Robots {
  // Staging/önizleme: tüm yollar kapalı (production çıktısı aşağıda, değişmedi)
  if (!IS_PRODUCTION_SITE) return { rules: [{ userAgent: "*", disallow: "/" }] };
  return {
    // SEO 28.12: AI botlarına açık izin (niyet netliği). Ayrı grup `*` kurallarını devralmaz → disallow'lar tekrarlanır.
    rules: [
      { userAgent: "*", allow: "/", disallow: GIZLI },
      { userAgent: AI_BOTLARI, allow: "/", disallow: GIZLI }
    ],
    sitemap: "https://portzenai.com/sitemap.xml"
  };
}
