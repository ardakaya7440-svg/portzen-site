---
title: "Organization Yapılandırılmış Verisi: Ad, Logo ve Bağlantılar Nasıl Eklenir?"
seoTitle: "Organization Yapılandırılmış Verisi Nasıl Eklenir?"
slug: "organization-yapilandirilmis-veri"
category: "rehber"
description: "Organization yapılandırılmış verisi nedir, hangi özellikler eklenir? Google'ın JSON-LD örneği, name, logo, sameAs, address ve vatID alanları ve test."
keywords: ["organization yapılandırılmış verisi", "organization schema json-ld", "google logo yapılandırılmış veri", "sameAs nedir", "kuruluş yapılandırılmış veri nasıl eklenir"]
publishedAt: "2026-12-07"
updatedAt: "2026-12-07"
author: "Arda Kaya"
relatedServices: ["seo", "web-tasarim"]
---

# Organization Yapılandırılmış Verisi: Ad, Logo ve Bağlantılar Nasıl Eklenir?

Organization yapılandırılmış verisi, kuruluşunuzun adını, adresini, iletişim bilgisini, logosunu ve başka sitelerdeki profillerini Google'a açıkça bildirmek için sayfaya koyduğunuz işaretlemedir; Google JSON-LD biçimini önerir ve belgedeki örnek de JSON-LD'dir. Google'ın [Organization belgesine](https://developers.google.com/search/docs/appearance/structured-data/organization) göre ana sayfaya bu veriyi eklemek, Google'ın kuruluşun idari ayrıntılarını daha iyi anlamasına ve arama sonuçlarında kuruluşu başkalarından ayırt etmesine yardımcı olabilir. Belgenin güncelleme tarihi "Last updated 2026-09-08 UTC", erişim tarihimiz 7 Aralık 2026'dır.

Tam bir örnekle başlayalım, sonra her özelliğin ne işe yaradığına bakalım.

## Google'ın örneği nasıl görünür?

Aşağıdaki, Google'ın belgesindeki "hakkımızda" sayfası örneğidir (alan değerleri örnek veridir):

```
<html>
  <head>
    <title>About Us</title>
    <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      "url": "https://www.example.com",
      "sameAs": ["https://example.net/profile/example1234", "https://example.org/example1234"],
      "logo": "https://www.example.com/images/logo.png",
      "name": "Example Corporation",
      "description": "The example corporation is well-known for producing high-quality widgets",
      "email": "contact@example.com",
      "telephone": "+47-99-999-9999",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Rue Improbable 99",
        "addressLocality": "Paris",
        "addressCountry": "FR",
        "addressRegion": "Ile-de-France",
        "postalCode": "75001"
      },
      "vatID": "FR12345678901",
      "iso6523Code": "0199:724500PMK2A2M1SQQ228"
    }
    </script>
  </head>
  <body>
  </body>
</html>
```

JSON-LD'nin ne olduğu ve Microdata ile RDFa'dan farkı [yapılandırılmış veri yazısında](/blog/yapilandirilmis-veri-nedir) anlatılıyor; `@type` ve özelliklerin sözlükteki yeri ise [schema.org yazısında](/blog/schema-org-nedir). schema.org'a göre Organization, bir okul, STK, şirket ya da kulüp gibi bir kuruluştur.

## Zorunlu özellik var mı, hangilerini eklemeli?

Zorunlu özellik yoktur. Google'ın cümlesi şöyle: "There are no required properties; instead, we recommend adding as many properties that are relevant to your organization." Belge, kullanıcılar için yararlı özelliklere odaklanmayı önerir: işletme adı için name ya da alternateName, gerçek dünyadaki varlık için address ya da telephone, çevrim içi varlık için url ya da logo. Aynı sayfa, bazı özelliklerin arka planda kuruluşu diğerlerinden ayırt etmek için (iso6523 ve naics gibi), bazılarının ise Arama sonuçlarındaki görsel öğeleri, örneğin hangi logonun gösterileceğini, etkileyebileceğini söyler.

Aşağıdaki tablolar Google belgesinin özellik tanımlarından bu yazının konusuna girenleri gruplar. Her grubun ardındaki not belgenin ilgili uyarısıdır.

