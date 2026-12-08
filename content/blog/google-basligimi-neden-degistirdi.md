---
title: "Google Sayfa Başlığımı Neden Değiştirdi? Başlık Bağlantısı Nasıl Oluşur, Ne Yapılabilir?"
seoTitle: "Google Sayfa Başlığımı Neden Değiştirdi?"
slug: "google-basligimi-neden-degistirdi"
category: "rehber"
description: "Google arama sonucunda title etiketinizi neden farklı gösterir? Başlık bağlantısının kaynakları, Google'ın düzelttiği yaygın sorunlar ve yapılacaklar."
keywords: ["google başlığımı değiştirdi", "title etiketi google'da farklı görünüyor", "başlık bağlantısı nedir", "title etiketi nasıl yazılır", "seo başlık"]
publishedAt: "2026-12-08"
updatedAt: "2026-12-08"
author: "Arda Kaya"
relatedServices: ["seo", "web-tasarim"]
---

# Google Sayfa Başlığımı Neden Değiştirdi? Başlık Bağlantısı Nasıl Oluşur, Ne Yapılabilir?

Başlık bağlantısı (title link), Google arama sonucunda sayfanıza bağlanan tıklanabilir başlıktır. Google'ın [başlık bağlantıları belgesine](https://developers.google.com/search/docs/appearance/title-link) göre bu başlık birçok farklı kaynaktan otomatik olarak belirlenir; siz yalnızca tercihinizi iyi uygulamalarla gösterebilirsiniz. Bu yüzden sayfanızın `<title>` etiketine yazdığınız metin ile arama sonucunda görünen metin her zaman aynı olmayabilir.

Bu yazı, Google'ın başlığı hangi kaynaklardan oluşturduğunu, hangi durumlarda sizin başlığınızın yerine başka bir metin gösterdiğini ve bunu azaltmak için neler yapılabileceğini anlatıyor. Kaynak, Google Search Central belgesidir (son güncelleme 10 Aralık 2025); 8 Aralık 2026'da okundu.

## Başlık bağlantısı neden önemli?

Google'a göre başlık bağlantıları, kullanıcılara bir sonucun içeriği ve sorgularıyla neden ilgili olduğu hakkında hızlı bir fikir verir. Belge bunu, insanların hangi sonuca tıklayacağına karar verirken kullandığı birincil bilgi olarak tanımlar ve sayfalarda yüksek kaliteli başlık metni kullanmanın önemli olduğunu söyler.

Başlık bağlantısı ile site adı farklı şeylerdir. Google'ın [site adı belgesine](https://developers.google.com/search/docs/appearance/site-names) göre başlık bağlantıları her sayfaya özgüdür, site adı ise sitenin tamamı içindir. Site adını ayrı bir yazıda ele aldık: [Google'da site adı nasıl belirlenir](/blog/site-adi-google-sonuclari).

## Google başlığı hangi kaynaklardan oluşturur?

Belgeye göre başlık bağlantılarının oluşturulması tamamen otomatiktir ve hem sayfanın içeriğini hem de web'de o sayfaya yapılan atıfları hesaba katar. Google'ın kullandığı kaynaklar şunlardır:

- `<title>` öğelerinin içeriği
- Sayfada gösterilen ana görsel başlık
- `<h1>` gibi başlık öğeleri
- `og:title` meta etiketlerinin içeriği
- Stil ile büyük ve belirgin hale getirilmiş diğer içerik
- Sayfadaki diğer metinler
- Sayfadaki bağlantı metinleri
- Sayfaya işaret eden bağlantıların metni
- WebSite yapılandırılmış verisi

Listeye göre `<title>` etiketi tek kaynak değildir; Google onu sayfadaki başlıklar, belirgin metinler ve sayfaya verilen bağlantılarla birlikte değerlendirir.

Belge ayrıca Google'ın tek tek siteler için başlık bağlantılarını elle değiştiremeyeceğini açıkça yazar.

## Google başlığınızı hangi durumlarda değiştirir?

Google'a göre sayfada bir sorun tespit edilirse, bağlantı metinleri, sayfa içi metin ya da başka kaynaklardan daha iyi bir başlık bağlantısı oluşturulmaya çalışılabilir. Belgenin saydığı yaygın sorunlar şunlardır:

