import { BreadcrumbJsonLd } from "@/components/layout/BreadcrumbJsonLd";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Karşılaştırma", path: "/karsilastirma" }]} />
      {children}
    </>
  );
}
