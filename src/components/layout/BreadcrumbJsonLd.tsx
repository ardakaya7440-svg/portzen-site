import { breadcrumbSchema, type BreadcrumbItem } from "@/lib/breadcrumb";

/** Yalnız JSON-LD basar (görünür gezinti kırıntısı sayfanın kendi tasarımındadır). */
export function BreadcrumbJsonLd({ items }: { items: BreadcrumbItem[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema(items)) }}
    />
  );
}
