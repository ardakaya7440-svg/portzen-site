---
title: "prefers-reduced-motion: Animasyonları Hareket Hassasiyeti Olan Kullanıcılar İçin Azaltmak"
seoTitle: "prefers-reduced-motion ile Hareketi Azaltma"
slug: "hareket-azaltma-prefers-reduced-motion"
category: "web-tasarim"
description: "Kullanıcı hareketi azalt ayarını açtıysa siteniz buna uyuyor mu? prefers-reduced-motion medya sorgusu, WCAG 2.3.3 ve 2.2.2, CSS ile JavaScript örnekleri."
keywords: ["prefers-reduced-motion", "hareketi azalt", "animasyon erişilebilirlik", "wcag 2.3.3", "vestibüler bozukluk web"]
publishedAt: "2026-12-09"
updatedAt: "2026-12-09"
author: "Arda Kaya"
relatedServices: ["web-tasarim", "web-yazilim"]
---

# prefers-reduced-motion: Animasyonları Hareket Hassasiyeti Olan Kullanıcılar İçin Azaltmak

`prefers-reduced-motion`, kullanıcının cihazında gereksiz hareketi en aza indirme ayarını açıp açmadığını algılayan bir CSS medya özelliğidir. [MDN belgesine](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion) göre bu ayar, tarayıcıya kullanıcının harekete dayalı animasyonları kaldıran, azaltan ya da değiştiren bir arayüz tercih ettiğini bildirir. Özellik Ocak 2020'den beri tarayıcılarda yaygın olarak kullanılabilir durumdadır.

Bu yazı soru cevap biçiminde kısa bir başvuru rehberidir. Kaynaklar MDN ile W3C'nin WCAG 2.2 açıklama ve teknik belgeleridir; 9 Aralık 2026'da okundu.

## Neden önemli?

MDN'ye göre harekete dayalı animasyonlar vestibüler (iç kulak kaynaklı) hareket bozukluğu olan kişilerde rahatsızlığa yol açabilir; büyük nesneleri büyütmek ya da kaydırmak gibi animasyonlar bu tür tetikleyiciler arasındadır.

W3C'nin [2.3.3 Etkileşimden Kaynaklanan Animasyon](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html) ölçütünü açıklayan belge etkiyi daha somut anlatır: sayfa kaydırıldığında öğelerin kaydırmanın gerektirdiği hareketin dışında da hareket etmesi vestibüler bozuklukları tetikleyebilir. Belgeye göre tetiklenen tepkiler arasında baş dönmesi, mide bulantısı, migren tipi baş ağrıları ve toparlanmak için yatak istirahatine ihtiyaç duymak bulunabilir.

## WCAG ne istiyor?

İki ölçüt bu konuyla doğrudan ilgilidir:

| Ölçüt | Düzey | Neyi kapsar |
|---|---|---|
| 2.3.3 Etkileşimden Kaynaklanan Animasyon | AAA | Kullanıcı etkileşimiyle başlayan, zorunlu olmayan hareket animasyonu |
| 2.2.2 Duraklat, Durdur, Gizle | A | Kendiliğinden başlayan, beş saniyeden uzun süren ve başka içerikle birlikte gösterilen hareket |

2.3.3'ün metni şudur: etkileşimle tetiklenen hareket animasyonu, işlevsellik ya da aktarılan bilgi için zorunlu olmadığı sürece devre dışı bırakılabilmelidir. Açıklama belgesi iki ölçütün farkını da yazar: 2.3.3, kullanıcının etkileşimi zorunlu olmayan bir animasyonu başlattığında geçerlidir; 2.2.2 ise sayfanın animasyonu kullanıcının bilinçli bir eylemi olmadan kendiliğinden başlattığı durumlar içindir. Belgeye göre bir animasyon iki ölçütü birden karşılamayabilir.

2.2.2'nin [açıklama belgesine](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html) göre kendiliğinden başlayan, beş saniyeden uzun süren ve başka içerikle aynı anda gösterilen hareketli, yanıp sönen ya da kayan bilgi için kullanıcının bunu duraklatabileceği, durdurabileceği ya da gizleyebileceği bir mekanizma olmalıdır; hareket zorunlu bir etkinliğin parçasıysa bu şart aranmaz. Örneğin kendiliğinden dönen bir ana sayfa slaytı bu üç koşulu taşıyorsa ölçütün kapsamındadır. Düzeylerin ne anlama geldiğini [WCAG uygunluk düzeyleri yazımızda](/blog/wcag-uygunluk-duzeyleri) anlattık.

