---
title: "Search Console URL Denetimi Aracı: Bir Sayfanın Google'daki Durumunu Okumak"
seoTitle: "URL Denetimi Aracı Nasıl Kullanılır?"
slug: "search-console-url-denetimi-araci"
category: "rehber"
description: "Search Console URL Denetimi aracı neyi gösterir: dizin sonucu ile canlı test farkı, tarama ve dizin alanları, kanonik URL ve dizine ekleme isteği."
keywords: ["url denetimi aracı", "search console url inspection", "canlı url testi", "dizine eklenmesini iste", "google seçilen kanonik"]
publishedAt: "2026-12-08"
updatedAt: "2026-12-08"
author: "Arda Kaya"
relatedServices: ["web-tasarim", "seo"]
---

# Search Console URL Denetimi Aracı: Bir Sayfanın Google'daki Durumunu Okumak

URL Denetimi (URL Inspection) aracı, Search Console'da tek bir sayfanın Google dizinindeki sürümü hakkında bilgi veren ve sayfanın dizine eklenebilir olup olmadığını test etmeye yarayan araçtır. [Search Console yardım sayfasına](https://support.google.com/webmasters/answer/9012289?hl=en) göre araç yapılandırılmış veri, video ve dizine ekleme durumu gibi ayrıntıları gösterir; sayfanın taranmasını istemek ve Google'ın sayfayı nasıl işlediğinin ekran görüntüsünü görmek de bu araçtan yapılır.

Aracı kullanmak için sitenizin Search Console'da doğrulanmış olması gerekir; doğrulamayı [kurulum yazımızda](/blog/google-search-console-kurulumu) anlattık. Bu yazı aracın çıktısını alan alan okuyor. Bilgiler 8 Aralık 2026'da okunan yardım sayfasına dayanıyor; arayüz metinleri İngilizce adlarıyla verildi.

## Araç iki farklı şey gösterir: dizin sonucu ve canlı test

Bu ayrım aracın en sık yanlış okunan yanıdır:

| | Dizin sonucu (Google Index) | Canlı test (Live Test) |
|---|---|---|
| Neyi gösterir | Sayfanın en son dizine eklenen sürümü | Sayfanın şu anki hâli, gerçek zamanlı getirilir |
| Arama sonuçlarında kullanılan bilgi | Evet | Hayır |
| Google'ın seçtiği kanonik URL | Gösterilir | Tahmin edilemez |
| Site haritası ve yönlendiren sayfa | Gösterilir | Kontrol edilmez |
| Ekran görüntüsü | Yok | Var |

Yardım sayfasına göre ilk açılan sonuç canlı test değildir; Google'ın sayfayı en son gördüğü sürümden gelir ve sayfa o zamandan beri değişmiş ya da erişilemez olmuş olabilir. Sayfayı düzelttiyseniz "Test live URL" ile güncel sürümü test edersiniz; iki görünüm arasında Google Index ve Live Test sekmeleriyle geçilir.

Aracı açmanın iki yolu vardır: her Search Console ekranının üstündeki arama çubuğuna tam URL'yi yazmak ya da raporların çoğunda bir sayfa adresinin yanındaki Inspect bağlantısına tıklamak. Yardım sayfasına göre URL açık olan mülke ait olmalıdır ve her mülk için günlük bir denetim isteği sınırı vardır.

## Üstteki genel durum ne anlama gelir?

Sonucun en üstünde sayfanın Google Arama'da görünmeye uygun olup olmadığına dair bir özet durum yer alır:

- URL is on Google: Sayfa dizine eklenmiş ve arama sonuçlarında görünebilir. Yardım sayfası bunun sayfanın aramada görüneceğini garanti etmediğini özellikle vurgular, çünkü araç görünmenin tüm koşullarını kontrol etmez. Kesin test, sayfanın adresini Google'da aramaktır.
- URL is on Google, but has issues: Sayfa dizinde, ancak yapılandırılmış veri ya da bağlı AMP sayfası gibi geliştirmelerde sorun var. Sayfa bu geliştirmelerle birlikte görünmeyebilir.
- URL is not on Google: Sayfa arama sonuçlarında görünmez. Nedeni genellikle Page indexing bölümündedir. Etiket "URL is unknown to Google" ise Google bu adresi daha önce hiç görmemiştir; yardım sayfası bu durumda canlı denetim yapıp sayfanın erişilebilirliğini kontrol etmeyi, düzeltilebilecek sorunları giderdikten sonra da dizine eklenmesini istemeyi önerir.

Sayfa dizinde göründüğü hâlde aramada çıkmıyorsa yardım sayfası önce Elle İşlemler (Manual Actions) ve Güvenlik Sorunları raporlarına, ardından sayfanın geçici olarak engellenip engellenmediğine bakmayı önerir.

## Page indexing bölümündeki alanlar

Bu bölüm sayfanın neden dizinde olduğunu ya da olmadığını açıklar. Bölüm başlığında kısa bir neden etiketi bulunur; bu etiketlerin anlamlarını [dizine eklenmeme durumları yazımızda](/blog/dizine-eklenmeme-durumlari-anlami) tek tek ele aldık. Alanlar şunlardır:

