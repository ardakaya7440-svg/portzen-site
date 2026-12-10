import type { Metadata } from "next";
import { BreadcrumbJsonLd } from "@/components/layout/BreadcrumbJsonLd";
import { pageRobots } from "@/lib/site-env";

const URL_ = "https://portzenai.com/iletisim";
const TITLE = "İletişim ve Teklif — PORTZEN";
const DESC =
  "PORTZEN ile iletişime geçin: formu doldurun, WhatsApp'tan yazın ya da arayın. Sosyal medya yönetimi, web sitesi ve yazılım için ücretsiz ilk görüşme, ardından yazılı teklif.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: URL_ },
  robots: pageRobots({ index: true, follow: true }),
  openGraph: { title: TITLE, description: DESC, url: URL_, type: "website" }
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "İletişim", path: "/iletisim" }]} />
      {children}
    </>
  );
}
