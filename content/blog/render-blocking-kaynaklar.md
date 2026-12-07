---
title: "Render-Blocking Kaynaklar Nedir? CSS, async ve defer Davranışı"
seoTitle: "Render-Blocking Kaynaklar: CSS, async ve defer"
slug: "render-blocking-kaynaklar"
category: "web-tasarim"
description: "Render-blocking kaynak, sayfanın çizilmesini bekleten dosyadır. CSS ve betiğin ne zaman beklettiğini, async, defer ve module farkını MDN'e göre görün."
keywords: ["render blocking nedir", "render-blocking css", "render blocking javascript", "async defer farkı", "script type module"]
publishedAt: "2026-12-07"
updatedAt: "2026-12-07"
author: "Arda Kaya"
relatedServices: ["web-tasarim"]
---

# Render-Blocking Kaynaklar Nedir? CSS, async ve defer Davranışı

MDN'in script öğesi sayfasına göre betikler varsayılan olarak render'ı engellemez: "if a script element does not include `type="module"`, `async`, or `defer`, then it blocks parsing, not rendering". Yani bu üç özelliği taşımayan betik, HTML'in ayrıştırılmasını bekletir; render'ı bekleten asıl kaynak ise CSS'tir.

MDN'in script sayfası 5 Kasım 2026'da, kritik işleme yolu (Critical rendering path) sayfası 25 Şubat 2025'te değiştirilmiş; ikisini de 7 Aralık 2026'da okuduk. Aşağıdaki ifadeler bu iki sayfaya dayanır.

## Render-blocking ne demek?

Tarayıcı, sayfayı çizmeden önce bazı dosyaları alıp işlemek zorunda kalıyorsa o dosya render'ı engelliyor demektir. MDN kritik işleme yolunu şöyle tarif eder: DOM, CSS Object Model (CSSOM), render tree ve düzen (layout) ("The critical rendering path includes the Document Object Model (DOM), CSS Object Model (CSSOM), render tree and layout"). Aynı sayfa bazı isteklerin engelleyici olduğunu da yazar: içe aktarılan varlık işlenene kadar HTML'in geri kalanının ayrıştırılması durdurulur ("Some requests are blocking, which means the parsing of the rest of the HTML is halted until the imported asset is handled").

Render tree yalnızca görünür içeriği yakalar. Head bölümü genellikle görünür bilgi içermediği için render tree'ye dahil edilmez ("The head section (generally) doesn't contain any visible information, and is therefore not included in the render tree").

## CSS render'ı neden bekletir?

MDN'e göre CSS render'ı engeller: "the browser blocks page rendering until it receives and processes all the CSS". Gerekçe, kuralların üzerine yazılabilmesidir; bu yüzden CSSOM tamamlanmadan içerik işlenemez ("rules can be overwritten, so the content can't be rendered until the CSSOM is complete"). CSSOM, CSS ayrıştırıldıkça oluşturulur ama tamamen ayrıştırılmadan render tree'yi kurmak için kullanılamaz.

Aynı sayfa CSS'i optimize etmenin başka yollarını da sayar: küçültme (minification) ve ertelenmiş CSS'i medya sorgularıyla engelleyici olmayan isteklere ayırma ("separating deferred CSS into non-blocking requests by using media queries"). MDN'in medya sorgusu sayfası bir medya sorgusunu isteğe bağlı bir medya türü ve herhangi sayıda medya özelliği ifadesinden oluşan yapı olarak tanımlar; medya türleri `all`, `print` ve `screen`'dir. Sorgu, medya türü (belirtildiyse) cihazla eşleştiğinde ve tüm özellik ifadeleri doğru hesaplandığında doğru olur.

## Betik ne zaman bekletir?

Bir betiğin davranışı niteliklerine göre değişir. Nitelik taşımayan klasik betik için MDN şunu yazar: `async`, `defer` ya da `type="module"` taşımayan betikler, satır içi betikler dahil, tarayıcı sayfayı ayrıştırmaya devam etmeden önce hemen getirilip çalıştırılır ("are fetched and executed immediately before the browser continues to parse the page"). Nitelikler bu davranışı şöyle değiştirir:

