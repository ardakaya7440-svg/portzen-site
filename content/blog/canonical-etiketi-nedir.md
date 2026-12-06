---
title: "Canonical Etiketi Nedir? Tercih Edilen Sayfa Adresini Belirtmek"
seoTitle: "Canonical Etiketi Nedir? rel=canonical Rehberi"
slug: "canonical-etiketi-nedir"
category: "rehber"
description: "Canonical etiketi, aynı içeriğe giden adreslerden hangisini tercih ettiğinizi Google'a bildirir. Nasıl çalıştığı, nasıl yazıldığı ve 301'den farkı."
keywords: ["canonical etiketi nedir", "rel canonical", "kanonik url", "canonical etiketi nasıl eklenir", "yinelenen içerik canonical"]
publishedAt: "2026-12-01"
updatedAt: "2026-12-01"
author: "Arda Kaya"
relatedServices: ["web-tasarim", "seo"]
---

# Canonical Etiketi Nedir? Tercih Edilen Sayfa Adresini Belirtmek

Canonical etiketi, aynı ya da çok benzer içeriğe birden fazla adresten ulaşılabildiğinde hangi adresi tercih ettiğinizi Google'a bildiren `<link rel="canonical">` öğesidir. Google'a göre [kanonik URL](https://developers.google.com/search/docs/crawling-indexing/canonicalization), yinelenen sayfalar kümesinden Google'ın en temsilci olarak seçtiği sayfanın adresidir. Etiket, bu seçimde görüşünüzü bildirmenin bir yoludur.

Google tercihinizi kural olarak değil ipucu olarak alır. Belgenin ifadesiyle canonical tercihi belirtmek "a hint, not a rule" niteliğindedir; Google çeşitli nedenlerle sizin seçtiğinizden farklı bir sayfayı kanonik seçebilir.

## Aynı içeriğe neden birden fazla adres oluşur?

Google yinelenen içeriğin nedenleri olarak şunları sayar: bölge sürümleri, cihaz sürümleri, HTTP ve HTTPS gibi protokol sürümleri, sıralama ve filtreleme gibi site işlevleri ve yanlışlıkla taramaya açık bırakılmış bir demo sürümü gibi kazara sürümler.

Sorun, aynı içeriğe çok sayıda URL'den erişilmesinin Google'a göre kötü bir kullanıcı deneyimi olabilmesi ve içeriğin arama sonuçlarındaki performansını izlemeyi zorlaştırabilmesidir.

## Google kanonik sayfayı nasıl seçer?

Google'ın belgesine göre seçim şöyle ilerler:

1. Google benzer ya da aynı görünen sayfaları kümeler.
2. Seçimde şu etkenler rol oynar: sayfanın HTTP ya da HTTPS ile sunulması, yönlendirmeler, URL'nin site haritasında bulunması ve rel="canonical" bağlantı belirtimleri.
3. İndeksleme sürecinin topladığı sinyallere göre arama kullanıcıları için en eksiksiz ve yararlı olanı kanonik olarak işaretler.
4. Kanonik sayfa en düzenli taranır; yinelenenler site yükünü azaltmak için daha seyrek taranır.
5. Arama sonucu genellikle kanonik sayfayı gösterir. Yinelenenlerden biri kullanıcıya açıkça daha uygunsa o gösterilebilir; Google'ın örneği mobil cihazdaki kullanıcıya mobil sayfanın gösterilmesidir.

Google içerik ve kalite değerlendirmesinde de kanonik sayfayı ana kaynak olarak kullandığını yazar.

## Canonical belirtmenin amacı nedir?

Google dört amaç sayar:

- Arama sonuçlarında insanların görmesini istediğiniz URL'yi belirlemek.
- Benzer ya da yinelenen sayfaların sinyallerini, bağlantılar gibi, tek bir tercih edilen URL'de birleştirmek. Aynı içeriğe gelen bağlantılar iki adrese dağılmışsa bu amaç işe yarar.
- Bir içeriğin metriklerini izlemeyi kolaylaştırmak; içerik tek adresle anılırsa sayılar da tek yerde toplanır.
- Yinelenen sayfalara tarama zamanı harcamamak.

Bir sayfanın aramada hiç görünmemesini istiyorsanız konu başkadır: adımlar [noindex etiketi rehberinde](/blog/noindex-etiketi-nasil-eklenir), karar yönü [robots.txt ile noindex karşılaştırmasında](/blog/robots-txt-ile-noindex-farki) var.

## Canonical etiketi nasıl yazılır?

[Google'ın belgesine göre](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls) rel="canonical" bağlantı öğesi, başka bir sayfanın bu sayfanın içeriğini temsil ettiğini belirtmek için kullanılan bir `<link>` öğesidir. Yinelenen sayfaların `<head>` bölümüne, kanonik sayfayı gösterecek şekilde eklenir:

```html
<link rel="canonical" href="https://example.com/dresses/green-dresses" />
```

Yinelenen sayfa ile kanonik sayfa aynı satırı taşır. Örneğin bir sayfanın hem HTTP hem HTTPS adresi açılıyorsa ikisinin head bölümünde de yukarıdaki gibi HTTPS adresini gösteren etiket bulunur. Satırdaki `rel="canonical"` öğenin bir kanonik belirtimi olduğunu, `href` ise kanonik sayfanın adresini söyler. Dört nokta öne çıkıyor:

1. Google, aynı kendine-referanslı rel="canonical" öğesinin kanonik sayfanın kendisine de eklenmesini önerir.
2. Göreli yol yerine mutlak yol, yani tam adres kullanın. Göreli yollar desteklense de Google bunların uzun vadede sorun çıkarabileceğini söyler; örnek olarak test sitesinin yanlışlıkla taranması geçer.
3. Öğe yalnızca HTML'in `<head>` bölümündeyse kabul edilir; bu yüzden en azından head bölümü geçerli HTML olmalıdır.
4. Site içinden bağlantı verirken yinelenen URL yerine kanonik URL'ye bağlanın. Google, tutarlı biçimde kanonik URL'ye bağlanmanın tercihinizi anlamasına yardım ettiğini yazar.

## Canonical, yönlendirme, site haritası ve noindex arasındaki fark nedir?

Google yinelenen ya da çok benzer sayfalar için kanonik URL belirtmenin yöntemlerini etki gücüne göre sıralar. Aşağıdaki tablo, 1 Aralık 2026'da okunan belgeye göre bu yöntemleri ve kaçınılacak olanları gösteriyor:

| Yöntem ya da araç | Google'ın belgesine göre durumu (son üç satır kaçınılacak olanlar) |
|---|---|
| Yönlendirme | Yönlendirmenin hedefinin kanonik olması için güçlü sinyal; yalnız yinelenen sayfa kullanımdan kaldırılırken kullanılmalı |
| rel="canonical" | Belirtilen URL'nin kanonik olması için güçlü sinyal |
| Site haritası | Zayıf sinyal; haritadaki tüm sayfalar kanonik olarak önerilmiş sayılır, hangilerinin yinelenen olduğuna Google içerik benzerliğine göre karar verir |
| robots.txt | Kanonikleştirme için kullanılmamalı; engellenen URL'ler içeriksiz de olsa dizinlenebilir |
| noindex | Tek site içinde kanonik sayfa seçimini önlemek için önerilmez, çünkü sayfayı aramadan tamamen engeller |
| URL kaldırma aracı | Kanonikleştirme için kullanılmamalı; bir URL'nin tüm sürümlerini aramadan gizler |

Google belgesi canonical'ı yinelenen ya da çok benzer sayfalar için tanımlar. İçeriği farklı bir sayfayı başka bir adrese kanonik göstermek, o sayfanın tercih edilen sürüm olarak seçilmemesine yol açabilir; etiketi ortak bir şablona koyarsanız her sayfa aynı adresi gösterir. Bu, tanımdan çıkardığımız bir sonuçtur, Google bunu bu adla yazmıyor.

Google, mevcut yinelenen sayfalardan kurtulmak istendiğinde kalıcı yönlendirme kullanılmasını söyler. Yinelenen adreslerin ikisinin de erişilebilir kalması gerekiyorsa yönlendirme uygun olmaz ve geriye canonical belirtimi kalır; bu, Google'ın yönlendirme için koyduğu koşuldan çıkardığımız bir sonuçtur.

Google yöntemlerin birbirini desteklediğini ve birleştirildiğinde tercih ettiğiniz URL'nin sonuçlarda görünme olasılığının arttığını söyler. Site haritasının nasıl hazırlandığı [site haritası rehberinde](/blog/sitemap-xml-nedir-nasil-hazirlanir) anlatılıyor.

## Canonical eklemeden önce hangi soruları sormalısınız?

- Hangi adres kanonik olacak ve sitenizin içindeki bağlantılar o adrese mi gidiyor?
- Aynı sayfa için farklı yöntemlerle farklı kanonik URL belirtmiyor musunuz? Google bunu yapmamayı söyler.
- Kanonik olarak bir URL parçası (fragment) mı yazdınız? Google buna karşı da uyarır.
- Sitenizde hreflang, dil ya da medya öznitelikli rel="canonical" kullanıyor musunuz? Google bunların kanonikleştirme için kullanılmadığını, alternatif sürümler için hreflang belirtimlerinin kullanılması gerektiğini yazar.

## Canonical etiketine ne zaman ihtiyacınız yoktur?

Google bu yöntemlerin hiçbirini zorunlu tutmaz. Kanonik tercih belirtmezseniz Google, kullanıcılara göstermek için nesnel olarak en iyi sürümün hangisi olduğunu kendisi belirler ve siteniz büyük olasılıkla yine de iyi durumda olur. Sitenizde aynı içeriğe giden birden fazla adres yoksa belirtilecek bir tercih de yoktur.

Sonraki somut adım, sitenizde yinelenen adres olup olmadığını bulmaktır. Protokol sürümlerini, bölge ve cihaz sürümlerini, filtre ve sıralama parametreli adresleri tek tek açıp aynı içeriği gösterip göstermediklerine bakın. Gösteriyorlarsa hangisinin kanonik olacağına karar verip etiketi yukarıdaki noktalarla ekleyin.

## Sıkça Sorulan Sorular

### Yinelenen içerik için Google ceza verir mi?

Google bir sitede bir miktar yinelenen içeriğin normal olduğunu ve Google'ın spam politikalarının ihlali sayılmadığını yazar. Canonical etiketi, hangi adresin sonuçlarda temsil edilmesini tercih ettiğinizi bildirmenin bir yoludur.

### PDF gibi dosyalar için canonical belirtilebilir mi?

Evet. Sunucu yapılandırmasını değiştirebiliyorsanız HTML öğesi yerine rel="canonical" hedefli bir `Link` HTTP yanıt başlığı kullanılabilir. Google bu yöntemi yalnız web arama sonuçları için destekler. Google, HTML öğesi ya da HTTP başlığından birini seçip onunla devam etmeyi önerir; ikisini birden kullanmak desteklense de, örneğin başlıkta bir URL öğede başka bir URL vermek gibi, daha hataya açıktır.

Örneğin bir belgenin .docx sürümünün yanıtına eklenen şu başlık, PDF sürümünü kanonik gösterir; Google başlıkta da mutlak URL kullanılmasını yazar:

```
Link: <https://www.example.com/downloads/white-paper.pdf>; rel="canonical"
```

### HTTP ve HTTPS sürümleri arasında hangisi kanonik seçilir?

Google varsayılan olarak eşdeğer sayfalar arasında HTTPS'yi kanonik tercih eder. Geçersiz SSL sertifikası, HTTPS sayfasının HTTP'ye yönlendirmesi ya da HTTPS sayfasının HTTP sayfasına rel="canonical" vermesi gibi sorunlar ve çelişen sinyaller bu tercihi bozabilir. Garantilemek için HTTP sayfadan HTTPS sayfaya yönlendirme, HTTP sayfadan HTTPS'ye rel="canonical" ya da HSTS kullanılabilir.

### İstemci tarafında JavaScript ile oluşturulan sayfalarda canonical nasıl verilir?

Google en iyi yol olarak kanonik URL'nin HTML kaynak kodunda belirtilmesini ve JavaScript'in canonical bağlantı öğesini değiştirmediğinden emin olunmasını söyler. Kaynak kodda belirtemiyorsanız öğeyi kaynak kodda hiç yazmayın ve yalnızca JavaScript ile ayarlayın; ikisini birlikte kullanmayın.

## Kaynaklar

- [Google Search Central, What is URL canonicalization](https://developers.google.com/search/docs/crawling-indexing/canonicalization) (erişim: 01.12.2026; sayfa son güncelleme 20 Ağustos 2026)
- [Google Search Central, How to specify a canonical URL with rel="canonical" and other methods](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls) (erişim: 01.12.2026; sayfa son güncelleme 10 Temmuz 2026)
