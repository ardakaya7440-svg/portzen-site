import type { Metadata } from "next";
import { SERVICES } from "@/data/services";
import { pageRobots } from "@/lib/site-env";
import { SITE_BASE } from "@/lib/breadcrumb";

/** /hizmetler/<slug> sayfaları için title, açıklama ve kendine işaret eden canonical. */
export function hizmetMetadata(slug: string): Metadata {
  const svc = SERVICES.find((s) => s.slug === slug);
  if (!svc) return {};
  const url = `${SITE_BASE}/hizmetler/${slug}`;
  const title = `${svc.title} — PORTZEN`;
  const description = `${svc.tagline} ${svc.explainer}`.slice(0, 300);
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    robots: pageRobots({ index: true, follow: true }),
    openGraph: { title, description, url, type: "website" }
  };
}
