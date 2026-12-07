---
title: "Sayfa Deneyimi ve Core Web Vitals Sıralama Faktörü mü?"
seoTitle: "Core Web Vitals Sıralama Faktörü mü? Google Ne Diyor?"
slug: "sayfa-deneyimi-siralama-faktoru-mu"
category: "rehber"
description: "Core Web Vitals ve sayfa deneyimi sıralamayı etkiler mi? Google'ın ifadelerini, eşik değerlerini ve garanti edilmeyenleri erişim tarihleriyle aktarıyoruz."
keywords: ["sayfa deneyimi sıralama faktörü mü", "core web vitals sıralama faktörü mü", "core web vitals eşik değerleri", "sayfa deneyimi google"]
publishedAt: "2026-12-01"
updatedAt: "2026-12-01"
author: "Arda Kaya"
relatedServices: ["web-tasarim"]
---

# Sayfa Deneyimi ve Core Web Vitals Sıralama Faktörü mü?

Google'ın sayfa deneyimi belgesine göre Core Web Vitals, sıralama sistemlerince kullanılır. Aynı belge, Arama'nın sıralamada kullandığı tek bir "sayfa deneyimi sinyali" olmadığını, iyi Core Web Vitals sonuçlarının sayfanın en üstte çıkacağını garanti etmediğini ve Google'ın sayfa deneyimi vasat olsa bile en alakalı içeriği göstermeye çalıştığını da yazar.

Google'ın [sayfa deneyimi belgesinin](https://developers.google.com/search/docs/appearance/page-experience) son güncelleme tarihi 22 Eylül 2026'dır; ifadeleri 1 Aralık 2026'da okuduk. Belgelerde bir ağırlık ya da yüzde yok.

## Core Web Vitals sıralamayı nasıl etkiliyor?

### Core Web Vitals bir sıralama faktörü mü?

Google bunu iki cümleyle yanıtlar: Core Web Vitals sıralama sistemlerince kullanılır ve site sahiplerinin Arama'da başarı ve genel olarak iyi kullanıcı deneyimi için iyi Core Web Vitals elde etmesi önerilir. Aynı sayfa, Arama'nın sıralamada kullandığı tek bir sayfa deneyimi sinyali olmadığını söyler; çekirdek sıralama sistemleri genel sayfa deneyimiyle uyumlu çeşitli sinyallere bakar.

### İyi puan aldığım için üst sıraya çıkar mıyım?

Google bunu garanti etmez. Search Console'un Core Web Vitals raporunda ya da üçüncü taraf araçlarda iyi sonuç almak sayfalarınızın Google Arama sonuçlarında en üstte yer alacağı anlamına gelmez. Belgeye göre iyi bir sayfa deneyimi yalnızca Core Web Vitals puanlarından ibaret de değildir.

### Sayfa deneyiminin sıralamadaki payı ne kadar?

Google bir pay vermiyor. Belge, Arama'nın her zaman en alakalı içeriği göstermeye çalıştığını ve bunu sayfa deneyimi vasat olsa bile yaptığını söyler. Birçok sorgu için çok sayıda yararlı içerik bulunduğundan bu durumlarda harika bir sayfa deneyimi Arama'da başarıya katkıda bulunabilir.

## Hangi yönler sayfa deneyimine giriyor?

### Core Web Vitals dışında neler var?

Google, site sahiplerinin kendilerine sorabileceği sorular listeler: Sayfalarınızın Core Web Vitals değerleri iyi mi? Güvenli biçimde, yani HTTPS ile mi sunuluyor? İçerik mobil cihazlarda iyi görünüyor mu? Müdahaleci geçiş sayfalarından (interstitial) kaçınıyor musunuz? Liste bunlarla bitmiyor; Google bu soruların sayfa deneyiminin tüm yönlerini kapsamadığını belirtir.

### HTTPS ve mobil uyum sıralamaya yardım eder mi?

