---
title: "Site Haritası (sitemap.xml) Nedir, Nasıl Hazırlanır?"
seoTitle: "Site Haritası (sitemap.xml) Nedir, Nasıl Hazırlanır?"
slug: "sitemap-xml-nedir-nasil-hazirlanir"
category: "rehber"
description: "Sitemap.xml ne işe yarar, sitenizin buna ihtiyacı var mı ve içine hangi adresler girmeli? Biçim, lastmod, boyut sınırı ve konum Google belgeleriyle."
keywords: ["sitemap.xml nedir", "site haritası nasıl hazırlanır", "sitemap.xml örneği", "sitemap lastmod", "site haritasına hangi sayfalar eklenmeli"]
publishedAt: "2026-12-01"
updatedAt: "2026-12-01"
author: "Arda Kaya"
relatedServices: ["web-tasarim", "seo"]
---

# Site Haritası (sitemap.xml) Nedir, Nasıl Hazırlanır?

Yaklaşık 500 sayfa ya da daha küçük bir siteniz varsa ve sayfalarınız birbirine iç bağlantılarla sıkı bağlıysa, Google'a göre site haritasına ihtiyacınız olmayabilir. Google yine de çoğu durumda bir site haritasının siteye yarar sağlayacağını ekler. Bu yüzden asıl soru dosyanın var olup olmaması kadar, içine ne koyduğunuzdur.

## Site haritası nedir ve ne yapar?

Site haritası, sitenizdeki sayfalar, videolar ve diğer dosyalar ile aralarındaki ilişkiler hakkında bilgi verdiğiniz bir dosyadır. Google gibi arama motorları bu dosyayı sitenizi daha verimli taramak için okur; hangi sayfa ve dosyaları önemli bulduğunuzu da bu dosyayla anlatırsınız.

Dosyanın bir sınırı var. Site haritası arama motorlarının sitedeki URL'leri keşfetmesine yardım eder, ama içindeki tüm öğelerin taranıp dizinleneceğini garanti etmez. 

## Sitenizin buna ihtiyacı var mı?

Google iki durumu ayrı ayrı sayar. İhtiyaç duymayabileceğiniz durum: site "küçük" ise (yaklaşık 500 sayfa ya da daha az; yalnız arama sonuçlarında olmasını istediğiniz sayfalar sayılır) ve iç bağlantılarla kapsamlı biçimde bağlanmışsa. Bunun sınaması basit: Googlebot ana sayfadan başlayıp bağlantıları izleyerek tüm önemli sayfaları bulabiliyorsa dosya şart olmaz.

İhtiyaç duyabileceğiniz durumlar da şunlar:

- Site büyükse. Her sayfanın en az bir başka sayfadan bağlanmasını sağlamak büyük sitelerde zordur.
- Site yeniyse ve dışarıdan az bağlantı alıyorsa.

Eşikleri Google değiştirebilir; yukarıdaki değerler 1 Aralık 2026'da okuduğumuz belgeye aittir. Google, çoğu durumda bir site haritasının siteye yarar sağlayacağını söylüyor; küçük sitede de hazırlamak mantıklı olabilir.

## İçine hangi adresler girmeli?

Google'ın ölçütü açık: sitemap'e Google sonuçlarında görmek istediğiniz URL'leri koyun. Bu birkaç sonuç doğurur:

1. Adresleri tam nitelikli, mutlak URL olarak yazın; göreli adres (`/hizmetler`) yerine `https://example.com/hizmetler`.
2. Arama sonuçlarında çıkmasını istemediğiniz sayfaları listeye almayın. Bir sayfayı aramadan uzak tutmak ayrı bir karardır ve onun yolu [robots.txt ile noindex karşılaştırmasında](/blog/robots-txt-ile-noindex-farki) anlatılıyor.
3. Google arama sonuçlarında genellikle kanonik URL'leri gösterir ve bunu site haritalarıyla etkileyebilirsiniz; aynı içeriğe giden birden çok adresiniz varsa listeye kanonik olanı koyun.
4. Mobil ve masaüstü için ayrı URL'leriniz varsa yalnız birini verin.

