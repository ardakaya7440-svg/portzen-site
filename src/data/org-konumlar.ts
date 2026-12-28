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

export const ORG_KONUMLAR = [
  { "@type": "Place", name: "PORTZEN İzmir merkez ofis", address: IZMIR_ADRES },
  { "@type": "Place", name: "PORTZEN Kazan ofisi (IT Park)", address: KAZAN_ADRES }
];
