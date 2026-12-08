---
title: "Google Sonuçlarında Site Adı Nasıl Belirlenir? WebSite Yapılandırılmış Verisi ve Sorun Giderme"
seoTitle: "Google'da Site Adı Nasıl Değiştirilir?"
slug: "site-adi-google-sonuclari"
category: "rehber"
description: "Google arama sonuçlarında sitenizin adı neden yanlış görünür? WebSite yapılandırılmış verisi, alternateName ve tercih edilen ad seçilmezse yapılacaklar."
keywords: ["google site adı", "google'da site adı değiştirme", "website yapılandırılmış veri", "alternatename", "arama sonucunda site adı yanlış"]
publishedAt: "2026-12-08"
updatedAt: "2026-12-08"
author: "Arda Kaya"
relatedServices: ["seo", "web-tasarim"]
---

# Google Sonuçlarında Site Adı Nasıl Belirlenir? WebSite Yapılandırılmış Verisi ve Sorun Giderme

Site adı, Google'ın bir arama sonucunda sayfanın geldiği siteyi tanıtmak için gösterdiği addır. Google'ın [site adı belgesine](https://developers.google.com/search/docs/appearance/site-names) göre site adı, her sayfaya özgü olan başlık bağlantısından farklıdır ve sitenin tamamı için geçerlidir. Belge, site adlarının Google Arama'nın sunulduğu tüm dillerde, mobilde ve masaüstünde gösterilebildiğini yazar.

Sonuçlarda markanız yerine alan adınız, eski adınız ya da sayfa başlığınızdan bir parça görünüyorsa, bu yazı nedenini ve tercih ettiğiniz adı Google'a nasıl bildireceğinizi anlatıyor. Kaynak, Google Search Central belgesidir (son güncelleme 10 Aralık 2025); 8 Aralık 2026'da okundu.

## Google site adını nasıl seçer?

Belgeye göre site adlarının oluşturulması tamamen otomatiktir ve sitenin ana sayfasındaki içerik ile web'de siteye yapılan atıfları hesaba katar. Tercihinizi belirtmek için ana sayfaya WebSite yapılandırılmış verisi eklemeniz önerilir. Google'ın sistemi ayrıca ana sayfadaki `og:site_name`, `<title>`, başlık öğeleri ve diğer metinleri de dikkate alır; ancak belgeye göre bir tercih belirtmek istiyorsanız en önemli kaynak WebSite yapılandırılmış verisidir.

Google, otomatik seçilen site adlarını elle değiştiremeyeceğini, ancak tercihiniz seçilmezse sistemin değerlendireceği alternatifler verebileceğinizi belirtir.

## İyi bir site adı nasıl seçilir?

Google belgesi şu ilkeleri sayar:

- Benzersiz ve doğru olsun: Ad, sitenin kimliğini doğru yansıtmalı, kullanıcıyı yanıltmamalı ve Google'ın arama içerik politikalarına uymalıdır.
- Kısa ve bilinen bir ad olsun: Belgenin örneği "Google, Inc" yerine "Google"dır. Site adının uzunluk sınırı yoktur, ama uzun adlar bazı cihazlarda kısaltılabilir.
- Genel bir ad seçmeyin: "Iowa'nın En İyi Dişçileri" gibi genel bir adın, çok iyi bilinen bir marka adı değilse, sistem tarafından seçilmesi olası değildir.
- Ana sayfada tutarlı olun: Yapılandırılmış veride kullandığınız ad, ana sayfadaki diğer kaynaklarda sitenizi andığınız adla uyumlu olmalıdır.
- Alternatif ad verin: Google'ın sistemi genellikle küresel nitelikteki iki farklı site için aynı adı kullanmaz; bazen de bir sitenin tam adından çok kısaltmasıyla tanındığına karar verebilir. Bu durumlar için alternateName özelliği yedek seçenek sunar.

## Teknik kurallar

Belge, site adının hangi düzeyde desteklendiğini netleştirir:

| Adres | Durum |
|---|---|
| https://example.com | Destekleniyor, alan adı düzeyinde ana sayfa |
| https://www.example.com | Destekleniyor, alan adı düzeyinde sayılır |
| https://m.example.com | Destekleniyor, alan adı düzeyinde sayılır |
| https://news.example.com | Destekleniyor, alt alan adı düzeyinde ana sayfa |
| https://example.com/news | Desteklenmiyor, alt dizin düzeyi |

Diğer kurallar şunlardır:

- Site başına tek ad: Google şu an site başına yalnız bir site adını destekler; site, alan adı ya da alt alan adı olarak tanımlanır.
- Veri ana sayfada olmalı: WebSite yapılandırılmış verisi alan adının ya da alt alan adının kök adresinde bulunmalıdır. Belgeye göre `https://example.com/de/index.html` ana sayfa sayılmaz.
- Alt alan adı yedeği: Alt alan adının ana sayfasında yapılandırılmış veri yoksa, alan adı düzeyindeki site adı yedek olarak kullanılabilir.
- Ana sayfa taranabilir olmalı: Google ana sayfanın içeriğine erişemezse site adı oluşturamayabilir.
- Kopya ana sayfalar: HTTP ve HTTPS ya da www olan ve olmayan sürümler gibi aynı içeriğin kopyaları varsa, yalnız kanonik sayfada değil, bütün kopyalarda aynı yapılandırılmış veri kullanılmalıdır. Kanonik kavramını [canonical etiketi yazımızda](/blog/canonical-etiketi-nedir) anlattık.
- Tek düğüm: Ana sayfada zaten WebSite yapılandırılmış verisi varsa, site adı özellikleri aynı düğüme eklenmeli, ayrı bir WebSite bloğu oluşturulmamalıdır.

## Örnek işaretleme

Belgeye göre zorunlu özellikler `name` (sitenin adı) ve `url` (ana sayfanın adresi) özellikleridir. İşaretleme JSON-LD, RDFa ya da mikroveri biçiminde eklenebilir ve yalnız ana sayfaya eklenir; belgeye göre sitenin her sayfasına eklemek gerekmez. Bir içerik yönetim sistemi kullanıyorsanız belge, sisteme entegre bir eklentinin işinizi kolaylaştırabileceğini de belirtir. JSON-LD ile en basit hali şöyledir:

```json
{
  "@context": "https://schema.org",
  "@type": "WebSite",
  "name": "Örnek İşletme",
  "alternateName": ["ÖRNEK", "ornekisletme.com"],
  "url": "https://ornekisletme.com/"
}
```

`alternateName` isteğe bağlıdır. Belgeye göre birden fazla alternatif ad, tercih sırasına göre, en önemlisi başta olacak şekilde listelenebilir. Yapılandırılmış verinin genel mantığını [yapılandırılmış veri nedir yazımızda](/blog/yapilandirilmis-veri-nedir), kuruluş bilgisini [Organization yazımızda](/blog/organization-yapilandirilmis-veri) ele aldık.

İşaretlemeyi doğrulamak için Google, Schema Markup Validator gibi bir şema test aracı önerir. Belgeye göre site adları Zengin Sonuçlar Testi'nde desteklenmez; bu yüzden [Rich Results Test](/blog/rich-results-test-kullanimi) burada sonuç göstermez. Google'ın sayfayı nasıl gördüğünü URL Denetimi aracıyla kontrol edebilirsiniz.

## Ana sayfanın erişilebilir olması

Belgeye göre ana sayfanızın Google'a açık olması ve robots.txt dosyası, `noindex` ya da oturum açma zorunluluğu ile engellenmemiş olması gerekir. Bu kural, bakım sırasında ana sayfayı geçici olarak giriş ekranının arkasına alan siteleri de kapsar; bu bizim çıkarımımızdır. Google'a göre sayfa, Googlebot'un görebildiği başka bir sayfaya yönlendiriyorsa site adı yönlendirme hedefini yansıtır; bu yüzden alan adı değişikliği gibi işlemlerden sonra hedef sitenin ana sayfasındaki işaretlemenin de doğru olması gerekir.

Site adı başlık bağlantısını da etkileyebilir. Google'ın başlık bağlantıları belgesine göre alan adı düzeyindeki site adlarında, site adı sonuçta zaten gösteriliyorsa Google onu başlık bağlantısından çıkarabilir. Bunu [başlık yazımızda](/blog/google-basligimi-neden-degistirdi) anlattık.

## Tercih ettiğiniz ad seçilmezse

Google'a göre sistem, yapılandırılmış verideki tercih edilen adı genellikle kullanmaya çalışır; ancak verdiğiniz addan daha az eminse başka kaynaklardan bir ad üretebilir ya da alan adını gösterebilir. Belgenin kontrol listesi şöyledir:

1. Ana sayfadaki WebSite yapılandırılmış verisinin söz dizimi hatası içermediğini bir şema test aracıyla kontrol edin.
2. Ana sayfadaki diğer kaynakların da aynı adı kullandığını doğrulayın.
3. Alt dizin için site adı kurmaya çalışmadığınızdan emin olun.
4. Yönlendirmelerin doğru çalıştığını ve Googlebot'un hedefe erişebildiğini kontrol edin. Belgeye göre sayfa Googlebot'un görebildiği bir sayfaya yönlendiriyorsa site adı yönlendirme hedefini yansıtır.
5. HTTP ve HTTPS gibi birden fazla sürüm varsa hepsinde aynı adı kullanın.
6. Değişiklikten sonra yeniden tarama için zaman tanıyın; belgeye göre bu birkaç günden birkaç haftaya kadar sürebilir.

Bunlara rağmen ad seçilmezse belge iki seçenek sunar. İlki, alan adınızı küçük harflerle (örneğin `example.com`, `Example.com` değil) alternatif adlar listesine eklemektir; sistem tercih ettiğiniz ad seçilmezse bunu güçlü biçimde değerlendirir. Son çare olarak alan adınızı tercih edilen ad olarak verebilirsiniz; belgeye göre sistem genellikle bunu seçer, ancak Google bunu yalnızca son çare olarak önerir.

## Sıkça Sorulan Sorular

### Site adı ayarı favicon'u da değiştirir mi?

Bu yazıda kullandığımız site adı belgesi favicon'u kapsamaz; Google favicon için ayrı bir belge yayımlar. Arama sonucundaki küçük simgeyi [favicon yazımızda](/blog/favicon-google-sonuclarinda) ele aldık.

### İç sayfalarda eski ad görünmeye devam ediyor, neden?

Google'a göre ana sayfanız tercih ettiğiniz adı göstermeye başladıysa, iç sayfaların da yeniden taranıp işlenmesi için zaman tanımanız gerekir.

### Site adını değiştirdim, ne zaman güncellenir?

Kesin bir süre yoktur. Belgeye göre tarama, Google'ın sistemlerinin içeriğin ne sıklıkla yenilenmesi gerektiğine karar vermesine bağlı olarak birkaç günden birkaç haftaya kadar sürebilir. Ana sayfanın yeniden taranmasını URL Denetimi aracıyla isteyebilirsiniz.

### Blogum için ayrı bir site adı verebilir miyim?

Blog bir alt dizindeyse (örneğin `/blog`) hayır; belgeye göre alt dizin düzeyinde site adı desteklenmez. Blog bir alt alan adındaysa (örneğin `blog.example.com`) o alt alan adının ana sayfasına ayrı bir WebSite işaretlemesi eklenebilir.

## Kaynaklar

Erişim tarihi: 8 Aralık 2026.

- [Google Search Central, Provide a site name to Google Search](https://developers.google.com/search/docs/appearance/site-names)
- [Google Search Central, Influencing your title links in search results](https://developers.google.com/search/docs/appearance/title-link)
