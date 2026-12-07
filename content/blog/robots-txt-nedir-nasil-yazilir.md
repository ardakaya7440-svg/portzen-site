---
title: "robots.txt Nedir? Nasıl Yazılır ve Nelere Dikkat Edilir"
seoTitle: "robots.txt Nedir? Nasıl Yazılır, Nelere Dikkat Edilir"
slug: "robots-txt-nedir-nasil-yazilir"
category: "rehber"
description: "robots.txt, tarayıcılara sitede hangi adreslere girebileceklerini söyleyen dosyadır. Yazımı, yeri, hata durumları ve sınırları Google belgeleriyle."
keywords: ["robots.txt nedir", "robots.txt nasıl yazılır", "robots.txt örneği", "robots.txt nereye konur", "robots.txt disallow"]
publishedAt: "2026-12-01"
updatedAt: "2026-12-01"
author: "Arda Kaya"
relatedServices: ["web-tasarim", "seo"]
---

# robots.txt Nedir? Nasıl Yazılır ve Nelere Dikkat Edilir

robots.txt, sitenizin kökünde duran ve arama motoru tarayıcılarına hangi adreslere girebileceklerini söyleyen düz metin dosyasıdır. Google'ın belgesi onu esas olarak siteyi tarayıcı istekleriyle aşırı yüklememek için kullanılacak bir araç olarak tanımlar. Bir sayfayı Google'ın dışında tutmak için tasarlanmış bir mekanizma sayılmaz.

## robots.txt ne işe yarar?

Dosya, tarayıcılara sitenizde hangi URL'lere erişebileceklerini bildirir. Sitenizde taranmasını istemediğiniz, ama sunucunuza istek yağdıran bölümler varsa (örneğin sepet adımları ya da site içi arama sonuçları) bunları dosyada belirtirsiniz. Sepet ve arama yolları örnektir; hangi yolların sizin sitenizde yük yarattığını kendi sitenize bakarak belirlersiniz.

Bir sayfanın Google sonuçlarında görünüp görünmeyeceği ise başka bir karardır. Google bunun için robots.txt'i değil noindex kuralını ya da parola korumasını gösterir. Aradaki farkı yazının sonunda bağlantısını verdiğimiz karşılaştırma yazısı anlatıyor.

## Tarayıcı dosyayı nasıl okur?

Google'ın belgelerine göre akış şöyle işliyor:

1. Tarayıcı, sitenin kökündeki robots.txt adresini ister.
2. Dosyada kendi kullanıcı aracısıyla en özgül biçimde eşleşen grubu bulur ve yalnız onu izler.
3. Bir adres birden çok kurala uyuyorsa Google kural yolunun uzunluğuna göre en özgül kuralı kullanır.
4. Joker karakterli kurallar da dahil olmak üzere kurallar çelişirse Google en az kısıtlayıcı olanı uygular.
5. Kuralların engellemediği adresleri tarayabilir.

Üçüncü ve dördüncü adım, hangi kuralın uygulanacağını belirler. Daha uzun yola sahip kural, kısa ve geniş kuralın önüne geçer. Bu, kuralların dosyadaki sırasının belirleyici olmadığı, yol uzunluğunun belirleyici olduğu anlamına gelir; bu bizim çıkarımımızdır, Google'ın cümlesi yalnızca yol uzunluğuna göre en özgül kuralı kullandığını söylüyor. Çelişkide en az kısıtlayıcı kural kazandığı için yazdığınız bir engelleme beklediğiniz gibi uygulanmayabilir. Google ayrıca kullanıcı aracısına özgü grupları genel (`*`) gruplarla birleştirmez; bu davranışın sonucunu aşağıdaki örnekte göreceksiniz.

Google'a göre saygın tarayıcılar robots.txt kurallarını izler, ama her tarayıcı söz dizimini farklı yorumlayabilir. Başka bir arama motorunu adreslemek istiyorsanız onun kendi belgesine bakmanız gerekir.

## Dosya nereye konur?

Dosyanın adı robots.txt olmalıdır. Sitenizde yalnız bir robots.txt dosyası bulunabilir ve dosya ilgili sitenin ana bilgisayarının (host) kökünde durmalıdır; alt dizine konamaz. Örneğin `example.com` için adres `https://example.com/robots.txt` olur.

## Yazmadan önce bir envanter çıkarın

Kural yazmaya başlamadan önce sitenizin bölümlerini üç gruba ayırmanızı öneriyoruz. Bu bizim önerimizdir; Google belgesinde böyle bir yöntem tarif edilmiyor.

