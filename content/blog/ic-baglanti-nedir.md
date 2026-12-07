---
title: "İç Bağlantı Nedir? Taranabilir Bağlantı Biçimleri ve Anchor Metni"
seoTitle: "İç Bağlantı Nedir? Taranabilir Biçimler ve Anchor"
slug: "ic-baglanti-nedir"
category: "rehber"
description: "İç bağlantı nedir? Google'ın taranabilir ve önerilmeyen bağlantı biçimleri kod örnekleriyle, anchor metninin iyi ve kötü örnekleri çevirileriyle."
keywords: ["iç bağlantı nedir", "internal link", "anchor text nedir", "taranabilir bağlantı", "a href bağlantı"]
publishedAt: "2026-12-07"
updatedAt: "2026-12-07"
author: "Arda Kaya"
relatedServices: ["seo", "web-tasarim"]
---

# İç Bağlantı Nedir? Taranabilir Bağlantı Biçimleri ve Anchor Metni

"Every page you care about should have a link from at least one other page on your site." Google'ın [bağlantı belgesindeki](https://developers.google.com/search/docs/crawling-indexing/links-crawlable) bu cümle, önem verdiğiniz her sayfaya sitenizdeki en az bir başka sayfadan bağlantı verilmesi gerektiğini söyler. Böyle bir bağlantıya iç bağlantı denir: kendi sitenizin bir sayfasından yine kendi sitenizin başka bir sayfasına giden bağlantı.

Bağlantı belgesinin tarihi "Last updated 2025-12-10 UTC", SEO Başlangıç Rehberi'nin tarihi "Last updated 2026-12-01 UTC"dir; erişim tarihi 7 Aralık 2026'dır.

## Google bağlantıları ne için kullanır?

Bağlantı belgesinin ilk cümlesine göre Google bağlantıları, sayfaların alakasını belirlerken bir sinyal olarak ve taranacak yeni sayfaları bulmak için kullanır ("Google uses links as a signal when determining the relevancy of pages and to find new pages to crawl"). SEO Başlangıç Rehberi buna iki şey ekler: Google sayfaları öncelikle, zaten taradığı başka sayfalardaki bağlantılar üzerinden bulur; ve Google'ın her gün bulduğu yeni sayfaların büyük çoğunluğu bağlantılar yoluyla bulunur. Rehber, bağlantıların kullanıcıları ve arama motorlarını sitenizin diğer bölümlerine ya da başka sitelerdeki ilgili sayfalara bağlamanın harika bir yolu olduğunu da yazar.

Bağlantı belgesi iç bağlantılar için ayrıca şunu söyler: bağlantıyı genellikle dış sitelere işaret etmek olarak düşünürsünüz, ama iç bağlantılarda kullanılan anchor metnine daha çok dikkat etmek hem insanlara hem Google'a sitenizi daha kolay anlamada ve sitenizdeki diğer sayfaları bulmada yardımcı olabilir. Hizmet sayfalarınıza ana sayfadan nasıl bağlantı verildiğine [web sitenizin müşteriye dönüşmesi kontrol listesi](/blog/web-sitesi-musteriye-nasil-donusturulur) bakıyor; bir sayfanın sitemap'te yer alması ise ayrı bir konudur ve [site haritası rehberinde](/blog/sitemap-xml-nedir-nasil-hazirlanir) anlatılır.

## Google hangi bağlantı biçimini okuyabilir?

Google'ın belgesine göre Google genellikle bir bağlantıyı yalnızca `href` niteliği olan bir `<a>` HTML öğesiyse tarayabilir; diğer biçimlerdeki bağlantıların çoğu Google'ın tarayıcıları tarafından ayrıştırılıp çıkarılmaz. Belge iki liste verir. Birincisi "Recommended (Google can parse)", yani Google'ın ayrıştırabildiği önerilen biçimlerdir:

```
<a href="https://example.com">
<a href="/products/category/shoes">
<a href="./products/category/shoes">
<a href="/products/category/shoes" class="pretty">
```

İkincisi "Not recommended (but Google may still attempt to parse this)", yani önerilmeyen ama Google'ın yine de ayrıştırmayı deneyebileceği biçimlerdir:

```
<a routerLink="products/category">
<span href="https://example.com">
```

Google'ın listelerinde bu satırların yanında iki örnek daha vardır ve ikisi de bir `onclick` olay işleyicisi içerir; kodları Google'ın sayfasında bulabilirsiniz. Önerilenler listesindeki örnek, `href` ile birlikte `onclick` taşıyan bir `<a>` öğesidir: `href` varken `onclick`'in bulunması Google'ın önerdiği biçimden çıkmak anlamına gelmez. Önerilmeyenler listesindeki örnek ise `href` niteliği olmadan yalnız `onclick` ile bir adresi çağıran bir `<a>` öğesidir. Önerilmeyen üç örnekte ortak nokta, `href` niteliği olan bir `<a>` öğesinin bulunmamasıdır. Google, `href` niteliği olmayan `<a>` öğelerinden URL'leri güvenilir biçimde çıkaramadığını belirtir.

### href içindeki URL'nin çözümlenmesi