Örnek: `example.com` adlı kurgusal bir hizmet sitesinin sayfaları üç gruba ayrılıyor.

| Sayfa | Listeye alınır mı | Gerekçe |
|---|---|---|
| Ana sayfa, hizmet sayfaları, blog yazıları | Evet | Sonuçlarda görünmesini istediğiniz sayfalar |
| Form sonrası teşekkür sayfası | Hayır | Aramada çıkması istenmiyor |
| Aynı yazıya giden iki farklı adres | Yalnız kanonik olanı | Google sonuçlarda genellikle kanonik URL'yi gösterir |

## Dosyanın içi: zorunlu ve isteğe bağlı etiketler

sitemaps.org protokolüne göre XML site haritasında zorunlu olan yalnız `<urlset>`, `<url>` ve `<loc>` etiketleridir; diğerleri isteğe bağlıdır. Her `<url>` kaydı için bir `<loc>` bulunmalıdır. En küçük geçerli dosya şuna benzer:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://example.com/</loc>
    <lastmod>2026-11-20</lastmod>
  </url>
  <url>
    <loc>https://example.com/hizmetler/web-tasarim</loc>
    <lastmod>2026-11-28</lastmod>
  </url>
</urlset>
```

Dosya UTF-8 kodlu olmalıdır ve tüm veri değerleri "entity-escaped" olmalıdır; yani adreste `&` gibi özel karakterler varsa XML'in beklediği karşılığıyla (`&amp;`) yazılır. `<loc>` değeri protokolle başlamalı ve 2.048 karakterden kısa olmalıdır.

Etiketlerin Google tarafında karşılığı tabloda toplanıyor:

| Etiket | Durumu | Google ne yapar |
|---|---|---|
| `<loc>` | Zorunlu | Adresin kendisi |
| `<lastmod>` | İsteğe bağlı | Tutarlı ve doğrulanabilir biçimde doğruysa kullanır |
| `<priority>` | İsteğe bağlı | Yok sayar |
| `<changefreq>` | İsteğe bağlı | Yok sayar |

`<lastmod>` için sitemaps.org'un tarifi şöyle: sayfanın son değiştirildiği tarihi taşır, W3C Datetime biçiminde yazılır ve yalnız `YYYY-MM-DD` yeterlidir. Tarih, site haritasının oluşturulduğu gün değil, bağlı sayfanın son değiştirildiği gün olmalıdır. Google bu değerin sayfanın son önemli güncellemesini yansıtmasını bekler: ana içerik, yapılandırılmış veri ya da bağlantılardaki değişiklik. Dosyayı her gün otomatik üreten bir sistem kullanıyorsanız bu noktaya bakın; üretim tarihini `<lastmod>` olarak yazan bir sistem Google'ın aradığı tutarlılığı bozar. Bir yazının ana içeriğini yeniden yazmak ya da sayfaya yeni bağlantılar eklemek son önemli güncellemedir; tek bir noktalama düzeltmesi bizce öyle sayılmaz.

`<priority>` ve `<changefreq>` için emek harcamanıza gerek yok. Google ikisini de yok sayar; sitemaps.org ise `<changefreq>` değerini komut değil ipucu sayar. `<priority>`, sitemaps.org'un tanımıyla bir URL'nin sitenizdeki diğer URL'lere göre önceliğidir: geçerli değerler 0.0 ile 1.0 arasındadır ve varsayılan 0.5'tir. Değer sayfalarınızın başka sitelerin sayfalarıyla nasıl karşılaştırıldığını etkilemez, protokol de atadığınız önceliğin arama sonuçlarındaki konumu etkilemesinin olası olmadığını yazar. Öncelik göreli olduğu için yalnız sitenizin URL'leri arasında seçim yapmaya yarar; bütün URL'lere yüksek değer vermek bu yüzden bir fayda sağlamaz.

## Ne kadar büyüyebilir, bölmek gerekir mi?

Tek bir site haritası sıkıştırılmamış hâliyle en çok 50 MB ya da 50.000 URL olabilir. Dosyayı gzip ile sıkıştırabilirsiniz, ama 50 MB sınırı sıkıştırılmamış dosya için geçerlidir. Daha büyük bir siteniz varsa dosyayı birden çok site haritasına bölersiniz ve isteğe bağlı bir site haritası dizin dosyası oluşturabilirsiniz. Bu sınırlar da zamanla değişebilir. Örneğin listelenecek 120.000 adresi olan kurgusal bir sitede her dosya en çok 50.000 adres taşıyabileceğine göre en az üç dosya gerekir; dosyaları bir dizin dosyasıyla bir arada anmak isteyip istemediğiniz size kalmış.

### Site haritası dizin dosyası

Sınırları aşan bir site için dosya birden çok site haritasına bölünür ve Google'a göre bunları tek seferde göndermek için bir site haritası dizin dosyası kullanılabilir. Dizin dosyasının XML biçimi site haritasına çok benzer, Sitemap Protokolü ile tanımlanır ve site haritası gereksinimleri dizin dosyaları için de geçerlidir. Zorunlu etiketler `sitemapindex` (kök), `sitemap` (her site haritasının üst etiketi) ve `loc` (site haritasının URL'si) etiketleridir; Google bir dizin dosyasının en çok 50.000 `loc` etiketi içerebileceğini yazar. sitemaps.org da dizin dosyasının en çok 50.000 site haritası listeleyebileceğini, 50 MB'tan (52.428.800 bayt) büyük olamayacağını ve sıkıştırılabileceğini ekler; birden fazla dizin dosyanız olabilir.

Google'ın dizin dosyası kuralları dört maddedir:

1. Başvurulan site haritaları dizin dosyasıyla aynı sitede barındırılmalıdır; çapraz site gönderimi kurulduysa bu şart kalkar.
2. Dizin dosyasındaki site haritaları dizin dosyasıyla aynı dizinde ya da site hiyerarşisinde daha aşağıda olmalıdır.
3. İç içe dizin dosyaları, yani bir dizin dosyasının başka bir dizin dosyasına başvurması, desteklenmez.
4. Search Console hesabında her site için en çok 500 dizin dosyası gönderilebilir.

İsteğe bağlı `<lastmod>`, ilgili site haritası dosyasının değiştirildiği zamanı gösterir, W3C Datetime biçiminde olmalıdır ve Google'a göre site haritalarının taranma planlamasına yardımcı olabilir. Birden çok site haritası göndermek, her birinin Search Console'daki arama performansını ayrı izlemek istediğinizde de yararlı olabilir.

## Dosyayı nereye koymalı?

Google, site haritasını sitenin herhangi bir yerinde barındırabileceğinizi söyler, ama Search Console üzerinden göndermediğiniz sürece bir site haritasının yalnız bulunduğu dizinin altındaki dosyaları etkilediğini ekler. Bu yüzden site kökünde yayımlamak önerilir; kökteki bir site haritası sitedeki tüm dosyaları etkileyebilir.

Dosyanın yerini arama motorlarına robots.txt üzerinden de bildirebilirsiniz. sitemaps.org'a göre bu, tam URL'li bir `Sitemap:` satırıyla yapılır ve satır kullanıcı aracısı satırlarından bağımsızdır. Söz diziminin bütününü [robots.txt rehberinde](/blog/robots-txt-nedir-nasil-yazilir) bulabilirsiniz.

## Google'a nasıl ulaştırılır?

Google'a göre site haritası göndermek yalnızca bir ipucudur; Google'ın dosyayı indireceğini ya da sitedeki URL'leri taramak için kullanacağını garanti etmez. Ulaştırmanın dört yolu vardır:

1. Search Console'daki Site Haritaları raporundan göndermek. Rapor, Googlebot'un site haritasına ne zaman eriştiğini ve olası işleme hatalarını görmenizi sağlar.
2. Search Console API ile programatik olarak göndermek.
3. robots.txt dosyasına site haritasının yolunu belirten bir satır eklemek (yukarıdaki `Sitemap:` satırı). Google bunu bir sonraki robots.txt taramasında bulur; birden çok satır ekleyebilirsiniz ve sayısı sınırsızdır.
4. Atom ya da RSS biçimindeki site haritaları için WebSub ile değişiklikleri arama motorlarına duyurmak.

Search Console yardımına göre site haritası "göndermek", dosyanın nerede olduğunu Google'a söylemektir; dosyayı Google'a yükleyemezsiniz. Rapor her site haritası için son isteğin durumunu gösterir: Success (dosya hatasız getirildi ve okundu), Couldn't fetch (Google dosyayı getiremedi) ve Sitemap had X errors (dosya getirildi ve kısmen okundu, bazı hatalar var). Raporda bir site haritasını silmek yalnız rapordaki kaydı kaldırır; Google site haritasını ya da içindeki URL'leri unutmaz.

## Görsel, video ve haber site haritaları

Görsel site haritası, özellikle JavaScript koduyla ulaşılan ve Google'ın başka türlü bulamayabileceği görselleri bildirmenin yoludur. Ayrı bir dosya da mevcut site haritasına görsel etiketleri eklemek de Google için eşit derecede uygundur. Her `<url>` etiketi en çok 1.000 `<image:image>` etiketi içerebilir ve `<image:loc>` zorunludur. Google `<image:caption>`, `<image:geo_location>`, `<image:title>` ve `<image:license>` etiketlerini belgelerinden kaldırmıştır; bu bilgi 1 Aralık 2026'da okunan, 10 Aralık 2025 tarihli sayfaya aittir.

Video site haritası, sayfalarda barındırılan videolar hakkında ek bilgi içeren bir site haritasıdır; Google video site haritalarını önerir, mRSS beslemelerini de destekler. Dosyadaki videolar Googlebot'a erişilebilir olmalıdır: robots.txt ile engellenmemeli, giriş gerektirmemeli ve HTTP ya da FTP gibi desteklenen bir protokolle sunulmalıdır. Ana sayfanın içeriğiyle ilgisiz videolar listelenmemelidir.

Haber site haritası haber yayıncıları içindir. Mevcut dosyayı haber etiketleriyle genişletebilir ya da yalnız haber makalelerine ayrılmış ayrı bir dosya oluşturabilirsiniz; ayrı dosya Search Console'da daha iyi izleme sağlayabilir. Google'ın güncel ifadesine göre yeni makale yayımlandıkça aynı dosya güncellenir ve yalnız son iki günde oluşturulmuş makalelerin URL'leri bulunur. Dosya boş kalırsa Search Console "Empty Sitemap" uyarısı verebilir; Google bunun Arama'da soruna yol açmayacağını söyler.

Bu uzantılar birlikte kullanılabilir: her uzantı için `urlset` etiketinin `xmlns` özniteliğiyle ilgili ad alanı bildirilir. Sayfanın dil ve bölge sürümlerini bildirmek için de site haritası kullanılabilir; Google HTML, HTTP başlığı ve site haritası yöntemlerini eşdeğer sayar, ama bu konunun ayrıntısı bu yazının dışında kalıyor.

## Yayımlamadan önce kontrol listesi

1. Dosya UTF-8 kodlu mu, XML'deki özel karakterler kaçışlandı mı?
2. Her adres mutlak mı ve sonuçlarda görünmesini istediğiniz bir sayfaya mı çıkıyor?
3. Aynı içeriğe giden adreslerden yalnız kanonik olanı mı listelediniz?
4. `<lastmod>` değerleri gerçekten sayfaların son önemli değişiklik tarihini mi yansıtıyor?
5. Dosya 50.000 adresin ya da sıkıştırılmamış 50 MB'ın altında mı?
6. Dosya sitenin kökünde mi yayımlandı?
7. Dizin dosyası kullanıyorsanız başvurulan site haritaları aynı sitede ve aynı dizinde ya da altında mı, iç içe dizin dosyası var mı?

Bu yedi maddeyi geçtiyseniz dosyayı yayımlayabilirsiniz. Bundan sonraki somut adımınız, dosyayı tarayıcınızda açıp adresleri örnekleyerek kontrol etmek ve Search Console'daki Site Haritaları raporundan göndermek olsun.

Yeni sayfaları arama motorlarına hızlıca bildirmek isterseniz IndexNow adlı ayrı bir mekanizma var. IndexNow site haritasının yerine geçmez; gönderilen URL'nin alındığını gösteren HTTP 200 yanıtı dizinleneceği anlamına da gelmez. Kurulumunu [IndexNow yazımızda](/blog/indexnow-nedir-nasil-kurulur), yapay zekâ destekli aramalarla ilişkisini [Perplexity ve Bing/Copilot yazısında](/blog/perplexity-ve-bing-copilot-kaynak-olmak) ele aldık.

## Sıkça Sorulan Sorular

### Hangi biçimlerde site haritası hazırlanabilir?

Google, sitemaps protokolünde tanımlı biçimleri destekler: XML, RSS/mRSS/Atom 1.0 ve her satıra bir URL yazılan düz metin dosyası. Google'ın bu biçimlerden birine tercihi yoktur.

### Site haritası dosyası alt dizinde durursa hangi adresleri içerebilir?

sitemaps.org'a göre dosyanın konumu, ona eklenebilecek URL kümesini belirler. `http://example.com/catalog/sitemap.xml` dosyası `http://example.com/catalog/` ile başlayan adresleri içerebilir, ama `http://example.com/images/` ile başlayanları içeremez.

