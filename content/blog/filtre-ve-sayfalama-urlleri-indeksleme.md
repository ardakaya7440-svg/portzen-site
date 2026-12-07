---
title: "Filtre ve Sayfalama URL'leri Dizinlenmeli mi? E-Ticaret Karar Rehberi"
seoTitle: "Filtre ve Sayfalama URL'leri Dizinlenmeli mi?"
slug: "filtre-ve-sayfalama-urlleri-indeksleme"
category: "rehber"
description: "E-ticarette filtre, sıralama ve sayfalama adresleri için Google belgelerine göre iki yol: taramayı engellemek ya da dizinlenecekse koşulları sağlamak."
keywords: ["filtre url indeksleme", "e-ticaret filtre sayfaları seo", "sayfalama seo", "faceted navigation nedir", "filtre sayfaları indekslenmeli mi", "sayfalama canonical"]
publishedAt: "2026-12-07"
updatedAt: "2026-12-07"
author: "Arda Kaya"
relatedServices: ["web-tasarim", "seo"]
---

# Filtre ve Sayfalama URL'leri Dizinlenmeli mi? E-Ticaret Karar Rehberi

Filtre adreslerinin dizinlenmesine ihtiyacınız yoksa Google taranmalarını engellemenizi önerir; ihtiyacınız varsa adreslerin belgedeki en iyi uygulamalara uymasını ister. Belge kesin bir "dizinleyin" ya da "dizinlemeyin" hükmü vermez, iki yolu ve koşullarını sıralar. Sayfalama ayrı bir karardır: Google, sayfalama dizisindeki URL'leri ayrı sayfalar olarak ele alır ve her sayfaya kendi kanonik URL'sinin verilmesini ister.