Kendiliğinden güncellenen içerik için kurallar biraz farklıdır. 2.2.2 açıklama belgesine göre hava durumu, haberler ya da borsa verileri gibi kendiliğinden güncellenen bilgide kullanıcıya güncelleme sıklığını kontrol etme seçeneği de sunulabilir ve beş saniye istisnası yoktur, çünkü birkaç saniye güncellenip duran bir içerik pek anlamlı değildir.

Duraklatılan içeriğin nasıl devam edeceği de içeriğe bağlıdır. Belgeye göre kaldığı yerden devam etmek, okumak için duraklatmak isteyen kullanıcılar için en iyisidir. Hava durumu radarı ya da açık artırma sayacı gibi gerçek zamanlı bilgide ise duraklatma sonrasında güncel duruma atlamak daha doğrudur; aksi halde yanıltıcı bilgi gösterilir.

## Nasıl uygulanır?

### Medya sorgusu hangi değerleri alır?

MDN'ye göre iki değer vardır. `no-preference`, kullanıcının cihazda bir tercih bildirmediğini gösterir ve yanlış (false) olarak değerlendirilir. `reduce`, kullanıcının hareketi azaltma ayarını açtığını gösterir ve doğru (true) olarak değerlendirilir. Bu yüzden `@media (prefers-reduced-motion)` yazmak `@media (prefers-reduced-motion: reduce)` yazmakla aynıdır.

### CSS ile nasıl uygularım?

W3C'nin C39 tekniği iki yol gösterir. Birincisi, hareketi normal biçimde tanımlayıp azaltma tercihinde kapatmaktır:

```css
.kart {
  transition: transform 0.4s ease;
}
.kart:hover {
  transform: scale(1.08);
}

@media (prefers-reduced-motion: reduce) {
  .kart,
  .kart:hover {
    transition: none;
    transform: none;
  }
}
```

İkincisi tersidir: önce durağan stilleri tanımlar, hareketi yalnızca kullanıcı azaltma tercihi bildirmemişse eklersiniz:

```css
@media (prefers-reduced-motion: no-preference) {
  .kart {
    transition: transform 0.4s ease;
  }
  .kart:hover {
    transform: scale(1.08);
  }
}
```

İkinci yaklaşımda yeni eklenen bir animasyonu azaltma kuralına eklemeyi unutma riski yoktur, çünkü hareket varsayılan olarak kapalıdır. Bu, iki yolu karşılaştırarak vardığımız bir değerlendirmedir; C39 iki yolu da geçerli sayar.

### JavaScript ile çalışan animasyonlar ne olacak?

CSS medya sorgusu yalnızca CSS ile tanımlanan animasyonları etkiler. W3C'nin SCR40 tekniğine göre JavaScript tarafında aynı sorgu `window.matchMedia` ile değerlendirilir ve sonuca göre animasyon çalıştırılır ya da çalıştırılmaz:

```js
const hareketSerbest = window.matchMedia(
  "(prefers-reduced-motion: no-preference)"
);

if (hareketSerbest.matches) {
  // Kullanıcı hareketi azaltma tercihi bildirmemiş: animasyonu çalıştır
  slaytOynat();
}
```

SCR40'a göre amaç, işletim sistemi ya da tarayıcı tercihine göre JavaScript ile çalışan animasyonları seçici olarak açıp kapatarak kullanıcının tetikleyicilerden kaçınmasını sağlamaktır.

### Medya sorgusu dışında başka çözüm var mı?

2.3.3 açıklama belgesi üç yoldan birinin seçilebileceğini yazar: gereksiz animasyon kullanmamak, kullanıcının etkileşimden kaynaklanan zorunlu olmayan animasyonları kapatabileceği bir denetim sunmak ya da tarayıcının veya işletim sisteminin hareketi azaltma özelliğinden yararlanmak. C39 ve SCR40 de WCAG'yi karşılamanın örnek yollarıdır, zorunlu değildir; belgelerin kendi notuna göre içerik bu tekniklerin hiçbirini kullanmadan da WCAG'nin gereklerini karşılayabilir.

### Uyguladığımı nasıl test ederim?

C39 ve SCR40'ın test adımları aynıdır. Kullanıcı etkileşimiyle hareket animasyonu başlatan her etkileşimli öğe için:

1. Sisteminizde hareketi azaltma ayarını açın.
2. Hareket animasyonunun zorunlu olup olmadığını kontrol edin.
3. Hareket animasyonunun bastırıldığını kontrol edin.

