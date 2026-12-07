---
title: "Web Fontu Yükleme ve font-display: Metin Neden Geç Görünür?"
seoTitle: "Web Fontu Yükleme ve font-display Rehberi"
slug: "web-fontu-yukleme-font-display"
category: "rehber"
description: "Web fontu yüklenmeden metin ne olur? font-display değerleri ve block, swap süreleri, tarayıcı varsayılanları, preload uyarısı. MDN ve web.dev'e göre."
keywords: ["font-display nedir", "web fontu yükleme", "font-display swap", "font-display optional", "preload font"]
publishedAt: "2026-12-07"
updatedAt: "2026-12-07"
author: "Arda Kaya"
relatedServices: ["web-tasarim", "web-yazilim"]
---

# Web Fontu Yükleme ve font-display: Metin Neden Geç Görünür?

web.dev'e göre Chromium tabanlı tarayıcılar ve Firefox, ilişkili web fontu yüklenmediyse metin işlemeyi varsayılan olarak 3 saniyeye kadar engeller ("block text rendering for up to 3 seconds"); Safari ise metin işlemeyi süresiz engeller ("Safari blocks text rendering indefinitely"). Bu davranışı `font-display` yapılandırır. MDN'in tanımıyla `font-display`, `@font-face` kuralının bir tanımlayıcısıdır ve bir yazı tipinin, indirilip kullanıma hazır olup olmadığına ve ne zaman hazır olduğuna bağlı olarak nasıl gösterileceğini belirler.

