---
title: "bfcache Nedir? Geri Tuşunda Sayfanın Anında Açılması"
seoTitle: "bfcache Nedir? Geri Tuşunda Sayfa Neden Anında Açılır"
slug: "bfcache-nedir"
category: "web-tasarim"
description: "bfcache, geri ve ileri gezinmede sayfayı bellekten anında açan tarayıcı özelliğidir. Nasıl çalıştığı, sayfanızı neyin engellediği ve nasıl sınanacağı."
keywords: ["bfcache nedir", "geri ileri önbellek", "back forward cache", "bfcache nasıl çalışır", "unload olayı bfcache", "pageshow persisted"]
publishedAt: "2026-12-07"
updatedAt: "2026-12-07"
author: "Arda Kaya"
relatedServices: ["web-tasarim"]
---

# bfcache Nedir? Geri Tuşunda Sayfanın Anında Açılması

bfcache (geri/ileri önbellek), kullanıcı bir sayfadan ayrılırken sayfayı yok etmek yerine bellekte tutan ve geri ya da ileri tuşuna basıldığında oradan çıkaran tarayıcı özelliğidir. web.dev bunu anlık geri ve ileri gezinmeyi sağlayan bir tarayıcı optimizasyonu diye tanımlar; MDN de aynı özelliği modern tarayıcılardaki, önceden ziyaret edilmiş sayfalar arasında anlık gezinme sağlayan performans özelliği olarak anlatır. Ziyaretçi geri tuşuna bastığında sayfanız anında açılmıyorsa, olası nedenlerden biri sayfanın bu önbelleğe girmesini engelleyen bir kod ya da başlıktır.

web.dev'in "Back/forward cache" sayfası 16 Ekim 2026'da güncellenmiş, MDN sözlük sayfası ise 11 Temmuz 2025'te değiştirilmiş; ikisini de 1 Aralık 2026'da okuduk. Tarayıcı davranışı ve sürüm notları değişebilir.

## bfcache nasıl çalışır?

bfcache'te sayfa, kullanıcı ayrıldığında yok edilmez; yıkımı ertelenir ve JavaScript yürütmesi duraklatılır. Kullanıcı kısa süre sonra geri dönerse sayfa yeniden görünür yapılır ve yürütme kaldığı yerden sürer. web.dev bunun kullanıcı için neredeyse anlık bir sayfa geçişi olduğunu yazar. Akış şöyledir:

1. Kullanıcı sayfadan başka bir adrese gider.
2. Tarayıcı sayfayı yok etmez, yıkımı erteler ve JavaScript yürütmesini duraklatır.
3. Bekleyen zamanlayıcılar ve çözülmemiş promise'lar da duraklatılır; web.dev, JavaScript görev kuyruklarındaki neredeyse tüm bekleyen görevlerin durdurulduğunu söyler.
4. Kullanıcı geri dönerse sayfa yeniden görünür yapılır ve yürütme sürdürülür.

bfcache etkinse önceki sayfa bellekten yüklendiği için ağa hiç gidilmez. Etkin değilse önceki sayfa için yeni bir istek başlar ve tarayıcı kaynakları yeniden indirmek, ayrıştırmak ve çalıştırmak zorunda kalabilir. web.dev bunun veri kullanımını da azalttığını ekler, çünkü kaynaklar yeniden indirilmez.

## bfcache ile HTTP önbelleği aynı şey mi?

Hayır. HTTP önbelleği yalnız daha önce yapılmış isteklerin yanıtlarını tutar; bfcache ise JavaScript yığını (heap) dahil tüm sayfanın bellekteki anlık görüntüsüdür.

| | HTTP önbelleği | bfcache |
|---|---|---|
| Neyi saklar | Daha önce yapılmış isteklerin yanıtlarını | JavaScript yığını dahil tüm sayfanın bellek anlık görüntüsünü |
| Geri dönüşte | Yanıtlar önbellekten gelebilir; tarayıcı yine de sayfayı ayrıştırıp çalıştırmak zorunda kalabilir | Sayfa bellekten geri yüklenir, yürütme kaldığı yerden sürer |

Bu fark, web.dev'in şu tespitini açıklar: bfcache geri yüklemeleri, en iyi optimize edilmiş bfcache dışı gezintilerden bile her zaman daha hızlıdır. `Cache-Control` başlıklarının kendisi ayrı bir konudur ve [Cache-Control başlığı yazısında](/blog/cache-control-basliklari) anlatılıyor.

## Hangi tarayıcılar bfcache kullanır ve ne kadar sık devreye girer?

