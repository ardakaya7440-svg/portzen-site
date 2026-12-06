---
title: "URL Yapısı Nasıl Olmalı? Okunur Adres Kontrol Listesi"
seoTitle: "URL Yapısı Nasıl Olmalı? Kontrol Listesi"
slug: "seo-uyumlu-url-yapisi"
category: "rehber"
description: "Adreslerinizi Google belgesine göre kontrol edin: taranabilirlik gereksinimleri, okunur adres önerileri, gereksiz URL üreten parametreler ve çıktı tablosu."
keywords: ["seo uyumlu url yapısı", "url yapısı nasıl olmalı", "seo uyumlu url", "url parametreleri", "url tire alt çizgi", "oturum kimliği url"]
publishedAt: "2026-12-07"
updatedAt: "2026-12-07"
author: "Arda Kaya"
relatedServices: ["web-tasarim", "seo"]
---

# URL Yapısı Nasıl Olmalı? Okunur Adres Kontrol Listesi

Sitenizden birkaç sayfanın adresini bir yere kopyalayın ve her kontrolde o adreslere bakın. Google'ın URL yapısı belgesi iki ayrı soru sorar: Google adresleriniz üzerinden siteyi verimli tarayabiliyor mu, ve adresler hem insanın hem arama motorunun ne anlattığını kavrayacağı kadar okunur mu? Belgeye göre taranabilir bir URL yapısının gereksinimleri karşılanmazsa Google Search siteyi büyük olasılıkla verimsiz tarar; bu, aşırı yüksek tarama hızını ya da hiç taramamayı da içerir.

Liste, Google Search Central'ın "URL structure best practices for Google Search" sayfasına dayanır. Sayfa 21 Ekim 2026'da güncellenmiş görünüyor; 1 Aralık 2026'da okuduk ve Google belgeleri değişebilir. Sayfadaki örnek adresler example.com örnekleridir; aşağıdakiler de belgede geçtiği biçimdedir.

## Önce hangi kontrol gelir?

Önce taranabilirlik gelir, anlaşılırlık sonra. Google belgesi taranabilirlik gereksinimlerini "karşılanmazsa" sonucuyla, anlaşılırlık önerilerini "mümkün olduğunda" diye anlatır; bu sıralama bizim yorumumuzdur, belge bir öncelik listesi vermez; aşağıdaki geçti ve kaldı ölçütleri de bizim işaretimizdir, Google belgesi kontrolleri geçti ya da kaldı diye sunmaz. Aşağıda kontroller bu sırayla üç gruba ayrılmıştır: gereksinimler, okunurluk, gereksiz URL üretenler.

## Adresler taranabilir mi?

Taranabilirlik dört kontrolden oluşur: standart, URL parçası, parametre kodlaması ve karmaşıklık.

### 1. Adresler standarda uyuyor mu?

Google Search, URL'leri IETF STD 66'da tanımlandığı biçimiyle destekler. Standardın ayrılmış (reserved) saydığı karakterler yüzde kodlanmalıdır. Geçti ölçüsü, adreslerinizde ayrılmış karakterlerin ham haliyle bulunmamasıdır; bir adreste şüpheli bir karakter görürseniz önce o karakterin standartta ayrılmış sayılıp sayılmadığına bakın.

### 2. İçerik # işaretinden sonra mı değişiyor?