| Betik | İndirme ve çalışma (MDN) |
|---|---|
| Nitelik yok (klasik) | Ayrıştırma devam etmeden önce getirilir ve çalıştırılır; ayrıştırmayı engeller |
| `async` | Getirilirken sayfayı engellemez; indirme bitince çalışır ve çalışırken sayfanın işlenmesini engeller; "You get no guarantee that scripts will run in any specific order" |
| `defer` | Sayfada göründükleri sırayla yüklenir, sayfa içeriği yüklenene kadar çalışmaz; belge ayrıştırıldıktan sonra, DOMContentLoaded tetiklenmeden önce, belgedeki sırayla çalıştırılır |
| `type="module"` | Kod bir JavaScript modülü olarak ele alınır; betik içeriğinin işlenmesi ertelenir; `defer` etkisizdir, çünkü modüller varsayılan olarak ertelenir ("they defer by default") |

`async` için MDN'in ayrıntısı şudur: klasik betikte `async` varsa betik ayrıştırmaya paralel getirilir ve kullanılabilir olur olmaz değerlendirilir; modül betiğinde `async` varsa betikler ve tüm bağımlılıkları ayrıştırmaya paralel getirilir ve kullanılabilir olur olmaz değerlendirilir. Çalışma anında ise sayfayı bekletir: "the rest of the content on the web page is prevented from being processed and displayed to the user until the script finishes executing". `defer`'li betikler ise yüklenip değerlendirmesi bitene kadar DOMContentLoaded olayının tetiklenmesini engeller.

Satır içi betikler için iki niteliğin etkisi yoktur. MDN klasik betiklerde `async` ve `defer` için aynı şeyi yazar: `src` niteliği yoksa kullanılmamalıdır, "it would have no effect". İki nitelik birlikte verilirse öğe yalnızca `async` belirtilmiş gibi davranır.

### Kod örnekleri

MDN'in `async` örneği üç betiği paralel indirir; hangisinin önce çalışacağı belli değildir:

```
<script async src="js/vendor/jquery.js"></script>
<script async src="js/script2.js"></script>
<script async src="js/script3.js"></script>
```

MDN bu durumda jquery.js'in script2.js ve script3.js'den önce ya da sonra yüklenebileceğini, jquery'ye bağlı işlevlerin de jquery tanımlı olmadığı için hata üretebileceğini yazar. `defer` ile aynı üç betikte sıra korunur; MDN jquery.js'in script2.js ve script3.js'den, script2.js'in de script3.js'den önce yükleneceğinden emin olunabileceğini söyler:

```
<script defer src="js/vendor/jquery.js"></script>
<script defer src="js/script2.js"></script>
<script defer src="js/script3.js"></script>
```

Modül betiği ve eski tarayıcılar için yedek, MDN'in örneğiyle:

```
<script type="module" src="main.js"></script>
<script nomodule src="fallback.js"></script>
```

`nomodule` niteliği betiğin ES modüllerini destekleyen tarayıcılarda çalıştırılmamasını belirtir; MDN bunu modüler JavaScript'i desteklemeyen eski tarayıcılara yedek betik sunmak için kullanılabilir diye anlatır.

## Hangi betik render'ı gerçekten engeller?

MDN'in `blocking` niteliği notu iki şey söyler. Birincisi: yalnızca belgenin `<head>` bölümündeki script öğeleri render'ı engelleyebilir ("Only script elements in the document's `<head>` can possibly block rendering"). İkincisi: `type="module"`, `async` ya da `defer` içermeyen böyle bir script öğesi betikle dinamik olarak eklenmişse, render'ı engellemesi için `blocking = "render"` ayarlamak gerekir ("you must set `blocking = "render"` for it to block rendering"). `blocking` niteliği betik çalıştırılana kadar belirli işlemlerin engellenmesi gerektiğini açıkça belirtir; MDN şu anda tek belirteç olarak `render`'ı sayar ve bunun ekranda içeriğin işlenmesinin engellendiği anlamına geldiğini yazar.

## Betikler birbirine bağlıysa sıra nasıl korunur?

