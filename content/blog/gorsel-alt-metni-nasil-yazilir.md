---
title: "Görsel Alt Metni Nasıl Yazılır? Ne Zaman Boş Bırakılır?"
seoTitle: "Alt Metin Nasıl Yazılır? Görsel Türüne Göre Kurallar"
slug: "gorsel-alt-metni-nasil-yazilir"
category: "web-tasarim"
description: "Alt metin ne zaman yazılır, ne zaman alt=\"\" bırakılır? W3C WAI karar ağacı ve görsel türleri, bağlantılı görseller ve Google'ın alt metin önerileri."
keywords: ["alt metin nasıl yazılır", "alt etiketi nedir", "görsel alt metni", "alt=\"\" ne zaman kullanılır", "dekoratif görsel alt"]
publishedAt: "2026-12-08"
updatedAt: "2026-12-08"
author: "Arda Kaya"
relatedServices: ["web-tasarim", "seo"]
---

# Görsel Alt Metni Nasıl Yazılır? Ne Zaman Boş Bırakılır?

Alt metin, `img` öğesinin `alt` niteliğine yazılan ve görseli göremeyen kişiye görselin taşıdığı bilgiyi ya da işlevi aktaran kısa metindir. Ne yazacağınızı görselin sayfadaki amacı belirler: bilgi veren görselde anlamı, bağlantı ya da düğme olan görselde işlevi yazarsınız; yalnız süs olan görselde `alt=""` bırakırsınız. W3C'nin Web Erişilebilirliği Girişimi (WAI) [görseller öğreticisinde](https://www.w3.org/WAI/tutorials/images/) bu ayrımı yedi görsel türüyle anlatır ve doğru metnin görselin kullanımına, bağlamına ve içeriğine göre yazar tarafından belirlenmesi gerektiğini söyler.

Öğreticinin verdiği örnek, işin neden kurala dökülemediğini iyi gösterir: bir kuşun türü ve görünüşü parklarla ilgili bir sitede kısaca anılabilir, kuşlara ayrılmış bir sitede ise ayrıntılı anlatılması uygun olabilir.

## Alt metin kimin için yazılır?

