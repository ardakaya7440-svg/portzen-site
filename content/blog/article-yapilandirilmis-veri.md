---
title: "Article Yapılandırılmış Verisi Nasıl Eklenir? Blog Yazısı Örneği"
seoTitle: "Article Yapılandırılmış Verisi Nasıl Eklenir?"
slug: "article-yapilandirilmis-veri"
category: "rehber"
description: "Blog yazınıza Article (BlogPosting) yapılandırılmış verisini JSON-LD ile adım adım ekleyin: Google'ın önerdiği alanlar, tarih biçimi, görsel ve yazar kuralları."
keywords: ["article yapılandırılmış verisi nasıl eklenir", "blogposting json-ld", "article schema", "blog yazısı yapılandırılmış veri", "json-ld örneği"]
publishedAt: "2026-12-01"
updatedAt: "2026-12-01"
author: "Arda Kaya"
relatedServices: ["seo", "web-tasarim"]
---

# Article Yapılandırılmış Verisi Nasıl Eklenir? Blog Yazısı Örneği

İşaretlemeye başlamadan önce yazı sayfanızda başlığın, yazar adının ve yayın tarihinin okura görünür durduğunu kontrol edin. Google'ın yönergesi, yapılandırılmış verinin sayfa içeriğinin doğru bir temsili olmasını ve okura görünmeyen içeriğin işaretlenmemesini ister; sayfada olmayan bir bilgiyi işaretlemeye eklemeyin.

Hazır olması gerekenler:

- Başlığı, yazarı ve tarihi görünen bir yazı sayfası.
- Yazıyı temsil eden en az bir görsel adresi.
- Yazarı tanıtan bir sayfanın adresi (biyografi, "hakkımda" ya da bir profil).
- JSON-LD ekleyebildiğiniz bir şablon.

Hedef, Google'ın önerdiği alanları taşıyan doğrulanmış bir BlogPosting bloğudur.

## Adım 1: Hangi türü kullanacaksınız?

Blog yazısı için BlogPosting kullanın. Google'ın [Article yapılandırılmış verisi belgesi](https://developers.google.com/search/docs/appearance/structured-data/article) Article, NewsArticle ve BlogPosting türlerini aynı belgede ele alır. schema.org Article'ı haber makalesi ya da araştırmacı rapor gibi her makale türünü kapsayan tür olarak tanımlar; BlogPosting ise "bir blog yazısı"dır ve Article'ın özelliklerini kullanabilir.

Google'ın belgesi (sayfa altbilgisinde "Last updated 2026-09-08") Article nesnelerinin bu üç türden birine dayanmasını ister. Türlerin hiyerarşisi schema.org'da şöyle görünür: NewsArticle, Thing > CreativeWork > Article > NewsArticle zincirinde Article'ın alt türüdür. BlogPosting ise SocialMediaPosting üzerinden Article'dan türer (Thing > CreativeWork > Article > SocialMediaPosting > BlogPosting). schema.org NewsArticle'ı içeriği haber bildiren ya da haberi anlamak için arka plan bağlamı sunan makale olarak tanımlar ve ona dateline, printColumn, printEdition, printPage, printSection gibi baskı odaklı özellikler ekler. Bunlar Google'ın önerilen özellik listesinde yoktur; blog yazısında kullanmanız gerekmez.

İşaretlemenin başında `"@type": "BlogPosting"` yazıyorsa bu adım tamamdır. Haber içeriği için NewsArticle seçilir.

## Adım 2: Hangi alanları ekleyeceksiniz?

Google Article için zorunlu özellik olmadığını yazar: içeriğinize uyan özellikleri eklemeniz istenir. Önerilen özellikler şunlardır: author (Person ya da Organization, name ve url ile), datePublished, dateModified, headline ve image.

## Adım 3: Başlığı yazın

headline, makalenin başlığıdır. Google özlü bir başlık kullanmayı önerir, çünkü uzun başlıklar bazı cihazlarda kısaltılabilir. Sayfadaki H1 ile aynı metni kullanmak, işaretlemenin görünür içerikle eşleşmesini de kolaylaştırır.

## Adım 4: Tarihleri ISO 8601 ile yazın

datePublished ve dateModified için Google ISO 8601 biçimini önerir ve saat dilimi bilgisinin de verilmesini ister. Saat dilimini vermezseniz Googlebot'un kullandığı saat dilimi varsayılır. Türkiye'deki bir sitede `+03:00` gibi bir sapma yazmak, saatin hangi saat diliminde okunacağı belirsizliğini ortadan kaldırır.

