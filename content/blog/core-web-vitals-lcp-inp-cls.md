---
title: "Core Web Vitals Nedir? LCP, INP ve CLS'yi Sade Bir Dille Anlatıyoruz"
seoTitle: "Core Web Vitals Nedir? LCP, INP, CLS Açıklaması"
slug: "core-web-vitals-lcp-inp-cls"
category: "web-tasarim"
description: "Core Web Vitals, sayfanın yükleme, etkileşim ve görsel kararlılığını ölçen üç metriktir. LCP, INP ve CLS ne demek, hangi eşikler iyi sayılır ve nasıl iyileştirilir?"
keywords: ["core web vitals nedir", "lcp nedir", "inp nedir", "cls nedir", "sayfa hızı metrikleri"]
publishedAt: "2026-12-11"
updatedAt: "2026-12-11"
author: "Arda Kaya"
readingTime: "7 dakika"
relatedServices: ["web-yazilim"]
---

# Core Web Vitals Nedir? LCP, INP ve CLS'yi Sade Bir Dille Anlatıyoruz

**Kısa cevap:** Core Web Vitals, bir sayfanın kullanıcı deneyimini üç ölçüyle değerlendiren metrik kümesidir: LCP (en büyük içeriğin ne kadar sürede göründüğü), INP (tıklamalara verilen yanıtın hızı) ve CLS (sayfanın yüklenirken kayıp kaymadığı). Üçü de gerçek kullanıcı verisiyle ölçülür ve yalnızca laboratuvar skoru değildir.

> **Tanım:** Core Web Vitals, resmî belgelerde tanımlanan, sayfanın yükleme performansını (LCP), etkileşim yanıtını (INP) ve görsel kararlılığını (CLS) ölçen kullanıcı odaklı metrik kümesidir. Metriklerin eşikleri ve kapsamı zamanla güncellenebilir; yayımlanan resmî belgeyi esas alın.

*Bu yazı 11 Aralık 2026'da hazırlandı. Eşik değerleri bu tarihte yaygın biçimde yayımlandığı hâliyle aktarılmıştır; güncel hâli için resmî Core Web Vitals belgesini kontrol edin. Uygulamadan önce eşikleri resmî belgeden yeniden doğrulayın.*

## LCP nedir?

LCP (Largest Contentful Paint), sayfa yüklenmeye başladığından itibaren ekranda görünen en büyük içerik öğesinin (genellikle ana görsel, büyük bir başlık veya bir video posteri) çizilme süresidir. Kullanıcı açısından anlamı: "Sayfanın asıl içeriği ne zaman göründü?" Yaygın yayımlanan eşiğe göre, ziyaretlerin %75'inde 2,5 saniye veya altı "iyi" sayılır.

**LCP'yi ne yavaşlatır?** Yavaş sunucu yanıtı, büyük ve sıkıştırılmamış görseller, sayfanın çizilmesini engelleyen CSS ve JavaScript, geç yüklenen yazı tipleri. İlgili teknik konular için [TTFB nedir](/blog/ttfb-nedir), [render-blocking kaynaklar](/blog/render-blocking-kaynaklar), [preload ve preconnect](/blog/preload-ve-preconnect-nedir) ve [web fontu yükleme](/blog/web-fontu-yukleme-font-display) yazılarına bakabilirsiniz.

## INP nedir?

INP (Interaction to Next Paint), kullanıcının sayfadaki tıklama, dokunma ve klavye etkileşimlerinden sonra arayüzün ne kadar sürede görsel yanıt verdiğini ölçer. Sayfa açıldıktan sonra tek bir ilk etkileşime değil, ziyaret boyunca yapılan etkileşimlere bakar. Yaygın eşik, etkileşimlerin %75'inde 200 milisaniye veya altıdır.

**INP'yi ne kötüleştirir?** Ana iş parçacığını uzun süre meşgul eden JavaScript, ağır üçüncü taraf betikler, büyük bileşen güncellemeleri. Çözüm, çoğu zaman gereksiz kodu azaltmak ve uzun görevleri bölmektir.

## CLS nedir?

CLS (Cumulative Layout Shift), sayfa yüklenirken içeriğin beklenmedik biçimde kayma miktarını ölçer. Kullanıcı bir düğmeye tıklamak üzereyken görsel yüklenip düğmeyi aşağı iterse, istemediği bir şeye tıklar. Yaygın eşik, 0,1 veya altıdır.

**CLS'yi ne artırır?** Boyutu belirtilmemiş görseller ve videolar, geç yüklenen reklam veya bildirim alanları, yazı tipi değişimi nedeniyle metnin kayması.

## Eşikler bir bakışta

| Metrik | Neyi ölçer | "İyi" eşik (yaygın yayımlanan) |
|---|---|---|
| LCP | Ana içeriğin görünme süresi | 2,5 sn veya altı |
| INP | Etkileşime yanıt süresi | 200 ms veya altı |
| CLS | Düzen kayması | 0,1 veya altı |

Bu eşikler, sayfa ziyaretlerinin %75'i için değerlendirilir; yani küçük bir kısmın yavaş deneyimi, genel sonucu hemen bozmaz ama hedef çoğunluğun iyi olmasıdır.

## Saha verisi ile laboratuvar verisi arasındaki fark

- **Saha verisi:** Gerçek ziyaretçilerin cihazlarından toplanır; farklı telefon ve bağlantı koşullarını yansıtır.
- **Laboratuvar verisi:** Kontrollü bir ortamda tek bir cihaz ve bağlantıyla ölçülür; sorun ayıklamak için iyidir ama gerçek deneyimin yerini tutmaz.