### Ad ve kimlik özellikleri

| Özellik | Google'ın tarifi |
|---|---|
| `name` | Kuruluşun adı. Site adınızda kullandığınız name ve alternateName aynen kullanılmalıdır |
| `alternateName` | Kuruluşun bilindiği başka bir ortak ad |
| `legalName` | Kuruluşun tescilli, yasal adı; uygulanabiliyorsa ve name'den farklıysa |
| `url` | Kuruluşun web sitesinin URL'si; Google'ın kuruluşu benzersiz biçimde tanımlamasına yardımcı olur |
| `description` | Kuruluşun ayrıntılı açıklaması |
| `foundingDate` | Kuruluş tarihi, ISO 8601 tarih biçiminde |
| `sameAs` | Kuruluş hakkında ek bilgi içeren başka bir web sitesindeki sayfanın URL'si (örneğin sosyal medya ya da değerlendirme sitesindeki profil); birden çok URL verilebilir |

schema.org'un tarifleri bunlarla uyumludur: alternateName öğenin takma adı, legalName kuruluşun resmî adı (örneğin tescilli şirket adı), foundingDate kuruluşun kurulduğu tarihtir. schema.org sameAs'ı, öğenin kimliğini belirsizliğe yer bırakmadan gösteren bir referans sayfanın URL'si olarak tanımlar; örnekleri öğenin Wikipedia sayfası, Wikidata kaydı ya da resmî web sitesidir. Bu özelliğin başka özelliklerle ilişkisi, yukarıda anılan schema.org yazısındaki sameAs, url ve about karşılaştırmasında ayrıntılı; o yazı sameAs'ı schema.org'un Veri modeli sayfasından, bu bölüm Organization sayfasından tarif eder, ikisi aynı özelliğe farklı bakar.

### Adres ve iletişim özellikleri

| Özellik | Google'ın tarifi |
|---|---|
| `address` | Kuruluşun fiziksel ya da posta adresi, uygulanabilirse |
| `address.streetAddress` | Posta adresinin tam sokak adresi |
| `address.addressLocality` | Posta adresinin şehri |
| `address.addressRegion` | Posta adresinin bölgesi, varsa (örneğin bir eyalet) |
| `address.postalCode` | Adresin posta kodu |
| `address.addressCountry` | Posta adresinin ülkesi; iki harfli ISO 3166-1 alpha-2 ülke kodu |
| `telephone` | Müşteriler için birincil iletişim yöntemi olması amaçlanan işletme telefon numarası |
| `contactPoint.telephone` | İşletmeyle iletişim için telefon numarası |
| `contactPoint.email` | İşletmeyle iletişim için e-posta adresi |
| `contactPoint` | Kullanıcının işletmeyle iletişim kurmasının en iyi yolu, uygulanabilirse |

Belge adres için ülkenize uygun tüm özelliklerin eklenmesini ister; ne kadar çok özellik verirseniz sonuç kullanıcılar için o kadar kaliteli olur. Birden çok şehir, eyalet ya da ülkede konumunuz varsa birden çok adres verebilirsiniz. Telefon numarasında ülke kodu ve alan kodu bulunmalıdır. contactPoint için kullanıcılara sunduğunuz tüm destek yöntemlerini, Google'ın önerdiği en iyi uygulamalara uyarak eklemeniz istenir. Örnek biçim:

```
"contactPoint": {
  "@type": "ContactPoint",
  "telephone": "+9-999-999-9999",
  "email": "contact@example.com"
}
```

LocalBusiness türü kullanıyorsanız belge, contactPoint ile birden çok iletişim yolu belirtmeden önce LocalBusiness düzeyinde birincil bir e-posta adresi belirtmenizi önerir. schema.org, contactPoint'i bir kişi ya da kuruluş için iletişim noktası olarak tanımlar.

### Logo

Logo özelliği, Google'ın Arama sonuçlarında ve bilgi panellerinde hangi logoyu göstermek istediğinizi daha iyi anlamasına yardımcı olabilir. schema.org logoyu ilişkili bir logo olarak tanımlar (ImageObject ya da URL). Google'ın logo görseli için yönergeleri şunlardır:

