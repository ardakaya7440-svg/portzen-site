---
title: "noindex Etiketi Nasıl Eklenir ve Ne Zaman Kullanılır?"
seoTitle: "noindex Etiketi Nasıl Eklenir? Meta ve HTTP Başlığı"
slug: "noindex-etiketi-nasil-eklenir"
category: "rehber"
description: "noindex etiketini HTML sayfaya meta etiketiyle, PDF ve görsele X-Robots-Tag başlığıyla nasıl eklersiniz? Adımlar, yanlış sayfa uyarısı ve doğrulama yolu."
keywords: ["noindex etiketi nasıl eklenir", "noindex nedir", "meta robots noindex", "x-robots-tag noindex", "sayfayı google'dan çıkarma"]
publishedAt: "2026-12-01"
updatedAt: "2026-12-01"
author: "Arda Kaya"
relatedServices: ["web-tasarim", "seo"]
---

# noindex Etiketi Nasıl Eklenir ve Ne Zaman Kullanılır?

noindex eklemeden önce iki şeyi kontrol edin: sayfanın gerçekten aramada görünmemesi gereken bir sayfa olduğunu ve robots.txt ile engellenmediğini. İkisi de doğruysa etiket tek satırdır. Biri yanlışsa ya yanlış sayfayı aramadan çıkarırsınız ya da etiket hiç okunmaz.

Google'a göre [noindex](https://developers.google.com/search/docs/crawling-indexing/block-indexing), kuralı destekleyen arama motorlarında içeriğin dizinlenmesini önleyen bir kuraldır. Hangi durumda robots.txt, hangi durumda noindex ya da parola koruması seçileceği [robots.txt ile noindex karşılaştırmasında](/blog/robots-txt-ile-noindex-farki) anlatılıyor; burada yalnız eklenme ve doğrulama var.

## Başlamadan önce neyi hazırlamalısınız?

- noindex koyacağınız adreslerin yazılı bir listesi.
- Bu adreslerin robots.txt ile engellenmediğinin kontrolü.
- Dosya türü: HTML sayfa mı, PDF, video ya da görsel mi.
- Sayfanın `<head>` bölümüne ya da CMS'in arama motoru ayarlarına erişim.

## Yanlış sayfaya noindex koymak neye mal olur?

