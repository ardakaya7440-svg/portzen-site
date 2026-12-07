---
title: "Yapılandırılmış Veri Nedir? JSON-LD, Microdata ve RDFa Örnekleriyle"
seoTitle: "Yapılandırılmış Veri Nedir? Biçimler ve Örnekler"
slug: "yapilandirilmis-veri-nedir"
category: "rehber"
description: "Yapılandırılmış veri nedir? Google'ın JSON-LD, Microdata ve RDFa tanımları, örnek işaretleme, zorunlu ve önerilen özellikler, test araçları ve vakalar."
keywords: ["yapılandırılmış veri nedir", "structured data nedir", "json-ld microdata rdfa farkı", "zengin sonuç nedir", "rich results test"]
publishedAt: "2026-12-07"
updatedAt: "2026-12-07"
author: "Arda Kaya"
relatedServices: ["seo", "web-tasarim"]
---

# Yapılandırılmış Veri Nedir? JSON-LD, Microdata ve RDFa Örnekleriyle

Google'a göre Google Arama bir sayfanın içeriğini anlamak için çok çalışır ve siz sayfaya yapılandırılmış veri ekleyerek sayfanın anlamı hakkında Google'a açık ipuçları verebilirsiniz ("You can help us by providing explicit clues about the meaning of a page to Google by including structured data on the page"). Google'ın [giriş sayfası](https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data) yapılandırılmış veriyi, bir sayfa hakkında bilgi vermek ve sayfa içeriğini sınıflandırmak için standart bir biçim olarak tanımlar. Bu belgenin tarihi "Last updated 2025-12-10 UTC", genel yönergeler sayfasının tarihi "Last updated 2026-07-10 UTC"dir; erişim tarihi 7 Aralık 2026'dır.

## Yapılandırılmış veri sayfada nerede durur?

Google'a göre yapılandırılmış veri, bilginin uygulandığı sayfanın içine, sayfa içi işaretleme olarak yazılır ve sayfadaki yapılandırılmış veri o sayfanın içeriğini tarif eder. Google web'de bulduğu bu veriyi sayfanın içeriğini anlamak için kullanır. Giriş sayfasının örneği bir tarif sayfasıdır: malzeme, kalori ve pişirme süresi gibi öğeler işaretlendiğinde kullanıcılar tarifi bu öğelerle arayabilir ("users can search for your recipe by ingredient, calorie count, cook time, and so on"). Sayfa, yapılandırılmış veri eklemenin kullanıcılar için daha ilgi çekici arama sonuçlarına, yani zengin sonuçlara (rich results) olanak tanıyabileceğini yazar.

Google'a göre Google Arama yapılandırılmış verisinin çoğu schema.org sözcük dağarcığını kullanır, ama Google Arama davranışı için schema.org belgeleri yerine Google Search Central belgeleri esas alınmalıdır; schema.org'da Google Arama'nın gerektirmediği, başka arama motorları ya da araçlar için yararlı olabilecek başka öznitelik ve nesneler vardır. schema.org'un kendi başlangıç rehberi sözcük dağarcığını şöyle tanıtır: schema.org, Google, Microsoft, Yandex ve Yahoo! gibi büyük arama motorlarının anlayabileceği biçimde sayfaları işaretlemek için kullanılabilecek ortak sözcük dağarcıkları koleksiyonu sağlar ve bu sözcük dağarcığı Microdata, RDFa ya da JSON-LD biçimleriyle birlikte kullanılır.

## Üç biçim: JSON-LD, Microdata ve RDFa

Google'ın genel yönergeleri, zengin sonuçlara uygun olmak için sayfaların üç desteklenen biçimden biriyle işaretlenmesini ister: JSON-LD (önerilen), Microdata ya da RDFa. Giriş sayfası üçünü tarif eder:

| Biçim | Google'ın tarifi |
|---|---|
| JSON-LD (önerilen) | HTML sayfasının `head` ve `body` öğelerindeki `script` etiketine gömülen bir JavaScript gösterimi. İşaretleme kullanıcıya görünen metinle iç içe geçmediği için iç içe veri öğelerini ifade etmek kolaydır |
| Microdata | Yapılandırılmış veriyi HTML içeriğinin içine yerleştirmek için kullanılan açık topluluk HTML belirtimi. RDFa gibi, açığa çıkarmak istediğiniz özellikleri adlandırmak için HTML etiket niteliklerini kullanır; genellikle `body` öğesinde kullanılır ama `head` öğesinde de kullanılabilir |
| RDFa | Arama motorları için tarif etmek istediğiniz, kullanıcıya görünen içeriğe karşılık gelen HTML etiket nitelikleri getirerek bağlantılı veriyi destekleyen bir HTML5 uzantısı. Yaygın olarak sayfanın hem `head` hem `body` bölümlerinde kullanılır |

Google'a göre JavaScript koduyla ya da içerik yönetim sistemindeki gömülü bileşenlerle sayfaya dinamik olarak eklenen JSON-LD verisi de okunabilir. Google'ın genel önerisi, sizin için uygulaması ve bakımı en kolay biçimi kullanmaktır (çoğu durumda bu JSON-LD'dir) ve işaretleme geçerli olduğu ve özelliğin belgelerine uygun uygulandığı sürece üç biçim de Google için eşit derecede uygundur. JSON-LD'nin neden önerildiği ve Article işaretlemesinde nasıl kullanıldığı [Article yapılandırılmış verisi rehberinde](/blog/article-yapilandirilmis-veri) ayrıntılıdır.

## JSON-LD örneği

Google'ın giriş sayfasındaki örnek, JSON-LD'nin sayfaya `head` bölümündeki bir `script` öğesinin içinde, türü `application/ld+json` olacak biçimde yazıldığını gösterir. Örnekteki adresler Google'ın örnek alan adı example.com'dur.

```
<html>
  <head>
    <title>Non-Alcoholic Piña Colada</title>
    <script type="application/ld+json">
    {
      "@context": "https://schema.org/",
      "@type": "Recipe",
      "name": "Non-Alcoholic Piña Colada",
      "image": [
      "https://example.com/photos/1x1/photo.jpg",
      "https://example.com/photos/4x3/photo.jpg",
      "https://example.com/photos/16x9/photo.jpg"
      ],
      "author": {
        "@type": "Person",
        "name": "Mary Stone"
      },
      "datePublished": "2024-03-10",
      "description": "This non-alcoholic pina colada is everyone's favorite!",
      "recipeCuisine": "American",
      "prepTime": "PT1M",
      "cookTime": "PT2M",
      "totalTime": "PT3M",
      "keywords": "non-alcoholic",
      "recipeYield": "4 servings",
      "recipeCategory": "Drink",
      "nutrition": {
        "@type": "NutritionInformation",
        "calories": "120 calories"
      },
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": 5,
        "ratingCount": 18
      },
      "recipeIngredient": [
        "400ml of pineapple juice",
        "100ml cream of coconut",
        "ice"
      ],
      "recipeInstructions": [
        {
          "@type": "HowToStep",
          "name": "Blend",
          "text": "Blend 400ml of pineapple juice and 100ml cream of coconut until smooth.",
          "url": "https://example.com/non-alcoholic-pina-colada#step1",
          "image": "https://example.com/photos/non-alcoholic-pina-colada/step1.jpg"
        },
        {
          "@type": "HowToStep",
          "name": "Fill",
          "text": "Fill a glass with ice.",
          "url": "https://example.com/non-alcoholic-pina-colada#step2",
          "image": "https://example.com/photos/non-alcoholic-pina-colada/step2.jpg"
        },
        {
          "@type": "HowToStep",
          "name": "Pour",
          "text": "Pour the pineapple juice and coconut mixture over ice.",
          "url": "https://example.com/non-alcoholic-pina-colada#step3",
          "image": "https://example.com/photos/non-alcoholic-pina-colada/step3.jpg"
        }
      ],
      "video": {
        "@type": "VideoObject",
        "name": "How to Make a Non-Alcoholic Piña Colada",
        "description": "This is how you make a non-alcoholic piña colada.",
        "thumbnailUrl": [
          "https://example.com/photos/1x1/photo.jpg",
          "https://example.com/photos/4x3/photo.jpg",
          "https://example.com/photos/16x9/photo.jpg"
         ],
        "contentUrl": "https://www.example.com/video123.mp4",
        "embedUrl": "https://www.example.com/videoplayer?video=123",
        "uploadDate": "2024-02-05T08:00:00+08:00",
        "duration": "PT1M33S",
        "interactionStatistic": {
          "@type": "InteractionCounter",
          "interactionType": { "@type": "WatchAction" },
          "userInteractionCount": 2347
        },
        "expires": "2024-02-05T08:00:00+08:00"
       }
    }
    </script>
  </head>
  <body>
  </body>
</html>
```

## Microdata örneği

schema.org'un başlangıç rehberi Microdata'yı bir film sayfası üzerinden kademeli anlatır. Başlangıç noktası işaretlemesiz HTML'dir:

```
<div>
 <h1>Avatar</h1>
 <span>Director: James Cameron (born August 16, 1954)</span>
 <span>Science fiction</span>
 <a href="../movies/avatar-theatrical-trailer.html">Trailer</a>
</div>
```

Rehbere göre öğenin türü `itemscope`'tan hemen sonra `itemtype` niteliğiyle belirtilir ve özellikleri etiketlemek için `itemprop` niteliği kullanılır:

```
<div itemscope itemtype ="https://schema.org/Movie">
  <h1 itemprop="name">Avatar</h1>
  <span>Director: <span itemprop="director">James Cameron</span> (born August 16, 1954)</span>
  <span itemprop="genre">Science fiction</span>
  <a href="../movies/avatar-theatrical-trailer.html" itemprop="trailer">Trailer</a>
</div>
```

Bir özelliğin değeri başka bir öğeyse, ilgili `itemprop`'tan hemen sonra yeni bir `itemscope` başlatılır. Rehberin örneğinde yönetmen, kendi türü olan bir `Person` öğesidir:

```
<div itemscope itemtype ="https://schema.org/Movie">
  <h1 itemprop="name">Avatar</h1>
  <div itemprop="director" itemscope itemtype="https://schema.org/Person">
  Director: <span itemprop="name">James Cameron</span> (born <span itemprop="birthDate">August 16, 1954</span>)
  </div>
  <span itemprop="genre">Science fiction</span>
  <a href="../movies/avatar-theatrical-trailer.html" itemprop="trailer">Trailer</a>
</div>
```

Google, yapılandırılmış veriye yeniyseniz schema.org'un başlangıç rehberine bakılabileceğini; rehber Microdata'ya odaklansa da temel fikirlerin JSON-LD ve RDFa için de geçerli olduğunu yazar.

## İç içe ve tek tek öğeler

Google'a göre Google Arama bir sayfadaki birden çok öğeyi, iç içe ya da tek tek belirtilmiş olsun, anlar. Genel yönergelerin iki örneği kodlarıyla şöyledir. Yönerge şu uyarıyı ekler: öğeleri birbirine bağlamazsanız Google Arama videonun bir Tarif zengin sonucu olarak gösterilebileceğini bilemeyebilir ("If you didn't link the items together, Google Search may not know that it can show the video as a Recipe rich result"). BreadcrumbList işaretlemesinin kendisi [ekmek kırıntısı verisi rehberinde](/blog/breadcrumb-ekmek-kirintisi-verisi) anlatılıyor.

İç içe örnek (Google'ın genel yönergelerinden): `Recipe` ana öğe, `aggregateRating` ve `video` onun içinde.

```
<html>
  <head>
    <title>How To Make Banana Bread</title>
    <script type="application/ld+json">
    {
      "@context": "https://schema.org/",
      "@type": "Recipe",
      "name": "Banana Bread Recipe",
      "image": [
        "https://example.com/photos/1x1/photo.jpg",
        "https://example.com/photos/4x3/photo.jpg",
        "https://example.com/photos/16x9/photo.jpg"
      ],
      "description": "The best banana bread recipe you'll ever find! Learn how to use up all those extra bananas.",
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": 4.7,
        "ratingCount": 123
      },
      "video": {
        "@type": "VideoObject",
        "name": "How To Make Banana Bread",
        "description": "This is how you make banana bread, in 5 easy steps.",
        "contentUrl": "https://www.example.com/video123.mp4"
       }
    }
    </script>
  </head>
  <body>
  </body>
</html>
```

Tek tek öğeler örneği: aynı sayfada bir `Recipe` ve bir `BreadcrumbList`, bir dizinin içinde ayrı nesneler olarak.

```
<html>
  <head>
    <title>How To Make Banana Bread</title>
    <script type="application/ld+json">
    [{
      "@context": "https://schema.org/",
      "@type": "Recipe",
      "name": "Banana Bread Recipe",
      "description": "The best banana bread recipe you'll ever find! Learn how to use up all those extra bananas.",
      "image": [
        "https://example.com/photos/1x1/photo.jpg",
        "https://example.com/photos/4x3/photo.jpg",
        "https://example.com/photos/16x9/photo.jpg"
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [{
        "@type": "ListItem",
        "position": 1,
        "name": "Recipes",
        "item": "https://example.com/recipes"
      },{
        "@type": "ListItem",
        "position": 2,
        "name": "Bread recipes",
        "item": "https://example.com/recipes/bread-recipes"
      },{
        "@type": "ListItem",
        "position": 3,
        "name": "How To Make Banana Bread"
      }]
    }]
    </script>
  </head>
  <body>
  </body>
</html>
```

## Zorunlu ve önerilen özellikler

Google'a göre bir nesnenin gelişmiş görünümle Google Arama'da görünmeye uygun olması için gerekli tüm özellikler eklenmelidir; zorunlu özellikleri eksik olan öğeler zengin sonuç için uygun değildir. Önerilen özellikler için kural şöyledir: sağladığınız önerilen özellik sayısı arttıkça sonucun kullanıcı için kalitesi yükselir ve zengin sonuç sıralaması ek bilgiyi dikkate alır; ancak Google, olası her önerilen özelliği eksik, hatalı biçimli ya da yanlış veriyle sağlamaya çalışmaktansa daha az ama eksiksiz ve doğru özellik sağlamanın daha önemli olduğunu yazar. Google, işaretleme için schema.org'da tanımlanmış, uygulanabilir en spesifik tür ve özellik adlarını kullanmaya çalışmanızı da ister. Yapılandırılmış veride belirtilen tüm görsel URL'leri taranabilir ve dizine eklenebilir olmalıdır.

## Yapılandırılmış veri nasıl test edilir?

Google, yapılandırılmış verinizi doğrulamak için Zengin Sonuçlar Testi'ni (Rich Results Test) önerir; test bazı durumlarda bir özelliğin Google Arama'daki önizlemesini de gösterir ve çoğu özelliği önizleyebilirsiniz. Giriş sayfasındaki kural iki aşamalıdır: yapılandırılmış veriyi geliştirme sırasında Zengin Sonuçlar Testi ile, yayından sonra Zengin sonuç durumu raporlarıyla kontrol edin; çünkü sayfalar şablon ya da sunum sorunları nedeniyle yayından sonra bozulabilir.

Etkiyi ölçmek için Google'ın önerdiği yol, sitenizdeki birkaç sayfada önce-sonra testi yapmaktır ("run a before and after test on a few pages on your site"). İşaretlemenin geçerli olduğunu ve Google'ın yapılandırılmış veriyi bulduğunu sayfanızda URL Denetleme aracıyla doğrulayabilirsiniz.

## Yapılandırılmış veri ne vaat eder, ne etmez?

Google'ın genel yönergelerinde iki cümle yan yana durur: yapılandırılmış veri kullanmak bir özelliğin bulunmasını mümkün kılar ama bulunacağını garanti etmez ("Using structured data enables a feature to be present, it does not guarantee that it will be present"). Google algoritması arama sonuçlarını, arama geçmişi, konum ve cihaz türü gibi birçok değişkene bağlı olarak kullanıcı için en iyi deneyim olduğunu düşündüğü biçimde uyarlar.

Giriş sayfası aynı konuda vakalar aktarır ve bunlar Google'ın kendi sayfasında listelenen vakalardır: Rotten Tomatoes'un 100.000 sayfaya yapılandırılmış veri ekleyip %25 daha yüksek tıklama oranı ölçtüğü; The Food Network'ün sayfalarının %80'ini arama özelliklerini etkinleştirmek için dönüştürüp ziyarette %35 artış gördüğü; Nestlé'nin zengin sonuç olarak görünen sayfaların zengin sonuç olmayanlardan %82 daha yüksek tıklama oranına sahip olduğunu ölçtüğü; Rakuten'in yapılandırılmış veri uygulanan sayfalarda kullanıcıların 1,5 kat daha fazla zaman geçirdiğini bulduğu. Bunlar tek tek sitelerin ölçümleridir; hiçbiri başka bir site için bir sonucu garanti etmez.

## Sayfada görünmeyen bilgi işaretlenmez

Google'ın kuralı şudur: yapılandırılmış veri sayfa içeriğinin gerçek bir temsili olmalıdır ("Your structured data must be a true representation of the page content"). Genel yönergeler alakasız veriye iki örnek verir: bir spor canlı yayın sitesinin yayınları yerel etkinlik diye etiketlemesi ve bir marangozluk sitesinin talimatları tarif diye etiketlemesi. Kuralın ayrıntıları (görünmeyen içerik, manuel işlem) [FAQ şeması yazısında](/blog/faq-schema-halen-ise-yariyor-mu) anlatılıyor.

## CMS kullanıyorsanız

Google'a göre bir içerik yönetim sistemi kullanıyorsanız HTML'i doğrudan düzenleyemeyebilirsiniz; CMS'inizin bir arama motoru ayar sayfası olabilir ya da yapılandırılmış veriyi belirtmenizi sağlayan bir eklenti kurabilirsiniz.

## Sıkça Sorulan Sorular

### schema.org belgesine mi, Google belgesine mi güvenmeliyim?

Google Arama davranışı için Google Search Central belgelerine; Google, bunları schema.org belgelerinden daha belirleyici sayar. schema.org'da Google Arama'nın gerektirmediği ek öznitelikler ve nesneler bulunur.

### Süresi geçmiş bir kampanyayı işaretli bırakırsam ne olur?

Google güncel bilgi sağlanmasını ister ve artık geçerli olmayan zamana duyarlı içerik için zengin sonuç göstermeyeceğini yazar ("We won't show a rich result for time-sensitive content that is no longer relevant").

### data-vocabulary.org işaretlemesi hâlâ geçerli mi?

Google'a göre data-vocabulary.org işaretlemesi artık Google zengin sonuç özellikleri için uygun değildir.

## Kaynaklar

- [Google Search Central, Intro to how structured data markup works](https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data) (erişim: 07.12.2026; sayfa son güncelleme 10 Aralık 2025)
- [Google Search Central, General structured data guidelines](https://developers.google.com/search/docs/appearance/structured-data/sd-policies) (erişim: 07.12.2026; sayfa son güncelleme 10 Temmuz 2026)
- [Schema.org, Getting started with schema.org using Microdata](https://schema.org/docs/gs.html) (erişim: 07.12.2026; sayfada sürüm ya da tarih yok)