| Sorun | Örnek | Google ne yapabilir |
|---|---|---|
| Yarım kalmış başlık | Başlık metninin bir kısmı eksik | Başlık öğelerine ya da büyük, belirgin metne bakar |
| Eski kalmış başlık | Her yıl kullanılan sayfada `<title>` hâlâ "2020 kabul koşulları", görünen başlık "2021" | Görünen başlıktaki doğru tarihi kullanır |
| İçeriği yansıtmayan başlık | Dinamik içerikli sayfada sabit, alakasız `<title>` | Sayfa içeriğine daha uygun bir başlık üretebilir |
| Tekrarlanan kalıp metin | Bir dizinin her sezon sayfasında aynı `<title>` | Belirgin başlıktaki sezon numarasını ekleyebilir |
| Birden fazla belirgin başlık | Aynı stile sahip iki ya da daha fazla başlık | İlk başlığı kullanabilir |
| Dil ya da yazı sistemi uyuşmazlığı | Hintçe sayfada İngilizce ya da Latin harfli başlık | Ana içerikle uyumlu bir başlık üretebilir |
| Site adının tekrarı | Başlıkta, sonuçta zaten görünen site adı | Site adını başlık bağlantısından çıkarabilir |

Tablodaki son satır alan adı düzeyindeki site adları için geçerlidir. Belgeye göre Google, sonuçta zaten gösterilen site adıyla tekrar ediyorsa site adını başlık bağlantısından atabilir.

## Başlığınızın korunması için ne yapabilirsiniz?

Google'ın iyi uygulama listesi, değişiklik ihtimalini azaltmanın yolunu da gösterir.

Her sayfanın bir başlığı olsun. Belge, sitedeki her sayfanın `<title>` öğesinde bir başlık bulunmasını ister.

Açıklayıcı ve kısa yazın. "Ana sayfa" ya da "Profil" gibi belirsiz ifadelerden ve gereksiz uzun metinlerden kaçının. Belgeye göre `<title>` öğesinin uzunluğu için bir sınır yoktur, ancak başlık bağlantısı arama sonuçlarında gerektiğinde, genellikle cihaz genişliğine sığacak şekilde kısaltılır.

Anahtar kelime doldurmayın. Google'a göre birkaç açıklayıcı terim bazen yararlıdır, ama aynı kelimelerin birçok kez tekrar edilmesinin bir nedeni yoktur ve bu tür doldurma sonuçlarınızı hem Google'a hem kullanıcılara spam gibi gösterebilir.

Kalıp metinden kaçının. Belgenin örneğinde bir ticaret sitesinin bütün sayfalarına "Ucuz ürünler satışta" başlığı vermek, kullanıcıların iki sayfayı ayırt etmesini imkânsız kılar. Önerilen çözüm, başlığı sayfanın gerçek içeriğini yansıtacak şekilde dinamik olarak güncellemektir.

Markayı kısa tutun. Google'a göre ana sayfanın `<title>` öğesi site hakkında ek bilgi için makul bir yerdir. Diğer sayfalarda ise site adını başlığın başına ya da sonuna, kısa çizgi, iki nokta ya da dikey çizgi gibi bir ayırıcıyla eklemek yeterlidir.

Ana başlığı belirgin yapın. Belge, ana başlığın sayfadaki diğer metinlerden ayırt edilmesini, örneğin daha büyük yazı tipiyle ya da sayfadaki ilk görünür `<h1>` öğesine yazılarak öne çıkarılmasını önerir. `og:title` da Google'ın kaynak listesinde yer aldığı için onu `<title>` ve ana başlıkla çelişmeyecek biçimde yazmak mantıklıdır; bu bizim çıkarımımızdır. Arama sonucundaki açıklama metnini ise [meta description yazımızda](/blog/meta-description-nasil-yazilir) anlattık.

Sayfanın diliyle yazın. Google başlık bağlantısını sayfanın ana dili ve yazı sistemiyle eşleştirmeye çalışır. Türkçe bir sayfanın başlığını İngilizce yazmak, Google'ın farklı bir metin seçmesine yol açabilir.