1. Taranması sunucunuza yük bindiren, ama aramada çıkmasının sizin için bir önemi olmayan bölümler. Bunlar robots.txt'in asıl işidir.
2. Aramada hiç görünmemesini istediğiniz sayfalar. Bunlar için robots.txt yerine noindex ya da parola düşünün.
3. Aramada görünmesini istediğiniz her şey. Bu gruptaki hiçbir adres, yazdığınız bir `Disallow` yolunun altında kalmamalı.

Listeyi çıkardıktan sonra yalnız birinci gruptaki bölümleri dosyaya yazarsınız. Üçüncü grubu ayrıca not almak, sonradan eklenen bir kuralın görünür bir sayfayı engellemesini yakalamanın en ucuz yoludur.

## robots.txt nasıl yazılır?

En sade hâliyle dosya, bir kullanıcı aracısı satırı ile ona bağlı engelleme satırlarından oluşur:

```text
User-agent: *
Disallow: /sepet/
Disallow: /arama/

Sitemap: https://example.com/sitemap.xml
```

`User-agent: *` satırı kuralların tüm tarayıcılar için yazıldığını söyler. Her `Disallow` satırı, o yolla başlayan adreslerin taranmasını istemediğinizi belirtir. Son satır sitenin site haritasının yerini gösterir. Google'ın belgesine göre bu alan tam nitelikli bir URL olmalıdır; yani protokolü ve alan adını da içermelidir. Site haritasının kendisini [sitemap.xml rehberinde](/blog/sitemap-xml-nedir-nasil-hazirlanir) anlattık.

Belirli bir tarayıcı için ayrı grup açtığınızda şu durum ortaya çıkar:

```text
User-agent: *
Disallow: /sepet/

User-agent: Googlebot
Disallow: /deneme/
```

Googlebot bu dosyada yalnız kendi grubunu izler. Google özel ve genel grupları birleştirmediği için `/sepet/` kuralı Googlebot açısından uygulanmaz. Bunu istemiyorsanız genel kuralları Googlebot grubuna da yazmanız gerekir. Dosyanızı yayımlamadan önce kendi örneğinizle bu davranışı sınayın.

> **Uyarı:** Aşağıdaki iki satır, tüm tarayıcılar için sitenin tamamını taramaya kapatır. Canlı sitede bırakırsanız Google'ın hiçbir sayfanıza girmemesini istemiş olursunuz ve sitenizin aramada bulunmasını ciddi biçimde zorlaştırır. Taslak ortamında bile yayına geçerken bu satırın kalkıp kalkmadığını kontrol edin.
>
> ```text
> User-agent: *
> Disallow: /
> ```

## Dosya yoksa ya da sunucu hata verirse ne olur?

Google dosyayı getiremediğinde ne yapacağını durum koduna göre belirler. Aşağıdaki değerler 1 Aralık 2026'da okuduğumuz belgelere aittir ve Google bunları değiştirebilir.

| Durum | Google'ın davranışı | RFC 9309'un yaklaşımı |
|---|---|---|
| 4xx hatası (429 hariç) | Geçerli bir robots.txt yokmuş gibi davranır, tarama kısıtı olmadığını varsayar | Dosya "kullanılamaz" sayılır; tarayıcı sunucudaki kaynaklara erişebilir |
| 5xx hatası | İlk 12 saat siteyi taramayı durdurur ve dosyayı getirmeyi dener; sonra 30 gün son iyi sürümü kullanır; önbellekte sürüm yoksa kısıt yok varsayar. 30 günden sonra: site genel olarak erişilebilirse robots.txt yokmuş gibi davranır; site genel erişim sorunu yaşıyorsa taramayı durdurur | Dosya "ulaşılamaz" sayılır; tarayıcı tam engelleme varsaymalıdır |

Google, 503 hatasında oldukça sık yeniden denediğini de yazar. RFC 9309 ise dosyanın uzun süre (örneğin 30 gün) tanımsız kalması hâlinde tarayıcıların onu "kullanılamaz" kabul edebileceğini ya da önbellekteki kopyayı kullanmayı sürdürebileceğini söyler. Tarama hızını sınırlamak için 401 ve 403 durum kodlarını kullanmamanız gerekir.

Bakım ya da taşıma çalışmalarında robots.txt adresinin 5xx vermemesine dikkat edin, çünkü Google bu durumda ilk saatlerde sitenizi hiç taramayabilir.

## robots.txt neleri yapmaz?