### Site haritası hazırlarsam sıralamam yükselir mi?

Google'ın belgelerinde site haritasının sıralamayı artırdığını söyleyen bir ifade bulamadık; belge dosyanın keşfe ve taramaya yardım ettiğini anlatıyor. Bir sayfa taranmıyor ya da dizinlenmiyorsa sebebini ayrıca araştırmanız gerekir.

## Kaynaklar

- [Google Search Central, Learn about sitemaps](https://developers.google.com/search/docs/crawling-indexing/sitemaps/overview) (erişim: 01.12.2026)
- [Google Search Central, Build and submit a sitemap](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap) (erişim: 01.12.2026)
- [sitemaps.org, Sitemap protocol](https://www.sitemaps.org/protocol.html) (erişim: 01.12.2026)
- [Google Search Central, Manage your sitemaps with a sitemap index file](https://developers.google.com/search/docs/crawling-indexing/sitemaps/large-sitemaps) (erişim: 01.12.2026)
- [Search Console Yardım, Sitemaps report](https://support.google.com/webmasters/answer/7451001) (erişim: 01.12.2026)
- [Google Search Central, Image sitemaps](https://developers.google.com/search/docs/crawling-indexing/sitemaps/image-sitemaps) (erişim: 01.12.2026)
- [Google Search Central, Video sitemaps and alternatives](https://developers.google.com/search/docs/crawling-indexing/sitemaps/video-sitemaps) (erişim: 01.12.2026)
- [Google Search Central, News sitemaps](https://developers.google.com/search/docs/crawling-indexing/sitemaps/news-sitemap) (erişim: 01.12.2026)
- [Google Search Central, How to combine sitemap extensions](https://developers.google.com/search/docs/crawling-indexing/sitemaps/combine-sitemap-extensions) (erişim: 01.12.2026)
- [Google Search Central, Tell Google about localized versions of your page](https://developers.google.com/search/docs/specialty/international/localized-versions) (erişim: 01.12.2026)
- [IndexNow, Documentation](https://www.indexnow.org/documentation) (erişim: 01.12.2026)