Bu yüzden laboratuvar skoru yüksek olup saha verisinde sorun çıkabilir ya da tersi olabilir. Skor yorumlama ve araç kullanımı için [sayfa hızı ölçüm aracı rehberine](/blog/pagespeed-insights-rehber) ve [90+ skor için optimizasyon yazısına](/blog/lighthouse-skoru-90-optimizasyon) bakabilirsiniz.

## Core Web Vitals sıralamayı etkiler mi?

Arama motorlarının sayfa deneyimini sıralama sisteminde nasıl kullandığı belgelerde tarif edilir, ama bunun tek başına sıralamayı belirleyen bir faktör olduğunu söylemek doğru olmaz. İyi içerik, sayfa deneyiminin yerini tutmaz; sayfa deneyimi de içeriğin yerini tutmaz. Ayrıntı için [sayfa deneyimi ve sıralama yazısını](/blog/sayfa-deneyimi-siralama-faktoru-mu) okuyun. Kullanıcı açısından ise hızlı ve kararlı sayfa, terk oranını ve form doldurma kararını olumlu etkilemesi beklenen bir iyileştirmedir.

## Önce hangi iyileştirmeyi yapmalı?

1. **Ölçün.** Hangi metriğin zayıf olduğunu bilmeden iyileştirme yapmayın.
2. **En büyük görseli düzeltin.** LCP öğesi çoğunlukla bir görseldir; doğru boyut, modern biçim ve öncelikli yükleme çoğu zaman en hızlı kazanımdır.
3. **Görsel ve video boyutlarını belirtin.** CLS için en basit çözümdür.
4. **Gereksiz betiği azaltın.** Her üçüncü taraf betik INP'yi etkileyebilir.
5. **Sunucu ve önbelleği gözden geçirin.** [Önbellek başlıkları](/blog/cache-control-basliklari) ve [sıkıştırma](/blog/brotli-gzip-sikistirma) basit ama etkili kalemlerdir.
6. **Mobilde test edin.** Bkz. [mobil site hızı](/blog/mobil-site-hizi-artirma).

## Örnek senaryo: ana görsel ve kayan düğme

Aşağıdaki **kurgusal bir örnektir**. Bir hizmet sayfasında büyük bir kapak görseli, boyut belirtilmeden ve düşük öncelikle yükleniyor olsun. Sonuç iki sorundur: görsel geç göründüğü için LCP kötüleşir, görsel yüklenince metni aşağı ittiği için CLS artar. Görselin boyutlarının belirtilmesi ve yükleme önceliğinin yükseltilmesi, bu iki sorunu birlikte çözebilir. Bir sorunun birden fazla metriği etkileyebilmesi, iyileştirmeyi ölçüme dayandırmanın nedenidir.

## Ölçüm sonuçlarını yorumlarken dikkat edilecekler

Bir ölçüm sonucu tek başına bir karar değildir. Aynı sayfayı farklı zamanlarda ölçtüğünüzde küçük farklar görmeniz normaldir; bu yüzden tek bir sonuca değil, zaman içindeki eğilime bakın. Mobil ve masaüstü sonuçları ayrı değerlendirilmelidir, çünkü mobil cihazlar genellikle daha sınırlı işlemci ve bağlantı koşullarında çalışır. Ayrıca bir iyileştirme yaptığınızda saha verisinin güncellenmesi zaman alabilir; değişikliğin etkisini hemen görmemeniz, iyileştirmenin işe yaramadığı anlamına gelmez.

## PORTZEN bu konuda ne yapar?

PORTZEN, yeni geliştirdiği web sitelerinde hız ve görsel kararlılık hedeflerini tasarım ve geliştirme aşamasına dahil eder; mevcut sitelerde ölçüm yapıp iyileştirme önceliklerini çıkarabilir. Bu işler [web yazılım hizmeti](/hizmetler/web-yazilim) kapsamındadır, sunucu tarafı için [sunucu bakım ve güvenlik hizmeti](/hizmetler/sunucu-bakim-guvenlik) de ilgilidir. Skor garantisi verilmez; hedef ve ölçüm yöntemi yazılı teklifte belirlenir.

## Sıkça Sorulan Sorular

### Core Web Vitals'ın üç metriği hangileridir?

LCP (yükleme), INP (etkileşim yanıtı) ve CLS (görsel kararlılık). Bu üç metrik birlikte kullanıcı deneyiminin temel boyutlarını ölçer.

### FID'e ne oldu, INP onun yerine mi geçti?

Etkileşim metriği olarak INP, daha önce kullanılan FID'in yerini aldı; INP yalnızca ilk etkileşime değil, ziyaret boyunca yapılan etkileşimlere bakar. Güncel durumu resmî belgeden kontrol edin.

### Skorum yeşilken bile site neden yavaş hissettiriyor olabilir?

Laboratuvar skoru tek bir koşulu temsil eder. Gerçek kullanıcıların cihazı, bağlantısı ve etkileşimleri farklı olabilir. Saha verisine bakmak ve gerçek cihazlarda denemek gerekir.

### Core Web Vitals'ı iyileştirmek sıralamayı garantiler mi?

Hayır. Sayfa deneyimi sıralama sinyallerinden yalnızca biridir ve iyi içeriğin yerini tutmaz. Kullanıcı deneyimine olan katkısı ise somuttur.

### Küçük bir tanıtım sitesi için bu metrikler önemli mi?

Evet, çünkü yavaş açılan veya kayan bir sayfa ziyaretçiyi etkiler. Ancak küçük sitelerde iyileştirme çoğunlukla basit adımlarla (görsel boyutu, gereksiz betik) yapılabilir.
