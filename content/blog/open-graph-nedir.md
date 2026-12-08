---
title: "Open Graph Nedir? Paylaşılan Bağlantının Başlığını, Görselini ve Açıklamasını Belirleme"
seoTitle: "Open Graph Nedir? og:title, og:image Rehberi"
slug: "open-graph-nedir"
category: "web-tasarim"
description: "Bağlantınızı paylaşınca çıkan başlık ve görsel nereden gelir? Open Graph'ın dört zorunlu etiketi, og:image ayrıntıları, önbellek ve Paylaşım Hata Ayıklayıcısı."
keywords: ["open graph nedir", "og:image nedir", "og etiketleri", "paylaşım önizlemesi", "facebook sharing debugger"]
publishedAt: "2026-12-09"
updatedAt: "2026-12-09"
author: "Arda Kaya"
relatedServices: ["web-tasarim", "sosyal-medya"]
---

# Open Graph Nedir? Paylaşılan Bağlantının Başlığını, Görselini ve Açıklamasını Belirleme

Open Graph, bir web sayfasının paylaşıldığında nasıl görüneceğini belirleyen `<meta>` etiketleri protokolüdür. [Open Graph protokolünün resmî sayfasına](https://ogp.me/) göre protokol, herhangi bir web sayfasının bir sosyal grafikte zengin bir nesne olmasını sağlar ve Facebook'ta bir web sayfasına Facebook'taki diğer nesnelerle aynı işlevselliği vermek için kullanılır. Bir bağlantıyı paylaştığınızda çıkan başlık, açıklama ve görsel çoğu zaman bu etiketlerden gelir.

Bu yazı kısa bir başvuru rehberidir: zorunlu etiketler, isteğe bağlı etiketler, görsel ayrıntıları ve en sık sorulan sorular. Kaynak olarak yalnızca Open Graph protokolünü, Meta'nın paylaşım belgelerini ve Google'ın ilgili belgelerini kullandık; diğer sosyal platformların bu etiketleri nasıl okuduğu bu yazının kapsamında değildir. Kaynaklar 9 Aralık 2026'da okundu.

## Dört zorunlu etiket

Protokole göre her sayfa için dört zorunlu özellik vardır. Etiketler sayfanın `<head>` bölümüne eklenir:

| Etiket | Ne anlatır |
|---|---|
| `og:title` | Nesnenin grafikte görüneceği başlık |
| `og:type` | Nesnenin türü, örneğin `video.movie`; türe göre başka özellikler de gerekebilir |
| `og:image` | Nesneyi temsil eden görselin adresi |
| `og:url` | Nesnenin grafikteki kalıcı kimliği olarak kullanılacak kanonik URL |

Bir hizmet sayfası için örnek:

```html
<meta property="og:title" content="Kurumsal Web Sitesi Tasarımı" />
<meta property="og:type" content="website" />
<meta property="og:url" content="https://ornek.com.tr/web-tasarim" />
<meta property="og:image" content="https://ornek.com.tr/gorsel/web-tasarim-paylasim.jpg" />
<meta property="og:image:alt" content="Dizüstü bilgisayarda açık kurumsal web sitesi" />
<meta property="og:description" content="Hızlı, erişilebilir ve yönetimi kolay kurumsal siteler." />
<meta property="og:site_name" content="Örnek Ajans" />
<meta property="og:locale" content="tr_TR" />
```

Meta'nın [web yöneticileri için paylaşım belgesine](https://developers.facebook.com/docs/sharing/webmasters/) göre `og:type` belirtilmezse varsayılan değer `website`'tır ve her URL tek bir nesne olmalıdır, yani birden fazla `og:type` değeri verilemez. Blog yazıları için Meta'nın örneği `og:type="article"` kullanır.

## Hangi og:type değerini seçmeli?

Protokol türleri "dikey" adı verilen gruplara ayırır ve her dikeyin kendi ad alanı vardır: müzik, video, makale (`article`), kitap, profil ve web sitesi (`website`) gibi. Bir işletme sitesinde en sık kullanılacak iki tür şunlardır:

- `website`: Protokole göre temel etiketler dışında ek özelliği yoktur ve işaretlenmemiş her web sayfası `website` türünde sayılmalıdır. Ana sayfa, hizmet ve iletişim sayfaları için uygundur.
- `article`: Blog yazıları ve haberler için. Protokol bu tür için ek özellikler tanımlar: `article:published_time` (ilk yayın zamanı), `article:modified_time` (son değişiklik zamanı), `article:author` (yazarlar), `article:section` (Teknoloji gibi üst düzey bölüm adı) ve `article:tag` (etiket kelimeleri).

Bir blog yazısı için `article:modified_time` değerinin sayfanın gerçek güncelleme tarihiyle aynı olması gerekir. Yazının içeriği değişmeden tarihi değiştirmek, Google'ın faydalı içerik belgesinde "uyarı işareti" sayılan davranışlardandır; bunu [E-E-A-T yazımızda](/blog/e-e-a-t-nedir) anlattık.

## İsteğe bağlı etiketler

Protokolün isteğe bağlı saydığı etiketlerden bir işletme sitesi için en kullanışlı olanlar şunlardır:

- `og:description`: Nesnenin bir iki cümlelik açıklaması. Meta'nın belgesi bunu genellikle 2 ile 4 cümle arası kısa bir açıklama olarak tarif eder ve Facebook'ta gönderinin başlığının altında gösterildiğini yazar.
- `og:site_name`: Nesne daha büyük bir sitenin parçasıysa gösterilecek site adı.
- `og:locale`: Etiketlerin dili, `dil_BÖLGE` biçiminde. Protokole göre varsayılan `en_US`'tir; Türkçe sayfa için `tr_TR` yazılır. Diğer dil sürümleri `og:locale:alternate` ile verilir.

Çok dilli sitelerde arama motorlarına dil sürümlerini bildirmek ayrı bir iştir; bunu [hreflang yazımızda](/blog/hreflang-nedir) anlattık.

## Görsel ayrıntıları

Protokol `og:image` için ek alt özellikler tanımlar: `og:image:secure_url` (sayfa HTTPS gerektiriyorsa kullanılacak adres), `og:image:type` (MIME türü), `og:image:width` ve `og:image:height` (piksel cinsinden boyut) ve `og:image:alt`. Protokole göre sayfa bir `og:image` belirtiyorsa `og:image:alt` da belirtmelidir; bu alan görselin bir altyazısı değil, görselde ne olduğunun açıklamasıdır. Alt metni nasıl yazacağınızı [görsel alt metni yazımızda](/blog/gorsel-alt-metni-nasil-yazilir) anlattık.

Meta'nın paylaşım en iyi uygulamaları belgesine göre yüksek çözünürlüklü cihazlarda en iyi görünüm için genişliği en az 1080 piksel olan görseller kullanılmalıdır. Aynı belge, tarayıcının görseli eşzamansız indirip işlemek zorunda kalmadan hemen gösterebilmesi için `og:image:width` ve `og:image:height` etiketlerinin verilmesini önerir.

## Birden fazla görsel

Protokole göre bir etiket birden fazla değer alabiliyorsa aynı `<meta>` etiketini birden çok kez yazarsınız. Çakışma olduğunda yukarıdan aşağıya ilk etiket tercih edilir. Bu yüzden paylaşımda görünmesini istediğiniz ana görseli ilk `og:image` olarak yazın.

Alt özellikler de sıraya bağlıdır. Protokole göre bir yapılandırılmış özellik (örneğin `og:image:width`), kendi kök etiketinden sonra yazılmalıdır; yeni bir kök etiket okunduğunda önceki görselin alt özellikleri bitmiş sayılır. Yani her `og:image` satırının hemen ardından o görselin genişlik, yükseklik ve alt metin satırları gelmelidir.

Meta'nın belgesi görsel dışında video için de benzer etiketler tanımlar. Videonun akışta yerinde oynatılabilmesi için `og:video:url` ve `og:video:secure_url` etiketlerinde güvenli (HTTPS) adres kullanılmasını önerir; videolar için genişlik ve yükseklik zorunludur. Belge, bunun da videonun yerinde oynatılmasını garanti etmediğini not eder.

## Etiket olmazsa ne olur?

Meta'nın belgesine göre Open Graph etiketleri yoksa Facebook'un tarayıcısı içeriğiniz için başlığı, açıklamayı ve önizleme görselini kendi iç sezgileriyle tahmin etmeye çalışır. Belge, bu bilgilerin Open Graph etiketleriyle açıkça belirtilmesini önerir.

Google da `og:title` etiketini okur. Google'ın başlık bağlantıları belgesine göre `og:title` içeriği, Google'ın arama sonucundaki başlığı oluştururken kullandığı kaynaklardan biridir; site adı belgesine göre `og:site_name` da site adı sisteminin dikkate aldığı kaynaklar arasındadır. Bunları [başlık yazımızda](/blog/google-basligimi-neden-degistirdi) ve [site adı yazımızda](/blog/site-adi-google-sonuclari) anlattık.

## Meta'nın başlık ve adres önerileri

Meta'nın web yöneticileri belgesi temel etiketler için protokolden biraz daha ayrıntılı öneriler verir:

- `og:title`: Belgeye göre yazının başlığı, site adı gibi marka eklemeleri olmadan yazılmalıdır. Site adı için ayrı bir etiket (`og:site_name`) zaten vardır.
- `og:url`: Oturum değişkenleri, kullanıcıyı tanımlayan parametreler ya da sayaçlar içermeyen yalın kanonik adres olmalıdır. Belge, mobil alan adındaki adreslerin beğeni ve paylaşımları tek yerde toplamak için masaüstü adresini kanonik olarak göstermesi gerektiğini örnek verir.

Başlık önerisi, arama sonuçlarındaki `<title>` etiketiyle farklılık gösterir: Google'ın başlık belgesi site adını başlığın başına ya da sonuna bir ayırıcıyla eklemeyi makul bulur. İki etiketin farklı amaçları olduğu için içeriklerinin de farklı olabileceği sonucu bizim çıkarımımızdır.

## Önizleme yalnız bazı yerlerde bozuksa

Meta'nın belgesi, sorunun sunucunuzun Facebook tarayıcısına farklı yanıt vermesinden kaynaklanıp kaynaklanmadığını test etmek için bir yöntem tarif eder: tarayıcınızın kullanıcı aracısını (user-agent) `facebookexternalhit/1.1` olarak değiştirip sorunlu adresi açın, ardından bir mobil tarayıcının kullanıcı aracısıyla aynı adresi tekrar açın. Belgeye göre sayfa mobil kullanıcı aracısıyla düzgün yükleniyor ama Facebook kullanıcı aracısıyla yüklenmiyorsa sorun kullanıcı aracısıyla ilgilidir. Bot korumaları ya da güvenlik duvarları bu tür farklara yol açabilir; bu son cümle belgede yer almayan, bizim eklediğimiz bir olasılıktır.

## Sıkça Sorulan Sorular

### Görseli değiştirdim ama paylaşımda eski görsel çıkıyor, neden?

Meta'nın belgesine göre görseller adreslerine göre önbelleğe alınır ve adres değişmedikçe güncellenmez. Yayımlandıktan sonra görseli güncellemek için yeni görsele yeni bir adres verin. Meta ayrıca standart güncelleme süresinin 24 saat olduğunu, Paylaşım Hata Ayıklayıcısı (Sharing Debugger) aracının ise sayfayı yeniden taradığını yazar.

### Etiketlerimin doğru okunduğunu nasıl test ederim?

Meta'nın belgesine göre Paylaşım Hata Ayıklayıcısı'na bir URL girdiğinizde araç, Facebook tarayıcısının hangi meta etiketlerini okuduğunu ve varsa hataları ya da uyarıları gösterir. Araç aynı zamanda sayfanın yeniden taranmasını tetikler.

### Sunucumda bir ayar gerekir mi?

Meta'nın belgesine göre sitenizin tarayıcı tarafından doğru paylaşılması için sunucunuzun gzip ve deflate kodlamalarını kullanması gerekir.

### og:url ile canonical aynı mı olmalı?

Protokole göre `og:url` nesnenin kanonik URL'sidir. Meta'nın belgesi de bunu oturum değişkenleri, kullanıcıyı tanımlayan parametreler ya da sayaçlar içermeyen yalın adres olarak tarif eder ve beğeni ile paylaşımların bu adreste toplandığını yazar. Sayfanın kanonik adresiyle aynı tutmak bu tanıma uyar; kanonik kavramını [canonical yazımızda](/blog/canonical-etiketi-nedir) anlattık.

## Kaynaklar

Erişim tarihi: 9 Aralık 2026; Google başlık ve site adı belgeleri 8 Aralık 2026.

- [The Open Graph protocol](https://ogp.me/)
- [Meta for Developers, A Guide to Sharing for Webmasters](https://developers.facebook.com/docs/sharing/webmasters/)
- [Meta for Developers, Sharing Best Practices](https://developers.facebook.com/docs/sharing/best-practices)
- [Google Search Central, Influencing your title links in search results](https://developers.google.com/search/docs/appearance/title-link)
- [Google Search Central, Provide a site name to Google Search](https://developers.google.com/search/docs/appearance/site-names)
