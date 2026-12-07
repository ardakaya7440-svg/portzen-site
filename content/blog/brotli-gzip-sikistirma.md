---
title: "Brotli ve Gzip Sıkıştırma: Sunucuda Nasıl Etkinleştirilir?"
seoTitle: "Brotli ve Gzip Sıkıştırma Nasıl Etkinleştirilir?"
slug: "brotli-gzip-sikistirma"
category: "altyapi"
description: "Metin dosyalarınızı sıkıştırıp aktarım boyutunu düşürmek için gzip ve Brotli nasıl açılır? nginx ve Apache yönergeleri, seviye seçimi ve doğrulama adımları."
keywords: ["brotli ve gzip sıkıştırma nasıl açılır", "gzip sıkıştırma nginx", "apache mod_deflate mod_brotli", "content-encoding başlığı", "metin sıkıştırma"]
publishedAt: "2026-12-07"
updatedAt: "2026-12-07"
author: "Arda Kaya"
relatedServices: ["web-tasarim"]
---

# Brotli ve Gzip Sıkıştırma: Sunucuda Nasıl Etkinleştirilir?

İlk adım değişiklik yapmak değil, sayfanızın şu an sıkıştırılıp sıkıştırılmadığına bakmaktır. Chrome DevTools'u açın, Ağ (Network) panelinde bir sayfa yükleyin ve panelin en altındaki iki sayıya bakın. web.dev'e göre aktarım boyutu sıkıştırmanın etkisini, kaynak boyutu ise sayfa kaynaklarının açıldıktan sonraki büyüklüğünü gösterir. İki sayıyı karşılaştırmak ilk ipucunu verir; kesin yanıtı Adım 1'deki yanıt başlıkları verir. Aşağıdaki adımlar bunu sunucu tarafında düzeltmeyi, ardından sonucu doğrulamayı anlatıyor.

Kaynaklar web.dev'in [metin tabanlı varlıkları optimize etme](https://web.dev/articles/reduce-network-payloads-using-text-compression) rehberi ("Last updated 2023-12-11 UTC"), MDN'in [Content-Encoding sayfası](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Content-Encoding) ("This page was last modified on Jul 4, 2025"), RFC 9110 ve nginx ile Apache'nin modül belgeleridir. Erişim tarihi 7 Aralık 2026'dır.

## Başlamadan önce: ne gerekir?

Sıkıştırma, bilgiyi daha az bit kullanarak kodlama işlemidir. web.dev'e göre gzip ve Brotli, CSS, JavaScript ve HTML gibi metin tabanlı varlıklarda en iyi sonucu veren yaygın algoritmalardır. Sıkıştırılmış kaynağı sunmak sunucu ayarına bağlı olduğundan şunlara ihtiyacınız var:

1. Sunucu yapılandırmasını değiştirme yetkisi. web.dev, sıkıştırmanın etkinleşmesi için sunucunun yapılandırılması gerektiğini söyler ve web sunucusu yazılımının metin tabanlı kaynakları sıkıştıran modülleri çoğu zaman varsayılan olarak açtığını da ekler. Yazılıma göre değişir: nginx'te gzip yönergesinin varsayılanı off'tur (Adım 4).
2. Yönetilen barındırma kullanıyorsanız, web.dev'e göre sıkıştırılmış kaynağın istek geldiğinde doğru sunulmasını sağlamak barındırma sağlayıcısının sorumluluğudur. Bu durumda sağlayıcıya sormak yapılandırma dosyası düzenlemekten önce gelir.
3. Bir CDN kullanıyorsanız, web.dev'e göre CDN'ler genellikle uygun kaynakları otomatik sıkıştırır ve dinamik ile statik sıkıştırmayı sizin yerinize yönetebilir.

Kazanç ne kadar? web.dev, her iki algoritmanın da metin tabanlı içerikte büyük dosyalarda sıklıkla %70-90'a varan sıkıştırma oranları verdiğini yazar. Sayfanın tablosundan iki örnek (her dosyada hem Brotli hem gzip en yüksek düzeyde uygulanmıştır):