Sayfanın sonuçlardan düşmesine. Google'ın yapay zekâ özellikleri belgesi, AI Overviews ve AI Mode'da destekleyici bağlantı olabilmek için sayfanın [dizinde olmasını ve snippet ile gösterilmeye uygun olmasını](https://developers.google.com/search/docs/appearance/ai-features) ister. noindex'li sayfa dizinde olmayacağı için bu özelliklerde de yer alamaz. Bu, iki belgeden çıkardığımız sonuçtur; Google bunu noindex adıyla ayrıca yazmıyor.

Etiketi ortak bir şablona ya da site genelindeki bir ayara koyarsanız şablonu kullanan her sayfaya yayılır. Ekledikten sonra yalnız hedef sayfaları değil, şablonu paylaşan birkaç başka sayfayı da kontrol edin. Yanlış sayfaya eklediyseniz etiketi sayfa kodundan kaldırın ve URL Denetimi aracıyla yeniden taramayı isteyin; Google sayfayı yeniden taramadan sonuç değişmez.

## Adım 1: robots.txt sayfayı engelliyor mu?

robots.txt dosyanızı açıp hedef adresin bir `Disallow` kuralına girip girmediğine bakın. Engelliyse tarama botu noindex kuralını hiç göremez; ayrıntısı karşılaştırma yazısında. Dosyanın yazımı için [robots.txt rehberine](/blog/robots-txt-nedir-nasil-yazilir) bakın. noindex kuralını robots.txt içine yazmak çözüm değildir, çünkü Google bunu desteklemez. Sayfanın kimse tarafından görülmemesi gerekiyorsa noindex yetmez: noindex yalnız sayfanın arama sonuçlarında gösterilmemesini söyler, bağlantıyı bilen herkes sayfayı açabilir. Gizli kalması gereken içerik için kalıcı adım erişim kısıtıdır (parola koruması); ayrıntısı karşılaştırma yazısında.

## Adım 2: HTML sayfaya meta etiketi ekleyin

noindex kuralını destekleyen tüm arama motorlarında dizinlemeyi engellemek için etiketi sayfanın `<head>` bölümüne koyun:

```html
<meta name="robots" content="noindex">
```

`name="robots"` tüm arama motoru tarayıcıları için geçerlidir. Diyelim ki sitenizde bir yazdırma sürümü sayfası var ve `https://www.example.com/yazdir/fiyat-listesi` adresinin aramada çıkmasını istemiyorsunuz: etiketi yalnızca bu sayfanın head bölümüne koyarsınız, ortak şablona değil. Google, robots meta etiketinin head içinde bulunmasını zorunlu tutmaz ve body bölümündeki etiketlere de uyar; yine de Google'ın örneği etiketi head içine koyar, siz de oraya koyun.

noindex, dizinlemeyi denetleyen diğer kurallarla birleştirilebilir. Kurallar aynı etiketteki `content` değerinde virgülle ayrılır:

```html
<meta name="robots" content="noindex, nofollow">
```

Etiketi sayfanın kaynak kodunda görerek kontrol edin; etiket şablondan geliyorsa hangi sayfalara yansıdığına da bakın.

## Adım 3: PDF, video ve görsel için HTTP başlığı kullanın

HTML olmayan dosyalarda etiketi koyacak bir `<head>` yoktur. Google bu kaynaklar için yanıta `X-Robots-Tag` başlığı eklemeyi gösterir; değer `noindex` ya da `none` olur:

```
HTTP/1.1 200 OK
(...)
X-Robots-Tag: noindex
(...)
```

HTML sayfalar için de meta etiketi ve başlık aynı etkiye sahiptir; sitenize ve içerik türüne uygun olanı seçersiniz. Başlığı sunucuda nasıl tanımlayacağınız kullandığınız sunucu yazılımına bağlıdır, onun belgesine bakın. Kuralı yalnız hedef dosyalara ya da yollara uygulanacak biçimde sınırlayın; kapsamı sınırlanmamış bir başlık kuralı HTML sayfalarınıza da eklenir ve onları da dizinden çıkarır. Ekledikten sonra aşağıdaki komutu hem hedef dosyada hem de dizinde kalması gereken bir sayfada çalıştırın; ikincisinde `X-Robots-Tag` satırı görünmemeli. Başlığı yanıt başlıklarını isteyip `X-Robots-Tag` satırını arayarak kontrol edebilirsiniz; bu komut kendi örneğimizdir, Google belgesinde yoktur:

```bash
curl -I https://www.example.com/dosyalar/fiyat-listesi.pdf
```

Hangi dosya türünde hangi yolun kullanıldığını özetleyen tablo:

| Kaynak türü | Kullanılacak yol |
|---|---|
| HTML sayfa | Meta etiketi ya da X-Robots-Tag başlığı; ikisi aynı etkiye sahip |
| PDF, video, görsel | X-Robots-Tag başlığı; yanıt başlığı HTML olmayan kaynaklar için kullanılır |
| CMS ile yönetilen sayfa | CMS'in arama motoru ayarları ya da benzeri mekanizması |

## Adım 4: HTML'e erişemiyorsanız CMS ayarına bakın

Sayfa kodunu doğrudan düzenleyemiyorsanız Google, CMS'in meta etiketlerini arama motorlarına bildirmek için bir arama motoru ayarları sayfası ya da benzeri bir mekanizma sunabileceğini söyler. Menü adları CMS'e ve sürüme göre değiştiği için belirli bir yol vermiyoruz; kendi CMS'inizin belgesine bakın.

## Adım 5: Etiketin çalıştığını doğrulayın

Google'ın önerdiği yol, Search Console'daki URL Denetimi aracıdır: Googlebot'un sayfayı tararken aldığı HTML'i gösterir. Etiketin Googlebot'a ulaşan kodda durup durmadığını buradan görürsünüz. Search Console'daki Sayfa dizinleme raporu ise Googlebot'un noindex kuralı çıkardığı sayfaları izlemeye yarar.

Etiketin sonuçlara yansıması Googlebot'un sayfayı yeniden taramasına bağlıdır; sayfa hâlâ görünüyorsa aşağıdaki ilk soruya bakın.

## Başka robots kuralları noindex yerine geçer mi?

Hayır. Google'ın robots meta etiketi belirtimine göre noindex değeri sayfayı, medyayı ya da kaynağı arama sonuçlarında göstermemek anlamına gelir. Kural belirtilmezse sayfa dizinlenip gösterilebilir. Benzer görünen kuralların durumu, 1 Aralık 2026'da okunan belgeye göre şöyle:

| Kural | Google belgesine göre durumu |
|---|---|
| noindex | Sayfayı, medyayı ya da kaynağı arama sonuçlarında göstermez |
| unavailable_after | Belirtilen tarih ve saatten sonra sayfayı sonuçlarda göstermez; geçerli bir tarih ve saat yoksa kural yok sayılır; Googlebot o zamandan sonra URL'nin tarama sıklığını önemli ölçüde azaltır |
| noarchive | Önbellek bağlantısının gösterilip gösterilmeyeceğini denetlemek için Google Arama'da artık kullanılmaz |
| nocache | Google Arama tarafından kullanılmaz |

Google'ın kural listesi zamanla değişebilir; belgenin güncel hâli için kaynak sayfaya bakın.

## Sıkça Sorulan Sorular

### noindex koyduğum sayfa neden hâlâ Google'da görünüyor?

Google'a göre büyük olasılıkla sayfayı etiketi eklediğinizden beri taramamıştır; bu durumda sonuçlar eski hâli gösterir. Sayfanın önemine göre yeniden ziyaret zaman alabilir. Yeniden taramayı URL Denetimi aracıyla isteyebilirsiniz, hızlı kaldırma için Google'ın kaldırma belgesine bakın; bu araçla yapılan istekler yaklaşık 6 ay sürer, bu yüzden arkasından noindex ya da, içerik gizli kalmalıysa, erişim kısıtı gelmelidir. İkinci olasılık, sayfanın robots.txt ile engelli olması ve Googlebot'un etiketi hiç görememesidir.

### Etiketi yalnız Google için ekleyebilir miyim, diğer arama motorları ne yapar?

Yalnız Google'ın tarama botları için `googlebot` adlı etiketi kullanırsınız:

```html
<meta name="googlebot" content="noindex">
```

Google robots meta etiketinde yalnız iki kullanıcı aracısı belirteci destekler, `googlebot` ve `googlebot-news`; diğer değerler yok sayılır. `name` ve `content` öznitelikleri büyük/küçük harfe duyarsızdır. Google ayrıca bazı arama motorlarının noindex'i farklı yorumlayabileceğini ve sayfanın o motorların sonuçlarında görünebileceğini belirtir. Hangi motorun nasıl davrandığı bu yazının dayandığı belgelerde yer almıyor.

### JavaScript ile noindex ekleyebilir ya da kaldırabilir miyim?

Google, JavaScript ile robots meta etiketi eklenebileceğini ya da içeriğinin değiştirilebileceğini söyler. Ancak sayfanın kaynak kodunda noindex varsa Google render ve JavaScript yürütmeyi atlayabilir; bu yüzden noindex'i JavaScript ile kaldırmak beklendiği gibi çalışmayabilir. Sayfanın dizinlenmesini istiyorsanız özgün sayfa kodunda noindex bulunmamalıdır.

### Aynı sayfada birbiriyle çelişen robots kuralları olursa ne olur?

Çakışan kurallarda daha kısıtlayıcı olan uygulanır; Google'ın örneğinde `max-snippet:50` ile `nosnippet` birlikteyse `nosnippet` geçerlidir. Aynı HTTP yanıtında birden fazla `X-Robots-Tag` başlığı birleştirilebilir ya da kurallar virgülle ayrılmış liste olarak verilebilir. Kullanıcı aracısı belirtilmeyen kurallar tüm tarama botları için geçerlidir; başlık, kullanıcı aracısı adı ve değerler büyük/küçük harfe duyarsızdır.

### noindex'li sayfa başka bir sayfaya gömülürse ne olur?

Google, iframe ya da benzeri HTML etiketleriyle başka bir sayfaya gömülü bir sayfanın içeriğini noindex kuralına rağmen dizinleyebilmesine izin veren `indexifembedded` adlı bir kural tanımlar. Kural yalnızca noindex ile birlikte kullanıldığında etkilidir. Gömülü sayfalarınız varsa bu kuralı, noindex'in gömülme durumunda nasıl davranacağını belirleyen ayrı bir ayar olarak düşünün.

## Eklediğiniz her etiketi kaydedin

Etiketi koyduğunuz her adresi, ekleme tarihi ve nedeniyle bir listede tutun. Sonuçlarda görünmesini beklediğiniz bir sayfa kaybolursa ilk bakacağınız yerler bu liste ve sayfanın kaynak kodudur.

noindex'i, aynı içeriğe giden birkaç adres arasından birini seçmek için düşünüyorsanız Google'ın [kanonikleştirme belgesi](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls) bunu önermiyor: tek site içinde kanonik sayfa seçimini önlemek için noindex kullanılması önerilmez, çünkü sayfa aramadan tamamen engellenir. Tercih edilen çözüm rel="canonical" bağlantı belirtimidir; bunun nasıl çalıştığı [canonical etiketi yazısında](/blog/canonical-etiketi-nedir) anlatılıyor.

## Kaynaklar

- [Google Search Central, Block Search indexing with noindex](https://developers.google.com/search/docs/crawling-indexing/block-indexing) (erişim: 01.12.2026; sayfa son güncelleme 10 Aralık 2025)
- [Google Search Central, Robots meta tag, data-nosnippet, and X-Robots-Tag specifications](https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag) (erişim: 01.12.2026; sayfa son güncelleme 24 Mart 2026)
- [Google Search Central, Understand JavaScript SEO basics](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics) (erişim: 01.12.2026; sayfa son güncelleme 4 Mart 2026)
- [Google Search Central, AI features and your website](https://developers.google.com/search/docs/appearance/ai-features) (erişim: 01.12.2026)
- [Google Search Central, How to specify a canonical URL with rel="canonical" and other methods](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls) (erişim: 01.12.2026; sayfa son güncelleme 10 Temmuz 2026)
