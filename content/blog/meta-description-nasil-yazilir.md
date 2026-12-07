---
title: "Meta Description Nasıl Yazılır? Google'ın Resmî İyi ve Kötü Örnekleriyle"
seoTitle: "Meta Description Nasıl Yazılır? Resmî Örneklerle"
slug: "meta-description-nasil-yazilir"
category: "rehber"
description: "Meta description etiketinin sözdizimi, Google'ın resmî kötü ve iyi örnekleri, öncelik sırası ve CMS'te ekleme. Google snippet belgesine göre."
keywords: ["meta description nasıl yazılır", "meta description örnekleri", "meta açıklama etiketi", "snippet nedir", "nosnippet"]
publishedAt: "2026-12-07"
updatedAt: "2026-12-07"
author: "Arda Kaya"
relatedServices: ["seo", "web-tasarim"]
---

# Meta Description Nasıl Yazılır? Google'ın Resmî İyi ve Kötü Örnekleriyle

Meta description, sayfanın `<head>` bölümüne şu biçimde yazılır:

```
<meta name="description" content="A description of the page">
```

Bu satır Google'ın [meta etiketleri belgesindeki](https://developers.google.com/search/docs/crawling-indexing/special-tags) yazımdır. Belge etiketin işini de söyler: "Use this tag to provide a short description of the page. In some situations, this description is used in the snippet shown in search results" (sayfanın kısa bir açıklamasını vermek için kullanın; bazı durumlarda bu açıklama arama sonuçlarındaki snippet'te kullanılır). Belgenin sayfa tarihi "Last updated 2025-12-10 UTC"dir. Örnekler ve yönergeler için kaynak, Google'ın [snippet belgesidir](https://developers.google.com/search/docs/appearance/snippet) ("Last updated 2026-04-20 UTC"). Erişim tarihi 7 Aralık 2026'dır.

## Meta etiketi nedir, nereye konur?

Google'a göre meta etiketleri, bir sayfa hakkında arama motorlarına ve diğer istemcilere ek bilgi vermek için kullanılan HTML etiketleridir ve HTML sayfasının `<head>` bölümüne eklenir. Google'ın örnek `<head>` bloğunun description ile ilgili kısmı şöyle görünür (örnekteki diğer etiketler çıkarılmıştır):

```
<head>
  <meta charset="utf-8">
  <meta name="description" content="Author: A.N. Author, Illustrator: P. Picture, Category: Books, Price:  £9.24, Length: 784 pages">
  <title>Example Books - high-quality used books for children</title>
</head>
```

Örnekteki fiyat, Google'ın belgesindeki örnek veridir.

Google, desteklemediği meta etiketlerini yok sayar ve harf büyüklüğünün meta etiketlerinde genellikle önemli olmadığını yazar (istisna: `google-site-verification`). Belge, sitenizde önemliyse başka meta etiketleri de kullanabileceğinizi ekler. Google'ın desteklediği etiketlerin listesi aynı sayfada "Google supports the following meta tags:" ifadesiyle başlar.

## Google meta description'ı snippet'te nasıl kullanır?

Snippet belgesi çerçeveyi şöyle çizer: snippet'ler çoğunlukla sayfa içeriğinin kendisinden oluşturulur; Google meta description'ı ise sayfa içeriğinden alınan metne göre sayfayı daha doğru anlatabileceğini düşündüğünde kullanır. Snippet'ler kullanıcının belirli aramasına en çok bağlanan sayfa içeriğini öne çıkarmak için tasarlanır; bu yüzden Google Arama farklı aramalar için farklı snippet'ler gösterebilir. Google, tek tek sitelerin snippet'lerini elle değiştiremediğini de yazar. Bu üç cümlenin sonucu, meta description'ın her aramada aynı metinle görünmesinin garanti olmamasıdır. Aynı çerçevenin tıklama bağlamındaki kullanımı [web sitenizin müşteriye dönüşmesi kontrol listesinde](/blog/web-sitesi-musteriye-nasil-donusturulur) de geçiyor.

Belgeye göre meta description etiketi genellikle kullanıcıyı sayfanın ne hakkında olduğuna dair kısa ve ilgili bir özetle bilgilendirir ve ilgisini çeker; kullanıcıyı sayfanın tam aradığı şey olduğuna ikna eden bir tanıtım konuşması gibidir ("They are like a pitch that convince the user that the page is exactly what they're looking for"). Google, açıklamaların gerçekten açıklayıcı olduğundan emin olmanızı ister ve iyi açıklamaların okunabilir ve çeşitli olduğunu söyler.

Meta description kullanıcıların gördüğü sayfalarda gösterilmediği için, belgenin ifadesiyle bu içeriği ihmal etmek kolaydır. Aynı belge şunu ekler: yüksek kaliteli açıklamalar Google'ın arama sonuçlarında gösterilebilir ve arama trafiğinizin kalitesini ve miktarını iyileştirmede çok işe yarayabilir ("can go a long way to improving the quality and quantity of your search traffic").