| Dosya | Özgün boyut | Brotli | gzip |
|---|---|---|---|
| angular-1.8.3.js | 1.346 KiB | 256 KiB (%81) | 329 KiB (%76) |
| jquery-3.7.1.min.js | 85 KiB | 27 KiB (%68) | 30 KiB (%65) |

Sayfa tasarrufların dosyaya ve algoritmaya bağlı olarak %65 ile %86 arasında değiştiğini söyler.

## Açmadan önce: TLS uyarısı

Siteniz HTTPS ile sunuluyorsa sıkıştırmayı açmadan önce bu bölümü okuyun. Üç resmî belge aynı konuya işaret ediyor. nginx belgesi, SSL/TLS protokolü kullanılırken sıkıştırılmış yanıtların BREACH saldırılarına maruz kalabileceğini yazar. Apache mod_deflate belgesi, bir TLS bağlantısı deflate ile sıkıştırılmış veri taşıdığında bazı web uygulamalarının bilgi ifşası saldırısına açık olduğunu belirtir. Apache mod_brotli belgesi ise aynı uyarıyı "deflate" demeden, sıkıştırılmış veri için yazar ve okuru "BREACH" saldırı ailesinin ayrıntılarını incelemeye yönlendirir. Yani uyarı Brotli için de geçerlidir; Brotli'ye geçmek onu ortadan kaldırmaz.

Bu belgeler hangi uygulamaların etkilendiğini ya da nasıl korunulacağını bu sayfalarda anlatmaz ve BREACH'in teknik ayrıntısı bu yazının kaynakları arasında değildir; o yüzden bu yazı, hangi yanıtlarda riskin önemli olduğu konusunda hüküm vermez. HTTPS sitenizde sıkıştırmayı açmadan önce üç belgedeki uyarıyı ve yönlendirdikleri kaynakları okuyun.

## Adım 1: Mevcut durumu ölçün ve başlıkları okuyun

Tarayıcı, desteklediği sıkıştırmaları Accept-Encoding istek başlığıyla bildirir. web.dev'e göre modern tarayıcıların tümü gzip ve Brotli'yi destekler. Sunucu kullandığı şemayı Content-Encoding yanıt başlığıyla belirtir. MDN'e göre sunucunun istemcinin istediği yöntemleri kullanıp kullanmayacağı sunucu yapılandırmasına ve yeteneklerine bağlıdır.

```
Accept-Encoding: gzip, deflate
```

DevTools'ta bir CSS ya da JavaScript isteğine tıklayıp yanıt başlıklarına bakın. Aradığınız şey şu biçimde bir satırdır:

```
Content-Encoding: gzip
```

ya da Brotli için:

```
Content-Encoding: br
```

Satır yoksa dosya sıkıştırılmadan gidiyor demektir. Content-Length gibi diğer üst veriler, Content-Encoding varken aksi açıkça belirtilmedikçe özgün kaynağı değil kodlanmış veriyi ifade eder; boyutları okurken bunu unutmayın. Content-Encoding, HTTP iletilerinin ağ üzerinde düğüm düğüm (hop-by-hop) nasıl taşındığını yöneten Transfer-Encoding'den farklıdır.

## Adım 2: Hangi dosyaların sıkıştırılacağına karar verin

Sıkıştırılacaklar metin tabanlı dosyalardır: HTML, CSS, JavaScript. web.dev ayrıca küçültülmüş ve sıkıştırılmış HTML'in alt kaynakların keşfedilebilirliğini ve yüklenmesini iyileştirebileceğini, LCP adayı olan SVG görsellerin kaynak yükleme süresinin metin tabanlı sıkıştırmayla azaltılabileceğini yazar. web.dev'e göre küçültme (minification) tam anlamıyla bir sıkıştırma algoritması değildir; kaynak koddaki gereksiz ve yinelenen karakterleri kaldırır.