web.dev'e göre tüm büyük tarayıcılar bir bfcache içerir: Chrome 96 sürümünden beri, ayrıca Firefox ve Safari. Aynı sayfa Chrome kullanım verisine göre masaüstündeki gezinmelerin 10'da 1'inin, mobildeki gezinmelerin 5'te 1'inin geri ya da ileri gezinme olduğunu yazar. Bu veri Chrome'a özgüdür ve diğer tarayıcılara genellenmemelidir.

Her geri tuşunda bfcache çalışacak diye bir beklenti de yanlıştır. web.dev, site sahiplerinin tüm geri/ileri gezinmelerde yüzde yüz isabet beklememesi gerektiğini söyler: tarayıcıyı kapatıp açmak, sekmeyi çoğaltmak ya da kapatıp yeniden açmak gibi sahibin denetimi dışındaki durumlarda bfcache kullanılmaz. Önbellek, bellek tasarrufu için bir süre sonra da atılır.

## Sayfam neden bfcache'e girmiyor?

Sayfanın girmesini engelleyen durumlar vardır; web.dev bunları ayrı ayrı sayar. bfcache tarayıcının kendi optimizasyonu olduğundan, bu belgeye göre site sahibine düşen iş, bu engelleri sayfadan çıkarmaktır; bu cümle belgenin değil bizim çıkarımımızdır.

### unload olayı

Tüm tarayıcılarda bfcache için en önemli optimizasyon, unload olayını hiç kullanmamaktır. MDN de unload işleyicisinin bfcache ile uyumsuz kod özelliklerinden biri olduğunu, sayfada bulunmasının bfcache kullanımını engellediğini yazar. web.dev yerine `pagehide` kullanmayı önerir: pagehide, unload'ın tetiklendiği her durumda tetiklenir ve sayfa bfcache'e konduğunda da tetiklenir.

Tarayıcılar bu konuda aynı davranmaz ve belge bunu tarihli olarak anlatır: Chrome unload olayını kullanımdan kaldırdı (iOS hariç; orada tüm tarayıcılar WebKit kullanır). Masaüstünde Firefox, geçmişte Chrome de, unload dinleyicisi ekleyen sayfaları bfcache için uygunsuz sayar. Safari bazı unload dinleyicili sayfaları önbelleğe almaya çalışır ama gezinirken unload'u çalıştırmaz. Belgenin özeti: unload dinleyicisi eklemek siteyi Firefox'ta yavaşlatır, Chrome ve Safari'de kod çoğu zaman çalışmaz.

Unload dinleyicisini üçüncü taraf bir kütüphane de ekleyebilir. Lighthouse'un `no-unload-listeners` denetimi, sayfadaki JavaScript'in (üçüncü taraf kütüphaneler dahil) unload dinleyicisi eklediğini uyarır. unload kullanmayan siteler için ek bir önlem de vardır: Permissions Policy ile bu işleyicilerin eklenmesi engellenebilir. web.dev'deki başlık örneği şudur:

```
Permissions-Policy: unload=()
```

Belge, bu başlığın yalnız unload olay işleyicisi kullanmayan siteler için olduğunu ve yalnız Chromium tabanlı tarayıcılarda desteklendiğini yazar. Sitenizde unload işleyicisi kullanan bir kod varsa bu başlık onu da engelleyeceğinden, başlığı canlıya almadan önce bir deneme ortamında sınamanızı öneririz.

### Cache-Control: no-store

Sayfa kaynağının kendisine (alt kaynaklara değil) `Cache-Control: no-store` konduğunda tarayıcılar tarihsel olarak sayfayı bfcache'e koymamayı seçmiştir; bu yüzden no-store kullanan sayfalar bfcache'e uygun olmayabilir. web.dev, Chrome için bu davranışı gizliliği koruyan bir biçimde değiştirmek üzere çalışma sürdüğünü de yazar. Aynı belge no-store'un yalnız her türlü önbelleklemenin asla uygun olmadığı, hassas bilgi içeren sayfalara konması gerektiğini söyler. Giriş yapılmış hesap ya da ödeme sayfalarındaki no-store'u yalnızca geri tuşu hızlansın diye kaldırmayın; önce sayfanın hassas bilgi içerip içermediğine bakın.

Her zaman güncel içerik sunması gereken ve hassas bilgi içermeyen sayfalarda ise `Cache-Control: no-cache` ya da `max-age=0` kullanılır; web.dev bunların sayfanın bfcache uygunluğunu etkilemediğini yazar. Ancak sayfa bfcache'ten geri yüklenirken bellekten gelir, HTTP önbelleğinden gelmez; bu yönergeler dikkate alınmaz ve yeniden doğrulama olmaz.

### window.opener, açık bağlantılar ve iframe'ler

