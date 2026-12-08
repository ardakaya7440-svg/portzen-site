---
title: "robots Meta Etiketi mi, X-Robots-Tag mi? PDF ve Görseller İçin Dizine Ekleme Talimatı"
seoTitle: "robots Meta Etiketi ile X-Robots-Tag Farkı"
slug: "robots-meta-ile-x-robots-tag-farki"
category: "rehber"
description: "robots meta etiketi ile X-Robots-Tag farkı: hangisi HTML'de, hangisi PDF ve görsellerde çalışır, Apache ve NGINX örnekleri ve çakışma kuralı."
keywords: ["x-robots-tag nedir", "robots meta etiketi", "pdf noindex", "x-robots-tag nginx", "x-robots-tag htaccess"]
publishedAt: "2026-12-08"
updatedAt: "2026-12-08"
author: "Arda Kaya"
relatedServices: ["web-tasarim", "seo"]
---

# robots Meta Etiketi mi, X-Robots-Tag mi? PDF ve Görseller İçin Dizine Ekleme Talimatı

robots meta etiketi ve X-Robots-Tag, arama motorlarına bir adresin dizine eklenip eklenmeyeceğini ve sonuçlarda nasıl gösterileceğini söyleyen iki ayrı yerdir: meta etiket HTML sayfasının içine yazılır, X-Robots-Tag ise sunucunun gönderdiği HTTP yanıt başlığına eklenir. Google'ın [robots meta etiketi belirtimine](https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag) göre meta etikette kullanılabilen her kural X-Robots-Tag olarak da verilebilir. Fark, kuralın nereye yazıldığında ve bu yüzden hangi dosya türlerine uygulanabildiğindedir.

Kısaca: HTML sayfaları için ikisi de çalışır; PDF, görsel ve video gibi HTML olmayan dosyalarda ise içine meta etiket yazılamadığı için X-Robots-Tag gerekir. Bilgiler 8 Aralık 2026'da okunan ve son güncellemesi 24 Mart 2026 olan Google belgesine dayanıyor.

## İki yöntemin karşılaştırması

| | robots meta etiketi | X-Robots-Tag |
|---|---|---|
| Nereye yazılır | HTML sayfasında, `<head>` içinde | HTTP yanıt başlığında |
| Uygulanabildiği içerik | Yalnız HTML sayfaları | HTML ve HTML olmayan dosyalar (PDF, görsel, video) |
| Nasıl eklenir | Sayfa şablonu ya da CMS ayarı | Web sunucusu yapılandırması ya da uygulama kodu |
| Toplu uygulama | Şablon başına | Düzenli ifadelerle site geneline ya da dosya türüne göre |
| Kural seti | Aynı | Aynı |

Belgeye göre Google meta etiketin `<head>` içinde olmasını zorunlu tutmaz, gövdedeki robots meta etiketlerine de uyar. Yine de önerilen yer `<head>` bölümüdür.

## robots meta etiketi nasıl yazılır?

En yaygın örnek sayfanın arama sonuçlarında gösterilmemesidir:

```html
<meta name="robots" content="noindex">
```

`name` değeri olan `robots` kuralın tüm tarayıcılar için geçerli olduğunu belirtir. Belgeye göre hem `name` hem `content` öznitelikleri büyük-küçük harfe duyarlı değildir. Belirli bir tarayıcıyı hedeflemek için `robots` yerine o tarayıcının kullanıcı aracısı adı yazılır. Google robots meta etiketinde iki ad destekler: web araması için `googlebot` ve haber sonuçları için `googlebot-news`; diğer değerler yok sayılır.

Belgenin bir uyarısı daha var: `noindex` kuralı arama motoru tarayıcıları içindir. AdsBot-Google gibi arama dışı tarayıcıları engellemek için o tarayıcıya özel kural eklemek gerekebilir.

WordPress ya da benzeri bir CMS kullanıyorsanız HTML'yi doğrudan düzenleyemeyebilirsiniz; belge bu durumda CMS'in arama motoru ayarları sayfasına bakmayı önerir.

## X-Robots-Tag nasıl eklenir?

X-Robots-Tag yanıt başlığına şu biçimde eklenir:

```
X-Robots-Tag: noindex
```

