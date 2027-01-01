/**
 * Organization şeması için ofis konumları (SEO 28.12). Adresler app/layout.tsx'te daha önce yazılı olanlarla
 * BİREBİR aynıdır (yeni adres uydurulmadı); sahip Kazan ofisinin doğru olduğunu teyit etti (28.12).
 * `address` iki adresi birlikte taşımaya devam eder; `location` her ofisi ayrı Place olarak işaretler.
 */
export const IZMIR_ADRES = {
  "@type": "PostalAddress",
  streetAddress: "Adatepe Mah., Doğuş Cd. No:207 D:Z, Merkez Yerleşke",
  postalCode: "35390",
  addressLocality: "Buca",
  addressRegion: "İzmir",
  addressCountry: "TR"
} as const;

export const KAZAN_ADRES = {
  "@type": "PostalAddress",
  name: "PORTZEN Kazan ofisi (IT Park)",
  streetAddress: "IT Park, Peterburgskaya ul. 52",
  addressLocality: "Kazan",
  addressRegion: "Tataristan",
  addressCountry: "RU"
} as const;

export const ORG_ADRESLER = [IZMIR_ADRES, KAZAN_ADRES];

/**
 * İki ofis için ayrı Place düğümü (SEO 01.01.2027). Ofis düğümlerinde YALNIZ şehir/ülke bilgisi var;
 * sokak adresi, posta kodu ve telefon Place düğümlerine yazılmaz (uydurma adres yok).
 */
export const OFIS_IZMIR_ID = "https://portzenai.com/#ofis-izmir";
export const OFIS_KAZAN_ID = "https://portzenai.com/#ofis-kazan";

export const ORG_KONUMLAR = [
  {
    "@type": "Place",
    "@id": OFIS_IZMIR_ID,
    name: "PORTZEN İzmir merkez ofis",
    address: { "@type": "PostalAddress", addressLocality: "İzmir", addressCountry: "TR" }
  },
  {
    "@type": "Place",
    "@id": OFIS_KAZAN_ID,
    name: "PORTZEN Kazan ofisi",
    address: { "@type": "PostalAddress", addressLocality: "Kazan", addressCountry: "RU" }
  }
];