Belge, `<a>` öğesindeki URL'nin Google tarayıcılarının istek gönderebileceği gerçek bir web adresine çözümlenmesini (bir URI'ye benzemesini) ister. Önerilen örnekler:

```
<a href="https://example.com/stuff">
<a href="/products">
<a href="/products.php?id=123">
```

Önerilmeyen (ama Google'ın çözümlemeyi deneyebileceği) örnekler:

```
<a href="javascript:goTo('products')">
<a href="javascript:window.location.href='/products'">
```

Adres yapısı hakkında ayrıntı [SEO uyumlu URL yapısı yazısında](/blog/seo-uyumlu-url-yapisi) var.

### JavaScript ile eklenen bağlantılar

Google'a göre JavaScript ile sayfaya dinamik olarak eklenen bağlantılar da, yukarıdaki HTML işaretlemesini kullandıkları sürece taranabilir. Anchor metnini JavaScript ekliyorsa belge, URL Denetleme Aracı ile bu metnin oluşturulmuş (rendered) HTML'de bulunduğunu kontrol etmenizi ister.

## Anchor metni nedir?

Anchor metni (bağlantı metni), bağlantının görünür metnidir ve insanlara ve Google'a bağlandığınız sayfa hakkında bir şey söyler. Google'a göre iyi anchor metni açıklayıcıdır, makul ölçüde kısadır ve hem bulunduğu sayfayla hem de bağlandığı sayfayla ilgilidir. SEO Başlangıç Rehberi, uygun anchor metniyle kullanıcıların ve arama motorlarının bağlanan sayfaların ziyaret edilmeden önce neler içerdiğini kolayca anlayabileceğini yazar. Anchor metni, Google'ın tarayabildiği bir `<a>` öğesinin arasına yerleştirilir:

```
<a href="https://example.com/ghost-peppers">ghost peppers</a>
```

### Boş bağlantı metni, title ve alt yedekleri

Google'ın kötü örneği, "Bad (empty link text)":

```
<a href="https://example.com"></a>
```

Çevirisi: bağlantı var, ama görünür metni yok. Belgeye göre `<a>` öğesi herhangi bir nedenle boşsa Google yedek olarak `title` niteliğini anchor metni olarak kullanabilir:

```
<a href="https://example.com/ghost-pepper-recipe" title="how to pickle ghost peppers"></a>
```

Çevirisi: `title` değeri "hayalet biberler nasıl turşu yapılır". Resim bağlantılarında Google, `img` öğesinin `alt` niteliğini anchor metni olarak kullanır; belge resimlerinize açıklayıcı alt metin eklemenizi ister. İyi örnek:

```
<a href="/add-to-cart.html"><img src="enchiladas-in-shopping-cart.jpg" alt="add enchiladas to your cart"/></a>
```

Çevirisi: alt metni "enchilada'ları sepetinize ekleyin". Kötü örnek, "Bad (empty alt text and empty link text)":

```
<a href="/add-to-cart.html"><img src="enchiladas-in-shopping-cart.jpg" alt=""/></a>
```

Çevirisi: hem alt metni hem bağlantı metni boş.

### Çok genel anchor metinleri

Google'ın "Bad (too generic)" örnekleri dört cümledir; her birinde bağlantı metni sayfa hakkında bir şey söylemez:

```
<a href="https://example.com">Click here</a> to learn more.
<a href="https://example.com">Read more</a>.
Learn more about our cheese on our <a href="https://example.com">website</a>.
We have an <a href="https://example.com">article</a> that provides more background on how the cheese is made.
```

Çevirileri: "Daha fazlasını öğrenmek için buraya tıklayın." / "Devamını okuyun." / "Peynirimiz hakkında daha fazlasını web sitemizden öğrenin." / "Peynirin nasıl yapıldığına dair daha fazla bilgi veren bir makalemiz var." Belge, sayfanın ne hakkında olabileceğini bilmiyorsanız daha açıklayıcı bir anchor metnine ihtiyaç olduğunu söyler. "Better (more descriptive)" örneği:

```
For a full list of cheese available for purchase, see the <a href="https://example.com">list of cheese types</a>.
```

Çevirisi: "Satın alınabilecek peynirlerin tam listesi için peynir türleri listesine bakın."

### Çok uzun anchor metni

"Bad (weirdly long)": bağlantı metni olarak uzun bir cümlenin neredeyse tamamı kullanılmıştır.

```
Starting next Tuesday, the <a href="https://example.com">Knitted Cow invites local residents of Wisconsin to their grand re-opening by also offering complimentary cow-shaped ice sculptures</a> to the first 20 customers.
```

"Better (more concise)": yalnız kısa bir bölüm bağlantıdır.

```
Starting next Tuesday, the <a href="https://example.com">Knitted Cow invites local residents of Wisconsin</a> to their grand re-opening by also offering complimentary cow-shaped ice sculptures to the first 20 customers.
```

Çevirisi: "Gelecek salıdan itibaren Knitted Cow, Wisconsin'in yerel sakinlerini büyük yeniden açılışına davet ediyor ve ilk 20 müşteriye inek şeklinde buz heykelleri hediye ediyor." Kötü örnekte bağlantı cümlenin büyük kısmını, iyi örnekte yalnız ilk bölümü kaplar.

### Anahtar kelime doldurma, bağlam ve yan yana bağlantılar

Google, anchor metninin mümkün olduğunca doğal yazılmasını ve bağlandığınız sayfayla ilgili her anahtar kelimeyi doldurma isteğine karşı durulmasını ister; anahtar kelime doldurmanın spam politikalarının ihlali olduğunu hatırlatır. Belge bağlamı da önemser: bağlantılardan önceki ve sonraki sözcükler önemlidir, bu yüzden cümlenin bütününe dikkat edilmelidir. Yan yana zincirlenmiş bağlantılar için kural şöyledir: "Don't chain up links next to each other; it's harder for your readers to distinguish between links, and you lose surrounding text for each link." Kötü örnek, "Bad (too many links next to each other)":

```
I've written about cheese <a href="https://example.com/page1">so</a> <a href="https://example.com/page2">many</a> <a href="https://example.com/page3">times</a> <a href="https://example.com/page4">this</a> <a href="https://example.com/page5">year</a>.
```

İyi örnek, "Better (links are spaced out with context)":

```
I've written about cheese so many times this year: who can forget the <a href="https://example.com/blue-cheese-vs-gorgonzola">controversy over blue cheese and gorgonzola</a>, the <a href="https://example.com/worlds-oldest-brie">world's oldest brie</a> piece that won the Cheesiest Research Medal, the epic retelling of <a href="https://example.com/the-lost-cheese">The Lost Cheese</a>, and my personal favorite, <a href="https://example.com/boy-and-his-cheese">A Boy and His Cheese: a story of two unlikely friends</a>.
```

Çevirisi: "Bu yıl peynir hakkında o kadar çok yazdım ki: mavi peynir ile gorgonzola tartışmasını, En Peynirli Araştırma Madalyası'nı kazanan dünyanın en eski bri peyniri üzerine yazıyı, Kayıp Peynir'in destansı anlatımını ve kişisel favorim olan Bir Çocuk ve Peyniri: iki olası olmayan arkadaşın hikâyesi'ni kim unutabilir."

Anchor metnini kendiniz sınamak için Google'ın önerdiği yol: yalnız anchor metnini bağlamdan bağımsız okuyun ve tek başına anlam taşıyacak kadar belirgin olup olmadığına bakın.

## İç bağlantı kurarken Google ne önerir?

Bağlantı belgesinin iç bağlantı bölümü şunları söyler: önem verdiğiniz her sayfaya sitenizdeki en az bir başka sayfadan bağlantı verin; sitenizdeki hangi diğer kaynakların okurların bir sayfayı anlamasına yardımcı olabileceğini düşünün ve o sayfalara bağlam içinde bağlantı verin ("link to those pages in context"). Aynı içeriğe birden çok adresle ulaşılıyorsa sitenizin içinden hangi adrese bağlanılacağı konusu [canonical etiketi rehberinde](/blog/canonical-etiketi-nedir) anlatılıyor.

## Sıkça Sorulan Sorular

### Bir sayfada kaç iç bağlantı olmalı?

Google'a göre bir sayfanın içermesi gereken sihirli bir ideal bağlantı sayısı yoktur; ancak çok fazla olduğunu düşünüyorsanız muhtemelen çoktur ("There's no magical ideal number of links a given page should contain. However, if you think it's too much, then it probably is").

### Başka sitelere bağlantı vermekten korkmalı mıyım?

Google'a göre diğer sitelere bağlantı vermek korkulacak bir şey değildir; dış bağlantılar, örneğin kaynak göstererek, güvenilirliği oluşturmaya yardımcı olabilir.

### Ücret aldığım bir bağlantıya nasıl işaret koyarım?

Google'a göre bağlantı karşılığında bir şekilde ödeme aldıysanız bu bağlantıları `sponsored` ya da `nofollow` ile nitelendirin. Kullanıcıların sitenize bağlantı ekleyebildiği yerlerde (forum bölümü ya da soru-cevap sitesi gibi) `ugc` ya da `nofollow` ekleyin.

### Güvenmediğim bir sayfaya bağlanmam gerekirse?

SEO Başlangıç Rehberi, kendi denetiminiz dışındaki sayfalara bağlanırken kaynağa güvenmenizi ister. İçeriğe güvenemiyor ama yine de bağlanmak istiyorsanız, arama motorlarının sitenizi o siteyle ilişkilendirmemesi için bağlantıya `nofollow` ya da benzeri bir not ekleyebilirsiniz. Google, `nofollow`'un yalnız kaynağa güvenmediğinizde kullanılması gerektiğini, sitedeki her dış bağlantı için kullanılmaması gerektiğini ekler.

## Kaynaklar

- [Google Search Central, SEO link best practices for Google](https://developers.google.com/search/docs/crawling-indexing/links-crawlable) (erişim: 07.12.2026; sayfa son güncelleme 10 Aralık 2025)
- [Google Search Central, SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide) (erişim: 07.12.2026; sayfa son güncelleme 1 Aralık 2026)