Google dateModified'ı makalenin en son değiştirildiği tarih ve saat olarak tanımlar ve daha doğru tarih bilgisi vermek istiyorsanız eklemenizi söyler. Rich Results Test bu özellikler için uyarı vermez, çünkü yalnızca önerilmişlerdir. Yani sessiz kalan bir doğrulama aracı tarihin doğru olduğunu göstermez; tarihi kendiniz kontrol edin.

## Adım 5: Yazarı işaretleyin

Sayfada yazar olarak sunulan herkesi işaretlemeye ekleyin. Birden çok yazar varsa her birini kendi author alanında listeleyin; adları tek alanda birleştirmeyin. author.url, yazarı benzersiz biçimde tanımlayan bir sayfaya işaret etmelidir: bir sosyal medya profili, "hakkımda" ya da biyografi sayfası olabilir. Dahili bir profil sayfasına bağlanıyorsanız Google o yazarın profil sayfası yapılandırılmış veriyle işaretlenmesini önerir. sameAs alternatif olarak kullanılabilir ve Google yazarları ayırt ederken hem sameAs'ı hem url'yi anlayabilir.

Yazarı daha iyi anlaması için type ile url (ya da sameAs) özelliklerinin birlikte kullanılmasını Google "strongly recommend" ifadesiyle önerir; url ve sameAs için geçerli adresler verin. Yazar kişiyse yazar sayfasına, kuruluşsa kuruluşun ana sayfasına bağlanabilirsiniz. Tür seçiminde kişiler için Person, kuruluşlar için Organization kullanılır; Thing türü ve yanlış tür (örneğin bir kişi için Organization) kullanılmaz.

author.name özelliğine yalnızca yazarın adı yazılır. Yayıncı adı eklenmez (Google bunun için publisher özelliğini kullanmanızı söyler), unvan (jobTitle), saygı öneki ya da soneki (honorificPrefix, honorificSuffix) ve "posted by" gibi giriş sözcükleri de eklenmez.

## Adım 6: Görseli ekleyin

image alanı için Google şunları ister: görsel makaleyi temsil etmeli (logo ya da alt yazı olmamalı), adresleri taranabilir ve dizinlenebilir olmalı, işaretlenen içeriği temsil etmeli ve Google Görseller'in desteklediği biçimde olmalı. Oranlar ve boyut için aşağıdaki sıkça sorulan sorulara bakın.

Görseliniz robots.txt ile engelli bir klasördeyse "taranabilir ve dizinlenebilir" koşulu bozulur. Farklı oranlardaki görselleri ayrı dosyalar olarak hazırlayıp listeye koyun.

## Adım 7: JSON-LD bloğunu birleştirin ve sayfaya koyun

Adresler ve adlar yer tutucudur; kendi yazınızın değerleriyle değiştirin.

```json
{
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "headline": "Örnek Yazı Başlığı",
  "image": [
    "https://www.example.com/gorseller/yazi-16x9.jpg",
    "https://www.example.com/gorseller/yazi-4x3.jpg",
    "https://www.example.com/gorseller/yazi-1x1.jpg"
  ],
  "datePublished": "2026-12-01T09:00:00+03:00",
  "dateModified": "2026-12-01T09:00:00+03:00",
  "author": [
    {
      "@type": "Person",
      "name": "Örnek Yazar",
      "url": "https://www.example.com/yazarlar/ornek-yazar"
    }
  ]
}
```

Bu blok sayfanın HTML'ine, type özniteliği application/ld+json olan bir script öğesinin içine konur; öğeyi şablonunuz ya da eklentiniz yazıyorsa yalnızca içindeki alanları denetlersiniz. Google'a göre JSON-LD, büyük ölçekte uygulanması ve sürdürülmesi en kolay çözümdür ve kullanıcı hatasına daha az yatkındır. Bu yüzden bloğu her yazıya elle yapıştırmak yerine şablonunuz yazının başlık, yazar ve tarih alanlarından üretsin.

## Çalıştığını nasıl doğrularsınız?

Google'ın Article belgesi akışı şöyle verir: uygun önerilen özellikleri mümkün olduğunca ekleyin, kodu Rich Results Test ile doğrulayıp kritik hataları düzeltin, birkaç sayfayı yayımlayın ve URL Denetimi aracıyla Google'ın sayfayı nasıl gördüğünü sınayın. Kritik olmayan uyarıları düzeltmek kaliteyi artırabilir; zengin sonuca uygunluk için gerekli değildir. Değişikliklerden Google'ı haberdar etmek için site haritası göndermeyi önerir. Yayımlanmış bir sayfayı Google'ın bulup taraması birkaç gün sürebilir, bu yüzden sonucu hemen bekleyin demeyin. Yayından sonra Zengin sonuç durum raporları da bozulmaları gösterir; şablon ya da sunucu sorunları işaretlemeyi bozabilir.