Dosya bir erişim denetimi değildir. Google, robots.txt kurallarının tüm arama motorlarınca desteklenmeyebileceğini, dosyadaki yönergelerin tarayıcı davranışını zorlayamayacağını ve uymanın tarayıcıya kalmış olduğunu yazar. Bilginin tarayıcılardan gizli kalmasını istiyorsanız Google parola gibi daha iyi yöntemleri önerir.

Engellenmiş bir sayfa başka sitelerden bağlantı alıyorsa yine de dizinlenebilir; bu yüzden dosya sayfaları aramadan çıkarmak için kullanılmaz. Noindex kuralını robots.txt dosyasına yazmak da Google tarafından desteklenmez.

## Yayımlamadan önce kendinize sorun

- Engellediğim her yol, gerçekten taranmasını istemediğim bir bölüme mi ait?
- Sonuçlarda görünmesini istediğim bir sayfa, yazdığım bir yolun altında kalıyor mu?
- Belirli bir tarayıcı için ayrı grup açtıysam genel kuralları o gruba da taşıdım mı?
- Wix ya da Blogger gibi bir sistem kullanıyorsam dosyayı doğrudan düzenleyebiliyor muyum? Google, böyle bir sistemde dosyayı düzenlemenize gerek kalmayabileceğini (ya da düzenleyemeyebileceğinizi) söyler; sistem bir arama ayarları sayfası sunabilir.

Dosyayı yayımladıktan sonra adresini tarayıcıda açıp içeriğin düz metin olarak göründüğünü, boş ya da bir site sayfası olmadığını kontrol edin. Engellemek istediğiniz bir bölüm yoksa dosyanın içine bir şey yazmak zorunda değilsiniz. Google dosya için 4xx (429 hariç) yanıtı alırsa tarama kısıtı olmadığını varsayar. Sayfaları sonuçlardan uzak tutmak istiyorsanız robots.txt yerine [robots.txt mi noindex mi karşılaştırmasına](/blog/robots-txt-ile-noindex-farki) bakın. OpenAI'nin botları ayrı bir konudur; hangi botun ne yaptığı [OpenAI botları arasındaki fark](/blog/openai-botlari-farki) yazısında anlatılıyor.

## Sıkça Sorulan Sorular

### Alt alan adlarım ve http/https sürümleri için ayrı robots.txt gerekir mi?

Evet. Google'a göre bir robots.txt dosyası yalnız bulunduğu protokol, alan adı ve bağlantı noktası için geçerlidir. `https://example.com/robots.txt` dosyası diğer alt alan adları, protokoller ya da bağlantı noktaları için geçerli değildir.

### robots.txt dosyasının boyut sınırı var mı?

Google 500 kibibayt (KiB) boyut sınırı uygular. Azami boyuttan sonraki içerik yok sayılır, bu yüzden uzun bir dosyanın sonuna eklenen kurallar işlemeyebilir. Google bu sınırı değiştirebilir.

### Dosya hangi biçimde olmalı?

UTF-8 kodlu düz metin olmalı ve satırlar CR, CR/LF ya da LF ile ayrılmalıdır. Google geçersiz satırları, dosya başındaki Unicode BOM dahil, yok sayar. İndirilen içerik robots.txt kuralları yerine HTML ise Google yalnız geçerli satırları kullanır.

### Dosyada değişiklik yaptım, Google bunu ne zaman görür?

Google robots.txt içeriğini genellikle 24 saate kadar önbelleğe alır. Zaman aşımı ya da 5xx gibi durumlarda bu süre uzayabilir; önbellek tarayıcılar arasında paylaşılabilir ve Cache-Control max-age başlıklarına göre değişebilir.

## Kaynaklar

- [Google Search Central, Introduction to robots.txt](https://developers.google.com/search/docs/crawling-indexing/robots/intro) (erişim: 01.12.2026)
- [Google Search Central, Create and submit a robots.txt file](https://developers.google.com/search/docs/crawling-indexing/robots/create-robots-txt) (erişim: 01.12.2026)
- [Google Search Central, How Google interprets the robots.txt specification](https://developers.google.com/search/docs/crawling-indexing/robots/robots_txt) (erişim: 01.12.2026)
- [Google Search Central, Block Search indexing with noindex](https://developers.google.com/search/docs/crawling-indexing/block-indexing) (erişim: 01.12.2026)
- [IETF, RFC 9309 Robots Exclusion Protocol](https://www.rfc-editor.org/rfc/rfc9309.html) (erişim: 01.12.2026)