Sayfa içeriğini değiştirmek için URL parçası (fragment, # sonrası) kullanmayın; Google Search URL parçalarını genel olarak desteklemez. Belgenin parça örneği `https://example.com/#/potatoes` biçimindedir. İçeriği JavaScript ile değiştiriyorsanız Google History API kullanmanızı önerir. Kaldı ölçüsü: farklı sayfalar yalnız # sonrası farklı değerle ayrılıyorsa.

### 3. Parametreler yaygın kodlamayla mı yazılmış?

Google, anahtar-değer çiftlerini eşittir (=) ile ayırmayı, ek parametreleri ve işareti (&) ile eklemeyi önerir. Karşılaştırma şöyle:

| Biçim | Örnek (Google belgesinden) | Belgedeki durumu |
|---|---|---|
| Eşittir ve & işareti | `https://example.com/category?category=dresses&sort=low-to-high&sid=789` | Önerilen |
| Köşeli parantezle | `https://example.com/category?[category:dresses][sort:price-low-to-high][sid:789]` | Önerilmeyen |

Belge, önerilmeyen biçimler arasında iki nokta üst üste ile anahtar-değer ayırmayı, köşeli parantezle parametre eklemeyi ve anahtar-değer çiftlerini tek virgülle, ek parametreleri çift virgülle ayırmayı sayar. Aynı anahtar için birden çok değeri virgülle yazmak ise ayrı bir durumdur ve aşağıdaki SSS'de anlatılıyor.

### 4. Adresler gereğinden karmaşık mı?

Google'a göre aşırı karmaşık URL'ler, özellikle çok parametreli olanlar, aynı ya da benzer içeriğe giden gereksiz çok sayıda URL oluşturarak tarayıcılar için sorun yaratabilir. Sonuçta Googlebot gereğinden fazla bant genişliği tüketebilir ya da Google Search sitedeki tüm içeriği tam dizine ekleyemeyebilir. Mümkün olduğunda içeriği değiştirmeyen gereksiz parametreleri kırparak URL'yi kısaltın.

## Adresler okunur ve anlaşılır mı?

Okunurluk için beş kontrol var; hepsi Google'ın "mümkün olduğunda" diye sunduğu önerilerdir.

### 5. Kimlik numarası mı sözcük mü?

Google, mümkün olduğunda uzun kimlik numaraları yerine okunabilir sözcükler kullanmayı önerir. Belgenin önerilen örneği `https://example.com/wiki/Aviation`, önerilmeyen örneği `https://example.com/index.php?topic=42&area=3a5ebc944f41daa6f849f730f1`. Kaldı ölçüsü: adresin hiçbir bölümü sayfanın konusunu söylemiyorsa.

### 6. Sözcükler kitlenizin dilinde mi?

Belge, hedef kitlenin dilindeki sözcüklerin (uygulanabiliyorsa harf çevrimi yapılmış sözcüklerin) kullanılmasını söyler. Örneği Almanca arayan kitle için Almanca sözcüklerdir: `https://example.com/lebensmittel/pfefferminz`. Belgede Türkçe örnek yok; Türkçe karakterlerin adreste nasıl yazılacağı konusunda belge bir hüküm vermez, bu yüzden bu yazı da "Türkçe karakter kullanmayın" ya da "kullanın" demiyor. Belgenin ilgili tek ilkesi bağlantı yazımına dairdir: bir sayfaya bağlantı verirken `href` niteliğinde ASCII dışı karakterler yüzde kodlanmalıdır, ayrılmamış ASCII karakterler kodlanmadan kalabilir. Belgenin örneği: önerilen `https://example.com/gem%C3%BCse`, önerilmeyen `https://example.com/gemüse`. Sitenizin sayfalarında ç, ş, ğ, ı, ö, ü içeren adresler varsa bağlantılarınızın `href` değerlerinin bu biçimde yazılıp yazılmadığına bakın.

### 7. Sözcükler tireyle mi ayrılmış?

Google sözcükleri ayırmak için tire (-) önerir, alt çizgi (_) önermez. Belge gerekçeyi şöyle verir: alt çizgi programlama dillerinde bir arada tutulması gereken kavramları (örneğin format_date) adlandırmak için yaygındır, tire ise sözcük sınırını açıkça gösterir. Belgenin karşılaştırma tablosuna göre önerilmeyen iki biçim vardır:

| Biçim | Örnek | Belgedeki durumu |
|---|---|---|
| Tireyle ayırma | `https://example.com/summer-clothing/filter?color-profile=dark-grey` | Önerilen |
| Alt çizgiyle ayırma | `https://example.com/summer_clothing/filter?color_profile=dark_grey` | Önerilmeyen |
| Sözcükleri bitiştirme | `https://example.com/greendress` | Önerilmeyen |

### 8. Büyük/küçük harf tutarlı mı?

Google'ın URL işlemesi büyük/küçük harfe duyarlıdır: `/APPLE` ve `/apple` farklı içeriği olan ayrı URL'ler sayılır. Sunucunuz büyük-küçük harfi aynı sayıyorsa, Google'ın aynı sayfayı anlamasını kolaylaştırmak için tüm metni aynı harf boyuna çevirmeniz önerilir. Aynı sayfanın iki harf biçimiyle de açıldığını görürseniz iki adresten hangisinin tercih edildiğini kanonik etiketle de bildirebilirsiniz; ayrıntısı [canonical etiketi yazısında](/blog/canonical-etiketi-nedir).

## Hangi adresler gereksiz çok URL üretiyor?

Google'a göre ilgisiz parametreler çok sayıda URL üretebilir; belgenin örnek saydığı türler yönlendirme (referral) parametreleri, alışveriş sıralama parametreleri ve oturum kimlikleridir. Aşağıdaki iki kontrol bunları yakalar.

### 9. Adreste oturum kimliği var mı?

Belgenin oturum kimliği örneği `https://example.com/search/noheaders?sessionid=6EE2BF1AF6A3D705D5561B7C3564D9C2` biçimindedir. Google, mümkün olduğunda URL'lerde oturum kimliği kullanmaktan kaçınmayı ve bunun yerine çerez kullanmayı düşünmeyi önerir. Kaldı ölçüsü: aynı sayfaya her ziyaretçide farklı kimlikli adresle ulaşılıyorsa.

### 10. Taramayı sorunlu adreslerden uzak tutuyor musunuz?

Google'ın taramasının sorunlu URL'lere yöneldiğini görürseniz belgenin önerisi, Googlebot'un bu adreslere erişimini robots.txt ile engellemeyi düşünmektir. Tipik örnekler arama sonucu üreten dinamik URL'ler ile takvim gibi sonsuz alan yaratabilen URL'ler, sıralama ve filtreleme işlevleridir. Bu bir tarama yönetimi önlemidir, sayfayı dizinden çıkarma yöntemi değildir; fark için [robots.txt ile noindex karşılaştırmasına](/blog/robots-txt-ile-noindex-farki) bakın. Kural yazımı için [robots.txt rehberi](/blog/robots-txt-nedir-nasil-yazilir) var. Engellemeyi, sitenizde aramada görünmesini istediğiniz hiçbir sayfayı kapsamadığından emin olduktan sonra ekleyin. Filtreler birleştirilebiliyorsa (örneğin hem "plajda" hem "fitness merkezi olan" oteller) belge URL sayısının patladığını, Googlebot'un her otel sayfasına ulaşması için ise az sayıda listeyi görmesinin yeterli olduğunu söyler; facetli gezinme için Google ayrı bir kılavuza yönlendirir.

Aynı içeriğe giden adreslerin hangisinin tercih edileceği ise ayrı bir konudur; Google'ın [kanonikleştirme belgesi](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls) bu seçimin yollarını anlatır.

## Hangi bulgu acil, hangisi bekleyebilir?

Taranabilirlik bulguları önce gelir, çünkü belge bunları karşılanmazsa verimsiz taramaya yol açan gereksinimler olarak sunar (1 ile 4 numaralı kontroller). Okunurluk bulguları (5 ile 8) Google'ın önerileridir; bunları kaçırmak taramayı bozacağı anlamına gelmez, belge de böyle bir sonuç yazmaz. Gereksiz URL bulguları (9 ve 10) sitenizin boyutuna ve parametre çeşitliliğine göre acildir; bu da bizim sıralamamızdır.

Yayındaki bir sayfanın adresini yalnızca bu listeye uysun diye değiştirmeyin. Bu yazının dayandığı Google belgesi mevcut adreslerin değiştirilmesini ve yönlendirmeyi ele almıyor; o adım için başka bir resmî kaynağa bakmadan toplu adres değişikliği yapmayın. Liste yeni sayfaların adreslerini yazarken ve mevcut adreslerde bir sorun ararken kullanılmak üzere hazırlandı.

## Liste neyi kapsamıyor?

Google'ın sayfası URL uzunluğu ya da klasör derinliği için bir sınır vermez. Eğik çizgi kuralı, www ve http/https tercihi de sayfada yer almıyor. WordPress kalıcı bağlantıları ya da Next.js rotaları gibi yazılıma özgü adres ayarları da bu belgenin konusu değil; bu adımlar için kullandığınız yazılımın kendi belgesine bakın.

## Bulgudan önleme: çıktı tablosu

Kontrolleri bitirdiğinizde bulduklarınızı şu tabloya taşıyın. Bu önlemler yeni sayfaların adresleri içindir. Yayındaki bir adresi değiştirmek, bu yazının dayandığı belgenin kapsamı dışındadır; yukarıdaki uyarıya bakın.

| Sitenizde gördüğünüz | Önlem |
|---|---|
| Ayrılmış karakterler adreste ham duruyor | Yeni adreslerde yüzde kodlayın (kontrol 1) |
| İçerik # sonrası değişiyor | History API'ye geçin (2) |
| Parametreler `:`, köşeli parantez ya da virgülle yazılmış | Yeni adreslerde `=` ve `&` kodlamasını kullanın (3) |
| Adreste uzun kimlik numarası var | Mümkünse okunur sözcük kullanın (5) |
| Alt çizgili ya da bitişik sözcükler | Yeni adreslerde tire kullanın (7) |
| Aynı sayfa iki harf biçimiyle açılıyor | Yeni adreslerde tek harf biçimi kullanın; mevcut adresleri bu listeye göre değiştirmeyin (yukarıdaki uyarı) (8) |
| Adreste oturum kimliği var | Çerez kullanımını değerlendirin (9) |
| Aramada ya da takvimde sonsuz adres üretiliyor | Tarama için robots.txt'te engellemeyi düşünün (10) |

Sonraki somut adım, sitenizin sitemap'indeki adreslerle bu listeyi karşılaştırmaktır; site haritasının nasıl hazırlanacağı [site haritası rehberinde](/blog/sitemap-xml-nedir-nasil-hazirlanir) anlatılıyor.

## Sıkça Sorulan Sorular

### Aynı anahtar için birden çok değeri nasıl yazarım?

Google, aynı anahtar için birden çok değer yazarken IETF STD 66 ile çakışmayan bir karakterin, örneğin virgülün kullanılabileceğini söyler. Belgenin örneği: `https://example.com/category?category=dresses&color=purple,pink,salmon&sort=low-to-high&sid=789`.

### Sonsuz takvim gibi sayfalar üreten bir bölümüm varsa ne yapmalıyım?

Google'ın belgesine göre dinamik üretilen bir takvim, başlangıç ve bitiş sınırı olmadan geçmiş ve gelecek tarihlere bağlantı üretebilir; örnek adres `https://example.com/calendar.php?d=13&m=8&y=2011`. Sonsuz takvimi olan sitede dinamik oluşan gelecek takvim sayfalarına giden bağlantılara `nofollow` niteliği eklenmesi önerilir.

### Üst-göreli bağlantı neden sorun çıkarabilir?

Belgeye göre yanlış sayfaya konan bir üst-göreli (parent-relative) bağlantı, sunucu var olmayan sayfalar için doğru HTTP durum kodunu vermiyorsa sonsuz alanlar yaratabilir. Önerilen çözüm, bağlantılarda üst-göreli yerine kök-göreli (root-relative) URL kullanmaktır.

### Çok bölgeli bir sitede adres yapısı nasıl kurulur?

Google, çok bölgeli sitelerde coğrafi hedeflemeyi kolaylaştıran bir URL yapısı düşünülmesini önerir. Belgedeki iki önerilen örnek ülkeye özgü alan adı (`https://example.de`) ve gTLD ile ülkeye özgü alt dizindir (`https://example.com/de/`). Dil ve bölge sürümlerinin ayrıntısı bu belgenin konusu değildir.

### URL'deki anahtar kelime ya da adresin kısalığı sıralamayı artırır mı?

Okuduğumuz Google URL yapısı sayfasında böyle bir ifade yok; sayfa yalnız taranabilirlik ve anlaşılırlık önerileri verir. Bu yüzden adresi sıralama için değil, taranabilir ve okunur olması için düzenleyin.

## Kaynaklar

Erişim tarihi: 1 Aralık 2026.

- [Google Search Central, URL structure best practices for Google Search](https://developers.google.com/search/docs/crawling-indexing/url-structure) (sayfa son güncelleme 21 Ekim 2026)
- [Google Search Central, How to specify a canonical URL with rel="canonical" and other methods](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls) (sayfa son güncelleme 10 Temmuz 2026)