Öğreticiye göre erişilebilir görsellerden yararlanan durumlar şunlardır: ekran okuyucu kullananlar (metin sesli okunur ya da Braille'e çevrilir), sesli komutla gezinenler (bağlantılı bir görsele ya da düğmeye tek komutla odaklanabilir), sesli siteleri kullananlar, görselleri kapatan mobil kullanıcılar (özellikle dolaşımda) ve arama motorları (görseller dizinlenebilir hâle gelir).

Konu WCAG'de 1.1.1 Metin Dışı İçerik (Düzey A) başarı ölçütüne dayanır; metin görselleri için 1.4.5 (AA) ve 1.4.9 (AAA) da devreye girer. Bu düzeylerin ne anlama geldiğini [WCAG uygunluk düzeyleri yazımızda](/blog/wcag-uygunluk-duzeyleri) anlattık.

## Hangi görsele ne yazılır? Karar ağacı

WAI'nin [alt karar ağacı](https://www.w3.org/WAI/tutorials/images/decision-tree/) sırayla dört soru sorar. Bir soruya "evet" dediğiniz anda cevabınızı bulmuş olursunuz.

1. Görselde metin var mı? Varsa ve aynı metin yakında gerçek metin olarak da duruyorsa ya da metin yalnız görsel etki içinse `alt=""` kullanın. Metnin belirli bir işlevi varsa (örneğin bir simgeyse) alt metinde işlevi söyleyin. Metin sayfanın başka bir yerinde yoksa görseldeki metni alt metne yazın.
2. Görsel bir bağlantının ya da düğmenin içinde mi ve görsel olmasa bağlantının ne yaptığı anlaşılmaz mı? Öyleyse alt metinde bağlantının hedefini ya da yapılacak işlemi yazın.
3. Görsel sayfaya anlam katıyor mu? Basit bir grafik ya da fotoğrafsa anlamı aktaran kısa bir açıklama yazın. Grafik ya da karmaşık bir bilgi parçasıysa içerdiği bilgiyi sayfanın başka bir yerine de koyun. Yakındaki metnin zaten söylediğini tekrar ediyorsa `alt=""` kullanın.
4. Görsel tamamen süs mü ya da kullanıcıya yönelik değil mi? Öyleyse `alt=""` kullanın.

Karar ağacı tüm durumları kapsamadığını da yazar; belirsiz durumlarda öğreticinin ayrıntılı sayfalarına yönlendirir.

## Bilgi veren görsele ne yazılmalı?

Görselin ne olduğunu değil, ne anlattığını yazın. WAI'nin [bilgi veren görseller sayfasına](https://www.w3.org/WAI/tutorials/images/informative/) göre metin alternatifi görsel olarak gösterilen anlamı aktarmalıdır ve bu çoğu zaman görselin harfi harfine tarifi değildir. Ayrıntılı tarif ancak görselin içeriği aktarılan bilginin kendisiyse gerekir.

Sayfadaki örneklerden bazıları:

- Telefon numarasının yanındaki telefon simgesi için alt metin "Telephone", faks numarasının yanındaki simge için "Fax"tır. Simge numaranın hangi cihaza ait olduğunu söyler; alt metin de bunu söyler.
- Kapağın aşağı bastırılıp saat yönünün tersine çevrilmesini gösteren basit bir şemanın alt metni talimatın kendisidir: "Push the cap down and turn it counter-clockwise (from right to left)".
- Sitenin aile dostu olduğu izlenimini vermek için kullanılan, kişileri tanıtılmaması gereken bir hazır aile fotoğrafının alt metni "We're family-friendly." olarak verilir, çünkü görselin amacı bu izlenimdir.

Son örnekteki not önemli: aynı fotoğraf yalnız sayfanın görünüşünü güzelleştirmek için konmuş olsaydı dekoratif sayılabilirdi. Görselin amacını yazar belirler.

Türkçe bir sitede bu örnekler "Telefon", "Faks" ya da "Aile dostu bir işletmeyiz." gibi yazılır. Bu uyarlama bizimdir; WAI'nin örnekleri İngilizcedir.

## Hangi görselde alt="" bırakılır?

Sayfaya bilgi eklemeyen görsellerde. WAI'nin [dekoratif görseller sayfasına](https://www.w3.org/WAI/tutorials/images/decorative/) göre bu görsellerde boş alt metin verilir ki ekran okuyucu gibi yardımcı teknolojiler onları atlayabilsin. Doldurulmuş metin ekran okuyucu çıktısına sesli kalabalık ekler, konu yakındaki metinden farklıysa dikkat dağıtır.

Sayfanın saydığı dekoratif durumlar şunlardır: kenarlık, ara boşluk ve köşe gibi görsel biçimlendirme; bağlantı metninin görünüşünü iyileştirmek ya da tıklanabilir alanı büyütmek için eklenen görsel; yakındaki metni süsleyen ama bilgi eklemeyen görsel; çevresindeki metinde zaten tanıtılıp anlatılan görsel. Mümkün olduğunda dekoratif görsellerin CSS arka plan görseli olarak verilmesi önerilir.

Burada sık yapılan hata `alt` niteliğini hiç yazmamaktır. WAI'ye göre nitelik olmadığında bazı ekran okuyucular görselin dosya adını okur. Yani `alt=""` ile `alt` niteliğinin hiç olmaması aynı şey değildir:

```
<img src="topinfo_bg.png" alt="">
```

Bu satır, örnekteki kenarlık görselinin yardımcı teknolojiye "atla" demesidir. Sayfa `role="presentation"` ile gizlemenin de mümkün olduğunu ama bu yöntemin boş alt kadar yaygın desteklenmediğini yazar.

## Bağlantı ve düğme olan görsele ne yazılır?

İşlevini. WAI'nin [işlevsel görseller sayfasına](https://www.w3.org/WAI/tutorials/images/functional/) göre bağlantı, düğme ve diğer etkileşimli öğelerdeki görsellerin alt metni görselin tarifini değil başlatılacak eylemi söylemelidir: "(bir) yazıcı (resmi)" değil "print this page", "büyüteç" değil "search", "Example.com logo" değil "Example.com homepage".

Bu görsellerde alt metni boş bırakmak ciddi sorundur. Sayfaya göre işlevsel görselin alt değeri yoksa ya da boşsa ekran okuyucular genellikle dosya adını, görselin adresini ya da bağlantının hedef adresini okur; bunlar kullanıcıya ne olacağını anlatmaz.

İki durum birbirine karışır:

```
<a href="https://www.w3.org/">
  <img src="w3c.png" alt="W3C home">
</a>
```

Bağlantının tek içeriği logo olduğunda alt metin hedefi söyler ("W3C home").

```
<a href="https://www.w3.org/">
  <img src="w3c.png" alt=""> W3C Home
</a>
```

Bağlantıda hedefi söyleyen metin zaten varsa logo tekrar etmesin diye `alt=""` alır. Öğreticiye göre logolar, diğer metin görsellerine uygulanan bazı gereklerden (en düşük renk karşıtlığı ve yazı boyutu gibi) muaftır.

Bağlantılı görsellerin alt metni arama tarafında da iş görür: Google'ın görsel belgesine göre görseli bağlantı olarak kullandığınızda alt metin bağlantı metni (anchor text) olarak işe yarar. Bağlantı metninin nasıl seçileceğini [iç bağlantı yazımızda](/blog/ic-baglanti-nedir) ayrıca ele aldık.

## Metin görselleri, grafikler ve görsel grupları

Öğreticinin kalan dört türü daha az görülür ama yanlış yapılınca daha çok bilgi kaybettirir:

- Metin görselleri: Logo değilse görselde metin kullanmaktan kaçının. Kullanıyorsanız alt metin görseldeki kelimelerin aynısını içermelidir.
- Grafik ve şema gibi karmaşık görseller: Veri ya da ayrıntılı bilgi aktarıyorsa görselin sunduğu bilginin tam metin eşdeğerini verin.
- Görsel grupları: Birden çok görsel tek bir bilgiyi aktarıyorsa, gruptan bir görselin alt metni tüm grubun bilgisini taşımalıdır.
- Görsel haritaları: Birden çok tıklanabilir alanı olan görselin alt metni bağlantı kümesi için genel bağlam vermeli, her tıklanabilir alanın da hedefini ya da amacını anlatan kendi alt metni olmalıdır.

Öğretici ayrıca görselleri kaldırıp "yalnız metin" sürümü sunmanın siteyi bu kullanıcılar için daha az erişilebilir ve işlevsel yaptığını not eder.

## Alt metin SEO için nasıl yazılır?

Aynı kurallarla. Google'ın [görsel SEO belgesi](https://developers.google.com/search/docs/appearance/google-images) alt metni görsele meta veri sağlarken en önemli nitelik olarak anar ve Google'ın görselin konusunu anlamak için alt metni, bilgisayarlı görme algoritmalarını ve sayfa içeriğini birlikte kullandığını yazar.

Belge, anahtar kelimeleri yerinde kullanan, sayfa içeriğiyle bağlamlı ve bilgi yüklü alt metin yazmayı önerir; alt niteliğini anahtar kelimeyle doldurmanın kötü kullanıcı deneyimi yarattığını ve sitenin spam olarak görülmesine yol açabileceğini söyler. Örnekleri sırasıyla şöyledir: alt metni olmayan görsel "kötü", yavru köpek sözcüklerinin uzun bir yığını "kötü", `alt="puppy"` "daha iyi", `alt="Dalmatian puppy playing fetch"` "en iyi". Yani erişilebilirlik için yazdığınız kısa ve anlamlı metin, Google'ın beklediği metinle aynıdır.

Satır içi `svg` öğelerinde alt niteliği yoktur; belge bunun için `title` öğesinin kullanılabileceğini ve `aria-labelledby` ile bağlandığı bir örnek verir.

## Yayından önce kendi sitenizde nasıl kontrol edersiniz?

Bir sayfa seçin ve her görsel için karar ağacının dört sorusunu sırayla sorun. Pratik bir sıra şöyle olabilir (bu sıra bizim önerimizdir):

1. Bağlantı ya da düğme olan görselleri ayırın; alt metinleri işlevi söylüyor mu?
2. Logoyu kontrol edin; tek başına bağlantıysa hedefi söylüyor mu?
3. Bilgi veren görsellerde alt metin görselin anlamını mı, yoksa dosya adını ya da "görsel" kelimesini mi taşıyor?
4. Süs görsellerinde `alt=""` var mı, yoksa nitelik hiç mi yazılmamış?
5. Grafik ve tablo görsellerinin bilgisi sayfada metin olarak da var mı?

Tüm sayfanın genel erişilebilirlik kontrolü için [erişilebilir web sitesi kontrol listemize](/blog/erisilebilir-web-sitesi-kontrol-listesi) bakabilirsiniz.

## Sıkça Sorulan Sorular

### Alt metin ile görsel başlığı (title) aynı şey mi?

Hayır. Alt metin görsel gösterilemediğinde ya da görülemediğinde onun yerine geçen metindir. Google'ın belgesi görselin konusunu çıkarırken alt metnin yanında başlıkları ve görsel altı yazılarını da sayfa içeriği olarak kullandığını söyler; ama ekran okuyucu kullanıcısı için yerine geçen metin `alt`'tır.

### Alt metne "resmi" ya da "fotoğrafı" yazmalı mıyım?

Genellikle hayır. WAI'nin işlevsel görsel örneklerinde "(image of a) printer" yerine "print this page" önerilir: metin görselin ne olduğunu değil ne işe yaradığını ya da ne anlattığını söyler.

### Ürün fotoğraflarında alt metin ne kadar ayrıntılı olmalı?

Sayfanın amacına göre. WAI'nin kuş örneğinde olduğu gibi, görselin ayrıntısı o sayfa için önemli bilgiyse alt metin de ayrıntılı olur. Ürün sayfasında rengi ve modeli ayırt eden bilgi, genel bir tanıtım sayfasında ise kısa bir tarif yeterli olabilir.

### Yapay zekânın ürettiği alt metinleri kullanabilir miyim?

Kaynaklarımız bu soruyu doğrudan ele almıyor. WAI'nin ölçütü değişmez: doğru metin görselin o sayfadaki amacına göre yazar tarafından belirlenir. Otomatik üretilen metin de yayından önce bu ölçüte göre gözden geçirilmelidir.

## Kaynaklar

Erişim tarihi: 8 Aralık 2026.

- [W3C WAI, Images Tutorial](https://www.w3.org/WAI/tutorials/images/)
- [W3C WAI, An alt Decision Tree](https://www.w3.org/WAI/tutorials/images/decision-tree/)
- [W3C WAI, Informative Images](https://www.w3.org/WAI/tutorials/images/informative/)
- [W3C WAI, Decorative Images](https://www.w3.org/WAI/tutorials/images/decorative/)
- [W3C WAI, Functional Images](https://www.w3.org/WAI/tutorials/images/functional/)
- [Google Search Central, Google Images SEO best practices](https://developers.google.com/search/docs/appearance/google-images) ("Last updated 2026-03-02 UTC")