Google'a göre Core Web Vitals dışındaki sayfa deneyimi yönleri web sitenizin aramada daha yüksek sıralanmasına doğrudan yardım etmez. Ancak siteyi kullanımda daha tatmin edici kılabilirler ve bu, sıralama sistemlerinin ödüllendirmeye çalıştığı şeyle genel olarak uyumludur. Google bu yüzden sayfa deneyimini genel olarak iyileştirmeyi yine de değerli bulur.

## Eşikler ve ölçüm nasıl işliyor?

### Core Web Vitals neyi ölçer ve eşik değerleri nedir?

Core Web Vitals, sayfanın yükleme performansı, etkileşimi ve görsel kararlılığına ilişkin gerçek dünya kullanıcı deneyimini ölçen bir metrik kümesidir. Google Search Central'ın iyi kullanıcı deneyimi için koyduğu hedefler şöyledir (erişim tarihi: 1 Aralık 2026):

| Metrik | Ölçtüğü yön | Hedef |
|---|---|---|
| LCP (en büyük içerikli boyama) | Yükleme | Sayfanın yüklenmeye başlamasından sonraki ilk 2,5 saniye içinde |
| INP (etkileşimden sonraki boyama) | Etkileşim | 200 milisaniyeden az |
| CLS (kümülatif düzen kayması) | Görsel kararlılık | 0,1'den az |

web.dev aynı hedefleri INP için "200 milliseconds or less", CLS için "0.1 or less" diye, yani sınır değeri dahil yazar; tablo Google'ın ifadesine bağlıdır.

web.dev'e göre eşiklerin çoğu kullanıcı için tutturulduğundan emin olmak için ölçülecek iyi eşik, mobil ve masaüstü olarak ayrılmış sayfa yüklemelerinin 75. yüzdelik dilimidir. Üç metriğin üçü için de 75. yüzdelik dilimde önerilen hedeflere uyan sayfa geçmiş sayılır. Google'ın Core Web Vitals sayfası 10 Aralık 2025'te, web.dev sayfası 31 Ekim 2024'te güncellenmiş görünüyor.

### Core Web Vitals verilerimi nereden görebilirim?

Search Console'un Core Web Vitals raporu, sayfalarınızın gerçek kullanım verisine göre nasıl performans gösterdiğini gösterir. Rapor LCP, INP ve CLS'ye dayanır ve bir URL grubunun durumunu en kötü performans gösteren metrik belirler. Yalnızca dizine eklenmiş URL'ler görünebilir; rapor tüm dizine eklenmiş URL'lerin kapsamlı listesi değil, sayfalardan bir örneklemdir ve yeterli rapor verisi olmayan URL'ler rapordan çıkarılır.

web.dev'e göre Chrome User Experience Report her Core Web Vital için anonimleştirilmiş gerçek kullanıcı ölçüm verisi toplar; bu veri Chrome DevTools'u, PageSpeed Insights'ı ve Search Console'un raporunu besler. web.dev ayrıca sitelerin kendi gerçek kullanıcı izlemesini kurmasını önerir.

### Sayfa deneyimini iyileştirmek için Google hangi araçları gösteriyor?

Google'ın sayfa deneyimi kaynakları arasında iki araç sayılır: sayfa deneyimiyle ilgili bir dizi iyileştirmeyi belirlemeye yardım eden Chrome Lighthouse araç seti ve Search Console'un HTTPS raporu.

## Core Web Vitals'a yatırım yapmanın doğru gerekçesi nedir?

Kullanıcı deneyimi. Google'ın kendi cümlesiyle puanlar, siteyi kullanıcılar için genel olarak iyileştirmeye yardım etmek içindir. Bu belgelerden çıkardığımız sonuç şu: sıralama vaadi bir gerekçe olamaz, çünkü Google garanti vermiyor. Bir ajans ya da yazılımcı "Core Web Vitals'ı düzeltirsek ilk sıraya çıkarsınız" diyorsa bu, okuduğumuz belgelerle örtüşmeyen bir vaattir. Teklifte ya da görevlendirmede hedefi "eşiklerin üçünün de iyi çıkması" gibi ölçülebilir bir ifadeyle yazın, sıralama konumuyla değil.

## Bu yanıtlar hangi durumlarda değişebilir?