Sıkıştırılmayacaklar zaten sıkıştırılmış dosyalardır. MDN, .zip ya da .jpeg gibi sıkıştırılmış medya türlerini yeniden sıkıştırmanın genellikle uygun olmadığını, çünkü dosya boyutunu artırabileceğini söyler. web.dev de çoğu görsel biçimi gibi başka algoritmalarla sıkıştırılmış varlıklarda çok az iyileşme sağlandığını ya da hiç sağlanmadığını belirtir.

Çok küçük dosyalar da ayrı bir durumdur. web.dev'e göre sıkıştırılmamış varlık çok küçükse ve algoritmanın ek yükü kazancı aşıyorsa boyut artabilir; bu yüzden bazı sunucular en küçük dosya boyutu eşiği belirlemeye izin verir ve bu eşik genellikle dört ya da beş kilobayttan azdır.

## Adım 3: Algoritmayı ve seviyeyi seçin

web.dev gzip ve Brotli arasında seçim yapılabiliyorsa açık konuşur: "Wherever possible, prefer Brotli over gzip." Bu yazıdaki nginx adımları yalnız gzip içindir. İkisinin de sıkıştırma seviyesi ayarlanabilir: gzip için 1 ile 9 arası (9 en iyisi), Brotli için 0 ile 11 arası (11 en iyisi). Daha yüksek ayarlar daha fazla zaman gerektirir; bu yüzden seviye seçimi, kaynağı ne zaman sıkıştırdığınıza bağlıdır:

| Yöntem | Ne zaman sıkıştırılır | web.dev'in önerisi |
|---|---|---|
| Dinamik | İstek anında | Aralığın ortasındaki ayarlar sıkıştırma oranı ile hız arasında en iyi dengeyi sunma eğilimindedir |
| Statik | Yanıt önceden sıkıştırılır | Her algoritma için mevcut en agresif ayarlar kullanılabilir |

Sunucu belgelerindeki değerler şöyledir. nginx'in gzip_comp_level varsayılanı 1'dir ve kabul edilen değerler 1 ile 9 arasındadır. Apache'nin BrotliCompressionQuality yönergesi 0 ile 11 arasında bir değer alır; belge varsayılan değer olan 5'in dinamik içerik için makul bir denge olduğunu yazar. Apache'nin DeflateCompressionLevel yönergesi 1 ile 9 arasındadır ve değer yükseldikçe sıkıştırma artar, ama daha fazla işlemci zamanı gerekir.

## Adım 4: nginx'te gzip'i açın

nginx belgesine göre gzip yönergesinin varsayılanı off'tur ve yönerge yanıtların gzip ile sıkıştırılmasını açıp kapatır. Belge sıkıştırmanın çoğunlukla iletilen verinin boyutunu yarıya ya da daha fazlasına indirmeye yardımcı olduğunu söyler. Modülün belgedeki örnek yapılandırması şöyledir:

```
gzip      on;
gzip_min_length 1000;
gzip_proxied  expired no-cache no-store private auth;
gzip_types   text/plain application/xml;
```

Satırların anlamı:

- `gzip_min_length` sıkıştırılacak yanıtın en küçük uzunluğunu belirler (varsayılan 20). Uzunluk yalnızca "Content-Length" yanıt başlığı alanından belirlenir.
- `gzip_types`, "text/html" dışında belirtilen MIME türleri için de sıkıştırmayı açar; "text/html" yanıtları her zaman sıkıştırılır. Belgenin bu cümlesinden çıkarımımız, CSS ve JavaScript'in MIME türlerinin sıkıştırılması için bu listede yer alması gerektiğidir.
- `gzip_proxied` (varsayılan off), isteğe ve yanıta bağlı olarak vekil (proxied) istekler için sıkıştırmayı açıp kapatır.
- `gzip_vary` açıksa ve gzip, gzip_static ya da gunzip yönergelerinden biri etkinse "Vary: Accept-Encoding" yanıt başlığı alanı eklenir.
- `gzip_http_version`, bir yanıtı sıkıştırmak için istekte gereken en düşük HTTP sürümünü belirler.

