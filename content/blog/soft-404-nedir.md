---
title: "Soft 404 Nedir, Nasıl Düzeltilir? Bulunamayan Sayfa 200 Döndürünce Ne Olur?"
seoTitle: "Soft 404 Nedir, Nasıl Düzeltilir?"
slug: "soft-404-nedir"
category: "rehber"
description: "Search Console'daki soft 404 uyarısı ne demek? Bulunamadı sayfasının 200 döndürmesi, tek sayfa uygulamalarda neden sık görüldüğü ve Next.js dahil çözüm yolları."
keywords: ["soft 404 nedir", "soft 404 hatası", "soft 404 nasıl düzeltilir", "search console soft 404", "nextjs notfound 404"]
publishedAt: "2026-12-09"
updatedAt: "2026-12-09"
author: "Arda Kaya"
relatedServices: ["seo", "web-yazilim"]
---

# Soft 404 Nedir, Nasıl Düzeltilir? Bulunamayan Sayfa 200 Döndürünce Ne Olur?

Soft 404, kullanıcıya "sayfa bulunamadı" gibi bir mesaj gösteren ama sunucudan 404 durum kodu yerine başarılı anlamına gelen 200 kodu dönen sayfadır. Google'ın [Sayfa dizine ekleme raporu belgesine](https://support.google.com/webmasters/answer/7440203) göre bu durumda Google, sayfanın kullanıcı dostu bir "bulunamadı" mesajı döndürdüğünü ama 404 HTTP yanıt kodu döndürmediğini düşünür ve sayfayı Search Console'da "Soft 404" olarak işaretler.

Sorun yalnızca adlandırma değildir. Kullanıcı açısından sayfa yoktur, ama sunucu "her şey yolunda" demektedir. Bu yazı soft 404'ün nasıl oluştuğunu, nerede görüldüğünü ve nasıl düzeltildiğini anlatıyor. Kaynaklar 9 Aralık 2026'da okundu.

## Belirti: Search Console'da "Soft 404"

Search Console'un sayfa dizine ekleme raporunda dizine eklenmeyen sayfalar nedenleriyle listelenir. Soft 404 bu nedenlerden biridir. Raporun diğer durumlarını [dizine eklenmeme durumları yazımızda](/blog/dizine-eklenmeme-durumlari-anlami) topladık.

Google'ın HTTP durum kodları belgesine göre sunucu 2xx kodu döndürdüğünde Google içeriği işlemeye alır; ancak içerik boş bir sayfa ya da bir hata mesajı gibi bir hataya işaret ediyorsa Search Console soft 404 hatası gösterir. Aynı belge, 2xx kodunun dizine eklemeyi garanti etmediğini de yazar.

## Neden olur?

En sık iki neden vardır.

İlki, sunucunun bulunamayan sayfalar için de 200 döndürmesidir. Örneğin bir ürün silindiğinde sayfa "Bu ürün artık yok" yazısını gösterir ama sunucu kodu değişmez.

İkincisi tek sayfa uygulamalarıdır (SPA). Google'ın [JavaScript SEO temelleri belgesine](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics) göre istemci tarafında işlenen tek sayfa uygulamalarda yönlendirme genellikle tarayıcıda yapılır ve bu durumda anlamlı HTTP durum kodları kullanmak imkânsız ya da zahmetli olabilir. Google'ın JavaScript sorun giderme belgesi bunun sonucunu açıkça yazar: hataları istemci tarafı JavaScript ile işleyen tek sayfa uygulamalar uygun durum kodu yerine çoğu zaman 200 bildirir ve bu, hata sayfalarının dizine eklenmesine ve arama sonuçlarında görünmesine yol açabilir.

Üçüncü durum, sayfanın boş dönmesidir. HTTP durum kodları belgesi, hata mesajı gibi boş bir sayfanın da soft 404 olarak gösterilebileceğini yazar. Örneğin veritabanına ulaşamayan bir sayfa şablonu, yalnızca üst menü ve altbilgiyle 200 kodu döndürebilir. Bu tür geçici sunucu hatalarında 200 yerine 5xx kodu döndürmek daha doğru bir sinyaldir; aynı belgeye göre 5xx kodları Google'ın taramayı geçici olarak yavaşlatmasına yol açar ve dizindeki URL'ler bir süre korunur.

