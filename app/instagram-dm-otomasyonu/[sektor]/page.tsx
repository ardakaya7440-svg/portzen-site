import type { Metadata } from "next";
import { pageRobots } from "@/lib/site-env";
import { notFound } from "next/navigation";
import {
  SectorLandingTemplate,
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildServiceSchema
} from "@/components/landing/SectorLandingTemplate";
import {
  SERVICE_META,
  getSectorLanding,
  getSectorSlugsForService
} from "@/lib/landings";
import { getPrices } from "@/server/price-source";
import { OG_GORSEL } from "@/lib/og-gorsel";

const SERVICE = "instagram-dm-otomasyonu" as const;

interface Props {
  params: Promise<{ sektor: string }>;
}

export async function generateStaticParams() {
  return getSectorSlugsForService(SERVICE).map((sektor) => ({ sektor }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { sektor } = await params;
  const book = await getPrices();
  const data = getSectorLanding(SERVICE, sektor, book.resolvePriceTokens);
  if (!data) return { title: { absolute: "Sayfa bulunamadı — PORTZEN" } };

  const url = `https://portzenai.com/${SERVICE}/${data.sectorSlug}`;
  return {
    title: data.title.includes("PORTZEN") ? { absolute: data.title } : data.title,
    description: data.description,
    keywords: data.keywords,
    openGraph: {
      images: OG_GORSEL,
      type: "website",
      locale: "tr_TR",
      url,
      siteName: "PORTZEN",
      title: data.title,
      description: data.description
    },
    twitter: {
      card: "summary_large_image",
      title: data.title,
      description: data.description
    },
    alternates: { canonical: url },
    robots: pageRobots({ index: true, follow: true })
  };
}

export default async function Page({ params }: Props) {
  const { sektor } = await params;
  const book = await getPrices();
  const data = getSectorLanding(SERVICE, sektor, book.resolvePriceTokens);
  if (!data) notFound();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildServiceSchema(SERVICE, data, book)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqSchema(data, SERVICE, book)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildBreadcrumbSchema(SERVICE, data)) }}
      />
      <SectorLandingTemplate service={SERVICE} data={data} />
    </>
  );
}