1. Görsel en az 112x112 piksel olmalıdır.
2. Görsel URL'si taranabilir ve dizinlenebilir olmalı; dosya biçimi Google Görseller tarafından desteklenmelidir.
3. Logonun tamamen beyaz bir arka planda istediğiniz gibi göründüğünden emin olun. Belgeye göre logo çoğunlukla beyaz ya da griyse beyaz zeminde istediğiniz gibi görünmeyebilir.
4. ImageObject türünü kullanırsanız, URL türüyle aynı yönergelere uyan geçerli bir contentUrl ya da url özelliği olmalıdır.

Yapılandırılmış veride belirtilen tüm görsel URL'lerinin taranabilir ve dizinlenebilir olması, Google'ın genel yönergelerinde de yer alır. Sitenin sekme simgesi ayrı bir konudur ve [favicon yazısında](/blog/favicon-google-sonuclarinda) ele alınıyor.

### Resmî tanımlayıcılar ve sayılar

| Özellik | Google'ın tarifi |
|---|---|
| `vatID` | KDV (VAT) kodu; belge bunu kullanıcılar için önemli bir güven sinyali olarak niteler, çünkü kullanıcılar işletmenizi kamuya açık KDV kayıtlarında arayabilir. Ülkenize ve işinize uygunsa eklenir |
| `taxID` | Kuruluşla ilişkili vergi kimliği; address alanında verdiğiniz ülkeyle eşleşmelidir |
| `iso6523Code` | Kuruluşun ISO 6523 tanımlayıcısı. İlk kısmı ICD (hangi tanımlama şemasının kullanıldığı), ikinci kısmı gerçek tanımlayıcıdır; ikisinin iki nokta üst üste (U+003A) ile ayrılması önerilir |
| `naics` | Kuzey Amerika Sanayi Sınıflandırma Sistemi (NAICS) kodu |
| `globalLocationNumber` | Kuruluşun konumunu tanımlayan GS1 Küresel Konum Numarası |
| `numberOfEmployees` | Kuruluştaki çalışan sayısı |

Google'ın sıraladığı ICD değerleri arasında şunlar var: 0060 Dun & Bradstreet DUNS, 0088 GS1 Küresel Konum Numarası (GLN), 0199 Tüzel Kişi Tanımlayıcısı (LEI). Eski özellikler için belge yönlendirme yapar: duns için "0060:" önekiyle, leiCode için "0199:" önekiyle iso6523Code alanının kullanılması teşvik edilir. Yukarıdaki tam örnekteki "0199:724500PMK2A2M1SQQ228" bu biçimdedir.

## Hangi türü seçmeli?

Google, kuruluşunuza uyan en özel schema.org Organization alt türünün kullanılmasını önerir ("We recommend using the most specific schema.org subtype of Organization that matches your organization."). Belgenin yönlendirmeleri şöyle: e-ticaret sitesi için OnlineBusiness yerine OnlineStore alt türü; site yerel bir işletmeyle ilgiliyse (restoran ya da fiziksel mağaza gibi) idari ayrıntıları LocalBusiness'ın en özgül alt türleriyle vermek ve bu rehberdeki alanlara ek olarak Yerel işletme için gereken ve önerilen alanları izlemek. Genel yönergeler de işaretleme için schema.org'da tanımlı en özgül uygun tür ve özellik adlarını kullanmayı önerir.

## Hangi sayfaya konur, nasıl test edilir?

Google, bu bilgiyi ana sayfaya ya da kuruluşunuzu anlatan tek bir sayfaya, örneğin hakkımızda sayfasına, koymanızı önerir. Genel yönergelere göre yapılandırılmış veri, belgelerde aksi belirtilmedikçe tanımladığı sayfaya konmalıdır. Belge, test ve yayın adımlarını şöyle sıralar:

