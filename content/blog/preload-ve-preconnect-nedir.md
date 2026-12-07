---
title: "Preload ve Preconnect Nedir? Yüklemeyi Öne Almanın Yolları"
seoTitle: "Preload ve Preconnect Nedir?"
slug: "preload-ve-preconnect-nedir"
category: "web-tasarim"
description: "Preload kaynağı erken indirtir, preconnect bir kökene önceden bağlanır. İkisinin farkı, yazımı ve zarar verdiği durumlar MDN ve web.dev belgelerine göre."
keywords: ["preload nedir", "preconnect nedir", "link rel preload", "dns-prefetch", "kaynak ipuçları", "preload preconnect farkı"]
publishedAt: "2026-12-07"
updatedAt: "2026-12-07"
author: "Arda Kaya"
relatedServices: ["web-tasarim", "seo"]
---

# Preload ve Preconnect Nedir? Yüklemeyi Öne Almanın Yolları

Preload ve preconnect, sayfanın `<head>` bölümüne ya da HTTP başlığına konan iki ayrı `rel` değeridir: preload tarayıcıya sayfanın çok yakında ihtiyaç duyacağı bir kaynağı erken yüklemeye başlamasını, preconnect ise bir kökene bağlantıyı önceden kurmasını söyler. İkisi de yüklemeyi öne alma amacı taşır. Preload dosyanın kendisini, preconnect o dosyanın geleceği sunucuyla bağlantıyı ilgilendirir.