nginx belgesine göre $gzip_ratio değişkeni, elde edilen sıkıştırma oranını günlüğe yazmak için kullanılabilir. Bu bölüm nginx'in gzip modülünü anlatır.

## Adım 5: Apache'de mod_deflate ve mod_brotli

Apache'de iki modül vardır. mod_deflate, sunucu çıktısını ağ üzerinden istemciye gönderilmeden önce sıkıştıran DEFLATE çıktı filtresini sunar. Filtrenin adına rağmen belge yalnızca gzip kodlamasının desteklendiğini yazar: eski tarayıcı uygulamalarıyla tam uyumluluğu sağlamak için gzip tek desteklenen kodlamadır ve deflate kodlaması desteklenmez. Sıkıştırmayı belirli MIME türleriyle sınırlamak için AddOutputFilterByType yönergesi kullanılır:

```
AddOutputFilterByType DEFLATE text/html text/plain text/xml text/css text/javascript application/javascript
```

Tüm çıktıyı sıkıştırıp görselleri hariç tutmak için belgedeki örnek:

```
SetOutputFilter DEFLATE
SetEnvIfNoCase Request_URI "\.(?:gif|jpe?g|png)$" no-gzip
```

mod_brotli ise çıktıyı brotli biçimiyle sıkıştıran BROTLI_COMPRESS filtresini sunar ve belgeye göre 2.4.26 ve sonraki sürümlerde kullanılabilir. Örnekler aynı biçimdedir:

```
AddOutputFilterByType BROTLI_COMPRESS text/html text/plain text/xml text/css text/javascript application/javascript
```

```
SetOutputFilter BROTLI_COMPRESS
SetEnvIfNoCase Request_URI \.(?:gif|jpe?g|png)$ no-brotli
```

no-brotli ortam değişkeni, istemci desteklese bile belirli bir istek için Brotli sıkıştırmasını kapatır. Apache belgesi mod_deflate'in içeriği her istekte yeniden sıkıştırdığını, bu yüzden içeriği önceden sıkıştırıp yeniden sıkıştırmadan sunmanın bir miktar performans kazancı sağlayabileceğini söyler. Bu, web.dev'in statik sıkıştırma tarifiyle örtüşür. Apache belgesi ayrıca mod_deflate'in vekillere önbellekteki yanıtın yalnızca uygun Accept-Encoding başlığını gönderen istemcilere verilmesi gerektiğini bildirmek için Vary: Accept-Encoding başlığını gönderdiğini yazar; önbellek başlıklarının genel mantığı [Cache-Control yazısında](/blog/cache-control-basliklari) anlatılıyor.

## Adım 6: Doğrulayın

Değişiklikten sonra Adım 1'deki ölçümü tekrarlayın. Aktarım boyutu kaynak boyutundan belirgin biçimde küçükse ve yanıt başlığında Content-Encoding: gzip ya da br görünüyorsa sıkıştırma çalışıyordur. Sıkıştırılmayan küçük dosyalar varsa eşik ayarınıza (gzip_min_length gibi) bakın. nginx kullanıyorsanız $gzip_ratio ile sıkıştırma oranını günlüğe yazdırabilirsiniz.

Sıkıştırma sayfanın indirme süresini düşürür; sayfanın çizilmesini bekleten dosyalar ise [render-blocking kaynaklar yazısının](/blog/render-blocking-kaynaklar) konusudur. İlk baytın ne kadar sürede geldiği ayrı bir ölçümdür ve [TTFB yazısında](/blog/ttfb-nedir) ele alınıyor.

## Sık takılınan yerler

- Başlıkta Content-Encoding yok: gzip_types ya da AddOutputFilterByType listesinde dosyanın MIME türü olmayabilir.
- Yanıt çok küçük: nginx'te gzip_min_length eşiği için uzunluk yalnızca Content-Length yanıt başlığından belirlenir.
- Birden çok kodlama: uygulandıkları sırayla listelenir. RFC 9110, birden fazla kodlama uygulayan göndericinin Content-Encoding alanını uygulanma sırasına göre üretmesini zorunlu kılar; örnek biçim `Content-Encoding: deflate, gzip` şeklindedir.
- "identity" yazmayın: RFC 9110'a göre bu ad Accept-Encoding'deki özel rolü için ayrılmıştır ve Content-Encoding'e dahil edilmemelidir.
- Eski adlar: RFC 9110, alıcının "x-gzip" değerini "gzip" ile eşdeğer kabul etmesini önerir.