## Google'ın resmî kötü ve iyi örnekleri

Snippet belgesi dört kötü/iyi çift verir. Etiketler ("Bad", "Better") Google'a aittir; Türkçe çeviriler bu yazıya aittir.

### Anahtar kelime listesi

Google'ın kötü örneği "Bad (list of keywords)":

```
<meta name="description" content="Sewing supplies, yarn, colored pencils, sewing machines, threads, bobbins, needles">
```

Çevirisi: "Dikiş malzemeleri, örgü ipliği, renkli kalemler, dikiş makineleri, dikiş iplikleri, bobinler, iğneler." İyi örnek, "Better (explains what the shop sells and details like opening hours and location)":

```
<meta name="description" content="Get everything you need to sew your next garment. Open Monday-Friday 8-5pm, located in the Fashion District.">
```

Çevirisi: "Bir sonraki giysinizi dikmek için ihtiyacınız olan her şeyi edinin. Pazartesi-Cuma 8-17 arası açık, Moda Bölgesi'nde." Google'a göre uzun anahtar kelime dizilerinden oluşan açıklamalar kullanıcıya sayfanın içeriği hakkında net bir fikir vermez ve snippet olarak gösterilme olasılıkları daha düşüktür.

### Her sayfada aynı açıklama

Kötü örnek, "Bad (same description used for every news article)":

```
<meta name="description" content="Local news in Whoville, delivered to your doorstep. Find out what happened today.">
```

Çevirisi: "Whoville'deki yerel haberler, kapınıza kadar. Bugün ne olduğunu öğrenin." İyi örnek, "Better (uses a snippet from the specific news article)":

```
<meta name="description" content="Upsetting the small town of Whoville, a local elderly man steals everyone's presents the night before an important event. Stay tuned for live updates on the matter.">
```

Çevirisi: "Whoville'in küçük kasabasını altüst eden yaşlı bir yerel adam, önemli bir etkinliğin arifesinde herkesin hediyelerini çalıyor. Gelişmeler için bizi izlemeye devam edin." Google'a göre bir sitenin her sayfasındaki aynı ya da benzer açıklamalar, tek tek sayfalar arama sonuçlarında göründüğünde yardımcı olmaz.

### Sayfayı özetlemeyen açıklama

Kötü örnek, "Bad (doesn't summarize the page)":

```
<meta name="description" content="Eggs are a source of joy in everyone's life. When I was a small child, I remember picking eggs from the hen house and bringing them to the kitchen. Those were the days.">
```

Çevirisi: "Yumurtalar herkesin hayatında bir sevinç kaynağıdır. Küçük bir çocukken kümesten yumurta toplayıp mutfağa getirdiğimi hatırlıyorum. O günler ne güzeldi." İyi örnek, "Better (summarizes the whole page)":

```
<meta name="description" content="Learn how to cook eggs with this complete guide in 1 hour or less. We cover all the methods, including: over-easy, sunny side up, boiled, and poached.">
```

Çevirisi: "Bu eksiksiz rehberle yumurtayı bir saat ya da daha kısa sürede pişirmeyi öğrenin. İki yüzü de hafif pişmiş, sahanda, haşlama ve poşe dahil tüm yöntemleri kapsıyoruz."

### Çok kısa açıklama

Kötü örnek, "Bad (too short)":

```
<meta name="description" content="Mechanical pencil">
```

Çevirisi: "Mekanik kalem." İyi örnek, "Better (specific and detailed)":

```
<meta name="description" content="Self-sharpening mechanical pencil that autocorrects your penmanship. Includes 2B auto-replenishing lead. Available in both Vintage Pink and Schoolbus Yellow. Order 50+ pencils, get free shipping.">
```

Çevirisi: "El yazınızı otomatik düzelten, kendiliğinden bilenen mekanik kalem. 2B kendiliğinden yenilenen uç dahildir. Hem Vintage Pembe hem Okul Servisi Sarısı rengiyle satılır. 50 ve üzeri kalem sipariş edin, kargo ücretsiz."

## Ürün ve kitap bilgisi nasıl verilir?

Google, ürün sayfalarında fiyat, yaş, üretici gibi temel bilgilerin sayfaya dağılmış olabileceğini ve iyi bir meta description'ın bu bilgileri bir araya getirebileceğini yazar. Belgenin örneği, bilgilerin açıkça etiketlendiği ve ayrıldığı bir kitap açıklamasıdır:

```
<meta name="description" content="Written by A.N. Author, Illustrated by V. Gogh, Price: $17.99, Length: 784 pages">
```

Çevirisi: yazar ve çizer adlarının, fiyatın ve 784 sayfa olan uzunluğun etiketli biçimde art arda verildiği bir satırdır. Koddaki fiyat, Google'ın belgesindeki örnek veridir. Haber ya da blog yazıları için belge, açıklamada yazarın, yayın tarihinin ya da imza bilgisinin listelenebileceğini söyler.