Yazı, MDN'in [preload](https://developer.mozilla.org/en-US/docs/Web/HTML/Attributes/rel/preload) (sayfa tarihi 20 Mayıs 2026) ve [preconnect](https://developer.mozilla.org/en-US/docs/Web/HTML/Attributes/rel/preconnect) (22 Nisan 2026) sayfalarına ve web.dev'in iki makalesine dayanır: [bağlantıları erken kurma](https://web.dev/articles/preconnect-and-dns-prefetch) (30 Temmuz 2019) ve [kritik varlıkları önceden yükleme](https://web.dev/articles/preload-critical-assets) (5 Kasım 2018). web.dev makaleleri eskidir; onlardan aldığımız sayıları tarihleriyle veriyoruz. Dört sayfayı da 7 Aralık 2026'da okuduk.

## preload ne yapar?

MDN'e göre `rel="preload"` değeri, HTML'in `<head>` bölümünde getirme isteklerini bildirmenize olanak tanır; sayfanızın çok yakında ihtiyaç duyacağı ve sayfa yaşam döngüsünün erken aşamasında, tarayıcının ana işleme mekanizması başlamadan yüklenmesini istediğiniz kaynaklar bu yolla belirtilir. Kullanırken `href` ile kaynağın yolunu, `as` ile kaynak türünü vermeniz gerekir. MDN'in örneği bir CSS dosyasını şöyle önceden yükler:

```
<link rel="preload" href="style.css" as="style" />
```

Adın "load" (yükle) sözcüğünü içermesi yanıltıcıdır. MDN'e göre preload betiği yükleyip çalıştırmaz; yalnızca daha yüksek öncelikle indirilmesini ve önbelleğe alınmasını planlar. web.dev de aynı şeyi söyler: tarayıcı önceden yüklenen kaynakları önbelleğe alır, ama betikleri çalıştırmaz, stil dosyalarını uygulamaz.

`as` niteliğinin olası değerleri `fetch`, `font`, `image`, `script`, `style` ve `track`'tir. Bu nitelik önemlidir, çünkü tarayıcı türü bilirse kaynağı gelecekteki istekler için önbelleğe alabilir ve doğru `Accept` istek başlıklarını ayarlayabilir; web.dev buna önceliğin türe göre belirlenmesini de ekler. `as` atlanırsa ya da geçersiz değer verilirse istek XHR gibi davranır, tarayıcı neyi getirdiğini bilmediği için doğru önceliği belirleyemez ve betik gibi bazı kaynaklar iki kez getirilebilir.

### preload en çok nerede işe yarar?

web.dev'e göre: "Preloading is best suited for resources typically discovered late by the browser." Tarayıcı bir kaynağı HTML'de görüyorsa zaten erken keşfeder. MDN'in kendi örneği bu yüzden önemsizdir: tarayıcı o örnekte stil ve betik öğelerini preload ile aynı HTML parçasında bulur; fayda, kaynak ne kadar geç keşfedilirse ve ne kadar büyükse o kadar belirginleşir. MDN geç keşfedilen kaynaklara iki örnek verir: CSS içinden işaret edilen yazı tipleri ya da görseller ve JavaScript'in isteyeceği içe aktarılmış betikler.

web.dev CSS örneğini somutlaştırır. `@font-face` kurallarıyla tanımlı yazı tipleri ya da CSS'te tanımlı arka plan görselleri, tarayıcı o CSS dosyalarını indirip ayrıştırana kadar keşfedilmez; bunları önceden yüklemek, CSS dosyaları inmeden getirilmelerini sağlar. CSS'in sayfa çizimini ne zaman beklettiği ayrı bir konudur ve [render-blocking kaynaklar rehberinde](/blog/render-blocking-kaynaklar) anlatılıyor.

Yazı tipleri için bir ayrıntı vardır: `font` ve `fetch` türlerinde `crossorigin` niteliği gerekir. MDN yazı tiplerinin çeşitli nedenlerle anonim modlu CORS ile getirilmek zorunda olduğunu belirtir; web.dev de `crossorigin` olmadan önceden yüklenen yazı tiplerinin iki kez getirildiği uyarısını yapar. Yazı tipi yüklemenin geri kalanı, `font-display` ve preload uyarısı [web fontu rehberinde](/blog/web-fontu-yukleme-font-display) işleniyor.

## preconnect ne yapar?

MDN'e göre `rel="preconnect"`, kullanıcının hedef kaynağın kökeninden kaynak isteyeceğini tarayıcıya bildiren bir ipucudur; tarayıcı da o kökene bağlantıyı önceden başlatabilir. Önceden bağlanmak, el sıkışmanın bir kısmını ya da tamamını önceden yaparak sonraki yüklemeleri hızlandırır: HTTP için DNS ve TCP, HTTPS için DNS, TCP ve TLS.

Neden gerektiğini web.dev açıklar: tarayıcı bir kaynağı sunucudan istemeden önce bir bağlantı kurmak zorundadır. Güvenli bağlantı üç adım içerir:

1. Alan adı aranır ve bir IP adresine çözümlenir. DNS'in nasıl çalıştığı [DNS rehberinde](/blog/dns-nedir-nasil-calisir) anlatılıyor.
2. Sunucuya bağlantı kurulur.
3. Bağlantı güvenlik için şifrelenir.

Her adımda tarayıcı sunucuya bir veri parçası gönderir ve sunucu bir yanıt döndürür. Kökenden hedefe ve geri dönüş yolculuğuna gidiş-dönüş denir. Bağlantı kurulumu iyileştirilmemiş durumlarda üç gidiş-dönüşe kadar çıkabilir, daha da fazla olabilir; ağ koşullarına bağlı olarak tek bir gidiş-dönüş bile kayda değer süre alabilir. Tarayıcılar hangi bağlantıların gerekeceğini tahmin etmeye çalışır ama hepsini güvenilir biçimde öngöremez.

web.dev'in 2019 tarihli makalesi, önemli üçüncü taraf kökenlere erken bağlantı kurarak yükleme süresinin 100-500 ms kısaltılabileceğini yazar. Bu aralık Temmuz 2019 tarihlidir; kendi sitenizdeki etkiyi ölçmeniz gerekir. Aynı makale iki ipucunun, üçüncü taraf bir alan adından yakında bir şey indireceğinizi ama kaynağın tam URL'sini bilmediğinizi biliyorsanız yararlı olduğunu söyler.

Preconnect kendi sitenizin kökeni için gereksizdir: bağlantı zaten açık olduğundan aynı köken istekleri için fayda sağlamaz, web.dev de bu yüzden kendi sitenizde kullanmamanızı söyler. Yazı tipi gibi anonim modda yüklenen kaynaklar için ipucuna `crossorigin` niteliği de eklenmelidir; eklenmezse tarayıcı yalnızca DNS aramasını yapar.

## dns-prefetch nedir ve üç `rel` değeri birbirinden nasıl ayrılır?

`rel="dns-prefetch"`, bağlantı kurmanın yalnızca ilk adımını, DNS aramasını öne alır. MDN ve web.dev, en kritik bağlantılar için preconnect'i, geri kalanlarda ise DNS aramasının zamanını kazanmak için dns-prefetch'i önerir. web.dev ayrıca dns-prefetch tarayıcı desteğinin preconnect desteğinden biraz farklı olduğunu, bu yüzden preconnect'i desteklemeyen tarayıcılar için yedek olabileceğini yazar.

| `rel` değeri | Ne yapar | Tarayıcı için bağlayıcılığı | Ne zaman |
|---|---|---|---|
| preload | Kaynağı erken indirir ve önbelleğe alır | web.dev: tarayıcı için zorunlu | Bu sayfa için kesin önemli, geç keşfedilen kaynak |
| preconnect | DNS, TCP ve HTTPS'te TLS el sıkışmasını önceden yapar | İpucu; tarayıcı uygun gördüğü gibi yürütür | Yakında kullanılacak, en kritik üçüncü taraf kökenler |
| dns-prefetch | Yalnız DNS aramasını öne alır | İpucu; tarayıcı yok sayabilir ya da kısmen uygulayabilir | Diğer üçüncü taraf bağlantılar; preconnect için yedek |

Bağlayıcılık satırı web.dev'in ayrımından gelir: preconnect ve prefetch gibi kaynak ipuçları tarayıcının uygun gördüğü gibi yürütülür, preload ise tarayıcı için zorunludur. Aynı makale kaynak ipuçlarının zorunlu talimat olmadığını, tarayıcının bağlantıyı açık tutmanın maliyeti nedeniyle onları yok sayabileceğini ya da kısmen uygulayabileceğini ekler.

Yedek tekniğinde web.dev ayrı link etiketleri kullanmanızı ister. Aynı etiketle yazılan yedek, 2019 tarihli makaleye göre Safari'de preconnect'in iptal edilmesine yol açan bir hataya neden olur.

## Hangi durumda hangisi seçilir?

1. Kaynağın adresi belli ama tarayıcı onu geç keşfediyorsa (CSS içindeki bir yazı tipi, arka plan görseli ya da betiğin isteyeceği bir dosya), preload kullanılır.
2. Üçüncü taraf bir alan adından yakında bir şey indireceksiniz ama tam URL'yi bilmiyorsanız, preconnect kullanılır.
3. Birden çok üçüncü taraf alan adı varsa preconnect yalnızca en kritik bağlantılara verilir; MDN geri kalanlar için dns-prefetch önerir.
4. Kaynak kendi sitenizin kökenindeyse preconnect fayda sağlamaz.

## HTML'de ve HTTP başlığında nasıl yazılır?

Preconnect için MDN'in örneği tek satırdır, yazı tipi gibi anonim modda yüklenen kaynaklarda web.dev `crossorigin` ekler:

```
<link rel="preconnect" href="https://example.com" />
<link rel="preconnect" href="https://example.com/ComicSans" crossorigin>
```

Yazı tipi preload'u için web.dev'in örneği `type` ve `crossorigin` içerir:

```
<link rel="preload" href="ComicSans.woff2" as="font" type="font/woff2" crossorigin>
```

İkisi de HTTP `Link` başlığıyla verilebilir:

```
Link: <https://example.com>; rel="preconnect"
Link: </css/style.css>; rel="preload"; as="style"
```

Başlığın avantajını web.dev ayrı ayrı yazar. Preload'u başlıkta belirtmek, tarayıcının keşfetmek için belgeyi ayrıştırmasını gerektirmez ve bazı durumlarda küçük iyileşmeler sağlayabilir. Preconnect başlığı da işaretlemenin ayrıştırılmasına dayanmaz; stil dosyası ve betik gibi isteklerle tetiklenebilir.

## Ne zaman fayda yerine zarar verir?

Preload'da risk, her şeyi önceye almaktır. web.dev modern tarayıcıların kaynakları önceliklendirmede zaten iyi olduğunu, bu yüzden preload'un idareli kullanılması ve yalnızca en kritik kaynakların önceden yüklenmesi gerektiğini yazar. Makalenin uyarısı: "If too many resources are prioritized, effectively none of them are." Aşırı preload'un etkisi, bant genişliği çekişmesinin belirgin olduğu yavaş ağlarda daha zararlıdır. 2018 tarihli makaleye göre kullanılmayan preload'lar Chrome'da yükleme olayından yaklaşık 3 saniye sonra Konsol uyarısı üretir. MDN ayrıca aynı kaynağın birden çok türü için önceden yükleme belirtmeyi önermez; en iyi uygulama, kullanıcıların çoğunun gerçekten kullanacağı tür için belirtmektir.

Preconnect'te risk bağlantı sayısıdır. MDN, sayfa çok sayıda üçüncü taraf alan adına bağlanmak zorundaysa hepsini önceden bağlamanın ters etki yapabileceğini söyler. web.dev gereksiz önceden bağlanmanın diğer önemli kaynakları geciktirebileceğini, bu yüzden önceden bağlanılan alan adı sayısının sınırlanıp etkinin test edilmesi gerektiğini yazar. Ayrıca tarayıcı 10 saniye içinde kullanılmayan bağlantıyı kapatır; bu yüzden yalnızca yakında kullanacağınız kritik alan adlarına önceden bağlanılmalıdır. Aynı makaleye göre preconnect bant genişliği açısından preload'dan ucuzdur ama riski yok değildir.

web.dev'in sonuç cümlesi preconnect ve dns-prefetch'i birlikte özetler: "Be mindful of constraints, use preconnect only for the most important resources, rely on dns-prefetch for the rest, and always measure the impact in the real-world."

## Sıkça Sorulan Sorular

### preload'da type niteliği ne işe yarar?

MDN'e göre link öğeleri, işaret ettikleri kaynağın MIME türünü içeren `type` niteliğini kabul eder. Tarayıcı bu değere bakarak kaynağı destekleyip desteklemediğini anlar ve yalnızca destekliyorsa indirir. MDN'in örneği `flower.avif` için `type="image/avif"` verir.

### Ekran genişliğine göre preload yapılabilir mi?

Evet. MDN'e göre link öğeleri `media` niteliğini kabul eder; bu nitelik medya türlerini ya da tam medya sorgularını alabilir ve duyarlı önceden yüklemeye izin verir. MDN'in örneği dar ekran için `bg-image-narrow.png`, geniş ekran için `bg-image-wide.png` dosyasını `(width <= 600px)` ve `(width > 600px)` sorgularıyla yükler.

### JavaScript modülleri için de preload kullanılır mı?

MDN, JavaScript modülleriyle çalışıyorsanız bunun yerine `rel="modulepreload"` kullanmanızı söyler.

### Preload'u betikle oluşturabilir miyim?

Evet. MDN'e göre betikle oluşturulan preload bağlantısı betiği indirir ama henüz kullanmaz. Bu, betiği önceden yüklemek ama çalıştırmayı tam gerektiği ana ertelemek istediğinizde yararlıdır. MDN'in örneği `document.createElement("link")` ile `href`, `rel` ve `as` değerlerini atayıp bağlantıyı `document.head`'e ekler.

## Kaynaklar

- MDN Web Docs, [rel="preload"](https://developer.mozilla.org/en-US/docs/Web/HTML/Attributes/rel/preload) (son değişiklik 20 Mayıs 2026, erişim 2026-12-07)
- MDN Web Docs, [rel="preconnect"](https://developer.mozilla.org/en-US/docs/Web/HTML/Attributes/rel/preconnect) (son değişiklik 22 Nisan 2026, erişim 2026-12-07)
- web.dev, [Establish network connections early to improve perceived page speed](https://web.dev/articles/preconnect-and-dns-prefetch) (sayfa tarihi 2019-07-30, erişim 2026-12-07)
- web.dev, [Preload critical assets to improve loading speed](https://web.dev/articles/preload-critical-assets) (sayfa tarihi 2018-11-05, erişim 2026-12-07)