Boş olmayan bir `window.opener` referansı olan sayfa bfcache'e güvenle konamaz. web.dev mümkün olduğunca `rel="noopener"` kullanılmasını söyler (modern tarayıcılarda varsayılandır). Pencere açıp `window.postMessage()` ya da doğrudan referansla denetleyen sitelerde ne açılan pencere ne açan sayfa bfcache'e uygun olur.

Bazı tarayıcılar şu sayfaları bfcache'e koymaya çalışmaz: açık IndexedDB bağlantısı olan, devam eden `fetch()` ya da XMLHttpRequest'i olan, açık WebSocket ya da WebRTC bağlantısı olan sayfalar. Belge, Chrome'un (149 itibarıyla) ve Safari'nin açık WebSocket'te engellemediğini, diğer tarayıcıların engellediğini yazar. web.dev, bağlantıların `pagehide` ya da `freeze` sırasında kapatılmasını, `pageshow` ya da `resume` olayında yeniden açılmasını önerir. Bir IndexedDB işlemi ortasındaki sayfa da önbelleğe alınmayabilir.

Gömülü iframe'ler ayrı olarak bfcache'e uygun değildir; ana çerçeve geri yüklendiğinde iframe'ler sayfa bfcache'e girdiği andaki halleriyle geri gelir. Gömülü bir iframe'in engelleyen bir API kullanması ana çerçevenin bfcache kullanımını da engelleyebilir.

## Sayfam bfcache'e uygun mu, nasıl sınarım?

Chrome DevTools'ta sınama dört adımdır:

1. Chrome'da sayfaya gidin.
2. DevTools'ta Application bölümünden Back-forward Cache'e gidin.
3. Run Test düğmesine tıklayın.
4. Panel başarılıysa "Restored from back-forward cache" bildirir; başarısızsa nedeni gösterir ve geliştiricinin düzeltebileceği nedenleri "Actionable" diye işaretler.

Lighthouse 10.0 ile eklenen bir bfcache denetimi de vardır. Sahadaki durumu görmek için web.dev'in andığı iki Chrome aracı var: sayfaların neden bfcache kullanmadığını gösteren NotRestoredReasons API'si ve CrUX'a eklenen gezinme türleri; bu ikincisi, kendiniz ölçmeseniz bile bfcache gezinmelerinin sayısını görmeyi mümkün kılar. Bu araçlar Chrome ekibinin eklemeleridir, diğer tarayıcılar için geçerli sayılmaz.

## Geri yüklenen sayfada neyi güncellemeniz gerekir?

bfcache'ten dönen sayfa, ayrıldığınız andaki halinde döner ve bunun iki sonucu vardır. İlki sayfanın bellekten geldiğini anlayıp ona göre davranmaktır: `pageshow` olayı sayfa ilk yüklenirken `load` olayından hemen sonra ve sayfa bfcache'ten her geri yüklendiğinde tetiklenir. Olayın `persisted` özelliği sayfa bfcache'ten geri yüklendiyse true, aksi halde false'tur. web.dev'in kullandığı desen şöyledir:

```
window.addEventListener('pageshow', (event) => {
  if (event.persisted) {
    // Do any checks and updates to the page
  }
});
```

`pagehide` olayında `persisted` false ise sayfanın bfcache'e girmeyeceğinden emin olabilirsiniz. true olması ise sayfanın önbelleğe alınacağını garanti etmez; yalnızca tarayıcının önbelleğe almayı amaçladığını gösterir.

Neyi güncelleyeceğiniz sitenize bağlıdır. web.dev kullanıcı durumunu, özellikle hassas bilgiyi tutan sitelerde verinin geri yüklemeden sonra güncellenmesi ya da temizlenmesi gerektiğini yazar. Belgenin iki örneği: ödeme sayfasından sepeti güncelleyip geri gidildiğinde eski bilginin görünmesi ve ortak bir bilgisayarda çıkış yapıldıktan sonra sonraki kullanıcının geri tuşuna basması; bu ikincisinde kullanıcının silindiğini sandığı özel veri açığa çıkabilir. Belge çerezin yokluğunda `location.reload()` ile sayfayı yeniden yükleyen bir örnek de verir; yeniden yükleme geçmişi korur, ancak bazı durumlarda yönlendirme daha uygun olabilir.

Reklam yenilemek için de aynı yaklaşım geçerlidir. web.dev, reklamları her geri/ileri gezinmede yenilemek için `Cache-Control: no-store` ile sayfayı bfcache'e uygunsuz yapmanın kötü bir yaklaşım olduğunu, kullanıcıların performansına zarar verdiğini yazar. Sayfa uygun bırakılıp yalnız reklamlar yenilenebilir; Google Publisher Tag gibi bazı kütüphaneler bunu otomatik yapar, yapmıyorsa `pageshow` ile geri yükleme algılanıp yenileme tetiklenebilir.

