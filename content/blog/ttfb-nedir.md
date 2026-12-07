---
title: "TTFB Nedir? Beş Bileşen, 0,8 Saniye Kılavuzu ve Ölçüm Yolları"
seoTitle: "TTFB Nedir? Bileşenler, Eşik ve Ölçüm Yolları"
slug: "ttfb-nedir"
category: "rehber"
description: "TTFB nedir? web.dev'e göre beş bileşen, 0,8 ve 1,8 saniye eşikleri, saha ve laboratuvar ölçüm araçları, Navigation Timing kodu, Early Hints ve Chrome notları."
keywords: ["ttfb nedir", "time to first byte", "ttfb nasıl ölçülür", "iyi ttfb değeri", "server-timing başlığı"]
publishedAt: "2026-12-07"
updatedAt: "2026-12-07"
author: "Arda Kaya"
relatedServices: ["web-tasarim", "web-yazilim"]
---

# TTFB Nedir? Beş Bileşen, 0,8 Saniye Kılavuzu ve Ölçüm Yolları

web.dev'in [TTFB makalesine](https://web.dev/articles/ttfb) göre TTFB (Time to First Byte, ilk bayta kadar geçen süre), startTime ile responseStart arasında geçen süreyi ölçer: bir sayfaya gitmeye başlanan an ile yanıtın ilk baytının gelmeye başladığı an arasındaki süre. Makale TTFB'yi hem laboratuvarda hem sahada, bağlantı kurulum süresini ve web sunucusunun yanıt verme hızını ölçen temel bir metrik olarak tanımlar. Gezinme isteklerinde, yani bir HTML belgesi isteğinde, TTFB diğer tüm anlamlı yükleme performansı metriklerinden önce gelir. Makalenin künyesinde "Published: October 26, 2021, Last updated: November 18, 2025", alt bilgisinde "Last updated 2025-11-28 UTC" yazar; ikinci kaynak olan [TTFB optimizasyon rehberinin](https://web.dev/articles/optimize-ttfb) künyesi "Published: January 19, 2023, Last updated: November 28, 2025"tir. Erişim tarihi 7 Aralık 2026'dır.

## TTFB hangi beş bileşenden oluşur?

web.dev'e göre TTFB, şu istek aşamalarının toplamıdır:

1. Redirect time (yönlendirme süresi)
2. Service worker startup time, if applicable (service worker başlatma süresi, varsa)
3. DNS lookup (DNS araması)
4. Connection and TLS negotiation (bağlantı ve TLS müzakeresi)
5. Request, up until the point at which the first byte of the response has arrived (isteğin, yanıtın ilk baytı gelene kadar geçen kısmı)

web.dev'in yüksek TTFB için temel cümlesi şudur: bağlantı kurulum süresindeki ve arka uçtaki gecikmeyi azaltmak TTFB'yi düşürebilir ("Reducing latency in connection setup time and on the backend can lower your TTFB"). Yönlendirmenin kendisi bir sayfa taşındığında nasıl kurulur sorusu [301 yönlendirme yazısında](/blog/301-yonlendirme-nedir) anlatılıyor.

## TTFB neden önemlidir?

web.dev, TTFB'nin bir web sunucusunun isteklere yanıt vermede ne zaman çok yavaş olduğunu belirlemeye yardımcı olduğunu yazar. Optimizasyon rehberi şunu ekler: yüksek TTFB değerleri, onu izleyen metriklere süre ekler; düşük bir TTFB, işaretlemenin istemciye mümkün olan en kısa sürede ulaşması için kritiktir. TTFB, First Contentful Paint (FCP) ve Largest Contentful Paint (LCP) gibi kullanıcı odaklı metriklerden önce geldiği için web.dev, sunucunuzun gezinme isteklerine, kullanıcıların 75. yüzdelik diliminin FCP'sinin "iyi" eşik içinde kalacağı kadar hızlı yanıt vermesini önerir. Sitelerin içeriği farklı biçimlerde sunduğunu da yazar: ilk işaretleme hızlı gelse bile bu işaretlemenin anlamlı içerikle dolması için JavaScript gerekiyorsa (Tek Sayfa Uygulamalarında, SPA, olduğu gibi), işaretlemenin istemci tarafında daha erken işlenebilmesi için mümkün olan en düşük TTFB özellikle önemlidir. Tersi de doğrudur: istemci tarafında az iş gerektiren, sunucuda işlenen bir site daha yüksek TTFB'ye ama tamamen istemcide işlenen bir deneyimden daha iyi FCP ve LCP değerlerine sahip olabilir.

## İyi TTFB değeri nedir?

web.dev'in ifadesiyle kaba bir kılavuz olarak çoğu site 0,8 saniye veya daha düşük bir TTFB'yi hedeflemelidir ("As a rough guide, most sites should strive to have a TTFB of 0.8 seconds or less"). Makale iyi değerleri 0,8 saniye ya da daha az, zayıf değerleri ise 1,8 saniyeden fazla olarak verir. Eşiklerin neden "kaba kılavuz" olduğu da yazılıdır: eşikler, sitenizin temel içeriği nasıl sunduğuna göre tartılmalıdır. Makalenin "Key point" notu şöyledir: TTFB bir Core Web Vitals metriği olmadığı için sitelerin "iyi" TTFB eşiğini karşılaması mutlak olarak gerekli değildir; bu, önemli metriklerde iyi puan almalarını engellemediği sürece geçerlidir. Core Web Vitals'ın Google belgesindeki yeri ve eşikleri [sayfa deneyimi yazısında](/blog/sayfa-deneyimi-siralama-faktoru-mu) anlatılıyor.

## TTFB nasıl ölçülür?

web.dev'e göre TTFB laboratuvarda ya da sahada ölçülebilir. Saha araçları Chrome User Experience Report (CrUX) ve web-vitals JavaScript kütüphanesidir. Laboratuvar araçları ise Chrome DevTools'un ağ paneli ve WebPageTest'tir. Optimizasyon rehberi PageSpeed Insights'ı, Chrome User Experience Report'ta bulunan herkese açık siteler için hem saha hem laboratuvar bilgisi almanın bir yolu olarak anar; Lighthouse'taki sunucu yanıt süresi denetimi DNS aramasını ve yönlendirme sürelerini hariç tuttuğundan TTFB'nin yalnızca bir alt kümesini temsil eder.

Hangi araca güveneceğiniz konusunda rehber şunu söyler: TTFB yönlendirmelerden etkilendiği için gözlemde birincil kaynak olarak saha verisine güvenin, çünkü laboratuvar araçları genellikle son URL'yi kullanarak ölçtüğünden bu ek gecikmeyi kaçırır. web.dev'in önerdiği okuma: laboratuvar TTFB'si saha TTFB'sinden çok büyükse laboratuvar ortamı tipik kullanıcıdan daha kısıtlıdır; saha TTFB'si laboratuvardan çok büyükse laboratuvar çalıştırmasında görünmeyen sunucu tarafı önbellekleme, yönlendirme ya da ağ farklılıkları gibi sorunlara işaret eder. Makale ayrıca, önemli olanın kullandığınız aracın neyi ölçtüğünü ve bunun ölçülen platformdan nasıl etkilendiğini anlamak olduğunu yazar.

### Tarayıcıda ölçüm

web.dev, gezinme isteklerinin TTFB'sini tarayıcıda Navigation Timing API ile ölçebileceğinizi yazar:

```
new PerformanceObserver((entryList) => {
  const [pageNav] = entryList.getEntriesByType('navigation');

  console.log(`TTFB: ${pageNav.responseStart}`);
}).observe({
  type: 'navigation',
  buffered: true
});
```

web-vitals JavaScript kütüphanesi de TTFB'yi tarayıcıda daha özlü biçimde ölçebilir:

```
import {onTTFB} from 'web-vitals';

// Measure and log TTFB as soon as it's available.
onTTFB(console.log);
```

## Sıkça Sorulan Sorular

### TTFB yalnızca sayfanın HTML'i için mi ölçülür?

Hayır. web.dev'e göre TTFB yalnızca gezinme isteklerinde değil, tüm isteklerde ölçülebilir; özellikle çapraz kaynaklı sunucularda barındırılan kaynaklar, bu sunucularla bağlantı kurma gereği nedeniyle gecikme getirebilir. CrUX ve diğer ölçüm araçları yalnızca ana gezinme isteğinde TTFB verisi sağlayabilir; sahada kaynaklar için TTFB'yi ölçmek için bir PerformanceObserver içinde Resource Timing API kullanılır:

```
new PerformanceObserver((entryList) => {
  const entries = entryList.getEntries();

  for (const entry of entries) {
    // Some resources may have a responseStart value of 0, due
    // to the resource being cached, or a cross-origin resource
    // being served without a Timing-Allow-Origin header set.
    if (entry.responseStart > 0) {
      console.log(`TTFB: ${entry.responseStart}`, entry.name);
    }
  }
}).observe({
  type: 'resource',
  buffered: true
});
```

Bu kod, ana kaynaktan yüklenen bazı kaynakların, bağlantı zaten açık olduğundan ya da kaynak anında önbellekten alındığından 0 değeri döndürebildiğini hesaba katar. Çapraz kaynaklı sunucular Timing-Allow-Origin başlığını ayarlamıyorsa çapraz kaynaklı isteklerin TTFB'si sahada doğru ölçülemez.

### 103 Early Hints TTFB'yi nasıl etkiler?

web.dev'e göre 103 Early Hints'in kullanıma girmesi, TTFB'nin hangi "ilk bayt"ı ölçtüğü konusunda bir karışıklığa yol açar: 103 Early Hints "ilk baytlar" sayılır. Early Hints erken yanıt vermenin yalnızca daha yeni bir örneğidir; bazı sunucular belge yanıtının ana gövde hazır olmadan erken (yalnızca HTTP başlıklarıyla ya da `head` öğesiyle) gönderilmesine izin verir ve bunların hepsi responseStart olarak, yani TTFB olarak ölçülür. Makaleye göre tam yanıt biraz daha zaman alacaksa veriyi erken geri göndermenin gerçek bir değeri vardır; ancak bu, TTFB'yi farklı platformlar ya da teknolojiler arasında, kullandıkları özelliklere göre karşılaştırmayı zorlaştırır.

### Chrome 115 ve 133'te TTFB ile ilgili ne değişti?

Chrome tarafında bir sürüm notu vardır: topluluğun geri bildirimi üzerine Chrome, responseStart'ı (dolayısıyla TTFB'yi) nihai belge yanıtının başlangıcına (sonradan finalResponseHeadersStart olarak standartlaştırılan) Chrome 115'ten itibaren güncellemiştir; ancak bu birçok araçta uyumluluk sorunu yarattığı için Chrome 133'te geri alınmıştır. finalResponseHeadersStart, responseStart'a ek bir zamanlama girdisidir ve nihai belge yanıtının (tipik olarak bir HTTP 200 yanıtı) başlangıcını ölçer. web.dev sayfası 2025 tarihlidir; tarayıcı davranışı sonradan değişmiş olabilir.

