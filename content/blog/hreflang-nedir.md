---
title: "hreflang Nedir, Nasıl Eklenir? Çok Dilli Sitelerde Dil ve Bölge Sürümlerini Google'a Bildirme"
seoTitle: "hreflang Nedir, Nasıl Eklenir?"
slug: "hreflang-nedir"
category: "rehber"
description: "Türkçe ve İngilizce sayfalarınızı Google'a nasıl bildirirsiniz? hreflang'ın üç yöntemi, dil ve bölge kodları, x-default ve en sık yapılan hreflang hataları."
keywords: ["hreflang nedir", "hreflang nasıl eklenir", "çok dilli site seo", "x-default nedir", "hreflang hataları"]
publishedAt: "2026-12-09"
updatedAt: "2026-12-09"
author: "Arda Kaya"
relatedServices: ["seo", "web-tasarim"]
---

# hreflang Nedir, Nasıl Eklenir? Çok Dilli Sitelerde Dil ve Bölge Sürümlerini Google'a Bildirme

hreflang, bir sayfanın farklı dil ya da bölge için hazırlanmış sürümlerini Google'a bildiren bir işarettir. Google'ın [yerelleştirilmiş sürümler belgesine](https://developers.google.com/search/docs/specialty/international/localized-versions) göre bu işaret, Google'ın bu sayfaların aynı içeriğin yerelleştirilmiş çeşitleri olduğunu anlamasını sağlar. Google da kullanıcının tarayıcı ayarlarına göre uygun sürümü arama sonucunda gösterir.

Türkçe sitesinin yanında İngilizce ya da Almanca sayfalar açan bir işletme için hreflang, yabancı ziyaretçinin Türkçe sayfaya, Türk ziyaretçinin İngilizce sayfaya düşmesini önlemenin yoludur. Bu yazı hreflang'ın ne zaman gerektiğini, üç ekleme yöntemini, kodların nasıl yazıldığını ve en sık yapılan hataları anlatıyor. Kaynak, Google Search Central belgesidir (son güncelleme 21 Eylül 2026); 9 Aralık 2026'da okundu.

## hreflang ne zaman gerekir?

Google belgesi, alternatif sürümleri belirtmenin önerildiği üç örnek senaryo sayar:

- Ana içeriği tek dilde tutup yalnızca şablonu, yani gezinme menüsü ve altbilgi gibi bölümleri çeviriyorsanız. Belgeye göre forum gibi kullanıcıların içerik ürettiği sayfalar genellikle böyle yapar.
- Aynı dilde, küçük bölgesel farklarla benzer içerik sunuyorsanız. Belgenin örneği ABD, Birleşik Krallık ve İrlanda için hazırlanmış İngilizce içeriktir.
- Sitenizin içeriği birden fazla dile tamamen çevrilmişse. Örneğin her sayfanın hem Almanca hem İngilizce sürümü varsa.

Belge kopya içerik konusunda da bir ayrım yapar: yerelleştirilmiş sürümler, yalnızca sayfanın ana içeriği çevrilmeden kaldıysa kopya sayılır. Yani ilk senaryodaki gibi yalnızca menüsü çevrilmiş sayfalar kopya sayılır, ana içeriği tamamen çevrilmiş sürümler sayılmaz. Kopya içerik ve kanonik URL kavramını [canonical etiketi yazımızda](/blog/canonical-etiketi-nedir) anlattık.

## Google dili hreflang'dan mı anlar?

Hayır. Google belgesine göre Google bir sayfanın dilini tespit etmek için ne hreflang'ı ne de HTML `lang` niteliğini kullanır; dili algoritmalarla belirler. hreflang'ın işi, sayfanın dilini söylemek değil, hangi sayfaların birbirinin karşılığı olduğunu göstermektir.

Benzer bir kural adresler için de geçerlidir. Belgedeki örnekte `en-gb.example.com` gibi alt alan adlarındaki dil işaretlerinin Google tarafından hedef kitleyi belirlemek için kullanılmadığı, hedef kitlenin açıkça eşleştirilmesi gerektiği yazılıdır.

## Üç yöntem

Google'a göre dil ve bölge sürümlerini bildirmenin üç yolu vardır ve üçü Google açısından eşdeğerdir. Belge, üçünü aynı anda kullanmanın aramada bir faydası olmadığını, aksine üç ayrı uygulamayı yönetmeyi zorlaştırabileceğini yazar.

| Yöntem | Nereye eklenir | Ne zaman uygundur |
|---|---|---|
| HTML `<link>` etiketi | Her sayfanın `<head>` bölümü | Site haritanız yoksa ya da HTTP başlığı ayarlayamıyorsanız |
| HTTP `Link:` başlığı | Sunucunun yanıt başlığı | PDF gibi HTML olmayan dosyalar için |
| XML site haritası | Her URL'nin `<url>` öğesi | Çok sayıda sayfayı tek yerden yönetmek için |

HTTP başlığıyla sayfa dışı bilgi verme mantığını [robots meta ve X-Robots-Tag yazımızda](/blog/robots-meta-ile-x-robots-tag-farki) da görebilirsiniz.

## Adım 1: Kodları doğru yazın

Belgeye göre hreflang değeri bir ya da isteğe bağlı olarak iki koddan oluşur ve kodlar kısa çizgiyle ayrılır:

- İlk kod dili gösterir ve ISO 639-1 listesinden olmalıdır. Kodlar, ISO 639-2 için dil kodlama kuruluşu (Language Coding Agency) olarak atanan ABD Kongre Kütüphanesi'nin ISO 639-1 kodlarını da gösteren [kod listesinde](https://www.loc.gov/standards/iso639-2/php/code_list.php) görülebilir: Türkçe için `tr`, İngilizce için `en`, Almanca için `de`.
- İkinci kod isteğe bağlıdır, bölgeyi gösterir ve ISO 3166-1 Alpha 2 listesinden olmalıdır. Google belgesi Türkiye ya da Almanya için kod örneği vermez; Birleşmiş Milletler İstatistik Bölümü'nün ISO alpha-2 kodlarını da gösteren [M49 ülke listesine](https://unstats.un.org/unsd/methodology/m49/overview/) göre Türkiye için `TR`, Almanya için `DE`, Avusturya için `AT` kullanılır.

Bu iki listede olmayan kodlar desteklenmez; belgenin örneği `es-419`'dur. Değer büyük-küçük harf duyarlı değildir, ama belgeye göre bölge kodunu büyük harfle yazmak ISO kuralına uyar.

En sık hata, yalnızca ülke kodu yazmaktır. Belgeye göre ülke kodu tek başına belirtilemez; ilk kod her zaman dildir ve Google dili ülke kodundan otomatik olarak çıkarmaz. Belgenin örneğinde Belçika için `be` yazmak yanlıştır, çünkü `be` Belarusça'nın dil kodudur. Belçika'daki Fransızca konuşan kullanıcılar için doğru değer `fr-BE`'dir.

Bir işletme için pratik örnekler:

- `tr`: Bölge fark etmeksizin Türkçe içerik
- `en`: Bölge fark etmeksizin İngilizce içerik
- `de-DE`: Almanya'daki kullanıcılar için Almanca içerik
- `de-AT`: Avusturya'daki kullanıcılar için Almanca içerik

Bu örnekler belgedeki kural ve örneklerin Türkiye'deki bir işletmeye uyarlanmış halidir.

## Adım 2: Her sürüm kendini ve diğerlerini listelesin

Google'ın tüm yöntemler için koyduğu kurallar şunlardır:

1. Her dil sürümü hem kendini hem de diğer tüm dil sürümlerini listelemelidir.
2. Alternatif URL'ler tam yazılmalıdır, protokol dahil: `https://example.com/foo` doğrudur, `//example.com/foo` ya da `/foo` değildir.
3. Alternatif URL'lerin aynı alan adında olması gerekmez.
4. İki sayfa birbirini göstermiyorsa etiketler yok sayılır.

Dördüncü kuralın nedeni belgede açıklanır: başka bir sitedeki birinin kendini sizin sayfanızın alternatif sürümü olarak gösterememesi için. HTML yöntemiyle Türkçe ve İngilizce iki sürümü olan bir hizmet sayfasının `<head>` bölümü şöyle olur; iki sayfada da aynı satırlar bulunur:

```html
<link rel="alternate" hreflang="tr" href="https://ornek.com.tr/hizmetler" />
<link rel="alternate" hreflang="en" href="https://ornek.com.tr/en/services" />
<link rel="alternate" hreflang="x-default" href="https://ornek.com.tr/hizmetler" />
```

Belgeye göre bu `<link>` etiketleri iyi biçimlendirilmiş bir `<head>` bölümünün içinde olmalıdır. Emin değilseniz belge, işlenmiş sayfanın kodunu bir HTML doğrulayıcıya yapıştırmayı önerir. hreflang ek açıklamalarını `media` gibi başka niteliklerle aynı `<link>` etiketinde birleştirmemek gerekir.

## Adım 3: x-default ile yedek sayfa belirleyin

Belgeye göre ayrılmış `x-default` değeri, kullanıcının tarayıcı ayarıyla başka hiçbir dil ya da bölge eşleşmediğinde kullanılır. Google bu değeri, dil ayarları sitenizin yerelleştirilmiş sürümlerinin hiçbirine uymayan kullanıcılar için yedek sayfayı belirtmek amacıyla önerir. Belge, `x-default`'un her sayfada kullanılabileceğini ama dil seçici sayfalar için tasarlandığını ve en iyi orada çalıştığını yazar.

Yukarıdaki örnekte `x-default` Türkçe sayfayı gösteriyor; yani Fransızca tarayıcı kullanan bir ziyaretçi Türkçe sayfayı görür. Dil seçici bir giriş sayfanız varsa `x-default`'u ona yöneltmek daha uygundur. Bu tercih örneğe özgüdür.

## Adım 4: Site haritasında hreflang

Çok sayıda sayfa için site haritası yöntemi daha kolay yönetilebilir. Belgeye göre her URL için ayrı bir `<url>` öğesi oluşturulur ve her öğe, kendisi dahil tüm dil sürümlerini `<xhtml:link rel="alternate" hreflang="...">` alt öğeleriyle listeler. Üç sürümü olan bir sayfa için site haritasında üç `<url>` girdisi olur ve her birinde aynı üç alt öğe bulunur. Site haritasının kök öğesinde `xmlns:xhtml="http://www.w3.org/1999/xhtml"` ad alanı tanımlanmalıdır.

Belgeye göre bu alt öğeler site haritasının URL sınırına sayılmaz ve sıraları önemli değildir; ama hataları kolay bulmak için aynı sırada tutmak isteyebilirsiniz. Genel site haritası kurallarını [site haritası yazımızda](/blog/sitemap-xml-nedir-nasil-hazirlanir) anlattık.

## En sık yapılan hatalar

Google belgesi üç yaygın hatayı listeler:

- Eksik dönüş bağlantısı: X sayfası Y sayfasını gösteriyorsa Y de X'i göstermelidir. Bu tüm sayfalarda sağlanmazsa ek açıklamalar yok sayılabilir ya da yanlış yorumlanabilir.
- Yanlış dil kodu: Dil ISO 639-1, isteğe bağlı bölge ISO 3166-1 Alpha 2 biçiminde olmalıdır; yalnızca bölge yazmak geçersizdir.
- Yanlış bölge kodu: Başka bir amaçla ayrılmış kodlar kullanılırsa Google bu kısmı yok sayar. Belgenin örneklerine göre `EU`, `UN` ya da `UK` kodlarının Google Arama'da etkisi yoktur. Birleşik Krallık için doğru kod `GB`'dir.

Büyük sitelerde her dil için eksiksiz çift yönlü bağlantı kurmak zorlaşırsa belge bir kolaylık tanır: bazı sayfalarda bazı dilleri atlayabilirsiniz ve Google birbirini gösteren sayfaları yine işler. Ancak belgeye göre yeni eklenen dil sayfalarının, sitenin asıl ya da baskın diliyle çift yönlü bağlanması önemlidir.

## Sıkça Sorulan Sorular

### Sitemin yalnızca Türkçe sürümü var, hreflang gerekir mi?

Hayır. Google belgesindeki üç örnek senaryonun hepsi, bir sayfanın birden fazla dil ya da bölge sürümü olmasını varsayar. Tek dilli, tek bölgeli bir sitede birbirinin karşılığı olan sayfa yoktur.

### hreflang için Google'ın bir test aracı var mı?

Bu yazıda kullanılan Google belgesi bir Google aracı önermez. Belge, hreflang hatalarını ayıklamak için üçüncü taraf araçlar listeler ve bu araçların Google tarafından bakımının yapılmadığını ya da denetlenmediğini belirtir.

### Çince gibi farklı yazı sistemi olan diller nasıl yazılır?

Belgeye göre yazı sistemi bölge kodundan çıkarılır; örneğin `zh-TW` için Geleneksel Çince. İsterseniz yazı sistemini ISO 15924 koduyla açıkça da yazabilirsiniz: `zh-Hant` Geleneksel, `zh-Hans` Basitleştirilmiş Çince içindir.

## Kaynaklar

Erişim tarihi: 9 Aralık 2026.

- [Google Search Central, Tell Google about localized versions of your page](https://developers.google.com/search/docs/specialty/international/localized-versions)
- [Library of Congress, ISO 639-2 ve ISO 639-1 dil kodları listesi](https://www.loc.gov/standards/iso639-2/php/code_list.php)
- [UN Statistics Division, Standard country or area codes (M49), ISO alpha-2 sütunu](https://unstats.un.org/unsd/methodology/m49/overview/)