1. Kodu Zengin Sonuçlar Testi ile doğrulayıp kritik hataları düzeltin. Araçta işaretlenen kritik olmayan sorunları düzeltmek yapılandırılmış verinin kalitesine yardımcı olabilir, ama zengin sonuçlara uygunluk için gerekli değildir.
2. Yapılandırılmış veriyi içeren birkaç sayfayı yayımlayıp URL Denetleme Aracı ile Google'ın sayfayı nasıl gördüğünü test edin.
3. Sayfanın Google tarafından erişilebilir olduğundan, robots.txt, noindex etiketi ya da oturum açma gereksinimiyle engellenmediğinden emin olun; bu engellerin farkı [robots.txt ve noindex yazısında](/blog/robots-txt-ile-noindex-farki) anlatılıyor.
4. Sayfa doğru görünüyorsa Google'dan URL'lerinizi yeniden taramasını isteyebilirsiniz. Belgeye göre bir sayfa yayımlandıktan sonra Google'ın onu bulup taraması birkaç gün sürebilir; gelecekteki değişikliklerden Google'ı haberdar etmek için site haritası göndermeniz önerilir ([site haritası yazısı](/blog/sitemap-xml-nedir-nasil-hazirlanir)).

## İşaretlediğiniz bilgi sayfada da görünmeli

Organization verisine, sayfada okurun göremeyeceği bir adres, telefon ya da e-posta yazmayın. Google'ın genel yönergelerinin bu konudaki cümlesi: "Don't mark up content that is not visible to readers of the page." Yönergeler ayrıca herhangi bir kişi ya da kuruluşun kimliğine bürünülmemesini, sahiplik, bağlantı ya da asıl amacın yanlış beyan edilmemesini ister. Genel yönergelerin ayrıntısı [Article verisi yazısında](/blog/article-yapilandirilmis-veri) ele alındığı için burada yinelenmiyor; sayfa yapısına eklenen ekmek kırıntısı işaretlemesi için [breadcrumb yazısına](/blog/breadcrumb-ekmek-kirintisi-verisi) bakabilirsiniz.

## Sıkça Sorulan Sorular

### Organization verisi sitenin her sayfasında olmalı mı?

Hayır. Google bu bilginin ana sayfaya ya da kuruluşu anlatan tek bir sayfaya konmasını önerir ve belgede "You don't need to include it on every page of your site." yazar.

### Bilgi panelinde görüneceğim garanti mi?

Değil. Google'ın belgesi, yapılandırılmış veriyi kullanan özelliklerin arama sonuçlarında görüneceğini garanti etmediğini yazar ("Google does not guarantee that features that consume structured data will show up in search results."). Genel yönergeler aynı şeyi sayfa Zengin Sonuçlar Testi'ne göre doğru işaretlenmiş olsa bile söyler.

### Yönergeleri ihlal edersem ne olur?

Organization belgesine göre siteniz yönergelerden birini ya da birkaçını ihlal ederse Google siteye karşı manuel işlem uygulayabilir. Yapılandırılmış veri manuel işlemi uygulandığında sayfadaki yapılandırılmış veri yok sayılır, ancak sayfa Google Arama sonuçlarında yine de görünebilir. Genel yönergelere göre bu işlem sayfanın zengin sonuç olarak görünme uygunluğunu kaybetmesi anlamına gelir; sayfanın Google web aramasındaki sıralamasını etkilemez.

### Online mağazaysam iade ve kargo bilgisi de eklenir mi?

Google'a göre bir tüccarsanız iade politikası, adres ve iletişim bilgileri gibi daha fazla ayrıntıyı tüccar bilgi paneli ve marka profilinde etkileyebilirsiniz. Organization özellikleri arasında hasMerchantReturnPolicy kuruluşun iade politikasını, hasShippingService kargo politikasını, hasMemberProgram ise sağladığınız bir üyelik (sadakat) programını belirtir. Bu özelliklerin ayrıntıları ve değerleri Google'ın belgesindedir; burada ele alınmadı.

## Kaynaklar

Erişim tarihi: 7 Aralık 2026.

- [Google Search Central, Organization structured data](https://developers.google.com/search/docs/appearance/structured-data/organization) ("Last updated 2026-09-08 UTC")
- [Google Search Central, General structured data guidelines](https://developers.google.com/search/docs/appearance/structured-data/sd-policies) ("Last updated 2026-07-10 UTC")
- [schema.org, Organization](https://schema.org/Organization) (sayfa geliştirme sürümü uyarısı taşır)
