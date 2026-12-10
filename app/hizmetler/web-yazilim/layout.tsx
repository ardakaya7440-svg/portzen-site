import type { Metadata } from "next";
import { BreadcrumbJsonLd } from "@/components/layout/BreadcrumbJsonLd";
import { hizmetMetadata } from "@/lib/service-meta";

export const metadata: Metadata = hizmetMetadata("web-yazilim");

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Web Yazılım", path: "/hizmetler/web-yazilim" }]} />
      {children}
    </>
  );
}