Kendi gözünüzle de karşılaştırın: sayfanın kaynak kodunda bloğu bulun, headline'ın sayfadaki başlıkla, tarihin sayfadaki tarihle, yazar adının sayfadaki yazar adıyla aynı olduğuna bakın. Görsel adresleri taranabilir ve dizinlenebilir olmalı, görsel de bulunduğu sayfayla ilgili olmalıdır; yapılandırılmış veri açıkladığı sayfaya konur. Aynı yazı birden çok adreste yinelenirse Google aynı yapılandırılmış verinin yalnızca kanonik sayfaya değil tüm kopyalara konmasını önerir. Genel yönergelerin geri kalanını [FAQ şeması yazısında](/blog/faq-schema-halen-ise-yariyor-mu) topladık.

### Çok parçalı yazılarda canonical nereye bakar?

Bir yazıyı birkaç sayfaya böldüyseniz rel=canonical her bir sayfayı ya da tek sayfalık bir "view-all" sürümünü göstermelidir; çok parçalı serinin 1. sayfasını göstermemelidir. Google ayrıca bu teknik yönergeleri ihlal eden siteye manuel işlem uygulayabileceğini ve sorun giderildikten sonra yeniden değerlendirme istenebileceğini yazar.

## Sık takılınan yerler

İşaretleme ne kadar doğru olursa olsun, sayfa Googlebot'a kapalıysa işe yaramaz. Google yapılandırılmış veri taşıyan sayfaların robots.txt, noindex ya da başka bir erişim denetimiyle engellenmemesini ister. İkisinin farkını [robots.txt ile noindex farkı yazısında](/blog/robots-txt-ile-noindex-farki) bulabilirsiniz.

## Bu yöntemin sınırları nelerdir?

Google'ın belgesine göre Article işaretlemesi Google'ın sayfayı daha iyi anlamasına ve arama sonuçlarında makale için daha iyi başlık metni, görsel ve tarih bilgisi göstermesine yardımcı olabilir. Article, içeriğin ne hakkında olduğunu Google'a daha açık biçimde bildirir; sonuç garanti edilmez.

Google'ın üretken yapay zekâ aramasına yönelik rehberi yapılandırılmış verinin bu arama için gerekli olmadığını yazar. Zengin sonuçlara uygunluk açısından yine de SEO stratejisinin parçası olarak kullanılması iyi bir fikirdir. SSS bölümünüz için FAQPage eklemek bu adımların parçası değildir; Google'ın bu işaretleme türüyle ilgili durumunu [FAQ şeması yazısında](/blog/faq-schema-halen-ise-yariyor-mu) topladık.

## Yayından sonra neye bakılır?

Yeni bir yazı yayınlandığında Zengin sonuç durum raporlarında uyarı çıkıp çıkmadığına bakın. Bir sonraki iyileştirme, her yazarın author.url'sinin işaret ettiği sayfayı gerçekten yazarı tanıtan bir sayfa hâline getirmektir. Yazı sayfalarınızın Google'a ulaşması için [sitemap.xml rehberine](/blog/sitemap-xml-nedir-nasil-hazirlanir) de göz atın.

## Sıkça Sorulan Sorular

### wordCount ve articleBody gibi alanları eklemeli miyim?

schema.org bu özellikleri tanımlar: articleBody makalenin asıl gövdesidir, wordCount ve articleSection de Article özellikleri arasındadır. Google ise önerilen özellikler arasında saymaz; eklemek isterseniz bunu schema.org sözlüğü açısından yaparsınız.

### Top stories gibi Google News özellikleri için Article şart mı?

Hayır. Google, bu özelliklere uygun olmak için bir işaretleme şartı olmadığını yazar ("there's no markup requirement to be eligible for Google News features like Top stories"). Article eklemek içeriğin ne olduğunu açıkça belirtir.

### Görsel için hangi oranlar ve boyut önerilir?

En iyi sonuç için 16x9, 4x3 ve 1x1 en-boy oranlarında birden çok yüksek çözünürlüklü görsel önerilir. Genişlik ile yüksekliğin çarpımı en az 50K piksel olmalıdır.

## Kaynaklar

- [Google Search Central, Article structured data](https://developers.google.com/search/docs/appearance/structured-data/article) (erişim: 01.12.2026)
- [Google Search Central, Intro to structured data](https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data) (erişim: 01.12.2026)
- [Google Search Central, General structured data guidelines](https://developers.google.com/search/docs/appearance/structured-data/sd-policies) (erişim: 01.12.2026)
- [Google Search Central, Optimizing for generative AI search](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) (erişim: 01.12.2026)
- [schema.org, Article](https://schema.org/Article) (erişim: 01.12.2026)