### Sunucu tarafında TTFB'ye katkıyı nasıl ayrıştırırım?

Optimizasyon rehberine göre `Server-Timing` yanıt başlığı, yüksek gecikmeye katkıda bulunabilecek ayrı arka uç süreçlerini ölçmek için uygulama arka ucunda kullanılabilir. Rehberin iki metrikli örneği (açıklamalar ve değerlerle):

```
// Two metrics with descriptions and values
Server-Timing: db;desc="Database";dur=121.3, ssr;desc="Server-side Rendering";dur=212.2
```

PHP ile başlık şöyle ayarlanır:

```
<?php
// Get a high-resolution timestamp before
// the database query is performed:
$dbReadStartTime = hrtime(true);

// Perform a database query and get results...
// ...

// Get a high-resolution timestamp after
// the database query is performed:
$dbReadEndTime = hrtime(true);

// Get the total time, converting nanoseconds to
// milliseconds (or whatever granularity you need):
$dbReadTotalTime = ($dbReadEndTime - $dbReadStartTime) / 1e+6;

// Set the Server-Timing header:
header('Server-Timing: db;desc="Database";dur=' . $dbReadTotalTime);
?>
```

Tarayıcıda `serverTiming` girdisi Navigation Timing API ile okunur:

```
// Get the serverTiming entry for the first navigation request:
performance.getEntries('navigation')[0].serverTiming.forEach(entry => {
  // Log the server timing data:
  console.log(entry.name, entry.description, entry.duration);
});
```

