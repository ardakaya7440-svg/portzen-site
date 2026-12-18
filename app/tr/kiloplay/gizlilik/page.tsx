import type { Metadata } from "next";
import { KiloPlayPrivacy } from "@/components/kiloplay/PrivacyPolicy";

export const metadata: Metadata = {
  title: "KiloPlay Gizlilik Politikası",
  description: "KiloPlay mantık oyunları uygulamasının veri yaklaşımı: hesap yok, oyun verileri cihazınızda kalır, reklamlar yalnızca reklamlı sürümde.",
  alternates: {
    canonical: "https://portzenai.com/tr/kiloplay/gizlilik",
    languages: {
      en: "https://portzenai.com/kiloplay/privacy",
      tr: "https://portzenai.com/tr/kiloplay/gizlilik",
      "x-default": "https://portzenai.com/kiloplay/privacy"
    }
  },
  robots: { index: true, follow: true }
};

export default function Page() {
  return <KiloPlayPrivacy lang="tr" />;
}