Rehber dört Google Search Central belgesine dayanır: [filtreli gezinti URL'lerinin taranması](https://developers.google.com/search/docs/crawling-indexing/crawling-managing-faceted-navigation) (sayfa tarihi 18 Aralık 2025), [sayfalama ve kademeli yükleme](https://developers.google.com/search/docs/specialty/ecommerce/pagination-and-incremental-page-loading) (10 Aralık 2025), [yinelenen URL'lerin birleştirilmesi](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls) (10 Temmuz 2026) ve [URL yapısı](https://developers.google.com/search/docs/crawling-indexing/url-structure) (21 Ekim 2026). Hepsini 7 Aralık 2026'da okuduk; sayfalar değişebilir.

## Karar vermeden önce hangi soruları yanıtlamalısınız?

Karar, bir filtre adresinin arama sonuçlarında kendi başına bir giriş sayfası olmasını isteyip istemediğinize bağlıdır. Belge bu soruyu sizin yerinize yanıtlamaz. Kararı vermek için şu soruları sitenizde yanıtlayın:

1. Hangi filtre ve sıralama parametreleri var ve her biri sayfadaki öğe kümesini değiştiriyor mu, yoksa yalnızca sırasını mı?
2. Filtreler birbiriyle birleştirilebiliyor mu? Birleştirilebiliyorsa olası adres sayısını kabaca hesaplayın.
3. Filtre adreslerinin hiçbiri arama sonuçlarında ayrı bir sayfa olarak aranmayacaksa taramayı kapatmak mantıklıdır. Bir kısmı ayrı sayfa olarak gerekiyorsa o kısım için ikinci yolun koşulları devreye girer. Bu değerlendirme bizim çıkarımımızdır.
4. Ürün listeniz sayfalara mı bölünüyor, "daha fazla yükle" düğmesiyle mi büyüyor, sonsuz kaydırma mı kullanıyor?

## Filtre ve sıralama adresleri neden sorun çıkarır?

Google belgesine göre filtreli gezinti, ziyaretçilerin öğelerin (ürün, makale, etkinlik) bir sayfada nasıl görüntüleneceğini değiştirmesine izin veren yaygın bir site özelliğidir. Özellik popülerdir ve yararlıdır; ama URL parametrelerine dayanan en yaygın uygulaması sonsuz URL alanları üretebilir ve siteye iki biçimde zarar verir.

İlk zarar aşırı taramadır. Tarayıcılar filtre URL'lerinin yararlı olup olmadığını taramadan belirleyemediği için bunların çoğuna erişir, sonra işe yaramadıklarına karar verir. İkinci zarar yavaşlayan keşif taramasıdır: tarama işe yaramaz adreslere harcanırsa tarayıcıların yeni ve yararlı URL'lere ayıracak zamanı azalır. Belge ayrıca bu URL'lerin taranmasının sitelere genellikle büyük miktarda bilgi işlem kaynağına mal olduğunu yazar.

Sayının nasıl büyüdüğünü belgenin örneği gösterir: `products`, `color` ve `size` parametrelerinden herhangi birini değiştirmek alttaki sayfada farklı bir öğe kümesi gösterir ve bu çok sayıda olası filtre kombinasyonu, dolayısıyla çok sayıda olası URL demektir. URL yapısı belgesi aynı noktayı şöyle koyar: filtreler ekleyici biçimde birleştirilebiliyorsa (örneğin plajda olan ve fitness merkezi bulunan oteller) URL sayısı patlar. Parametre kodlaması, tire ve alt çizgi gibi adres yazımı ayrıntıları [URL yapısı rehberinde](/blog/seo-uyumlu-url-yapisi) var; burada yinelenmiyor.

## Yol 1: Dizinlenmesine ihtiyacınız yoksa taramayı engelleyin

Belgeye göre filtreli gezinti URL'lerinin taranmasını engellemek için robots.txt kullanılabilir. Google çoğu zaman filtrelenmiş öğelerin taranmasına izin vermek için iyi bir neden olmadığını söyler, çünkü bu sunucu kaynaklarını sıfır ya da önemsiz bir yarar için tüketir. Önerisi, yalnızca tekil öğe sayfalarının ve filtresiz tüm ürünleri gösteren özel bir liste sayfasının taranmasına izin vermektir.

Belgenin robots.txt örneği şöyledir:

```
user-agent: Googlebot
disallow: /*?*products=
disallow: /*?*color=
disallow: /*?*size=
allow: /*?products=all$
```

Kuralların kendi sitenizin parametre adlarına göre yazılması gerekir. Örnekteki son satırın, adres `products=all` ile bitiyorsa taramaya izin verdiğini görüyoruz; bunun filtresiz liste sayfasına denk geldiği bizim okumamızdır, belge satırı böyle açıklamaz. Dosyanın söz dizimi için [robots.txt rehberine](/blog/robots-txt-nedir-nasil-yazilir) bakın.

Sayfalama belgesi aynı amaçla ikinci bir araç anar: aynı sonuç listesinin varyasyonlarını dizinlememek için istenmeyen URL'ler noindex robots meta etiketiyle dizinlenmekten engellenebilir ya da robots.txt ile belirli URL kalıplarının taranması caydırılabilir. İki aracın farkını [robots.txt ile noindex karşılaştırması](/blog/robots-txt-ile-noindex-farki) ve [noindex rehberi](/blog/noindex-etiketi-nasil-eklenir) ele alıyor.

Belge, hangi filtre URL'lerinin taranacağına dair tercihi robots.txt'e ek olarak `rel="canonical"` bağlantı öğesi ve `rel="nofollow"` bağlantı niteliğiyle de belirtmenin mümkün olduğunu, ancak bu yöntemlerin uzun vadede genellikle öncekilerden daha az etkili olduğunu yazar. Canonical ile kanonik sürümü belirtmek zamanla kanonik olmayan sürümlerin tarama hacmini azaltabilir. nofollow'un etkili olması için belirli bir URL'ye işaret eden her bağlantıda bulunması gerekir. Canonical'ın yöntemleri, güç sıralaması ve sınırları [canonical etiketi rehberinde](/blog/canonical-etiketi-nedir) ayrıntılı.

Kanonikleştirme belgesinden iki ek uyarı bu yolu sınırlar. Google kanonikleştirme amacıyla robots.txt kullanılmamasını söyler, çünkü robots.txt ile engellenen URL'ler içerikleri olmadan yine de dizinlenebilir. Tek bir site içinde kanonik sayfa seçimini engellemek için noindex de önerilmez, çünkü sayfayı Arama'dan tamamen engeller.

## Yol 2: Dizinlenmesi gerekiyorsa hangi koşullar sağlanmalı?

Belge ikinci yolu şöyle koyar: filtreli gezinti URL'lerinin dizinlenme ihtimali gerekiyorsa URL'lerin belgenin en iyi uygulamalar bölümüne uyması sağlanmalıdır. Belgenin üç en iyi uygulaması şunlardır:

1. Endüstri standardı parametre ayırıcısı "&" kullanılmalıdır. Virgül, noktalı virgül ve köşeli parantez gibi karakterlerin tarayıcılar için ayırıcı olarak algılanması zordur, çünkü çoğu zaman ayırıcı değildir.
2. Filtreler URL yoluna kodlanıyorsa (örneğin /products/fish/green/tiny) filtrelerin mantıksal sırası hep aynı kalmalı ve yinelenen filtre bulunmamalıdır.
3. Bir filtre kombinasyonu sonuç döndürmüyorsa HTTP 404 durum kodu döndürülmelidir. Belgenin örneği: sitenin envanterinde yeşil balık yoksa kullanıcılar da tarayıcılar da doğru durum koduyla "bulunamadı" hatası almalıdır. Aynısı yinelenen filtre içeren, anlamsız filtre kombinasyonu olan ve var olmayan sayfalama URL'leri için de geçerlidir. Sonuçsuz kombinasyonda ortak bir "bulunamadı" sayfasına yönlendirilmemelidir; hata, URL'nin kendi adresi altında 404 koduyla sunulmalıdır. Belge tek sayfalı uygulamalarda bunun mümkün olmayabileceğini ve tek sayfalı uygulama en iyi uygulamalarına başvurulmasını söyler.

Bu yolu seçtiğinizde bedelini de bilmelisiniz: Google'a göre bu URL'lerin taranması sunucuda artan kaynak kullanımı ve sitedeki yeni URL'lerin potansiyel olarak daha yavaş keşfi anlamına gelir.

## Sayfalama için ayrı bir karar gerekir mi?

Evet, çünkü sayfalama filtre kombinasyonu üretmez; aynı listenin ardışık dilimleridir. Google sayfalama dizisindeki sayfaları tanımaya ve buna göre dizinlemeye çalışır. Kurallar şöyle:

1. Her sayfaya benzersiz bir URL verin. Örnek olarak `?page=n` parametresi kullanılabilir; dizideki URL'ler Google tarafından ayrı sayfalar olarak ele alınır.
2. Sayfa numaraları için URL parçası (# sonrası metin) kullanmayın. Google parça tanımlayıcılarını yok sayar ve yalnızca # sonrası metinle ayrılan bir sonraki sayfa URL'sini görürse sayfayı zaten almış sanıp bağlantıyı izlemeyebilir.
3. Her sayfadan bir sonrakine `<a href>` etiketleriyle bağlantı verin. Google dizinlenecek sayfaları bulmak için genellikle a öğelerinin href niteliğindeki URL'leri tarar.
4. Dizinin ilk sayfasını kanonik sayfa olarak kullanmayın; her sayfaya kendi kanonik URL'sini verin.
5. İsterseniz koleksiyondaki tekil sayfalardan koleksiyonun ilk sayfasına bağlantı verin. Belgeye göre bu, koleksiyonun başlangıcını vurgular ve ilk sayfanın diğerlerinden daha iyi bir iniş sayfası olabileceği ipucunu verir.

Belge, kullanıcının sonraki sayfaya geçişinin performansı için preload, preconnect ya da prefetch düşünmeyi de önerir.

Sıralama adresi de buraya girer: Google'ın örneği, aynı sonuç listesini fiyata göre döndüren bir `?order=price` URL'sidir. Belge bunu, aynı listenin bir varyasyonu olarak ele alır; yukarıdaki noindex ya da robots.txt seçeneği bu tür adresler içindir.

"Daha fazla yükle" düğmesi ve sonsuz kaydırma ayrı bir durumdur. Google bunların genellikle JavaScript ile uygulandığını, tarayıcılarının düğmelere "tıklamadığını" ve kullanıcı eylemi gerektiren JavaScript işlevlerini genellikle tetiklemediğini yazar. Bu yüzden bağlantıların taranabilir olmasına ek olarak site haritası dosyası ya da Google Merchant Center akışı kullanılabilir.

## Hangi durumda ne yapılır?

| Durum | Google belgesindeki yol |
|---|---|
| Filtre adreslerinin dizinlenmesine ihtiyaç yok | robots.txt ile taramayı engelle; yalnız tekil öğe sayfaları ve filtresiz liste sayfası taransın |
| Filtre adreslerinin dizinlenmesi gerekiyor | "&" ayırıcısı, sabit filtre sırası, sonuçsuz kombinasyonda 404 |
| Aynı listenin sıralı varyasyonu (`?order=price`) | Dizinlenmesi istenmiyorsa noindex ya da robots.txt |
| Sayfalama dizisi (`?page=n`) | Her sayfaya benzersiz URL ve kendi kanonik URL'si; ilk sayfa kanonik yapılmaz |
| Sonuçsuz filtre kombinasyonu | Kendi URL'si altında 404 durum kodu |
| "Daha fazla yükle" ya da sonsuz kaydırma | Taranabilir bağlantılar; site haritası ya da Merchant Center akışı |

## Karar özeti

Önce sitenizdeki parametreleri listeleyin ve hangilerinin öğe kümesini değiştirdiğini işaretleyin. Hiçbirinin arama sonucunda ayrı sayfa olması gerekmiyorsa Yol 1 ile başlayın ve engeli kurmadan önce etkilenecek URL'leri tek tek gözden geçirin. Bir kısmı gerekiyorsa o kısmı Yol 2'nin üç koşuluna göre sınayın, sayfalama adreslerini ise ayrıca kontrol edin.

## Sıkça Sorulan Sorular

### Sayfalama için rel="next" ve rel="prev" eklemeli miyim?

Google geçmişte sonraki ve önceki sayfa ilişkilerini belirlemek için bu etiketleri kullandı; artık kullanmıyor. Belge diğer arama motorlarının bu bağlantıları hâlâ kullanabileceğini ekler.

### Sayfalama sayfalarında aynı başlık ve açıklama sorun olur mu?

Google normalde sayfalara ayırt edici başlıklar vermenizi önerir, ama belgeye göre sayfalama dizisindeki sayfalar bu öneriye uymak zorunda değildir; dizideki tüm sayfalarda aynı başlık ve açıklamalar kullanılabilir.

### Filtreyi # (URL parçası) ile yaparsam ne olur?

Belgeye göre Google Arama genellikle tarama ve dizinlemede URL parçalarını desteklemez. Filtreleme mekanizmanız URL parçalarına dayanıyorsa taramaya olumlu ya da olumsuz bir etkisi olmaz.

### Kanonik tercih belirtmek zorunlu mu?

Belge kanonik yöntemlerin hiçbirinin zorunlu olmadığını, kanonik tercih belirtmeseniz de sitenizin büyük olasılıkla iyi çalışacağını yazar. Yöntemler birbirine eklenebilir ve birleştirildiğinde daha etkili olur.

## Kaynaklar

- Google Search Central, [Managing crawling of faceted navigation URLs](https://developers.google.com/search/docs/crawling-indexing/crawling-managing-faceted-navigation) (sayfa tarihi 2025-12-18, erişim 2026-12-07)
- Google Search Central, [Pagination, incremental page loading, and their impact on Google Search](https://developers.google.com/search/docs/specialty/ecommerce/pagination-and-incremental-page-loading) (sayfa tarihi 2025-12-10, erişim 2026-12-07)
- Google Search Central, [How to specify a canonical URL with rel="canonical" and other methods](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls) (sayfa tarihi 2026-07-10, erişim 2026-12-07)
- Google Search Central, [URL yapısı](https://developers.google.com/search/docs/crawling-indexing/url-structure) (sayfa tarihi 2026-10-21, erişim 2026-12-07)