MDN `async` için sıra garantisi olmadığını açıkça yazar ve ne zaman uygun olduğunu söyler: sayfadaki betikler birbirinden bağımsız çalışıyorsa ve sayfadaki başka hiçbir betiğe bağlı değilse `async` kullanmak en iyisidir ("It is best to use `async` when the scripts in the page run independently from each other and depend on no other script on the page"). Bağımlı betikler için tarif farklıdır: betikler ayrıştırmayı beklemeli ve birbirine ya da DOM'a bağlıysa `defer` ile yüklenmeli ve script öğeleri tarayıcının çalıştırmasını istediğiniz sırada konmalıdır. Mevcut bir sayfada bağımlı betiklere `async` eklemek çalışma sırasını değiştirebilecek bir karardır; önce bir deneme ortamında sınayın.

## Hangi betiğe hangi nitelik?

MDN iki durumu ayırır:

1. Betikleriniz hemen çalıştırılmalıysa ve bağımlılıkları yoksa `async` kullanın; sayfa, yüklenecek bir grup arka plan betiği içeriyorsa ve onları mümkün olan en kısa sürede yerine getirmek istiyorsanız aynı öneri geçerlidir.
2. Betikleriniz ayrıştırmayı beklemeli ve başka betiklere ve/veya DOM'un yerinde olmasına bağlıysa `defer` kullanın ve script öğelerini çalışmasını istediğiniz sırayla yerleştirin.

MDN'in `defer` açıklaması bu niteliğin, tarayıcının ayrıştırmaya devam etmeden önce betikleri yüklemesi ve değerlendirmesi gereken, ayrıştırıcıyı engelleyen JavaScript'in ortadan kaldırılmasına izin verdiğini söyler. `fetchpriority` niteliği ise harici bir betik getirilirken kullanılacak göreli öncelik için bir ipucu sağlar. MDN'in bu iki sayfasında FCP, LCP ya da PageSpeed ölçüm vaadi geçmez. Core Web Vitals'ın Google'daki yeri için [sayfa deneyimi yazısına](/blog/sayfa-deneyimi-siralama-faktoru-mu), yazı tipi dosyalarının metin çizimini nasıl beklettiği için [web fontu yazısına](/blog/web-fontu-yukleme-font-display), sunucunun dosyaları hangi başlıklarla önbelleğe aldırdığı için [Cache-Control yazısına](/blog/cache-control-basliklari) bakın.

## Sıkça Sorulan Sorular

### async mi defer mi daha hızlıdır?

MDN iki niteliğin davranışını anlatır, bir hız karşılaştırması yapmaz. Fark davranıştadır: `async`'li betik indirme bitince çalışır ve çalışırken sayfayı engeller, `defer`'li betik sayfa içeriği yüklendikten sonra ve belge sırasıyla çalışır.

### Satır içi betiğe defer ekleyince ne olur?

Bir şey olmaz. MDN `defer` niteliğinin `src` yoksa, yani satır içi betiklerde, kullanılmaması gerektiğini ve etkisinin olmayacağını yazar.

### type="module" betiğine defer yazmalı mıyım?

Yazmanıza gerek yok. MDN modül betiklerinde `defer`'in etkisiz olduğunu ve modüllerin varsayılan olarak ertelendiğini söyler.

### Düzen ve boyama ne zaman yeniden olur?

MDN'e göre render tree değiştiğinde, örneğin düğüm eklendiğinde, içerik değiştiğinde ya da bir düğümün kutu modeli stilleri güncellendiğinde düzen oluşur. Düzen ekran boyutuna bağlıdır. İlk yüklemede tüm ekran boyanır; sonrasında yalnızca etkilenen alanlar yeniden boyanır.

## Kaynaklar

Erişim tarihi: 7 Aralık 2026.

- [MDN Web Docs, script öğesi](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/script) (sayfa son değişiklik 5 Kasım 2026)
- [MDN Web Docs, Critical rendering path](https://developer.mozilla.org/en-US/docs/Web/Performance/Guides/Critical_rendering_path) (sayfa son değişiklik 25 Şubat 2025)
- [MDN Web Docs, Using media queries](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Media_queries/Using_media_queries)
