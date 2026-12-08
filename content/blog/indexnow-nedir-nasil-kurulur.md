---
title: "IndexNow Nedir, Nasıl Kurulur? Anahtar Dosyası, URL Gönderimi ve Yanıt Kodları"
seoTitle: "IndexNow Nedir, Nasıl Kurulur?"
slug: "indexnow-nedir-nasil-kurulur"
category: "rehber"
description: "IndexNow ile arama motorlarına yeni, güncellenen ya da silinen sayfaları nasıl bildirirsiniz? Anahtar dosyası, toplu gönderim, yanıt kodları ve sınırlar."
keywords: ["indexnow nedir", "indexnow kurulumu", "indexnow api anahtarı", "bing indexnow", "url gönderme arama motoru"]
publishedAt: "2026-12-08"
updatedAt: "2026-12-08"
author: "Arda Kaya"
relatedServices: ["seo", "web-yazilim"]
---

# IndexNow Nedir, Nasıl Kurulur? Anahtar Dosyası, URL Gönderimi ve Yanıt Kodları

IndexNow, site sahiplerinin web sitelerindeki son içerik değişikliklerini arama motorlarına anında bildirmesini sağlayan bir protokoldür. [IndexNow.org](https://www.indexnow.org/index) bunu en basit haliyle, arama motorlarının bir URL'nin ve içeriğinin eklendiğini, güncellendiğini ya da silindiğini öğrenmesini sağlayan basit bir "ping" olarak tanımlar. Sitenin verdiği bilgiye göre IndexNow olmadan arama motorlarının içeriğin değiştiğini fark etmesi günler ya da haftalar sürebilir, çünkü arama motorları her URL'yi sık taramaz.

Bu yazı, IndexNow'un nasıl kurulduğunu, URL'lerin nasıl gönderildiğini ve yanıt kodlarının ne anlama geldiğini protokolün resmî belgelerine göre anlatıyor. Kaynaklar 8 Aralık 2026'da okundu.

## Hangi arama motorları destekliyor?

IndexNow.org ana sayfasına göre protokol Creative Commons Atıf-AynıLisanslaPaylaş lisansıyla sunulur ve Microsoft Bing, Naver, Seznam.cz, Yandex ve Yep tarafından desteklenir. Sitenin [SSS sayfası](https://www.indexnow.org/faq) gönderim adresleri arasında Amazon'u da sayar.

[Belgeler](https://www.indexnow.org/documentation) önemli bir kural koyar: protokolü benimseyen arama motorları, gönderilen URL'leri katılan diğer tüm arama motorlarıyla otomatik olarak paylaşmayı kabul eder. Yani tek bir adrese gönderim yapmanız yeterlidir. Bing ve Copilot gibi yapay zekâ destekli aramalar için kaynak olma konusunu [ayrı bir yazıda](/blog/perplexity-ve-bing-copilot-kaynak-olmak) ele aldık.

Google bu listede yer almaz. Google, kendi tarafında site haritası gönderimi için robots.txt ve Search Console'u gösterir; 2023'te kimlik doğrulamasız site haritası "ping" uç noktasını kullanımdan kaldırdığını [Search Central blogunda](https://developers.google.com/search/blog/2023/06/sitemaps-lastmod-ping) duyurmuştur. Google için güncel yollar [site haritası](/blog/sitemap-xml-nedir-nasil-hazirlanir) ve [URL Denetimi aracı](/blog/search-console-url-denetimi-araci) olarak kalır.

## Adım 1: Anahtar oluşturun

SSS sayfasına göre içerik yönetim sisteminiz, barındırma sağlayıcınız ya da SEO eklentiniz IndexNow'u destekliyorsa anahtar dosyasıyla uğraşmanız gerekmez; gönderimler otomatik yapılır. Bu yüzden önce kullandığınız sistemin belgelerine bakmanız önerilir. SSS'ye göre Cloudflare da yerleşik IndexNow entegrasyonu sunar.

Elle kurulumda bir anahtar oluşturmanız gerekir. Belgelere göre anahtar en az 8, en fazla 128 karakter olmalı ve yalnızca küçük harf (a-z), büyük harf (A-Z), rakam (0-9) ve kısa çizgi (-) içermelidir. SSS sayfası, anahtarı üretmek için bir GUID/UUID üreticisi kullanmayı önerir.

## Adım 2: Anahtar dosyasını yayımlayın

Belgelere göre anahtarın sizin olduğunu kanıtlamak için sitenizde en az bir metin dosyası barındırmanız gerekir. URL'leri gönderdikten sonra arama motorları bu dosyayı tarayarak sahipliği doğrular ve siz anahtarı değiştirene kadar onu kullanır.

İki yol vardır:

1. Kök dizinde dosya: Anahtarı içeren, UTF-8 kodlu `{anahtarınız}.txt` dosyasını sitenin kök dizinine koyarsınız. Örneğin anahtar `abcd1234` ise dosya `https://alanadiniz.com/abcd1234.txt` adresinde durur ve içinde yalnızca `abcd1234` yazar.
2. Başka konumda dosya: Dosyayı aynı sunucuda başka bir yere koyabilirsiniz; bu durumda her bildirimde `keyLocation` parametresiyle dosyanın yerini belirtmeniz gerekir.

İkinci yolun bir kısıtı vardır. Belgelere göre anahtar dosyasının konumu, o anahtarla gönderilebilecek URL'leri belirler: `http://example.com/catalog/` altındaki bir anahtar dosyası yalnızca bu yolla başlayan URL'ler için geçerlidir, `http://example.com/help/` için geçerli değildir. Belgeler bu yüzden birinci yolu, yani kök dizini güçlü biçimde önerir.

Dosyayı tarayıcıda açtığınızda yalnızca anahtarınız görünüyorsa doğrulama hazırdır. Anahtarı değiştirmek için SSS sayfası yeni bir anahtar üretip eski dosyanın yerine yenisini koymayı ve yeni anahtarla göndermeye başlamayı önerir; arama motorları bir sonraki gönderimde yeni anahtarı doğrular.

## Adım 3: URL gönderin

Tek bir URL için GET isteği yeterlidir:

```
https://api.indexnow.org/indexnow?url=https%3A%2F%2Fwww.example.com%2Fsayfa&key=ANAHTARINIZ
```

Belgelere göre gönderilen URL, RFC 3986 standardına uygun biçimde kodlanmalıdır; SSS'ye göre doğru kodlanmayan URL'ler hata verebilir ya da atlanabilir.

Birden fazla URL için JSON gövdeli bir POST isteği kullanılır:

```
POST /indexnow HTTP/1.1
Host: api.indexnow.org
Content-Type: application/json; charset=utf-8

{
  "host": "www.example.com",
  "key": "ANAHTARINIZ",
  "keyLocation": "https://www.example.com/ANAHTARINIZ.txt",
  "urlList": [
    "https://www.example.com/url1",
    "https://www.example.com/klasor/url2"
  ]
}
```

Belgelere göre tek bir POST isteğinde en fazla 10.000 URL gönderilebilir. SSS'ye göre bu sınırı aşmak isteğin başarısız olmasına ya da 422 yanıtı dönmesine yol açabilir.

## Yanıt kodları ne anlama gelir?

| Kod | Anlamı |
|---|---|
| 200 | URL başarıyla gönderildi |
| 202 | URL alındı, anahtar doğrulaması bekliyor |
| 400 | Geçersiz biçim |
| 403 | Anahtar geçersiz; dosya bulunamadı ya da dosyada anahtar yok |
| 422 | URL'ler bu sunucuya ait değil ya da anahtar protokol şemasına uymuyor |
| 429 | Çok fazla istek, olası spam |

Belgeler önemli bir ayrım yapar: 200 yanıtı yalnızca arama motorunun URL'nizi aldığını gösterir. SSS sayfasına göre gönderimden sonra arama motoru, tarama kotasına, zamanlama mantığına ve kalite sinyallerine göre URL'yi tarayıp taramayacağına karar verir; gönderim anında dizine eklemeyi garanti etmez. SSS'ye göre ilk istekte 202 almak da normaldir.

## Ne zaman, ne sıklıkla gönderilmeli?

SSS sayfası, içerik eklendiğinde, güncellendiğinde ya da kaldırıldığında bildirim yapılmasını önerir. Silinen ya da yönlendirilen URL'ler de gönderilebilir; SSS'ye göre 404 ya da 410 döndüren sayfaları ve yönlendirilen URL'leri göndermek, arama motorlarının eski bağlantıları kaldırmasına yardım eder.

Sıklık için SSS şu kuralları verir:

- Aynı URL'yi, anlamlı bir içerik değişikliği olmadıkça günde birçok kez göndermeyin; sık güncellenen sayfalarda iki gönderim arasında en az 5 dakika bekleyin.
- IndexNow ile gönderilen her URL sitenizin tarama kotasından düşer; gereksiz gönderimler kotayı boşa harcar.
- Yalnızca görünüm ya da yerleşim değişikliklerini değil, fiyat, stok ya da içerik gibi anlamlı güncellemeleri gönderin.
- Gönderimleri kayıt altına alın ve yanıt kodlarını izleyin.

Gönderimleri otomatikleştirmek için SSS sayfası, içerik eklendiğinde, güncellendiğinde ya da silindiğinde gönderimi tetikleyen arka uç betikleri ya da içerik yönetim sistemi kancaları kullanmayı, IndexNow'u yayın iş akışına ya da dağıtım (deploy) sürecine bağlamayı önerir. Aynı URL'nin art arda gönderilmesini önlemek için bir bekleme mantığı kurulması da önerilir. Kullanıcıların yorum ya da forum yazısı eklediği sayfalar için SSS kademeli bir örnek verir: ilk 20 yorumda her yorumda, 100'e kadar her 5 yorumda, 1.000'e kadar her 10 yorumda bir bildirim. Bu tür olay tetiklemeli akışların genel mantığını [webhook yazımızda](/blog/webhook-nedir) anlattık.

IndexNow site haritasının yerini almaz. SSS'ye göre IndexNow sitedeki her URL'yi bir kerede göndermek için tasarlanmamıştır; geçiş ya da yeniden tasarım sonrası tüm URL'leri göndermek kabul edilebilir, ancak uzun vadeli keşif için XML site haritası kullanılmalıdır. SSS, ikisinin birlikte kullanılmasını önerir.

## Sıkça Sorulan Sorular

### IndexNow'u kurmadan önce değişen sayfaları da göndermeli miyim?

Hayır. SSS sayfasına göre IndexNow geriye dönük gönderim için tasarlanmamıştır. Kurulumdan önce değişen sayfalar için doğru `lastmod` değerleri içeren bir site haritası kullanılması önerilir.

### Her arama motoruna ayrı ayrı göndermem gerekir mi?

Hayır. SSS sayfasına göre isteği katılımcı adreslerden yalnızca birine göndermeniz yeterlidir; gönderim, IndexNow'u destekleyen bütün arama motorlarıyla paylaşılır. Genel adres `api.indexnow.org` olarak verilir.

### Küçük bir site için IndexNow gerekli mi?

Zorunlu değildir. SSS sayfası, birkaç sayfalık küçük siteler için bile güncellemeleri anında bildirmenin daha hızlı tarama olasılığını artırdığını yazar.

### Anahtarımı gizli tutmalı mıyım?

Belgelere göre anahtarı ve anahtar dosyasının konumunu yalnızca siz ve arama motorları bilmelidir. Öte yandan dosya herkese açık bir adreste durmak zorunda olduğundan anahtar bir parola kadar gizli kalamaz; bu bizim çıkarımımızdır. Belgelere göre sahipliği kanıtlayan şey, anahtar dosyasının sizin sunucunuzda barındırılmasıdır.

## Kaynaklar

Erişim tarihi: 8 Aralık 2026.

- [IndexNow.org, Ana sayfa](https://www.indexnow.org/index)
- [IndexNow.org, Documentation](https://www.indexnow.org/documentation)
- [IndexNow.org, FAQ](https://www.indexnow.org/faq)
- [Google Search Central Blog, Sitemaps ping endpoint is going away](https://developers.google.com/search/blog/2023/06/sitemaps-lastmod-ping)