Birden fazla X-Robots-Tag başlığı aynı yanıtta birleştirilebilir ya da kurallar virgülle ayrılabilir. Belgeye göre başlık, kurallardan önce isteğe bağlı olarak bir kullanıcı aracısı da alabilir; örneğin `X-Robots-Tag: googlebot: nofollow`. Kullanıcı aracısı belirtilmeyen kurallar tüm tarayıcılar için geçerlidir; başlık adı, kullanıcı aracısı adı ve değerler büyük-küçük harfe duyarlı değildir.

Belgedeki pratik örnek, bir sitedeki tüm PDF dosyalarına `noindex, nofollow` eklemektir.

Apache (`.htaccess` ya da `httpd.conf`):

```apache
<Files ~ "\.pdf$">
  Header set X-Robots-Tag "noindex, nofollow"
</Files>
```

NGINX (sitenin `.conf` dosyası):

```nginx
location ~* \.pdf$ {
  add_header X-Robots-Tag "noindex, nofollow";
}
```

Belge aynı yöntemi görseller için de gösterir: `png`, `jpeg`, `jpg` ve `gif` dosyalarını eşleyen bir kural ile site genelindeki görsellere `noindex` eklenebilir. Tek bir dosya için de kural yazılabilir; Apache örneğinde `.htaccess` dosyasının eşleşen dosyanın bulunduğu dizinde olması gerektiği ayrıca not edilir.

## NGINX'te sık yapılan iki hata