Olgular iki sayfadan gelir: web.dev'in [yazı tipleri için en iyi uygulamalar makalesi](https://web.dev/articles/font-best-practices) ("Last updated 2022-10-04 UTC") ve MDN'in [font-display sayfası](https://developer.mozilla.org/en-US/docs/Web/CSS/@font-face/font-display) ("This page was last modified on Sep 10, 2026"). Erişim tarihi 7 Aralık 2026'dır; web.dev sayfası 2022 tarihlidir, tarayıcı varsayılanları ve süreler sonradan değişmiş olabilir.

## Web fontu ne zaman indirilir ve metne ne olur?

web.dev, web fontu yüklenmediyse tarayıcıların genellikle metin işlemeyi geciktirdiğini yazar. Yaygın bir yanılgıya da değinir: font, `@font-face` bildirimiyle karşılaşıldığında istenmez. Makalenin ifadesiyle `@font-face` bildirimi tek başına font indirmeyi tetiklemez; font yalnızca sayfada kullanılan bir stille başvurulursa indirilir. web.dev'in örneğinde önce yalnız bildirim vardır:

```
@font-face {
  font-family: "Open Sans";
  src: url("/fonts/OpenSans-Regular-webfont.woff2") format("woff2");
}
```

Font ancak bir stil ona başvurduğunda indirilir:

```
h1 {
  font-family: "Open Sans"
}
```

`font-display`, ilgili web fontu yüklenmediğinde tarayıcıya metin işlemeyi nasıl sürdüreceğini bildirir ve her `font-face` için ayrı tanımlanır.

## Yazı tipi gelene kadar üç dönem

MDN, yazı tipi görüntüleme zaman çizelgesinin, tarayıcının indirilen belirli bir yazı tipini kullanmaya çalıştığı andan başlayan bir zamanlayıcıya dayandığını ve üç döneme bölündüğünü yazar. Her dönemde yazı tipi yüklenmemişse bunu kullanmaya çalışan öğenin davranışı farklıdır:

| Dönem | MDN'e göre yazı tipi yüklenmediyse |
|---|---|
| Font block period | Öğe görünmez bir yedek yazı tipi göstermek zorundadır; yazı tipi bu dönemde yüklenirse normal kullanılır |
| Font swap period | Öğe bir yedek yazı tipi göstermek zorundadır |
| Font failure period | Tarayıcı bunu başarısız yükleme sayar ve normal yazı tipi yedeğine geçilir |

web.dev aynı kavramları kendi cümleleriyle verir. Block period, tarayıcının web fontunu istediği anda başlar; bu sürede font yoksa metin görünmez bir yedek fontla işlenir ve kullanıcıya görünmez olur, sürenin sonunda font hâlâ yoksa yedek fontla gösterilir. Swap period, block period'dan sonra gelir; web fontu bu sürede kullanılabilir olursa devreye "swap" edilir.

## font-display değerleri ve süreleri

MDN'e göre `font-display` beş anahtar sözcük değeri alır:

```
/* Keyword values */
font-display: auto;
font-display: block;
font-display: swap;
font-display: fallback;
font-display: optional;
```

web.dev'in değer tablosu, her değerin block ve swap sürelerini verir. MDN ise süreleri "kısa", "çok küçük" gibi sözcüklerle tarif eder; saniye ya da milisaniye karşılıkları MDN sayfasında geçmez, sayısal değerler web.dev tablosundadır. Tablo ikisini yan yana koyar:

| Değer | web.dev: block period | web.dev: swap period | MDN'in tarifi |
|---|---|---|---|
| `auto` | Tarayıcıya göre değişir | Tarayıcıya göre değişir | Yazı tipi görüntüleme stratejisini kullanıcı aracısı belirler |
| `block` | 2-3 saniye | Sonsuz | Kısa bir block period ve sonsuz bir swap period |
| `swap` | 0 ms | Sonsuz | Çok küçük bir block period ve sonsuz bir swap period |
| `fallback` | 100 ms | 3 saniye | Çok küçük bir block period ve kısa bir swap period |
| `optional` | 100 ms | Yok | Çok küçük bir block period ve swap period yok |

Firefox için MDN bir ayrıntı daha verir: Firefox'ta `gfx.downloadable_fonts.fallback_delay` ve `gfx.downloadable_fonts.fallback_delay_short` tercihleri sırasıyla "short" ve "extremely small" sürelerinin uzunluğunu belirler. web.dev tablosu 2022 tarihlidir; sayıları kullanırken sayfanın tarihini göz önünde tutun.

MDN'in geçerli kod örneği `fallback` değerini bir `@font-face` kuralı içinde gösterir:

```
@font-face {
  font-family: "ExampleFont";
  src: url("/path/to/fonts/example-font.woff2") format("woff2");
  font-weight: normal;
  font-style: normal;
  font-display: fallback;
}
```

MDN, özelliğin köklü (Baseline Widely available) olduğunu ve tarayıcılarda Ocak 2020'den beri kullanılabildiğini yazar.

## Hangi değeri seçmelisiniz?

web.dev'e göre `font-display` stratejileri performans ile görünüm arasındaki dengeye dair farklı bakış açılarını yansıtır; bu yüzden tek bir yaklaşımı önermek bireysel tercihlere bağlıdır. Makale, çoğu site için en uygun üç stratejinin en önemli önceliğe göre seçildiğini söyler ve her birini anlatır:

1. `font-display: optional`: web.dev bunu en "performanslı" yaklaşım olarak tarif eder: metin işleme en fazla 100 ms gecikir ve font-swap kaynaklı düzen kayması olmayacağı güvence altındadır. Dezavantajı, web fontunun geç gelirse kullanılmamasıdır.
2. `font-display: swap`: web.dev, fontu düzen kaymasına yol açmayacak kadar erken sunmanızı ister ve dezavantajı şöyle yazar: font geç geldiğinde göze çarpan bir kayma yaşanır ("the jarring shift when the font arrives late"). Makaleye göre `auto`, `block`, `swap` ve `fallback` font değişirken düzen kaymasına yol açabilir; bunlar arasında `swap` metin işlemeyi en az geciktirendir.
3. `font-display: block`: İlk metin gösterimi gecikir. Metin görünmez çizildiği için yedek fontun alanı yer ayırmak için kullanılır ve yine de düzen kayması olabilir; web.dev bunun, metnin kendisi kaymış görünmediği için `swap`'tan daha az rahatsız edici olabileceğini yazar.

web.dev iki yaklaşımın birleştirilebileceğini de söyler: marka ve görsel olarak ayırt edici sayfa öğeleri için `font-display: swap`, gövde metninde kullanılan fontlar için `font-display: optional`. Makale ayrıca `font-display`'in LCP, FCP ve düzen kararlılığını etkileme potansiyeli olduğunu yazar; LCP ve düzen kayması ölçülerinin Google'ın belgesinde nasıl tanımlandığı [sayfa deneyimi yazısında](/blog/sayfa-deneyimi-siralama-faktoru-mu) anlatılıyor. Düzen kayması etkisini azaltmak için web.dev `size-adjust` niteliklerinin kullanılabileceğini de belirtir.

## Preload ve diğer yükleme önlemleri

web.dev, preload'un fontların sayfa yüklemesinde erken keşfedilmesinde çok etkili olduğunu, ancak bunun tarayıcı kaynaklarını diğer kaynakların yüklenmesinden alma pahasına geldiğini yazar. Makale ek bir uyarı verir: preload'u font yükleme stratejisi olarak kullanmak dikkatli olmayı gerektirir, çünkü tarayıcının yerleşik içerik pazarlığı stratejilerinden bazılarını atlar. Örnek olarak preload `unicode-range` bildirimlerini yok sayar; temkinli kullanılacaksa yalnızca tek bir font biçimini yüklemek için kullanılmalıdır.

Fontlar üçüncü taraf bir siteden yükleniyorsa web.dev, üçüncü taraf kaynakla erken bağlantı kurmak için `preconnect` kaynak ipucunu kullanmanızı şiddetle önerir. Stil dosyalarının aksine font dosyaları CORS bağlantısıyla gönderilmelidir; bu yüzden `crossorigin` niteliği gerekir. Makalenin Google Fonts örneği:

```
<head>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
</head>
```

Font bildirimlerini ve diğer kritik stilleri harici stil dosyası yerine ana belgenin `<head>` bölümünde bir style öğesinin içine gömmek çoğu site için büyük fayda sağlar; font dosyalarının kendisini gömmek ise önerilmez. `unicode-range` tanımlayıcısı tarayıcıya fontun hangi karakterler için kullanılabileceğini bildirir; sayfada aralıkla eşleşen bir ya da daha fazla karakter varsa font dosyası indirilir:

```
@font-face {
    font-family: "Open Sans";
    src: url("/fonts/OpenSans-Regular-webfont.woff2") format("woff2");
    unicode-range: U+0025-00FF;
}
```

Yazı tipi dosyalarının tarayıcıda ne kadar süre saklanacağı sunucunun gönderdiği başlıklara bağlıdır; bunun için [Cache-Control başlıkları yazısına](/blog/cache-control-basliklari) bakın. Hız ölçümünün bir bakım teklifinde nasıl yer alması gerektiği [web sitesi bakım kapsamı yazısında](/blog/web-sitesi-bakim-hizmeti-kapsami) anlatılıyor.

## Sıkça Sorulan Sorular

### WOFF2 neden öneriliyor?

web.dev, WOFF2 Brotli kullandığı için WOFF'tan yüzde 30 daha iyi sıkıştığını, bunun da indirilecek veriyi azaltıp performansı artırdığını yazar. Bu rakam 2022 tarihli sayfadandır.

### İkon fontları yerine ne kullanılmalı?

web.dev, mümkün olduğunda ikon fontlarının SVG'lerle değiştirilmesini önerir ve bunun erişilebilirlik için de daha iyi olduğunu yazar.

### Sistem fontları kullanılabilir mi?

web.dev'e göre sistem fontları gövde metni için özellikle iyi çalışabilir. Aynı makale, değişken fontlara geçmekten herkesin fayda görmediğini de ekler.

### font-display her yazı tipi için ayrı mı ayarlanır?

Evet. web.dev'e göre `font-display` her `font-face` için ayrı tanımlanır.

### font-display tarayıcılarda ne zamandan beri kullanılabilir?

MDN'e göre özellik köklü olarak işaretlidir ve tarayıcılarda Ocak 2020'den beri kullanılabilir.

## Kaynaklar

- [web.dev, Best practices for fonts](https://web.dev/articles/font-best-practices) (erişim: 07.12.2026; sayfa son güncelleme 4 Ekim 2022)
- [MDN, font-display (@font-face descriptor)](https://developer.mozilla.org/en-US/docs/Web/CSS/@font-face/font-display) (erişim: 07.12.2026; sayfa son değişiklik 10 Eylül 2026)
