---
title: "Search Console'da Dizine Eklenmeme Durumları Ne Anlama Gelir?"
seoTitle: "Search Console Dizine Eklenmedi Durumları ve Anlamları"
slug: "dizine-eklenmeme-durumlari-anlami"
category: "rehber"
description: "Taranan ama dizine eklenmeyen, keşfedilen ama taranmayan, kopya ve noindex sayfalar: Sayfa dizine ekleme raporundaki durumlar ve hangisine müdahale gerekir."
keywords: ["search console dizine eklenmedi", "tarandı şu anda dizine eklenmedi", "keşfedildi şu anda dizine eklenmedi", "sayfa dizine ekleme raporu", "google sayfamı dizine eklemiyor"]
publishedAt: "2026-12-08"
updatedAt: "2026-12-08"
author: "Arda Kaya"
relatedServices: ["seo", "web-tasarim"]
---

# Search Console'da Dizine Eklenmeme Durumları Ne Anlama Gelir?

Search Console'daki "dizine eklenmedi" durumlarının çoğu hata değildir. Google'ın [Sayfa dizine ekleme raporu yardım sayfasına](https://support.google.com/webmasters/answer/7440203?hl=en) göre bir URL'nin dizine eklenmemesi, robots.txt kuralı, noindex etiketi, kopya URL ya da yerine başka sayfa koymadan kaldırdığınız bir sayfanın 404 vermesi gibi doğru nedenlerle olabilir. Asıl soru önemli sayfalarınızın dizinde olup olmadığı ve dizinde olmayanların bunun için geçerli bir nedeni bulunup bulunmadığıdır. Rapordaki "Kaynak" sütunu da yol gösterir: genel olarak yalnız kaynağı "Website" olan sorunları siz düzeltebilirsiniz.

Durum adları aşağıda raporun İngilizce arayüzündeki hâlleriyle verildi; Türkçe arayüzde karşılıkları farklı görünebilir. Bilgiler yardım sayfasının 8 Aralık 2026'da okunan sürümüne dayanıyor.

## Bu rapora bakmanız gerekiyor mu?

Küçük bir siteyseniz büyük olasılıkla hayır. Yardım sayfası, 500'den az sayfası olan sitelerin bu rapora muhtemelen ihtiyaç duymadığını söyler ve onun yerine Google'da şu aramaları önerir:

- `site:example.com` ile Google'ın sitenizden bildiği sayfalardan bir örnek görmek,
- `site:example.com terim1 terim2` ile en önemli sayfalarınızdaki konuları aramak,
- `site:http://example.com/petstore/gerbil` gibi tam URL aramasıyla bir sayfanın dizinde olup olmadığına bakmak.

Bu aramalar siteniz için sonuç döndürmüyorsa raporu açmanın zamanı gelmiştir. Tek bir sayfanın durumunu öğrenmek içinse rapor değil URL Denetimi aracı kullanılır.

Bir de beklentiyi doğru kurmak gerekir. Google'a göre sitedeki her URL'nin dizine eklenmesini beklememelisiniz; hedef her önemli sayfanın standart (canonical) sürümünün dizinde olmasıdır. Yeni içeriğin dizine eklenmesi de birkaç gün sürebilir. Dizinde olmak, sayfanın her aramada çıkacağı anlamına da gelmez: arama sonuçları kişinin arama geçmişine, konumuna ve başka değişkenlere göre kişiselleşir. Google'ın [arama nasıl çalışır rehberi](https://developers.google.com/search/docs/fundamentals/how-search-works) de aramanın tarama, dizine ekleme ve sonuç sunma olmak üzere üç aşamada çalıştığını, her sayfanın her aşamayı geçmediğini ve sayfa Google Arama Temel İlkeleri'ne uysa bile Google'ın onu tarayacağını, dizine ekleyeceğini ya da sunacağını garanti etmediğini yazar.

## "Crawled - currently not indexed" ne demek?

Sayfa Google tarafından taranmış ama dizine eklenmemiş demektir. Google web'deki her sayfayı dizine eklemediği için bu, birçok sitede görülen yaygın bir iletidir ve mutlaka ilgilenilmesi gereken bir sorun anlamına gelmez.

Önemli sayfalarınızda görüyorsanız URL Denetimi aracı ve diğer araçlarla, sayfanın görünmesini engelleyen bir sorun (örneğin tarayıcıları engellemiş olmanız) olup olmadığını inceleyin. Olası sorunları tamamen incelediyseniz ve site genelinde bir dizine ekleme hatasından şüpheleniyorsanız Google'ın dizine ekleme sorunu bildirim formunu kullanabilirsiniz.

## "Discovered - currently not indexed" neden olur?

Sayfa Google tarafından bulunmuş ama henüz taranmamıştır. Yardım sayfasına göre genellikle Google URL'yi taramak istemiş ama bunun siteyi aşırı yükleyeceğini öngörüp taramayı yeniden planlamıştır. Raporda son tarama tarihinin boş görünmesinin nedeni budur.

Bu durumu çok sayıda sayfada görüyorsanız sunucunuzun tarama yükünü kaldırıp kaldıramadığına bakmak mantıklıdır; sunucu yanıt süresinin nasıl ölçüldüğünü [TTFB yazımızda](/blog/ttfb-nedir) anlattık. Bu bağlantı kurma bizim yorumumuzdur; Google bu durum için bir eşik ya da süre vermez.

## Kopya ve canonical durumları sorun mu?

Genellikle değil. Google'a göre bir sayfanın kopya ya da alternatif olarak işaretlenmesi çoğu zaman iyi bir şeydir: Google standart sayfayı bulmuş ve onu dizine eklemiştir. Raporda üç durum görürsünüz:

| Durum | Ne anlama gelir | Ne yapılır |
|---|---|---|
| Alternate page with proper canonical tag | Sayfa başka bir sayfanın alternatifi (AMP sürümü, masaüstü ya da mobil sürüm gibi) ve doğru standart sayfayı gösteriyor | Bir şey yapmanız gerekmez |
| Duplicate without user-selected canonical | Sayfa başka bir sayfanın kopyası ama tercih edilen standart sayfa belirtilmemiş; Google diğerini seçmiş | Hata değil. Google yanlış sayfayı seçtiyse standardı açıkça işaretleyin; sayfa gerçekten kopya değilse içeriği belirgin biçimde farklılaştırın |
| Duplicate, Google chose different canonical than user | Sayfayı standart olarak işaretlemişsiniz ama Google başka bir URL'yi daha uygun bulmuş | URL Denetimi'nde Google'ın seçtiği ve sizin belirttiğiniz standardı karşılaştırın |

Son durumla ilgili belgedeki ayrıntı önemli: belirttiğiniz standart sayfa mevcut sayfaya benzemiyorsa Google o URL'yi hiçbir zaman standart olarak seçmez, çünkü kopya sayfanın standarda benzemesi gerekir. Standart URL'nin nasıl belirtildiğini [canonical etiketi yazımızda](/blog/canonical-etiketi-nedir) anlattık. Alternatif dil sayfaları ise Search Console tarafından algılanmaz.

## noindex ve robots.txt ile ilgili durumlar

"URL marked 'noindex'" durumu, Google'ın sayfayı dizine eklemeye çalışırken noindex yönergesiyle karşılaştığını gösterir. Sayfanın dizinde olmasını istemiyorsanız her şey yolundadır. İstiyorsanız URL Denetimi'nde canlı URL testini çalıştırın; noindex artık yoksa dizine ekleme isteyin, hâlâ varsa etiketi ya da HTTP başlığını kaldırın.

"URL blocked by robots.txt" sayfanın robots.txt ile engellendiğini söyler. Belgeye göre bu, sayfanın başka yollarla dizine eklenmeyeceğini garanti etmez; Google sayfayı yüklemeden onunla ilgili bilgi bulabilirse çok küçük de olsa dizine eklenme olasılığı vardır. Sayfanın Google'da hiç olmamasını istiyorsanız robots.txt engelini kaldırıp noindex kullanmanız gerekir. Tersi durum olan "Indexed, though blocked by robots.txt" da aynı mantıktan doğar: Google sayfayı taramaz, ama başka bir sayfadan gelen bağlantının bilgisiyle dizine ekleyebilir ve bu durumda sonuçta görünen metin büyük olasılıkla çok sınırlı kalır. İki yöntemin farkını [robots.txt ile noindex farkı yazımızda](/blog/robots-txt-ile-noindex-farki) ayrıntılı ele aldık.

## Sunucu ve HTTP hataları ne zaman acildir?

Kaynağı sizin siteniz olan ve önemli sayfaları etkileyen hatalar önce gelir. Yardım sayfasının açıkladığı başlıcaları:

- Server error (5xx): Sayfa istendiğinde sunucu 500'lü bir hata döndürdü.
- Redirect error: Çok uzun yönlendirme zinciri, yönlendirme döngüsü, sonunda azami URL uzunluğunu aşan bir yönlendirme ya da zincirde hatalı veya boş bir URL.
- Soft 404: Sayfa kullanıcıya "bulunamadı" iletisi gösteriyor ama 404 durum kodu döndürmüyor. Google gerçekten bulunamayan sayfalar için 404 döndürmeyi önerir.
- Not found (404): URL 404 döndürdü. Yerine başka sayfa koymadan kaldırılmış bir sayfaysa bu sorun değildir; sayfa taşındıysa yeni adrese 301 yönlendirme kullanın. Belgeye göre Googlebot'a bir URL'yi kalıcı olarak unutturmanın yolu yoktur, ama Google onu giderek daha seyrek tarar.
- Blocked due to unauthorized request (401) ve access forbidden (403): Sayfa yetki istiyor. Belge 403 için Googlebot'un hiçbir zaman kimlik bilgisi sunmadığını, dolayısıyla sunucunun bu hatayı yanlış döndürdüğünü yazar.

Yönlendirmelerin doğru kurulması için [301 yönlendirme yazımıza](/blog/301-yonlendirme-nedir) bakabilirsiniz. "Page with redirect" durumu ise hata değildir: başka bir sayfaya yönlenen standart olmayan bir URL'dir ve dizine eklenmez.

## Düzelttikten sonra ne yapılır?

Raporda her sorun için bir "Validation" (doğrulama) durumu bulunur; düzeltmenin doğrulanmasını isteyip istemediğinizi ve sonucunu gösterir. Google, kaynağı "Website" olan ve doğrulama durumu "failed" ya da "not started" olan sorunlara öncelik vermenizi önerir.

Sayfa sayısı beklediğinizden çok düşükse sorun genellikle Google'ın sayfaları bulamamasıdır. Belgeye göre yeni bir sayfa ya da sitenin taranıp dizine eklenmeye başlaması bir hafta kadar sürebilir. Google'ın bir sayfayı tarayabilmesi için ona bilinen bir sayfadan ya da site haritasından bağlantı verilmiş olması gerekir; yeni bir site için en iyi ilk adım ana sayfanın dizine eklenmesini istemektir. Site haritası hazırlamak için [sitemap.xml yazımıza](/blog/sitemap-xml-nedir-nasil-hazirlanir), Search Console'u henüz kurmadıysanız [kurulum rehberimize](/blog/google-search-console-kurulumu) bakabilirsiniz.

## Sıkça Sorulan Sorular

### Rapordaki örnek URL listesi tüm sayfaları gösterir mi?

Hayır. Yardım sayfasına göre rapordaki örnek URL listesi 1.000 öğeyle sınırlıdır ve belirli bir durumdaki tüm URL'leri göstereceği garanti değildir; bu, 1.000'den az URL olduğunda bile geçerlidir.

### Rapordaki toplam sayı sitemdeki sayfa sayısını tutmuyor; bu hata mı?

Küçük farklar normaldir. Google, grafiğin üstündeki dizine eklenen ve eklenmeyen toplamlarının kendi bakış açısından eksiksiz ve doğru olduğunu, ama çeşitli nedenlerle küçük farklar oluşabileceğini söyler. Toplam, sitenizin sayfa sayısından çok küçükse Google sayfalarınızı bulamıyor olabilir.

### "Page indexed without content" ne demek?

Sayfa dizinde görünüyor ama Google bir nedenle içeriğini okuyamamış. Yardım sayfasına göre olası nedenler, sayfanın Google'a gizlenmiş (cloaking) olması ya da Google'ın dizine ekleyemediği bir biçimde bulunmasıdır; bu bir robots.txt engeli durumu değildir.

## Kaynaklar

Erişim tarihi: 8 Aralık 2026.

- [Search Console Yardım, Page indexing report](https://support.google.com/webmasters/answer/7440203?hl=en)
- [Google Search Central, In-depth guide to how Google Search works](https://developers.google.com/search/docs/fundamentals/how-search-works) ("Last updated 2025-12-18 UTC")