NGINX'te `add_header` yönergesinin iki davranışı, başlığın beklenmedik biçimde hiç gönderilmemesine yol açabilir. NGINX'in [headers modülü belgesine](https://nginx.org/en/docs/http/ngx_http_headers_module.html) göre:

1. Başlık yalnız belirli yanıt kodlarında eklenir: 200, 201, 204, 206, 301, 302, 303, 304, 307 ve 308. Yönergeye `always` parametresi eklenirse başlık yanıt kodundan bağımsız olarak eklenir.
2. `add_header` yönergeleri bir üst yapılandırma düzeyinden yalnız mevcut düzeyde hiç `add_header` yönergesi yoksa devralınır. Yani `server` bloğunda tanımladığınız güvenlik başlıkları, kendi `add_header` satırı olan bir `location` bloğunda kaybolur. Belgeye göre bu davranış 1.29.3 sürümünden itibaren `add_header_inherit` yönergesiyle değiştirilebilir.

İkinci madde, PDF'ler için ayrı bir `location` bloğu açıp içine X-Robots-Tag eklediğinizde, o blokta diğer başlıkları da yeniden tanımlamanız gerekebileceği anlamına gelir. Bu çıkarım bizimdir; yapılandırmanızı değiştirdikten sonra bir PDF adresine istek atıp yanıt başlıklarını kontrol etmek en güvenli yoldur, örneğin `curl -I https://alanadiniz.com/dosya.pdf`.

## Kurallar çakışırsa ne olur?

Belgeye göre çakışan robots kurallarında daha kısıtlayıcı olan uygulanır. Belgenin örneğinde bir sayfada hem `max-snippet:50` hem `nosnippet` varsa `nosnippet` geçerli olur. Belge meta etiket ile başlık arasındaki çakışmayı ayrıca örneklemez; biz aynı ilkenin orada da geçerli olduğunu varsayıyoruz.

En sık karşılaşılan çakışma ise robots.txt ile olur. Belgeye göre robots meta etiketleri ve X-Robots-Tag başlıkları bir adres tarandığında keşfedilir. Bir sayfa robots.txt ile taramaya kapatılmışsa dizine ekleme kuralları hiç bulunamaz ve yok sayılır. Kısacası noindex'in işe yaraması için o adresin taranmasına izin verilmelidir. Bu konuyu [robots.txt ile noindex farkı yazımızda](/blog/robots-txt-ile-noindex-farki) ayrıntılı anlattık; robots.txt'in kendisini de [ayrı bir yazıda](/blog/robots-txt-nedir-nasil-yazilir) ele aldık.

## Hangi kurallar kullanılabilir?

Her iki yöntemde de aynı kurallar geçerlidir. Belgede listelenenlerden sık kullanılanlar:

| Kural | Etkisi |
|---|---|
| `noindex` | Sayfa, medya ya da kaynak arama sonuçlarında gösterilmez |
| `nofollow` | Sayfadaki bağlantılar izlenmez |
| `none` | `noindex, nofollow` ile eşdeğer |
| `nosnippet` | Metin parçası ve video önizlemesi gösterilmez; belgeye göre içerik AI Overviews ve AI Mode için doğrudan girdi olarak da kullanılmaz |
| `max-snippet:[sayı]` | Metin parçası en fazla bu kadar karakter olur |
| `max-image-preview:[none, standard, large]` | Görsel önizlemenin en büyük boyutu |
| `noimageindex` | Sayfadaki görseller dizine eklenmez |
| `unavailable_after:[tarih]` | Belirtilen tarihten sonra sayfa sonuçlarda gösterilmez |

Belge bu kuralların diğer arama motorları tarafından aynı şekilde ele alınmayabileceğini de not eder.

## İki az bilinen kural: unavailable_after ve indexifembedded

Süresi belli olan sayfalar için `unavailable_after` kuralı kullanılabilir; örneğin bitiş tarihi olan bir kampanya sayfası. Belgeye göre tarih RFC 822, RFC 850 ya da ISO 8601 gibi yaygın bir biçimde yazılmalıdır, geçerli bir tarih verilmezse kural yok sayılır. Kural verilmezse sayfa süresiz olarak sonuçlarda gösterilebilir. Belirtilen tarihten sonra Googlebot o adresi tarama hızını da önemli ölçüde düşürür.

`indexifembedded` ise başka bir sayfaya iframe ya da benzeri bir HTML etiketiyle gömülen içerik içindir. Belgeye göre bu kural, sayfada `noindex` olmasına rağmen Google'ın içeriği gömüldüğü sayfanın parçası olarak dizine eklemesine izin verir ve yalnız `noindex` ile birlikte kullanıldığında etkisi olur. Örneğin bir harita ya da form sayfasının kendi başına sonuçlarda çıkmasını istemiyor ama gömüldüğü sayfanın içeriği sayılmasını istiyorsanız bu ikili kullanılabilir.

## Yapılandırılmış veri bu kurallardan etkilenir mi?

Büyük ölçüde hayır. Belgeye göre robots meta kuralları Google'ın sayfadan otomatik olarak çıkardığı içeriğin miktarını yönetir; schema.org yapılandırılmış verisinin kullanımı bu sınırlamalardan etkilenmez. İstisna `article.description` ve diğer yaratıcı eserlerdeki `description` değerleridir; bunlara dayalı önizlemenin uzunluğu `max-snippet` ile sınırlanabilir. Belgenin örneğine göre sayfadaki tarif verisi, metin önizlemesi sınırlanmış olsa bile tarif karuselinde gösterilmeye uygundur. Yapılandırılmış veride neyin görüneceğini yönetmek için verinin kendisinden ilgili alanları eklemek ya da çıkarmak gerekir.

## Sıkça Sorulan Sorular

### Bir PDF'yi arama sonuçlarından çıkarmak için robots.txt yeterli mi?

Hayır. robots.txt taramayı engeller, dizine eklemeyi değil. Belgeye göre taramaya kapalı bir adresteki dizine ekleme kuralları bulunamaz; PDF için X-Robots-Tag ile `noindex` verip dosyanın taranmasına izin vermek gerekir. Sayfa durumunu sonradan [URL Denetimi aracıyla](/blog/search-console-url-denetimi-araci) kontrol edebilirsiniz.

### X-Robots-Tag HTML sayfalarda da kullanılabilir mi?

Evet. Belgedeki ilk X-Robots-Tag örneği bir sayfanın dizine eklenmemesini söyleyen HTTP yanıtıdır. Belgeye göre X-Robots-Tag'in avantajı, kuralları sunucu yapılandırmasında site geneline uygulayabilmeniz ve düzenli ifadeler sayesinde esnek olmasıdır.

### Sayfanın yalnız bir bölümünü metin parçasından çıkarabilir miyim?

Evet, ama bunun için robots meta etiketi ya da X-Robots-Tag değil, HTML öğelerine eklenen `data-nosnippet` özniteliği kullanılır. Belgeye göre bu öznitelik metin düzeyinde ayar sağlar.

## Kaynaklar

Erişim tarihi: 8 Aralık 2026.

- [Google Search Central, Robots meta tag, data-nosnippet, and X-Robots-Tag specifications](https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag) (son güncelleme 24 Mart 2026)
- [nginx, Module ngx_http_headers_module](https://nginx.org/en/docs/http/ngx_http_headers_module.html)