## Çözüm: durum koduyla doğru konuşun

| Durum | Google'ın önerdiği yol |
|---|---|
| Sayfa gerçekten yok | 404 durum kodu döndürün |
| Sayfa giriş gerektiriyor | 401 gibi anlamlı bir durum kodu kullanın |
| Sayfa yeni bir adrese taşındı | Yönlendirme kodu kullanın |
| Sayfa var ama sistem onu hata sayfası sanıyor | Sayfaya daha fazla içerik ekleyin |
| Tek sayfa uygulamada durum kodu verilemiyor | JavaScript ile 404 dönen bir adrese yönlendirin ya da sayfaya `noindex` ekleyin |

Tablonun ilk üç satırı JavaScript SEO temelleri belgesinden gelir: Googlebot bir şeylerin ters gittiğini HTTP durum kodlarından anlar ve bulunamayan bir sayfa için 404, giriş gerektiren sayfalar için 401 gibi anlamlı kodlar kullanılmalıdır. Taşınan sayfalar için yönlendirmeyi [301 yönlendirme yazımızda](/blog/301-yonlendirme-nedir) anlattık.

Dördüncü satır sayfa dizine ekleme raporu belgesindendir: Google, gerçekten bulunamayan sayfalar için 404 yanıt kodu döndürülmesini ve soft 404 olmayan sayfalara Google'ın bunu anlayabileceği daha fazla bilgi eklenmesini önerir. Yani soft 404 her zaman sayfanın olmadığı anlamına gelmez; çok az içeriği olan gerçek bir sayfa da bu şekilde işaretlenebilir. Belge, Google'ın sayfayı nasıl gördüğünü anlamak için sayfaya canlı URL denetimi yapmayı önerir; bunu [URL Denetimi yazımızda](/blog/search-console-url-denetimi-araci) anlattık.

Beşinci satır tek sayfa uygulamalar içindir. Google'ın iki yolu şunlardır: sunucunun 404 döndürdüğü bir adrese (örneğin `/not-found`) JavaScript ile yönlendirmek ya da hata sayfalarına JavaScript ile `<meta name="robots" content="noindex">` eklemek. Belgeye göre bu iki yoldan biri ya da ikisi birlikte kullanılabilir. `noindex` kuralının ayrıntılarını [robots meta yazımızda](/blog/robots-meta-ile-x-robots-tag-farki) ele aldık.

## Next.js kullanıyorsanız

Next.js'in [notFound belgesine](https://nextjs.org/docs/app/api-reference/functions/not-found) göre `notFound()` fonksiyonu çağrıldığında rota bölümünün işlenmesi durur, bulunamadı arayüzü gösterilir ve Next.js sayfaya `<meta name="robots" content="noindex" />` etiketi ekler. Fonksiyon Server Component, Server Function ve Route Handler içinde çağrılabilir.

Belgede soft 404 açısından önemli bir ayrıntı vardır. `notFound()` yanıt gönderilmeye başlamadan önce, önceden işleme (prerendering) sırasında da dahil çalışırsa sayfa 404 döndürür. Ancak yanıt bir `<Suspense>` sınırından akışla (streaming) gönderilmeye başladıktan sonra çağrılırsa yanıt 200 durum kodunu korur; Next.js yine de `noindex` etiketini ekler. Bu durumda sayfa 404 kodu almaz ama `noindex` sayesinde dizine eklenmemesi istenmiş olur. Google'ın tek sayfa uygulamalar için önerdiği ikinci yolla aynı sonuca varan bu davranış, belgedeki iki kuralın yan yana okunmasıyla çıkardığımız bir eşleştirmedir.

Pratikte bu şu anlama gelir: bir kaydın var olup olmadığını, sayfanın akışla gönderilen bölümüne geçmeden önce kontrol ederseniz bulunamayan sayfalar gerçek 404 alır.