## Uzunluk ve öncelik

Google'ın uzunluk konusundaki cümlesi şudur: "There's no limit on how long a meta description can be, but the snippet is truncated in Google Search results as needed, typically to fit the device width" (açıklamanın ne kadar uzun olabileceğine dair bir sınır yoktur; ancak snippet, Google Arama sonuçlarında gerektiği gibi, genellikle cihaz genişliğine sığacak şekilde kırpılır). Snippet sayfasında karakter ya da piksel sayısı geçmez.

Her sayfa için açıklama yazacak zamanınız yoksa Google içeriğe öncelik vermenizi önerir: en azından ana sayfa ve popüler sayfalar gibi kritik URL'ler için açıklama yazın. Ana sayfa ve diğer toplama sayfaları için site düzeyinde, başka her yerde sayfa düzeyinde açıklama kullanılması önerilir ve mümkün olduğunda her sayfanın içeriğini doğru tarif eden bir açıklama yazılmalıdır.

## Büyük sitelerde otomatik üretim

Google, ürün karşılaştırma siteleri gibi büyük, veri tabanı tabanlı sitelerde elle yazılmış açıklamaların imkânsız olabileceğini söyler; bu durumda açıklamaların programatik üretiminin uygun olabileceğini ve teşvik edildiğini ("can be appropriate and are encouraged") yazar. Haber gibi kaynaklarda her yazı elle yazıldığı için tek cümlelik açıklama eklemek az çaba gerektirir ve sayfaya özgü veri programatik üretim için iyi bir adaydır.

## CMS kullanıyorsanız etiketi nasıl eklersiniz?

Snippet belgesine göre Wix, WordPress ya da Blogger gibi bir CMS kullanıyorsanız HTML'inizi doğrudan düzenleyemeyebilirsiniz. CMS'inizin bir arama motoru ayarları sayfası ya da meta etiketleri arama motorlarına bildirmek için başka bir mekanizması olabilir. Belge, sitenize bir meta etiketi eklemek istiyorsanız CMS'inizde sayfanın `<head>` bölümünü değiştirmeye dair talimat aramanızı önerir ve örnek arama olarak "wix add meta tags" ifadesini verir.

## Etiketi eklerken ve kontrol ederken

Google, meta etiketlerini JavaScript ile eklemeyi ya da değiştirmeyi düşünüyorsanız dikkatli olmanızı söyler; mümkün olduğunda bundan kaçınmanızı, kullanmak zorundaysanız uygulamanızı iyice test etmenizi önerir. Sayfalarınızdaki meta etiketlerini ve niteliklerini kontrol etmek için URL Denetleme Aracı kullanılır.

Snippet'i sınırlamak için üç denetim yolu vardır. Google'ın sayfa için snippet göstermesini engellemek için `nosnippet` meta etiketi, snippet uzunluğunun üst sınırını belirlemek için `max-snippet: [number]` meta etiketi, sayfanın belirli bölümlerinin snippet'te görünmesini engellemek için `data-nosnippet` niteliği kullanılır. Çakışan robots meta etiketlerinde daha kısıtlayıcı olan geçerlidir; Google'ın örneğinde hem `max-snippet:50` hem `nosnippet` bulunan sayfada `nosnippet` geçerli olur. Bir sayfayı sonuçlardan çıkarmak ayrı bir konudur ve [noindex etiketi rehberinde](/blog/noindex-etiketi-nasil-eklenir) anlatılır.

## Sıkça Sorulan Sorular

### Meta keywords etiketi işe yarar mı?

Google'ın belgesine göre meta-keyword etiketi Google Arama tarafından kullanılmaz ve dizine alma ile sıralama üzerinde hiçbir etkisi yoktur.

### Snippet'teki "Read more" bağlantısı nedir?

Google'ın tanımıyla "Read more" derin bağlantısı, snippet içinde kullanıcıyı sayfadaki belirli bir bölüme götüren bağlantıdır.

### Başka hangi meta etiketleri var?

Google'ın desteklediği meta etiketlerinin listesi [meta etiketleri belgesinde](https://developers.google.com/search/docs/crawling-indexing/special-tags) yer alır. Aynı belgeye göre sitenizde önemliyse başka meta etiketleri de kullanabilirsiniz; Google desteklemediği etiketleri yok sayar. Hangi etiketlerin canonical gibi `link` öğeleriyle birlikte nasıl çalıştığı [canonical etiketi rehberinde](/blog/canonical-etiketi-nedir) anlatılıyor.

## Kaynaklar

- [Google Search Central, Control your snippets in search results](https://developers.google.com/search/docs/appearance/snippet) (erişim: 07.12.2026; sayfa son güncelleme 20 Nisan 2026)
- [Google Search Central, Meta tags that Google understands](https://developers.google.com/search/docs/crawling-indexing/special-tags) (erişim: 07.12.2026; sayfa son güncelleme 10 Aralık 2025)