MDN, Firefox'ta işletim sistemi ayarını değiştirmeden test etmek için de bir yol yazar: `about:config` sayfasında `ui.prefersReducedMotion` adlı bir sayı tercihi ekleyip değerini 1 yapmak. Belgeye göre değişiklik hemen etkili olur. Otomatik erişilebilirlik araçlarının neleri yakaladığını [denetim araçları yazımızda](/blog/erisilebilirlik-denetim-araclari) anlattık; genel bir başlangıç için [erişilebilir web sitesi kontrol listemize](/blog/erisilebilir-web-sitesi-kontrol-listesi) bakabilirsiniz.

## Sıkça Sorulan Sorular

### Neden beş saniye?

2.2.2 açıklama belgesi bu sınırın gerekçesini de verir: beş saniye, kullanıcının dikkatini çekecek kadar uzun ama kullanıcının sayfayı kullanabilmek için gerekirse dikkat dağıtıcı öğenin bitmesini bekleyebileceği kadar kısa olduğu için seçilmiştir. Belgeye göre hareket eden ya da kendiliğinden güncellenen içerik, durağan metni hızlı okumakta ya da hareketli nesneleri izlemekte zorlanan herkes için engel olabilir ve ekran okuyucular için de sorun çıkarabilir. Özellikle dikkat eksikliği olan kişiler yanıp sönen içeriği dikkat dağıtıcı bulur ve sayfanın diğer bölümlerine odaklanmakta zorlanır.

### "Zorunlu animasyon" ne demek?

WCAG'nin tanımına göre zorunlu, kaldırıldığında içeriğin bilgisini ya da işlevini temelden değiştirecek ve bu bilgi ya da işlevin uygun başka bir yolla sağlanamayacağı durumdur. 2.3.3 açıklama belgesinin örneklerinden biri, kullanıcının hazırladığı animasyonu önizlemesi gereken bir animasyon düzenleme aracıdır.

### Kullanıcı bu ayarı nereden açar?

MDN'nin listesine göre:

- Windows 11: Ayarlar > Erişilebilirlik > Görsel efektler > Animasyon efektleri.
- macOS 15 (Sequoia) ve öncesi: Sistem Ayarları > Erişilebilirlik > Ekran > Hareketi azalt.
- macOS Tahoe ve sonrası: Sistem Ayarları > Erişilebilirlik > Hareket > Hareketi azalt.
- iOS: Ayarlar > Erişilebilirlik > Hareket.
- Android 9 ve sonrası: Ayarlar > Erişilebilirlik > Animasyonları kaldır.

Menü adları cihazın diline göre farklı görünebilir; yukarıdaki Türkçe karşılıklar bizim çevirimizdir.

### Animasyonu tamamen kapatmak zorunda mıyım?

Hayır. MDN'nin tanımına göre ayar, hareketin kaldırılmasını, azaltılmasını ya da başka bir şeyle değiştirilmesini tercih eden bir arayüzü ifade eder. MDN'nin örneğinde büyüyüp küçülen bir animasyon, azaltma tercihinde daha yavaş bir solma (dissolve) animasyonuyla değiştirilir.

### Kaydırmanın kendisi de sorun mu?

Hayır. 2.3.3 açıklama belgesine göre yeni içeriği görünüm alanına getirmek kaydırmanın zorunlu bir parçasıdır ve bu hareketi kullanıcı kontrol ettiği için izin verilir. Sorun, kaydırmaya eklenen zorunlu olmayan animasyonlardır. Belge bunun için iki örnek verir: dikey kaydırma sırasında dekoratif öğelerin yatay hareket ettiği bir parallaks sitede, her sayfanın üstünde gereksiz animasyonları site genelinde kapatan bir denetim bulunması; yeni içerik yüklenirken gösterilen sayfa çevirme animasyonunun `prefers-reduced-motion` sorgusuna uyması.

## Kaynaklar

Erişim tarihi: 9 Aralık 2026.

- [MDN, prefers-reduced-motion](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion)
- [W3C WAI, Understanding SC 2.3.3: Animation from Interactions](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html)
- [W3C WAI, Understanding SC 2.2.2: Pause, Stop, Hide](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html)
- [W3C WAI, C39: Using the CSS prefers-reduced-motion query to prevent motion](https://www.w3.org/WAI/WCAG22/Techniques/css/C39)
- [W3C WAI, SCR40: Using the CSS prefers-reduced-motion query in JavaScript to prevent motion](https://www.w3.org/WAI/WCAG22/Techniques/client-side-script/SCR40)
