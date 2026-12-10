import type { Metadata } from "next";
import { BreadcrumbJsonLd } from "@/components/layout/BreadcrumbJsonLd";
import { hizmetMetadata } from "@/lib/service-meta";

export const metadata: Metadata = hizmetMetadata("mobil-oyun");

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Mobil Oyun", path: "/hizmetler/mobil-oyun" }]} />
      {children}
    </>
  );
}