Content-Encoding'e yazabileceğiniz değerlerden dördü şöyle tarif edilir:

| Değer | MDN'in tarifi |
|---|---|
| gzip | Lempel-Ziv kodlamasını (LZ77) 32 bit CRC ile kullanan biçim |
| br | RFC 7932'de tanımlanan Brotli algoritma yapısını kullanan biçim |
| deflate | RFC 1950'deki zlib yapısını ve RFC 1951'deki deflate algoritmasını kullanan biçim |
| compress | Lempel-Ziv-Welch (LZW) algoritmasını kullanan biçim; MDN, kısmen bir patent sorunu nedeniyle günümüzde çok tarayıcıda kullanılmadığını belirtir |

## Sınırlar

Bu yazı nginx'in gzip modülünü, Apache'nin mod_deflate ve mod_brotli modüllerini ve genel ilkeleri anlatır. IIS, CDN panelleri, nginx'te Brotli, Zstandard ve HTTP/2 ile etkileşim ele alınmadı. Seviye ve eşik değerlerini kendi trafiğinizde ölçerek seçin. Güvenlik uyarıları yazının başındaki TLS bölümündedir.

## Sıkıştırma görselleri de küçültür mü?

Çoğu görsel biçimi kendi yöntemleriyle zaten sıkıştırılmıştır. web.dev'e göre bu varlıklara gzip ya da Brotli uygulamak çok az iyileşme sağlar ya da hiç sağlamaz; MDN ise .zip ya da .jpeg gibi sıkıştırılmış medya türlerini yeniden sıkıştırmanın dosya boyutunu artırabileceğini söyler. İstisna metin tabanlı SVG'dir: web.dev, LCP adayı olan SVG görsellerin kaynak yükleme süresinin metin tabanlı sıkıştırmayla azaltılabildiğini yazar. Görsel optimizasyonu bu yazının konusu değildir.

### Sıkıştırmayı CDN yapıyorsa sunucuda da açmam gerekir mi?

web.dev, CDN'lerin uygun kaynakları genellikle otomatik sıkıştırdığını ve dinamik ile statik sıkıştırmayı sizin yerinize yönetebildiğini yazar. CDN'inizin ne yaptığını başlıklara bakarak doğrulayın; bu yazı CDN panellerini kapsamıyor.

### Content-Encoding başlığı yalnızca sıkıştırma için mi kullanılır?

MDN, içerik kodlamasının esas olarak orijinal medya türüne ilişkin bilgiyi kaybetmeden içeriği sıkıştırmak için kullanıldığını söyler. RFC 9110 da aynı ifadeyi kullanır: Content-Encoding öncelikle bir temsilin verisinin altta yatan medya türünün kimliğini kaybetmeden sıkıştırılmasına izin vermek içindir.

## Kaynaklar

Erişim tarihi: 7 Aralık 2026.

- [web.dev, Optimize the encoding and transfer size of text-based assets](https://web.dev/articles/reduce-network-payloads-using-text-compression) ("Last updated 2023-12-11 UTC")
- [MDN, Content-Encoding](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Content-Encoding) ("This page was last modified on Jul 4, 2025")
- [IETF, RFC 9110 HTTP Semantics](https://www.rfc-editor.org/rfc/rfc9110.txt) (belge başlığında June 2022)
- [nginx, Module ngx_http_gzip_module](https://nginx.org/en/docs/http/ngx_http_gzip_module.html)
- [Apache HTTP Server 2.4, mod_deflate](https://httpd.apache.org/docs/2.4/mod/mod_deflate.html)
- [Apache HTTP Server 2.4, mod_brotli](https://httpd.apache.org/docs/2.4/mod/mod_brotli.html)
