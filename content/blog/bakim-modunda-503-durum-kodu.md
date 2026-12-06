---
title: "Bakım Modunda Aramada Zarar Görmemek: 503 Durum Kodu"
seoTitle: "Bakım Modunda 503 Durum Kodu: Aramada Zarar Görmemek"
slug: "bakim-modunda-503-durum-kodu"
category: "rehber"
description: "Siteyi kısa süre kapatırken aramadaki durumunuzu koruma adımları: önce işlevi sınırlama, kaçınılmazsa 503 ve Retry-After, doğrulama ve yapılmayacaklar."
keywords: ["bakım modu 503", "site bakımdayken google'a nasıl bildirilir", "503 durum kodu seo", "retry-after başlığı", "siteyi geçici kapatma seo"]
publishedAt: "2026-12-07"
updatedAt: "2026-12-07"
author: "Arda Kaya"
relatedServices: ["web-tasarim"]
---

# Bakım Modunda Aramada Zarar Görmemek: 503 Durum Kodu

Siteyi kapatmadan önce şu soruyu yanıtlayın: sayfalar açık kalıp yalnız işlevler (sepet, sipariş, form) kısıtlanabilir mi? Google'ın [siteyi geçici durdurma belgesi](https://developers.google.com/search/docs/crawling-indexing/pause-online-business) durum geçiciyse siteyi açık tutup işlevselliği sınırlamayı önerir ve gerekçesini şöyle verir: bu yaklaşım Arama'daki varlığa olumsuz etkiyi en aza indirir. 503 durum koduyla kapatma ise belgede ancak kaçınılmaz ve çok kısa süreli kapatma için anılır. Belgeyi 1 Aralık 2026'da okuduk; süreler ve ifadeler değişebilir.

## Siteyi gerçekten kapatmanız gerekiyor mu?

Google'ın belgesinde iki ana yol ayrılır; kapatma seçenekleri ikincisinin altındadır:

| Durum | Google'ın belgesindeki yol |
|---|---|
| Satışlar haftalar ya da aylar duracak | Siteyi açık tutun, işlevselliği sınırlayın (önerilen yol) |
| Tüm siteyi devre dışı bırakmak | "Önerilmeyen" yol; yalnız çok kısa süre, en fazla birkaç gün. Belge bu başlık altında iki seçenek sayar: 1-2 gün için acil kapatmada tüm içerik yerine bilgilendirici bir hata sayfası ve 503 durum kodu; daha uzun kapatmada Arama'da bulunabilecek, dizine eklenebilir bir yer tutucu ana sayfa, 200 durum koduyla |

Belge tüm siteyi devre dışı bırakmanın aşırı bir önlem olduğunu, aksi halde düzgün uygulansa bile Arama'da önemli etkileri olacağını yazar. Bir siteyi dizinden tamamen kaldırmak ise toparlanması epey zaman alabilecek önemli bir değişikliktir; toparlanma için sabit bir süre yoktur ve bunu hızlandıracak bir mekanizma da yoktur.

## Adım 1: İşlevselliği sınırlayın

Belge işlevselliği sınırlamak için beş adım sayar. Sırayla yapın:

1. Sepet işlevini devre dışı bırakın. Belge bunun en basit yaklaşım olduğunu ve sitenin Arama'daki görünürlüğünde hiçbir şeyi değiştirmediğini yazar.
2. Tüm sayfalarda bir afiş ya da açılır pencere gösterin. İçinde bilinen ve olağandışı gecikmeleri, kargo sürelerini, gel-al ya da teslimat seçeneklerini belirtin ki kullanıcılar doğru beklentiyle devam etsin. Afiş içeriğinin Arama sonuçlarında snippet olarak çıkmaması için `data-nosnippet` HTML niteliği kullanılır.
3. Yapılandırılmış veriyi güncelleyin. Product, Book gibi bir tür kullanıyorsanız güncel ürün durumunu yansıtacak biçimde ayarlayın ya da etkinlikleri iptal edildi olarak değiştirin; fiziksel mağazanız varsa Local Business verisi güncel çalışma saatlerini göstermelidir.
4. Merchant Center beslemenizi denetleyin.
5. Güncellemeleri Google'a bildirin: az sayıda sayfanın (örneğin ana sayfanın) yeniden taranmasını Search Console'dan, çok sayıda sayfanın (örneğin tüm ürün sayfalarının) yeniden taranmasını site haritalarıyla isteyin. Site haritası hazırlığı için [site haritası rehberine](/blog/sitemap-xml-nedir-nasil-hazirlanir) bakın.