## Google sayfayı nasıl görüyor?

Sayfa dizine ekleme raporu belgesine göre Google'ın sayfayı nasıl gördüğünü anlamak için sayfaya canlı URL denetimi yapıp "Test edilen sayfayı görüntüle" seçeneğiyle Google'ın sayfayı nasıl işlediğini gösteren ekran görüntüsüne bakabilirsiniz. Ekran görüntüsünde boş bir sayfa ya da bir hata mesajı görüyorsanız, sorun büyük olasılıkla sayfanın içeriğinin Googlebot'a ulaşmamasıdır; örneğin içerik JavaScript ile yüklenip hata vermiş olabilir. Bu son cümle, belgedeki "boş sayfa ya da hata mesajı" tanımından yaptığımız bir yorumdur.

Durum kodunu kendiniz de kontrol edebilirsiniz. Tarayıcının geliştirici araçlarındaki ağ (Network) sekmesi her isteğin durum kodunu gösterir. Bulunamayan bir ürün adresini açıp ilk isteğin 404 mü 200 mü döndüğüne bakmak, sorunun durum kodunda mı yoksa içerikte mi olduğunu ayırmanıza yardım eder.

## Düzelttikten sonra

Google'ın HTTP durum kodları belgesine göre 4xx kodu döndüren URL'ler Google Arama'da dizine eklenmez, daha önce dizine eklenmiş olanlar dizinden çıkarılır. Belgeye göre 429 dışındaki 4xx kodları tarama hızını etkilemez. Sayfa dizine ekleme raporu belgesi de 404 döndüren bir URL'yi Googlebot'un bir süre denemeye devam edebileceğini, Googlebot'a bir URL'yi kalıcı olarak unutturmanın bir yolu olmadığını ama URL'nin giderek daha seyrek taranacağını yazar.

## Sıkça Sorulan Sorular

### Silinen her sayfayı ana sayfaya yönlendirsem soft 404 çözülür mü?

Bu yazıda kullandığımız Google belgeleri, gerçekten bulunamayan sayfalar için 404 döndürmeyi önerir. Taşınan bir sayfa için yönlendirme doğru yoldur; karşılığı olmayan bir sayfa için ise 404 kullanılır.

### 404 mü kullanmalıyım, 410 mu?

Google'ın HTTP durum kodları belgesine göre 429 dışındaki tüm 4xx hataları aynı şekilde ele alınır: Google'ın tarayıcıları bir sonraki işleme sistemine içeriğin var olmadığını bildirir. Yani Google Arama açısından 404 ile 410 arasında bir fark yoktur.

### Soft 404 sitemin sıralamasını düşürür mü?

Kaynaklar böyle bir şey söylemez. Belgelere göre sonuç, soft 404 olarak işaretlenen sayfanın dizine eklenmemesidir. Sorun, gerçek bir sayfa yanlışlıkla işaretlendiğinde ortaya çıkar; bu durumda sayfaya Google'ın anlayabileceği daha fazla içerik eklemek gerekir.

### Özel 404 sayfası tasarlamak sorun mu?

Hayır, sorun olan tasarım değil durum kodudur. Sayfa dizine ekleme raporu belgesine göre kullanıcı dostu "bulunamadı" mesajı ancak 404 kodu dönmediğinde soft 404'e yol açar.

## Kaynaklar

Erişim tarihi: 9 Aralık 2026.

- [Google Search Console Yardım, Sayfa dizine ekleme raporu](https://support.google.com/webmasters/answer/7440203)
- [Google Search Central, JavaScript SEO temelleri](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics)
- [Google Search Central, JavaScript ile ilgili arama sorunlarını giderme](https://developers.google.com/search/docs/crawling-indexing/javascript/fix-search-javascript)
- [Google, HTTP durum kodlarının Google tarayıcılarına etkisi](https://developers.google.com/search/docs/crawling-indexing/http-network-errors)
- [Next.js, notFound](https://nextjs.org/docs/app/api-reference/functions/not-found)