## bfcache tek sayfa uygulamalarında ve ölçümlerde ne değiştirir?

Tek sayfa uygulamalarında (SPA) bfcache, tarayıcı yönetimli gezinmelerle çalıştığı için uygulama içindeki "soft navigation"larda çalışmaz. Ancak bir SPA'ya geri dönerken uygulamanın baştan tam yeniden başlatılması yerine yine yardımcı olabilir.

Ölçüm tarafında web.dev iki sonuç sayar. Birincisi analitik: Chrome bfcache'i daha çok kullanıcıda etkinleştirdikçe raporlanan toplam sayfa görüntülemesinde azalma görebilirsiniz, çünkü birçok popüler analitik kütüphane bfcache geri yüklemelerini yeni sayfa görüntülemesi saymaz; saymak için `pageshow` dinleyicisi ve `persisted` kontrolü gerekir. İkincisi performans: bfcache etkinleştikçe saha ölçümlerinde toplanan sayfa yükleme sayısı azalır. Yerine geçen yüklemeler büyük olasılıkla veri kümesindeki en hızlı yüklemelerdir, yani dağılım daha yavaşa çarpılır; kullanıcının yaşadığı performans iyileşmiş olsa bile. Belge, yükleme metriklerini gezinme türüyle (navigate, reload, back_forward, prerender) etiketlemeyi önerir.

bfcache'in sıralamaya ya da Core Web Vitals puanına etkisi web.dev'in bu sayfasında yer almaz; hız ve veri kullanımı kazançlarından söz eder. Sayfa deneyiminin sıralamadaki yeri için [sayfa deneyimi yazısına](/blog/sayfa-deneyimi-siralama-faktoru-mu) bakın.

## Hangi durumda bu kavrama ihtiyacınız yoktur?

Sayfalarınızın çoğu hassas bilgi nedeniyle `no-store` taşıyorsa, bu başlığı bfcache uğruna değiştirmek doğru gerekçe olmaz; web.dev no-store'un bu sayfalar için olduğunu söyler. Önce DevTools'ta ziyaretçilerin en çok geri döndüğü sayfayı sınayın: engel "Actionable" olarak işaretliyse düzeltin, değilse bırakın. Service worker ile yapılan önbellekleme bfcache'ten ayrı bir katmandır; oradan devam etmek isterseniz [PWA yazısına](/blog/pwa-nedir) bakın.

## Sıkça Sorulan Sorular

### bfcache'i sunucudan açabilir miyim?

web.dev bfcache'i bir tarayıcı optimizasyonu olarak anlatır ve okuduğumuz belgelerde bfcache'i açıp kapatan bir sunucu ayarı geçmez. Sayfanın uygun olup olmadığını Chrome DevTools'taki Back-forward Cache testi ya da Lighthouse'un bfcache denetimi gösterir.

### bfcache sayfayı bellekte ne kadar tutar?

web.dev önbelleğin bellek tasarrufu için bir süre sonra atıldığını yazar. Sayfada saniye ya da dakika olarak bir süre ya da kaç sayfanın saklandığına dair bir sayı yok; bu yüzden belirli bir süreye güvenmeyin.

### beforeunload da sayfamı bfcache'ten çıkarır mı?

web.dev'e göre beforeunload modern tarayıcıların bfcache'inde sayfayı uygunsuz yapmaz; eskiden yapıyordu. Yine de güvenilir olmadığı için kesinlikle gerekmedikçe kullanılmamalıdır. Kaydedilmemiş değişiklik uyarısı gibi meşru bir kullanım için dinleyiciyi yalnız kullanıcının kaydedilmemiş değişikliği olduğunda ekleyin ve kaydedilir kaydedilmez kaldırın.

### Freeze ve resume olayları bfcache isabetini ölçmeye yeter mi?

Hayır. Bu Page Lifecycle olayları sayfalar bfcache'e girip çıktığında tetiklenir, ama arka plan sekmesi dondurulması gibi başka durumlarda da tetiklenir ve yalnız Chromium tabanlı tarayıcılarda desteklenir. web.dev, bfcache isabet oranını ölçmek istiyorsanız `pageshow` olayının gerektiğini yazar.

## Kaynaklar

Erişim tarihi: 1 Aralık 2026.

- [web.dev, Back/forward cache](https://web.dev/articles/bfcache) (yayın 25 Mayıs 2023, son güncelleme 16 Ekim 2026)
- [MDN Web Docs, bfcache (sözlük)](https://developer.mozilla.org/en-US/docs/Glossary/bfcache) (son değişiklik 11 Temmuz 2025)