| Alan | Ne söyler |
|---|---|
| Sitemaps | Bu URL'yi içeren, Site haritaları raporuyla gönderilmiş ya da robots.txt'te belirtilmiş site haritaları; başka yolla bulunanlar listelenmez |
| Referring page | Google'ın bu URL'yi bulmak için kullanmış olabileceği sayfa; boş olması yönlendiren sayfa olmadığı anlamına gelmez |
| Last crawl | Google'ın sayfayı son taradığı zaman; araçtaki tüm bilgi bu taramadan gelir |
| Crawled as | Taramada kullanılan kullanıcı aracısı türü (masaüstü ya da mobil) |
| Crawl allowed? | robots.txt sayfanın taranmasına izin veriyor mu |
| Page fetch | Google sayfayı sunucudan alabildi mi; sayfa başka bir nedenle dizine eklenmemiş olsa da bu alan başarılı olabilir |
| Indexing allowed? | Sayfa noindex ile dizine eklenmeyi açıkça engelliyor mu |
| User-declared canonical | Sayfanın kendi bildirdiği kanonik URL |
| Google-selected canonical | Google'ın benzer sayfalar arasından seçtiği kanonik URL |

İki alan birlikte okunmalıdır. Yardım sayfasına göre sayfa robots.txt ile engellenmişse "Indexing allowed?" her zaman "Yes" görünür, çünkü Google sayfayı göremediği için içindeki noindex yönergesini de göremez. Böyle bir sayfa dizine eklenmesi engellenmiş olsa bile arama sonuçlarında görünebilir. robots.txt ile noindex'in farkını [ayrı bir yazıda](/blog/robots-txt-ile-noindex-farki) anlattık.

Kanonik alanlarında da dikkat edilecek bir nokta var: Google kullanıcının bildirdiği kanoniği seçebilir ama daha iyi bir örnek gördüğü başka bir URL'yi de seçebilir. Yardım sayfası ayrıca aramada gösterilen URL'nin her zaman kanonik olmadığını, örneğin masaüstü ve mobil sürümü olan bir sayfada kullanıcının cihazına uygun adresin gösterileceğini yazar.

## Canlı test neyi kontrol etmez?

Canlı test, düzeltmenin işe yarayıp yaramadığını görmek için kullanışlıdır, ancak yardım sayfası sınırlarını açıkça sayar:

- sayfanın site haritalarında ya da yönlendiren sayfalarda bulunup bulunmadığını kontrol etmez;
- sayfanın kopya ya da alternatif olup olmadığı dahil tüm dizine ekleme sorunlarını test etmez;
- kalite ve güvenlik yönergelerine uygunluğu, elle işlemleri, içerik kaldırmalarını ve geçici engellemeleri kontrol etmez;
- sayfada video bulunduğunu bildirir ama videonun dizine eklenip eklenmediğini bildirmez.

Yardım sayfasına göre sayfa bir yönlendirme içeriyorsa canlı test, yönlendirme olduğunu belirtmeden hedef sayfayı test eder; dizin sonucu ise yönlendirmeleri gösterir. Olumlu bir canlı test sonucu, sayfanın taranıp ayrıştırılabildiği anlamına gelir; dizine ekleneceğini garanti etmez.

Canlı testte "View tested page" ile sayfanın işlenmiş HTML'sini, yüklenen kaynakları ve ekran görüntüsünü görebilirsiniz. Yardım sayfasına göre ekran görüntüsü yalnız canlı testte vardır. Yapılandırılmış veri sorunlarını tek sayfada ayrıntılı incelemek için [Zengin Sonuçlar Testi yazımıza](/blog/rich-results-test-kullanimi) da bakabilirsiniz.

## Dizine eklenmesini istemek

Bir sayfayı yayımladıktan ya da düzelttikten sonra "Request indexing" ile Google'dan taramasını isteyebilirsiniz. Yardım sayfasındaki koşullar şunlardır:

1. Sayfa hızlı bir kontrolden geçerse dizine ekleme kuyruğuna gönderilir. Canlı testte dizine eklenemez görünen bir sayfa için istek gönderilemez.
2. Dizine ekleme genellikle bir gün kadar sürer ama bazı durumlarda çok daha uzun sürebilir; yardım sayfasının başka bir bölümü bu sürenin bir iki haftayı bulabileceğini yazar.
3. İstek göndermek sayfanın dizine gireceğini garanti etmez.
4. Gönderilebilecek istek sayısının günlük bir sınırı vardır.

Çok sayıda yeni ya da güncellenmiş sayfa için yardım sayfasının önerisi, güncellenen sayfaları `<lastmod>` ile işaretleyen bir site haritası göndermektir. Google'ın [site haritası belgesine](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap) göre `<lastmod>` değeri, Google tarafından ancak tutarlı ve doğrulanabilir biçimde doğruysa kullanılır ve sayfanın içeriğinde son önemli değişikliğin tarihini yansıtmalıdır. Site haritasının nasıl hazırlanacağını [site haritası yazımızda](/blog/sitemap-xml-nedir-nasil-hazirlanir) anlattık.

## Sıkça Sorulan Sorular

### Sahibi olmadığım bir sitenin sayfasını denetleyebilir miyim?

Hayır. Yardım sayfasına göre URL açık olan mülke ait olmalıdır. Sahibi olmadığınız bir sayfa için Zengin Sonuçlar Testi gibi sahiplik gerektirmeyen testleri kullanabilirsiniz.

### Canlı test geçerli diyorsa sayfa kesin dizine girer mi?

Hayır. Yardım sayfasına göre canlı test yalnız Google-InspectionTool'un sayfaya dizine ekleme için erişebildiğini doğrular; sayfanın dizine gireceğini garanti eden kesin bir test yoktur.

### Ekran görüntüsü neden mobil görünüyor?

Yardım sayfasının bilinen sorunlar bölümüne göre ekran görüntüsü dahil ayrıntılar, test edilen sayfanın geçerli ve bağlı bir AMP sürümü olsa bile sayfanın mobil sürümünden alınır.

## Kaynaklar

Erişim tarihi: 8 Aralık 2026.

- [Search Console Help, URL Inspection tool](https://support.google.com/webmasters/answer/9012289?hl=en)
- [Google Search Central, Build and submit a sitemap](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap) (son güncelleme 7 Aralık 2026)
