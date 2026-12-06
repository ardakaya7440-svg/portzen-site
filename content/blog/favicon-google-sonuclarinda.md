---
title: "Favicon Google Sonuçlarında Nasıl Görünür? Gereksinimler"
seoTitle: "Favicon Google Sonuçlarında Nasıl Görünür? Şartlar"
slug: "favicon-google-sonuclarinda"
category: "web-tasarim"
description: "Favicon'un Google Arama sonuçlarında çıkması için link etiketi, boyut, biçim ve tarama koşulları; Google belgesinin 27 Ekim 2026 sürümüne göre kontrol."
keywords: ["favicon google sonuçlarında nasıl görünür", "favicon google'da görünmüyor", "favicon boyutu google", "favicon link etiketi", "google favicon gereksinimleri"]
publishedAt: "2026-12-01"
updatedAt: "2026-12-01"
author: "Arda Kaya"
relatedServices: ["web-tasarim", "seo"]
---

# Favicon Google Sonuçlarında Nasıl Görünür? Gereksinimler

Favicon'unuzun Google Arama sonuçlarında çıkabilmesi için ana sayfanızın başlığında rel="icon" taşıyan bir link etiketi, Google'ın tarayabildiği bir simge dosyası ve belgelenmiş boyut, biçim ve adres kuralları gerekir. Bunların hepsi karşılansa bile görünme garanti değildir; Google [favicon belgesinde](https://developers.google.com/search/docs/appearance/favicon-in-search) bunu açıkça yazar: "A favicon isn't guaranteed to appear in Google Search results, even if all guidelines are met."

Belge organik arama sonuçları içindir. Google Ads sonuçlarındaki logolar için ayrı "business logo" belirtimlerine bakılır. Aşağıdaki adımlar Google belgesinin 27 Ekim 2026 tarihli sürümüne ve 1 Aralık 2026 erişimine dayanır; boyut ve biçim kuralları Google tarafından değiştirilebilir.

## Başlamadan önce

Dört şey hazır olmalı: ana sayfanızın başlık (head) bölümünü düzenleyebileceğiniz bir erişim, kare bir simge dosyası, Googlebot'un ana sayfaya girebilmesi ve ana sayfanızın alan adı ya da alt alan adı düzeyinde olması. Son maddeyi ilk adımda kontrol ediyoruz, çünkü Google alt dizin düzeyindeki ana sayfayı desteklemiyor.

## Adım 1: Ana sayfanızın hangi düzeyde olduğuna bakın

Google Arama site başına yalnız bir favicon destekler ve siteyi ana makine adı (hostname) tanımlar. Belgedeki örneklere göre https://www.example.com/ ile https://code.example.com/ iki ayrı ana makine adıdır ve iki ayrı favicon'a sahip olabilir. https://www.example.com/sub-site ise alt dizindir; https://www.example.com/ için tek favicon ayarlarsınız ve bu, siteye ve alt dizinlerine uygulanır.

| Ana sayfa adresi | Düzey | Google belgesinde |
|---|---|---|
| https://example.com | Alan adı düzeyinde ana sayfa | Desteklenir |
| https://news.example.com | Alt alan adı düzeyinde ana sayfa | Desteklenir |
| https://example.com/news | Alt dizin düzeyinde ana sayfa | Desteklenmez |

Siteniz yalnızca bir alt dizinde yaşıyorsa ve kendi favicon'unu istiyorsanız Google'ın bunu desteklemediğini bilin. Alt dizin, ana makine adının favicon'unu kullanır.

## Adım 2: Dosyayı hazırlayın

Favicon kare (1:1 en-boy oranı) olmalı ve en az 8x8 piksel olmalıdır. Google asgari 8x8'e rağmen farklı yüzeylerde iyi görünmesi için 48x48 pikselden büyük bir favicon önerir. Simge, sitenizi hızlıca tanıtmak için markanızı görsel olarak temsil etmelidir.

Google Arama şu dosya biçimlerini destekler: BMP, GIF, ICO, PNG, JPEG, PPM ve TIFF. SVG bu listede yoktur, dolayısıyla SVG desteği söylenemez. Vektör olarak çizilmiş bir logonuz varsa listedeki bir biçime dışa aktarmak, belgedeki listeyle örtüşen yoldur.

Uygunsuz içerik de sonucu etkiler. Google, pornografi ya da nefret simgeleri (örneğin gamalı haç) gibi uygunsuz bulduğu hiçbir favicon'u göstermez; böyle bir görsel bulursa varsayılan simgeyle değiştirir.

## Adım 3: Link etiketini ana sayfaya ekleyin

Google, favicon bilgisini çıkarmak için link öğesinin rel ve href niteliklerine dayanır. Etiket ana sayfanın başlığında olmalıdır. Belgedeki söz dizimi şudur:

```html
<link rel="icon" href="/path/to/favicon.ico">
```

Bu satır yer tutucudur. "/path/to/favicon.ico" kendi dosyanızın yolu ile değişmelidir; olduğu gibi yapıştırırsanız var olmayan bir adrese bağlanır. Belge, etiketin ana sayfanın başlığına eklenmesini ister. Google Ads sonuçlarındaki logolar için ise Google ayrı business logo belirtimlerine bakılmasını söyler; bu etiketin Ads logolarına etkisi hakkında belge bir şey yazmaz.

Google'ın desteklediği rel değerleri dört tanedir: icon, HTML standardında tanımlandığı biçimiyle sitenizi temsil eden simgedir; shortcut icon, icon'un eski, alternatif sürümüdür ve tarihsel nedenlerle desteklenir; apple-touch-icon iOS dostu bir simgedir; apple-touch-icon-precomposed ise eski iOS sürümleri için alternatif simgedir. Kullanım durumunuza uyanı seçersiniz.

href, favicon'un URL'sidir. Göreli yol (/smile.ico) ya da mutlak yol (https://example.com/smile.ico) olabilir.

Birden çok icon bildirirseniz HTML Living Standard tarayıcılara type, media ve sizes niteliklerine göre en uygun olanı seçmelerini, eşit uygunlukta birden fazlası varsa ağaç sırasında en son bildirileni kullanmalarını söyler. sizes değerleri ham piksel cinsindendir ve bağlı kaynakta gerçekten bulunmayan boyutları göstermemelidir. Bu kurallar tarayıcı içindir; Google'ın birden çok simge arasındaki seçimi için kaynak bulamadık. Bu yüzden tek ve net bir icon bildirimi daha sade bir tercihtir, bu bizim çıkarımımızdır.

## Adım 4: Googlebot'un dosyaya ulaşabildiğini doğrulayın

Googlebot ana sayfayı tarayabilmeli, oradan favicon'un belirtildiği sayfaya yönlendirmeleri izleyebilmeli ve Googlebot-Image favicon dosyasını tarayabilmelidir. Bu URL'ler robots.txt ile ya da başka bir yolla taramadan engellenmemelidir.

Kontrol için robots.txt dosyanızda ana sayfayı ya da simge dosyasının bulunduğu klasörü kapsayan bir Disallow satırı olup olmadığına bakın. Dosyanın yazımı için [robots.txt yazısına](/blog/robots-txt-nedir-nasil-yazilir) başvurabilirsiniz. Taramayı engellemekle bir sayfayı sonuçlardan çıkarmak farklı işlerdir; ayrımı [robots.txt ile noindex karşılaştırması](/blog/robots-txt-ile-noindex-farki) anlatır.

## Adım 5: Adresi sabit tutun ve bekleyin

Favicon URL'si kararlı olmalıdır; Google URL'nin sık değiştirilmemesini ister. Site yeniden tasarlanırken ya da dosya yeniden adlandırılırken bu kural kolayca unutulur.

Google ayrıca yeni bilginin yeniden taranıp işlenmesi için zaman tanımanızı söyler. Tarama, içeriğin ne sıklıkla yenilenmesi gerektiğine karar veren sistemlere bağlı olarak birkaç günden birkaç haftaya kadar sürebilir. Ana sayfanızın dizine alınmasını Search Console'daki URL Denetimi aracıyla isteyebilirsiniz.

## Görünmüyorsa nereye bakmalı?

Beklemenize rağmen simge çıkmıyorsa belgedeki şartlara göre şu noktaları sırayla kontrol edin.

| Olası durum | Neye bakılır |
|---|---|
| Ana sayfa alt dizin düzeyinde | Adım 1: alt dizin düzeyinde ana sayfa desteklenmez |
| Googlebot ya da Googlebot-Image engelli | Adım 4: robots.txt ve başka engeller |
| Dosya kare değil ya da çok küçük | Adım 2: 1:1 oran, en az 8x8 piksel |
| Dosya listedeki biçimlerden değil | Adım 2: yedi biçimlik liste |
| Google görseli uygunsuz buldu | Varsayılan simge gösterilir |
| Değişiklik henüz taranmadı | Adım 5: günlerden haftalara |

Hepsi doğru görünüyorsa belge yine de görünmeyi garanti etmez; belge bu durum için ek bir neden saymıyor.

## Favicon'un kapsamı nerede biter?

Belge yalnız organik arama sonuçlarını ele aldığı için favicon'un Google Ads, Discover, Görseller ya da Haritalar'daki görünümü kapsam dışıdır. Tarayıcı sekmesinin, yer imlerinin ve iOS ana ekranının simge boyutları için de Google dışı belgeler açılmadı; yukarıdaki boyut bilgisi yalnız Google'ın 8x8 asgarisi ve 48x48 üstü önerisidir. Kurulabilir web uygulamalarının manifest simgeleri ayrı bir konudur ve [PWA yazısında](/blog/pwa-nedir) anlatılıyor.

## Sıkça Sorulan Sorular

### Favicon sıralamaya etki eder mi?

Google belgesi favicon'dan yalnız arama sonuçlarında gösterilebilecek bir öğe olarak söz eder; sıralamaya ya da güvenilirliğe etkisinden bahsetmez. Bu nedenle sıralama etkisi söylenemez.

### Favicon başka bir alan adındaki CDN'de durabilir mi?

Evet. Google'a göre URL'nin sitenizde barındırılması gerekmez; favicon örneğin bir içerik dağıtım ağında (CDN) olabilir. Tarama koşulu yine geçerlidir: o adrese Googlebot-Image ulaşabilmelidir.

### Tarayıcı sekmesinde simge görünüyor ama Google'da yok, neden?

HTML standardı, icon bağlantısı bulunmayan belgelerde tarayıcılara belgenin URL'sine göre çözülen "/favicon.ico" adresini isteyebilme izni verir (zorunlu değildir). Google belgesi ise bu geri dönüşü bir gereksinim olarak anmaz, yalnız link etiketi ekleme yolunu verir. Sekmedeki simgenin Google'da görüneceğini göstermediğini düşünmemizin nedeni budur; bu bir çıkarımdır, belgelerde doğrudan yazmaz.

### Google'a favicon sorunu bildirebilir miyim?

Google bir favicon geri bildirim formu sunar. Geri bildirimin Google Arama sistemlerini genel olarak iyileştirmeye yönelik olduğunu ve bireysel olarak ele alınacağının garanti edilmediğini yazar.

## Kaynaklar

- [Google Search Central, Define a favicon to show in search results](https://developers.google.com/search/docs/appearance/favicon-in-search), sayfa güncelleme tarihi 27.10.2026 (erişim: 01.12.2026)
- [WHATWG, HTML Living Standard, Link types: icon](https://html.spec.whatwg.org/multipage/links.html) (erişim: 01.12.2026)