### Yüksek TTFB'yi düşürmeye nereden başlanır?

Optimizasyon rehberine göre TTFB'yi optimize etmenin en zor yanı, ön yüz yığını her zaman HTML, CSS ve JavaScript iken arka uç yığınlarının önemli ölçüde değişebilmesidir. Web siteniz için kullandığınız platform TTFB'yi büyük ölçüde etkileyebilir ve rehber, diğer optimizasyon yaklaşımlarını düşünmeden önce ilk düşünülmesi gereken şeyin barındırma olduğunu söyler. Siteniz için iyileştirme rehberi olarak web.dev, TTFB makalesinden TTFB'yi optimize etme konusundaki derinlemesine rehbere bağlar. Önbellek başlıkları ayrı bir konudur: [Cache-Control başlıkları yazısına](/blog/cache-control-basliklari) bakın; hız ölçümünün bir bakım teklifinde nasıl yer alması gerektiği [bakım kapsamı yazısında](/blog/web-sitesi-bakim-hizmeti-kapsami) anlatılıyor.

## Kaynaklar

- [web.dev, Time to First Byte (TTFB)](https://web.dev/articles/ttfb) (erişim: 07.12.2026; künye: Published: October 26, 2021, Last updated: November 18, 2025; alt bilgi: Last updated 2025-11-28 UTC)
- [web.dev, Optimize Time to First Byte](https://web.dev/articles/optimize-ttfb) (erişim: 07.12.2026; künye: Published: January 19, 2023, Last updated: November 28, 2025)
