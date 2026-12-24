import type { Metadata } from "next";
import { KiloPlayPrivacy } from "@/components/kiloplay/PrivacyPolicy";

export const metadata: Metadata = {
  title: "KiloPlay Privacy Policy",
  description: "How the KiloPlay logic-games app handles data: no accounts, game data stays on your device, ads only in the ad-supported version.",
  alternates: {
    canonical: "https://portzenai.com/kiloplay/privacy",
    languages: {
      en: "https://portzenai.com/kiloplay/privacy",
      tr: "https://portzenai.com/tr/kiloplay/gizlilik",
      "x-default": "https://portzenai.com/kiloplay/privacy"
    }
  },
  robots: { index: true, follow: true }
};

export default function Page() {
  return <KiloPlayPrivacy lang="en" />;
}
