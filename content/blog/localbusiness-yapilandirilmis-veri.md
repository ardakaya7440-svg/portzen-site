---
title: "LocalBusiness Yapılandırılmış Verisi: Adres, Telefon ve Çalışma Saatleri"
seoTitle: "LocalBusiness Yapılandırılmış Verisi Nasıl Eklenir?"
slug: "localbusiness-yapilandirilmis-veri"
category: "rehber"
description: "Yerel işletme yapılandırılmış verisi nasıl eklenir? Google'ın zorunlu ve önerilen alanları, çalışma saati örnekleri, departmanlar ve yorum işaretlemesi sınırı."
keywords: ["localbusiness yapılandırılmış verisi", "localbusiness schema", "yerel işletme schema json-ld", "openinghoursspecification", "çalışma saatleri yapılandırılmış veri"]
publishedAt: "2026-12-08"
updatedAt: "2026-12-08"
author: "Arda Kaya"
relatedServices: ["seo", "web-tasarim"]
---

# LocalBusiness Yapılandırılmış Verisi: Adres, Telefon ve Çalışma Saatleri

LocalBusiness yapılandırılmış verisi, fiziksel bir işletmenin adını, adresini, telefonunu, çalışma saatlerini ve konumunu Google'a makine tarafından okunabilir biçimde bildiren schema.org işaretlemesidir. Google'ın [LocalBusiness belgesine](https://developers.google.com/search/docs/appearance/structured-data/local-business) göre kullanıcılar Arama'da ya da Haritalar'da işletme aradığında sonuçlarda işletmenin ayrıntılarını içeren bir bilgi paneli görünebilir; bu işaretlemeyle Google'a çalışma saatlerinizi, işletme içindeki departmanları ve daha fazlasını söyleyebilirsiniz. Zorunlu alan yalnız ikidir: `name` ve `address`.

Belgenin sayfasında "Last updated 2026-09-08 UTC" yazıyor; aşağıdaki bilgiler 8 Aralık 2026'da okunan sürüme dayanır. Yapılandırılmış verinin genel mantığını henüz bilmiyorsanız önce [yapılandırılmış veri nedir yazımıza](/blog/yapilandirilmis-veri-nedir) bakın.

## Hangi türü yazmalısınız?

LocalBusiness'ın kendisini değil, size uyan en özgül alt türünü. Google her işletme konumunun bir LocalBusiness türü olarak tanımlanmasını ve mümkün olan en özgül alt türün kullanılmasını ister; örnek olarak Restaurant, DaySpa ve HealthClub'ı verir. Türlerin tam listesi [schema.org/LocalBusiness](https://schema.org/LocalBusiness) sayfasındadır.

İşletmeniz birden çok türe giriyorsa (örneğin birden çok hizmet veriyorsa) türler dizi olarak yazılır; belgeye göre `additionalType` desteklenmez:

```
{
  "@context": "https://schema.org",
  "@type": ["Electrician", "Plumber", "Locksmith"],
  ...
}
```

LocalBusiness, Organization'ın bir alt türüdür. Google bu nedenle aşağıdaki alanlara ek olarak Organization alanlarının da izlenmesini önerir. Logo ve sosyal profil bağlantıları gibi kuruluş düzeyindeki alanları [Organization yapılandırılmış verisi yazımızda](/blog/organization-yapilandirilmis-veri) ele aldık; burada yalnız yerel işletmeye özgü alanlara bakıyoruz.

## Zorunlu ve önerilen alanlar neler?

Google'ın desteklediği alanlar iki gruptur. Zorunlu alanlar olmadan içerik zengin sonuç olarak gösterilmeye uygun olmaz; önerilen alanlar daha fazla bilgi ekler.

| Alan | Durum | Google'ın belgesindeki açıklama (özet) |
|---|---|---|
| name | Zorunlu | İşletmenin adı |
| address (PostalAddress) | Zorunlu | İşletmenin fiziksel konumu; olabildiğince çok alt alan ekleyin |
| telephone | Önerilen | Müşteriler için birincil iletişim numarası; ülke ve alan kodu dahil |
| url | Önerilen | O işletme konumuna ait tam URL; çalışan bir bağlantı olmalı |
| geo.latitude / geo.longitude | Önerilen | Koordinatlar; en az 5 ondalık basamak hassasiyet |
| openingHoursSpecification | Önerilen | Çalışma saatleri; tek nesne ya da dizi |
| priceRange | Önerilen | Göreli fiyat aralığı; 100 karakterden kısa olmalı |
| department | Önerilen | Ayrı özellikleri olan departmanlar için iç içe öğe |
| menu, servesCuisine | Önerilen | Yiyecek içecek işletmeleri için menü URL'si ve mutfak türü |
| review, aggregateRating | Önerilen (koşullu) | Yalnız başka yerel işletmeler hakkında yorum toplayan siteler için |

Adres için belge, ne kadar çok alt alan verirseniz sonucun kullanıcı için o kadar kaliteli olacağını söyler. Örnekteki alt alanlar şunlardır: `streetAddress`, `addressLocality`, `addressRegion`, `postalCode`, `addressCountry`. Türkiye'deki bir işletme için `addressLocality` alanına ilçe ya da şehir, `addressRegion` alanına il yazılması makul bir eşleşmedir; bu eşleştirme bizim önerimizdir, Google Türkiye'ye özgü bir eşleme vermez.

`priceRange` alanı için belge iki biçim anar: sayısal bir aralık ya da normalleştirilmiş sayıda para birimi işareti ("$$$" gibi). Alan 100 karakter ya da daha uzunsa Google işletme için fiyat aralığı göstermez.

## Yorumlarınızı işaretleyebilir misiniz?

Kendi işletmeniz hakkındaki yorumlar için büyük olasılıkla hayır. Belge `review` ve `aggregateRating` alanlarını yalnız "başka yerel işletmeler hakkında yorum toplayan siteler" için öneriyor ve bu alanlarda Review snippet yönergelerine uyulmasını istiyor. [Yorum snippet'i yönergeleri](https://developers.google.com/search/docs/appearance/structured-data/review-snippet) bunu açıkça sınırlar: yorumlanan kuruluş kendisi hakkındaki yorumları kontrol ediyorsa, LocalBusiness ya da başka bir Organization türü kullanan sayfaları yıldızlı yorum özelliğine uygun değildir. Belgenin örneğine göre A kuruluşu hakkındaki yorumun A'nın kendi sitesinde durması, ister doğrudan yapılandırılmış veride ister gömülü bir üçüncü taraf yorum aracıyla olsun, bu kapsamdadır. Google'ın örneğindeki `review` bloğu bir restoran listeleme senaryosuna aittir; kopyalarken bu alanı çıkarmayı unutmayın.

## Çalışma saatleri nasıl yazılır?

`openingHoursSpecification` ile; her nesne bir gün kümesini, açılış (`opens`) ve kapanış (`closes`) saatini taşır. Gün değerleri için Google hem schema.org'un resmî adreslerini (`https://schema.org/Monday` gibi) hem kısa adları (`Monday`) kabul eder ve geriye dönük uyumluluk için ikisini de kabul etmeye devam edeceğini yazar.

Belge dört durumu örnekler:

1. Yıl boyu geçerli saatler: `validFrom` ve `validThrough` yazılmazsa saatlerin tüm yıl geçerli olduğu anlaşılır. Örneğin hafta içi ve hafta sonu farklı saatler iki ayrı nesneyle verilir.
2. Gece yarısını geçen saatler: Tek bir nesnede açılış ve kapanış yazılır. Belgenin örneği cumartesi 18:00'den pazar 03:00'e kadardır:

```
"openingHoursSpecification": {
  "@type": "OpeningHoursSpecification",
  "dayOfWeek": "Saturday",
  "opens": "18:00",
  "closes": "03:00"
}
```

3. Tam gün açık ya da kapalı: 24 saat açık göstermek için `opens` "00:00", `closes` "23:59" yazılır. Bütün gün kapalı göstermek için ikisi de "00:00" olur.
4. Mevsimlik saatler ve tatil kapanışı: `validFrom` ve `validThrough` birlikte kullanılır. Belgenin örneği kış tatili kapanışıdır; açılış ve kapanış "00:00", geçerlilik "2015-12-23" ile "2016-01-05" arasıdır. Tarihler YYYY-AA-GG biçimindedir.

Bayram ve resmî tatil kapanışlarını bu dördüncü kalıpla işaretleyebilirsiniz. İşaretlediğiniz saatler sayfada da yazmalıdır: Google'ın [genel yapılandırılmış veri yönergeleri](https://developers.google.com/search/docs/appearance/structured-data/sd-policies) sayfayı okuyanlara görünmeyen içeriğin işaretlenmemesini ister.

## Birden çok departman ya da şube varsa?

Departmanların kendi çalışma saati ya da telefonu gibi farklı özellikleri varsa, her departman `department` alanında ayrı bir öğe olarak işaretlenir ve yalnız ana mağazadan farklı olan özellikler o öğede tanımlanır. Ad için belge şu biçimi ister: "{mağaza adı} {departman adı}", örneğin "gMart" ve "gMart Pharmacy". Departmanın kendine ait bir markası varsa departman adı tek başına yazılır; belgenin örneği "Best Buy" ve "Geek Squad"tır.

Şubeler için belge her işletme konumunun ayrı bir LocalBusiness olarak tanımlanmasını ister ve `url` alanını "belirli işletme konumunun" adresi olarak tarif eder. Buradan çıkardığımız pratik sonuç, her şubenin kendi adres, telefon ve saatleriyle kendi sayfasında işaretlenmesidir.

## İşaretlemeyi nereye koymalı, nasıl yayına almalı?

LocalBusiness verisini sitenin herhangi bir sayfasına ekleyebilirsiniz; Google işletmeyle ilgili bilgilerin bulunduğu bir sayfada olmasının daha anlamlı olabileceğini söyler. Belgenin önerdiği yayın sırası şöyledir:

1. Zorunlu alanları ekleyin ve yönergeleri izleyin.
2. Kodu Zengin Sonuç Testi ile doğrulayın ve kritik hataları düzeltin. Kritik olmayan uyarıları düzeltmek verinin kalitesini artırabilir ama zengin sonuç uygunluğu için gerekli değildir.
3. Birkaç sayfada yayına alın ve Google'ın sayfayı nasıl gördüğünü URL Denetimi aracıyla test edin. Sayfanın robots.txt, noindex ya da giriş zorunluluğuyla engellenmediğinden emin olun.
4. Sayfa iyi görünüyorsa yeniden tarama isteyin. Belgeye göre bir sayfanın yayından sonra Google tarafından bulunup taranması birkaç gün sürebilir.
5. İleride yapılacak değişiklikler için site haritası gönderin.

Yönergeleri ihlal eden siteye Google'ın manuel işlem uygulayabileceği de belgede yazılıdır; sorun giderildikten sonra yeniden inceleme istenebilir. Restoran karuseli ise belgeye göre şu an küçük bir restoran sağlayıcısı grubuyla sınırlıdır.

Yerel aramada görünürlüğün tek parçası bu işaretleme değildir; Google İşletme Profili ve yorumların rolünü [local SEO yazımızda](/blog/local-seo-nedir-yerel-arama) anlattık.

## Sıkça Sorulan Sorular

### LocalBusiness ile Organization birlikte kullanılır mı?

Evet, LocalBusiness zaten Organization'ın alt türüdür. Google LocalBusiness alanlarına ek olarak Organization alanlarının da izlenmesini önerir. Yani yerel işletme türünü seçip logo gibi kuruluş alanlarını aynı öğeye ekleyebilirsiniz.

### Koordinatları nereden almalıyım, kaç basamak yeterli?

Belge `geo.latitude` ve `geo.longitude` için en az 5 ondalık basamak hassasiyet ister; örnekteki değerler 40.761293 ve -73.982294 gibi altı basamaklıdır. Koordinatın işletmenin gerçek konumunu gösterdiğinden emin olun.

### Telefon numarasını hangi biçimde yazmalıyım?

Belge numarada ülke kodunun ve alan kodunun bulunmasını ister; örnekteki değer "+12122459600" biçimindedir. Türkiye için bu, +90 ile başlayan ve alan kodunu içeren bir numara demektir.

## Kaynaklar

Erişim tarihi: 8 Aralık 2026.

- [Google Search Central, Local business (LocalBusiness) structured data](https://developers.google.com/search/docs/appearance/structured-data/local-business) ("Last updated 2026-09-08 UTC")
- [schema.org, LocalBusiness](https://schema.org/LocalBusiness)
- [Google Search Central, Review snippet structured data](https://developers.google.com/search/docs/appearance/structured-data/review-snippet) ("Last updated 2026-09-08 UTC")
- [Google Search Central, General structured data guidelines](https://developers.google.com/search/docs/appearance/structured-data/sd-policies) ("Last updated 2026-07-10 UTC")