Belge stokta olmayan ürünler için de aynı yaklaşımı gösterir: sayfayı izinli bırakıp "stokta yok" işaretleyin, Kaldırma Aracı'nı kullanmayın. Siteyi yalnızca birkaç haftalığına tümden kapatmak bile Google'ın siteyi dizinlemesi üzerinde olumsuz sonuçlar doğurabilir; Google yine işlevselliği sınırlamayı önerir. Google'a "bakımdayım" diyen özel bir meta etiket ya da Search Console ayarı okuduğumuz belgelerde geçmiyor; belge güncellemeleri bildirmek için yalnız yeniden tarama isteğini ve site haritalarını sayar.

## Adım 2: Kaçınılmazsa 503 ve Retry-After ile kapatın

Google'ın belgesi 1-2 günden uzun kapatmada 503 yerine 200 durumlu yer tutucu ana sayfayı gösterir; tarama hızı belgesi ise hata kodlarıyla tarama hızını düşürmeyi 1-2 günden uzun süre önermediğini yazar. 503 yolu da önerilmeyen kapatma başlığı altındadır. Siteyi 1-2 gün için acilen kapatmanız gerekiyorsa Google'ın belgesi, tüm içerik yerine bilgilendirici bir hata sayfası ve 503 HTTP durum kodu döndürmenizi söyler. [RFC 9110'a](https://datatracker.ietf.org/doc/html/rfc9110) göre 503 (Service Unavailable), sunucunun geçici aşırı yük ya da planlı bakım nedeniyle isteği şu an karşılayamadığını ve bunun bir süre sonra hafifleyeceğinin beklendiğini bildirir.

Sunucu, istemcinin ne kadar bekleyip yeniden deneyeceğini önermek için `Retry-After` başlığı gönderebilir; RFC'de bu bir "MAY" yani isteğe bağlıdır. 503 ile gönderildiğinde başlık hizmetin istemci için ne kadar süre kullanılamaz olacağının beklendiğini belirtir. Değer bir HTTP tarihi ya da saniye cinsinden gecikmedir; saniye değeri negatif olmayan bir tam sayıdır. Google'ın tarama hızı belgesindeki örnek:

```
HTTP/1.1 503 Service Unavailable
Retry-After: 120
```

Buradaki 120, iki dakikalık gecikmedir. Mutlak tarih de verilebilir; aynı belgedeki örnek `Retry-After: Wed, 21 Oct 2026 07:28:00 GMT` biçimindedir. Siteyi durdurma belgesi başlığı en iyi tahmin edilen tarih ya da süreyle kullanmanızı önerir; Googlebot'un bu değere kesin uyacağını belge vaat etmez, bu yüzden değere güvenip 503'ü uzatmayın.

503 sayfasında Google'ın dört önerisi şunlardır:

1. `retry-after` başlığını en iyi tahmin edilen tarih ya da süreyle kullanın.
2. Statik HTML kullanın.
3. Sayfa dışı kaynakları en aza indirin; satır içi CSS ve base64 kodlu görseller kullanın.
4. Kullanıcıya içerikte sonraki adımlar için net yönlendirme verin: daha fazla bilgi bağlantıları, sitenin tekrar ne zaman yayında olacağı ya da bilginin ne zaman güncelleneceği, müşteri hizmetlerine nasıl ulaşılacağı.

Bir sayfa 503 döndürüyorsa Google sistemleri o sitedeki başlıkları, açıklamaları, meta verileri ya da yapılandırılmış verileri yenileyemez. Yani 503 süresince aramadaki başlıklarınız ve açıklamalarınız güncellenemez.

Dikkat edilecek ayrı bir adres var: robots.txt. Belge robots.txt üzerinden taramaya izin vermeye devam etmenizi söyler ve bu dosya için 503 döndürmemenizi ister, çünkü bu tüm taramayı engeller. Dosyanın 5xx verdiğinde Google'ın nasıl davrandığı [robots.txt rehberinde](/blog/robots-txt-nedir-nasil-yazilir) anlatılıyor.

## 503'ü ne kadar süre açık bırakabilirsiniz?

Belgelerdeki süreler iki tanedir: 503 ile acil kapatma için 1-2 gün; tüm siteyi devre dışı bırakmanın kendisi için, 200 durumlu yer tutucu sayfa dahil, en fazla birkaç gün. [Google'ın tarama hızı belgesine](https://developers.google.com/crawling/docs/crawlers-fetchers/reduce-crawl-rate) göre tarama hızını hata kodlarıyla düşürmek 1-2 günden uzun süre önerilmez, çünkü sitenin Google ürünlerindeki görünümünü olumsuz etkileyebilir. Googlebot bu durum kodlarını aynı URL'de birkaç gün gözlemlerse URL Google dizininden düşebilir.

Google'ın [HTTP durum kodu belgesi](https://developers.google.com/crawling/docs/troubleshooting/http-status-codes) de aynı yönü gösterir: 5xx ve 429 sunucu hataları Google tarayıcılarının taramayı geçici olarak yavaşlatmasına yol açar; Arama için zaten dizindeki URL'ler dizinde korunur ama sonunda düşürülür. 5xx ile dönen içerik yok sayılır. Belge 500, 502 ve 503 için tek bir açıklama verir: Google sitenin tarama hızını düşürür, düşüş sunucu hatası dönen tekil URL sayısıyla orantılıdır ve Arama için kalıcı olarak sunucu hatası dönen URL'ler dizinden kaldırılır. 503'e özgü ayrı bir açıklama yoktur. Kaç gün sonra URL'nin düşeceğine dair kesin bir sayı da yok; "birkaç gün" ifadesini bir güvenli eşik gibi okumayın. Google belgeleri 503'ün sıralamaya etkisini anlatmaz, yalnız tarama hızı ve dizin etkisini anlatır.

Kapatmanın 1-2 günü aşacağı belli olursa belgenin diğer yoluna, yani 200 durum koduyla sunulan dizine eklenebilir yer tutucu ana sayfaya geçin.

## Adım 3: 503'ün gerçekten döndüğünü doğrulayın

Google, 503 yanıtının yerelde curl ya da benzer bir araçla doğrulanmasını önerir. Belgedeki komut yalnız yanıt başlığını okur, veri değiştirmez:

```
curl -I -X GET "https://www.example.com/"
```

example.com yerine kendi sitenizin adresini yazın. Google'ın belgesindeki örnek çıktının ilk satırı `HTTP/1.1 503 Service Unavailable` biçimindedir; ilk satırdaki sürüm etiketi sunucunuza göre farklı olabilir, önemli olan 503 durum kodudur. Aynı denetimi robots.txt adresi için de yapın ve orada 503 görmediğinizden emin olun. Bakım bittikten sonra aynı komutla ana sayfanın 200 döndüğünü doğrulayın; Google, sunucu yeniden 2xx dönmeye başlayınca tarama hızını kademeli artırır.

## Hangi adımlardan kaçınmalısınız?

Google'ın belgesi kapatma sırasında şunları yapmamanızı söyler:

- robots.txt dosyasında tüm taramayı yasaklamak. Tüm taramayı yasaklayan geçerli bir robots.txt sitenin içeriğini ve olası URL'lerini Google Arama'dan kaldırabilir.
- Siteyi 403, 404 ya da 410 durum koduyla ya da noindex robots meta etiketi veya `x-robots-tag` başlığıyla engellemek. Bu, sitenin URL'lerini Arama'dan kaldırır. noindex'in ne yaptığı [noindex rehberinde](/blog/noindex-etiketi-nasil-eklenir), robots.txt'ten farkı [karşılaştırma yazısında](/blog/robots-txt-ile-noindex-farki) anlatılıyor.
- Kapatma için Search Console'daki geçici site kaldırma aracını kullanmak.

Bakım mesajını 200 durum koduyla sunmak da kendi sorununu getirebilir: Google, 2xx ile alınan içerik bir hata ya da boş sayfa öneriyorsa Search Console'un soft 404 hatası göstereceğini yazar. Belgenin uzun kapatma için gösterdiği 200 durumlu yer tutucu bu yüzden boş bir hata sayfası değil, Arama'da bulunabilecek, dizine eklenebilir bir ana sayfa olarak tarif edilir. 4xx dönen URL'ler ise dizine eklenmez ve zaten dizinde olanlar dizinden kaldırılır.

Tüm sitenin kapatılmasının yan etkilerini belge şöyle sayar: müşteriler işletmenin durumunu öğrenemez; Bilgi Panelleri telefon numarası ve logo gibi bilgileri kaybedebilir; Search Console doğrulaması başarısız olur ve Arama'daki işletme bilgisine erişim kaybedilir; Search Console toplu raporları sayfalar dizinden düştükçe veri kaybeder. Yeniden dizine eklenme gerekirse toparlanma çok daha zordur ve ne kadar süreceği ile sitenin sonrasında aramada benzer görünüp görünmeyeceği belirsizdir.

## Bu yöntem sizin durumunuza uygun mu?

Okuduğumuz kaynaklar Google belgeleri ve RFC 9110'dur; Bing, Yandex ve diğer arama motorlarının 503 davranışı okuduğumuz kaynaklarda yok. WordPress bakım eklentileri, nginx ya da Apache ile 503 döndürme adımları da bu kaynaklarda geçmiyor; bu yüzden yapılandırma örneği vermedik. Sunucunuzda ya da eklentinizde bunu nasıl ayarlayacağınız kendi belgesinde yazar. Ayar sonrasında yukarıdaki curl denetimi sonucu görmenin en güvenilir yoludur.

Bakım bittiğinde ana sayfanın yeniden taranmasını Search Console'dan isteyin, çok sayfa için site haritasını kullanın ve başlıkların, açıklamaların güncel olduğunu kontrol edin. Sitenin sürekli sunucu hatası dönmesini kimin fark edeceğini de baştan belirleyin; bu kalemin bakım teklifinde nasıl yer alması gerektiği [bakım kapsamı yazısında](/blog/web-sitesi-bakim-hizmeti-kapsami) var.

## Sıkça Sorulan Sorular

### Bakım için Search Console'un geçici kaldırma aracını kullanabilir miyim?

Google bunu önermez; belge kapatma için geçici site kaldırma aracının kullanılmamasını ister. Stokta olmayan ürünler için de Kaldırma Aracı yerine sayfayı izinli bırakıp "stokta yok" işaretlemek doğrudur.

### Belirli bir bölgeden gelen erişimi engellesem ne olur?

Google genel olarak ABD'den tarar; ABD engellenirse Google Search siteye hiç erişemez. Google bir bölgenin siteye geçici erişimini tümden engellemeyi önermez, o bölge için işlevselliği sınırlamayı önerir.

### Sunucum aşırı yüklendiği için yalnız tarama hızını düşürmek istersem?

Google'ın tarama hızı belgesine göre acil durumda tarama hızını kısa süre (birkaç saat ya da 1-2 gün) düşürmek için tarama isteklerine 200 yerine 500, 503 ya da 429 döndürülür. Google bu kodları yoğun görürse tarama hızını tüm ana makine adı (hostname) genelinde, hem hata dönen hem içerik dönen URL'ler için düşürür; hata sayısı azalınca hızı otomatik yeniden artırır. Belge bunu uzun süre önermez: yeni sayfalar daha az keşfedilir, mevcut sayfalar daha seyrek yenilenir (fiyat ve stok bilgisi Arama'ya geç yansıyabilir), kaldırılan sayfalar dizinde daha uzun kalabilir.

## Kaynaklar

Erişim tarihi: 1 Aralık 2026.

- [Google Search Central, Temporarily pause or disable a website](https://developers.google.com/search/docs/crawling-indexing/pause-online-business) (sayfa son güncelleme 10 Aralık 2025)
- [Google Crawling infrastructure, Reduce the Google crawl rate](https://developers.google.com/crawling/docs/crawlers-fetchers/reduce-crawl-rate) (sayfa son güncelleme 6 Ekim 2026)
- [Google Crawling infrastructure, How HTTP status codes affect Google's crawlers](https://developers.google.com/crawling/docs/troubleshooting/http-status-codes) (sayfa son güncelleme 4 Şubat 2026)
- [IETF, RFC 9110 HTTP Semantics](https://datatracker.ietf.org/doc/html/rfc9110) (Haziran 2022)