Taramayı engellerken dikkatli olun. Belgeye göre robots.txt ile engellenen bir sayfa, başka bir siteden bağlantıyla bulunursa yine dizine eklenebilir; Google sayfanın içeriğine erişemezse başlığı, diğer sitelerdeki bağlantı metinleri gibi sayfa dışı içerikten oluşturur. Dizine eklenmeyi engellemek için `noindex` kullanılması gerekir; bunu [robots meta etiketi yazımızda](/blog/robots-meta-ile-x-robots-tag-farki) ele aldık.

## Örnek: bir işletme sitesinde başlıklar

Aşağıdaki örnek, Google'ın kurallarını hayalî bir kuaför sitesine uygulayarak hazırladığımız bir gösterimdir.

| Sayfa | Zayıf başlık | Daha iyi başlık |
|---|---|---|
| Ana sayfa | Ana Sayfa | Salon Örnek: Kadıköy'de Saç Kesimi ve Boyama |
| Hizmet sayfası | Salon Örnek, kuaför, saç, saç kesimi, kuaför Kadıköy | Saç Boyama Hizmeti - Salon Örnek |
| Blog yazısı | Salon Örnek - Blog | Kuru Saç İçin Bakım Önerileri - Salon Örnek |

İlk satır belgenin "Ana sayfa" gibi belirsiz ifadelerden kaçınma önerisine, ikinci satır anahtar kelime doldurma uyarısına, üçüncü satır ise kalıp metin uyarısına karşılık gelir. Google'ın kendi örneğinde de bir müzik grubu sitesinin bütün sayfalarında "Grup Adı - Videolar, şarkı sözleri, posterler, albümler, yorumlar ve konserler" gibi tek bir bilgi dışında aynı kalan uzun bir başlık, bilgi vermeyen kalıp metin örneği olarak gösterilir. Önerilen çözüm, "video" ve "şarkı sözü" gibi kelimeleri yalnızca o içeriği barındıran sayfaların başlığına eklemektir.

## Değişiklik yaptıktan sonra

Google'a göre bu kaynaklardaki güncellemeleri fark etmek için sayfanın yeniden taranması ve işlenmesi gerekir; bu birkaç gün ile birkaç hafta sürebilir. Yeniden tarama istemek için [URL Denetimi aracını](/blog/search-console-url-denetimi-araci) kullanabilirsiniz.

Belge, başlığınız değiştirilmiş görünüyorsa önce sayfanızda yukarıdaki sorunlardan birinin olup olmadığına bakmanızı, yoksa arama sonucundaki başlığın sorguya daha uygun olup olmadığını düşünmenizi önerir.

## Sıkça Sorulan Sorular

### Google'a başlığımı değiştirmemesini söyleyebilir miyim?

Google'ın belgesinde böyle bir ayar yoktur. Belgeye göre Google tek tek siteler için başlık bağlantılarını elle değiştiremez; yapabileceğiniz, iyi uygulamaları izleyerek tercihinizi göstermektir.

### Başlık kaç karakter olmalı?

Google bir karakter sınırı vermez. Belgeye göre `<title>` uzunluğu için bir sınır yoktur, ancak başlık bağlantısı gerektiğinde, genellikle cihaz genişliğine sığacak şekilde kısaltılır. Bu yüzden ayırt edici kelimeleri başa yazmak mantıklıdır; bu bizim çıkarımımızdır.

### Uçuş fiyatını başlığa yazarsam Google gösterir mi?

Büyük olasılıkla hayır. Belge uçuş fiyatlarını `<title>` öğesine yazmamayı önerir: bu fiyatlar bazen birkaç dakikada bir değişebildiği için Google'ın sistemleri uçuş sayfalarında başlık bağlantısı oluştururken fiyat bilgisini büyük olasılıkla göstermez. Belge başka sektörlerdeki fiyatlar için ayrı bir kural vermez.

## Kaynaklar

Erişim tarihi: 8 Aralık 2026.

- [Google Search Central, Influencing your title links in search results](https://developers.google.com/search/docs/appearance/title-link)
- [Google Search Central, Provide a site name to Google Search](https://developers.google.com/search/docs/appearance/site-names)