Rakamlar ve metrik seti zamana duyarlıdır. web.dev, Core Web Vitals'ı oluşturan metriklerin zamanla evrileceğini yazar; INP 2024'te kararlı bir Core Web Vital olunca FID'in yerini aldı. Aynı sayfaya göre kararlı metrikler yılda birden fazla kez değişmez. Eşik tablosunu bir yere kopyalayacaksanız yanına erişim tarihini yazın. Sunucu tarafındaki önbellek başlıkları ayrı bir konudur: [Cache-Control başlıkları yazısına](/blog/cache-control-basliklari) bakın.

Yukarıda verdiğimiz tarihler belgelerin altbilgisindeki son güncelleme tarihleridir; erişim tarihi ayrıca 1 Aralık 2026'dır.

## Sıkça Sorulan Sorular

### Mükemmel puan peşinde koşmalı mıyım?

Google puanların siteyi kullanıcılar için genel olarak iyileştirmeye yardım etmek için olduğunu söyler ve yalnızca SEO nedeniyle mükemmel puan peşinde koşmanın zamanınızı kullanmanın en iyi yolu olmayabileceğini belirtir.

### Yalnızca bir iki metriği düzeltmek yeter mi?

Google, çekirdek sıralama sistemleriyle başarılı olmak isteyen site sahiplerinin sayfa deneyiminin yalnız bir iki yönüne odaklanmamasını, çok sayıda yönde genel olarak iyi bir deneyim sunup sunmadığını kontrol etmesini önerir.

### Değerlendirme sayfa bazında mı, site genelinde mi?

Google'a göre çekirdek sıralama sistemleri içeriği genellikle sayfa bazında değerlendirir ve bu, sayfa deneyimiyle ilgili yönlerin anlaşılmasını da kapsar. Belge, bazı site genelinde değerlendirmeler de olduğunu ekler.

### Core Web Vitals, AI Overviews ve AI Mode'da yer almayı etkiler mi?

Okuduğumuz Google belgelerinde bu soruya yanıt yok. Google'ın yapay zekâ özellikleri belgesi, AI Overviews ve AI Mode'da destekleyici bağlantı olmak için sayfanın dizinde olması ve snippet ile gösterilmeye uygun olması gerektiğini yazar; bu özellikler için ek bir gereksinim olmadığını da söyler. Sayfa hızına dair ayrı bir koşul belgelenmemiş. Diğer yapay zekâ arama ürünleri için de sayfa hızının kaynak seçimine etkisini anlatan resmî bir belge okumadık.

## En kötü metrikten başlayın

Search Console'daki Core Web Vitals raporunda durumu en kötü olan URL grubunu bulun; grubun durumunu en kötü metrik belirlediği için hangi metrikte takıldığını oradan görürsünüz. Hız ölçümünün bakım teklifinde nasıl yer alması gerektiği [web sitesi bakım hizmeti kontrol listesinde](/blog/web-sitesi-bakim-hizmeti-kapsami), hız ve mobil kontrolünün dönüşüm açısından nasıl okunacağı ise [web sitesi müşteriye nasıl dönüştürülür yazısında](/blog/web-sitesi-musteriye-nasil-donusturulur) var.

## Kaynaklar

- [Google Search Central, Understanding page experience in Google Search results](https://developers.google.com/search/docs/appearance/page-experience) (erişim: 01.12.2026; sayfa son güncelleme 22 Eylül 2026)
- [Google Search Central, Understanding Core Web Vitals and Google search results](https://developers.google.com/search/docs/appearance/core-web-vitals) (erişim: 01.12.2026; sayfa son güncelleme 10 Aralık 2025)
- [web.dev, Web Vitals](https://web.dev/articles/vitals) (erişim: 01.12.2026; sayfa son güncelleme 31 Ekim 2024)
- [Search Console Yardım, Core Web Vitals report](https://support.google.com/webmasters/answer/9205520) (erişim: 01.12.2026)
- [Google Search Central, AI features and your website](https://developers.google.com/search/docs/appearance/ai-features) (erişim: 01.12.2026)
