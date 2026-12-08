---
title: "Google Search Console Kurulumu: Mülk Türü Seçimi ve Site Doğrulama"
seoTitle: "Google Search Console Nasıl Kurulur? Site Doğrulama"
slug: "google-search-console-kurulumu"
category: "rehber"
description: "Search Console'a site nasıl eklenir? Alan adı ile URL ön eki mülkü farkı, DNS TXT, HTML dosyası ve meta etiketiyle doğrulama, sık hatalar ve verinin gelmesi."
keywords: ["google search console nasıl kurulur", "search console site doğrulama", "alan adı mülkü url ön eki farkı", "search console dns txt doğrulama", "google-site-verification"]
publishedAt: "2026-12-08"
updatedAt: "2026-12-08"
author: "Arda Kaya"
relatedServices: ["seo", "web-tasarim"]
---

# Google Search Console Kurulumu: Mülk Türü Seçimi ve Site Doğrulama

Google Search Console kurulumu iki işten oluşur: sitenizi bir "mülk" olarak eklemek ve o sitenin sahibi olduğunuzu kanıtlamak. Bütün alan adını (http, https, www ve tüm alt alan adları dahil) tek mülkte görmek istiyorsanız alan adı mülkü açar ve DNS'e bir TXT kaydı eklersiniz; yalnız belirli bir adres ön ekini izleyecekseniz URL ön eki mülkü açar ve HTML dosyası, meta etiketi gibi yöntemlerden birini seçersiniz. Google'ın [mülk ekleme sayfasına](https://support.google.com/webmasters/answer/34592?hl=en) göre mülk eklemek sitenizin Google Arama'daki durumunu etkilemez; kurulumu bir oturumda bitiremezseniz de siteye zarar gelmez.

Aşağıdaki adımlar Search Console Yardım'ın 8 Aralık 2026'da okunan sürümüne dayanıyor. Arayüz metinleri İngilizce adlarıyla verildi; Türkçe arayüzde karşılıkları farklı görünebilir.

## Hangi mülk türünü seçmelisiniz?

Çoğu küçük işletme sitesi için alan adı mülkü daha kapsamlıdır, ama yalnız DNS ile doğrulanır. İki web sitesi mülkü türünün farkı şöyle:

| | Alan adı mülkü (example.com) | URL ön eki mülkü (https://example.com/) |
|---|---|---|
| Kapsam | Tüm alt alan adları (m, www vb.) ve birden çok protokol (http, https, ftp) | Yalnız belirtilen ön ekle başlayan URL'ler; protokol dahil |
| Doğrulama | Yalnız DNS kaydı (Blogger, Google Sites gibi Google ürünlerindeki mülkler hariç) | Birçok yöntem |
| Ne zaman | Sitenin tüm sürümlerini tek yerde görmek için | Veriyi yol (example.com/en/ gibi) ya da protokole göre ayırmak için |

Yardım sayfasındaki örnekler farkı netleştiriyor. "http://example.com/" ön ekli bir mülke https://example.com/dresses/1234 girmez, çünkü https uymaz; http://www.example.com/dresses/1234 de girmez, çünkü www uymaz. "example.com" alan adı mülküne ise dördü de (http, https, www ve support.m alt alan adı) girer.

Alan adı mülkünü yazarken protokol ve yol eklenmez, www öneki de yazılmaz. Google'a göre www.example.com yazarsanız mülk example.com olarak oluşturulur ve her iki sürümün verisini içerir. Bir alt alan adını alan adı mülkü yapmak da mümkündür (m.example.com gibi); ancak alt alan adı mülkü üst alan adının verisini içermez.

İkisini birlikte kullanmak da bir seçenektir. Google, alan adı mülkünün verisini alt alan adı, yol ya da protokole göre ayırmak isterseniz ya Performans raporunda sayfa filtresi kullanmayı ya da o bölümler için ayrıca URL ön eki mülkleri oluşturmayı önerir. Bir hesapta en fazla 1.000 mülk olabilir.

## Mülk nasıl eklenir?

1. Search Console'da herhangi bir sayfadaki mülk seçici açılır menüsünü açın.
2. "+ Add property" seçeneğini seçin.
3. Mülk türünü seçin: web sitesi mülkü için alan adı ya da URL ön eki.
4. Doğrulama yöntemini seçin ve gösterilen adımları izleyin. Hemen doğrulayabilir ya da "Verify later" ile ayarları kaydedip daha sonra mülk seçiciden doğrulanmamış mülkü seçerek devam edebilirsiniz.
5. Verinin birkaç gün içinde gelmeye başlaması beklenir.

URL ön eki mülkü yazarken sondaki eğik çizgi dahil tam ön eki ve http:// ya da https:// kısmını yazın. Siteniz birden çok protokolü ya da birden çok alt alan adını destekliyorsa URL ön eki tarafında her biri için ayrı mülk gerekir. Sitenizin farklı sürümleri (http ile https, www ile www'siz) aynı anda erişilebiliyorsa Google'a hangisinin standart sürüm olduğunu söylemeniz önerilir; bunu [canonical etiketi yazımızda](/blog/canonical-etiketi-nedir) anlattık.

## Sahipliği hangi yöntemle doğrulamalısınız?

Google'ın [doğrulama sayfasına](https://support.google.com/webmasters/answer/9008080?hl=en) göre doğrulanmış sahip, Search Console'daki en yüksek yetkiye sahiptir. Sahipler sitenin Google Arama'daki hassas bilgilerine erişebildiği ve sitenin Google'daki görünüşünü etkileyen işlemler yapabildiği için Google gerçek sahibi doğrulamak ister. Yöntemler ve sayfadaki notlar özetle şöyle:

| Yöntem | Ne gerekir | Mülk türü |
|---|---|---|
| Alan adı sağlayıcısı (DNS TXT ya da CNAME) | Alan adı sağlayıcınızın yönetim paneline giriş | Alan adı mülkünü doğrulamanın tek yolu |
| HTML dosyası yükleme | Sitenin kök dizinine dosya yükleyip yayımlayabilmek | Yalnız URL ön eki |
| HTML etiketi | Ana sayfanın HTML kaynağında `<head>` içine etiket ekleyebilmek | Yalnız URL ön eki |
| Google Analytics izleme kodu | Sayfada erişiminiz olan bir Analytics hesabının kodu | URL ön eki |
| Google Etiket Yöneticisi | Sayfada erişiminiz olan bir Etiket Yöneticisi parçacığı | URL ön eki |

WordPress, Shopify ya da Wix gibi bir site barındırma platformu kullanıyorsanız Google önce platformunuzun belgelerinde Search Console doğrulamasını aramanızı önerir; bazı platformlar doğrulamayı kolaylaştıran bir ayar ya da eklenti sunar.

### DNS kaydıyla doğrulama

Search Console size `google-site-verification=` ile başlayan bir TXT değeri verir. Bu değeri alan adı sağlayıcınızın DNS kayıtlarına ekler, ad (Host/Name) alanını sağlayıcınızın belgesine göre boş bırakır ya da "@" yazarsınız. Search Console sağlayıcınızı listede gösteriyorsa sağlayıcıya giriş yaparak doğrulamayı otomatik de tamamlayabilirsiniz. Bazı kurulumlarda TXT yerine CNAME kaydı gerekir; değeri dv.googlehosted.com içeren bir ad/değer çiftidir ve hangisinin kullanılacağı Google Admin Toolbox'ın CNAME sekmesinden anlaşılır.

Bu yöntemin iki önemli ayrıntısı var. Birincisi zaman: Google'a göre elle eklenen kayıtların sağlayıcı tarafından yayımlanmaya başlaması iki üç günü bulabilir; doğrulama başarısız olursa bir iki gün bekleyip tekrar deneyin. İkincisi kalıcılık: doğrulama başarılı olduktan sonra da kaydı silmeyin. Kök alan adını doğrulamak tüm alt alan adlarını da doğrular, ama alt alan adını doğrulamak üst alan adını doğrulamaz. DNS kayıt türlerinin ve yayılma süresinin arka planı için [DNS nedir yazımıza](/blog/dns-nedir-nasil-calisir) bakabilirsiniz.

### HTML dosyası ve HTML etiketi

HTML dosyası yönteminde Search Console'un verdiği dosyayı adını ve içeriğini değiştirmeden sitenin köküne yüklersiniz. Mülk https://example.com ve dosya 1234.txt ise dosya https://example.com/1234.txt adresinde açılmalıdır. Dosya giriş gerektirmemelidir; Google bunu tarayıcınızın gizli penceresinde açarak denemenizi önerir. Search Console bu dosyayı ararken başka bir alan adına giden yönlendirmeyi izlemez; aynı alan adı içindeki ve http'den https'e giden yönlendirmeler desteklenir.

HTML etiketi yönteminde şu biçimdeki etiketi giriş yapılmamış ana sayfanın `<head>` bölümüne koyarsınız:

```
<meta name="google-site-verification" content="......." />
```

Etiket dosyanın ilk 2 MB'ı içinde olmalıdır. Kaydedip yayımladıktan sonra canlı sayfanın kaynağında "google-site-verification" ifadesini arayarak etiketin orada olduğunu kontrol edin.

Bu iki yöntem kullanıcıya bağlıdır: dosya ve etiket sizin Google hesabınızla ilişkilidir. Dosyayı ya da etiketi siteden kaldırırsanız doğrulamayı kaybedersiniz.

Kendi sitemizde de bu yöntemin izi görülüyor: portzenai.com'un kaynak deposunda, sitenin köküne yayımlanan `public` klasöründe `google` ile başlayan bir HTML doğrulama dosyası duruyor. Site yeniden tasarlanırken ya da başka bir altyapıya taşınırken bu tür dosyaların taşınması unutulabilir; taşıma listesine eklemek gerekir. Taşıma sırasında bakılacak diğer noktalar [site taşıma SEO kontrol listemizde](/blog/site-tasima-seo-kontrol-listesi) var.

## Doğrulama ne kadar sürer, neden düşer?

Doğrulama, Search Console doğrulama belirtecinin varlığını ve geçerliliğini doğrulayabildiği sürece geçerlidir. Search Console bunu dönem dönem kontrol eder; doğrulanamazsa size bildirilir, sorun giderilmezse bir ek süreden sonra o mülkteki yetkileriniz sona erer. Tüm doğrulanmış sahipler erişimi kaybederse mülkteki bütün kullanıcılar da erişimi kaybeder.

Google bu yüzden birden çok doğrulama yöntemi eklemeyi önerir. Sayfadaki örnek tanıdıktır: Analytics koduyla doğruladınız, biri site şablonunu değiştirdi ve kod kalktı. İkinci bir yöntem ekliyse doğrulama sürer. Birden çok kişi aynı mülkü aynı ya da farklı yöntemle doğrulayabilir; aynı yöntemi kullanıyorsanız diğer sahiplerin belirteçlerinin üzerine yazmamaya dikkat edin.

Ekipten ayrılan tek sahip de sık rastlanan bir sorundur. Google, tek doğrulanmış sahip ayrılırsa erişimi korumak için sahipliği yeniden doğrulamanızı söyler. Bir siteyi başkasından devralıyorsanız doğruladıktan sonra eski sahiplerin belirtecini (örneğin HTML etiketini) kaldırarak onları sahiplikten çıkarabilirsiniz.

Doğrulamayı Google, Google Site Verifier adlı kullanıcı aracıyla yapar. Bu getirici, kullanıcının isteğiyle çalıştığı için robots.txt kurallarını yok sayan türdendir; sunucu kayıtlarınızda görürseniz gerçek olup olmadığını [Googlebot doğrulama yazımızdaki](/blog/googlebot-dogrulama-ters-dns) yöntemle sınayabilirsiniz.

## Veri ne zaman görünür?

Google'a göre bir mülk için veri toplama, biri mülkü Search Console'a eklediği anda, doğrulamadan önce bile başlar; ama verinin birikmesi birkaç gün sürer. Doğrulamadan birkaç gün sonra hâlâ veri yoksa olası nedenler, sitenin Google Arama'da henüz görülmemiş olması ya da yanlış URL'nin (örneğin http yerine https) belirtilmiş olmasıdır.

Kurulumdan sonra ilk iş genellikle site haritasını göndermektir; site haritasının nasıl hazırlandığını [sitemap.xml yazımızda](/blog/sitemap-xml-nedir-nasil-hazirlanir) anlattık.

## Sıkça Sorulan Sorular

### Daha önce kaldırdığım bir mülkü yeniden eklersem tekrar doğrulamam gerekir mi?

Mülkte hâlâ doğrulanmış bir sahip varsa gerekmez. Google'a göre kaldırdığınız mülkü yeniden eklediğinizde, mülkün en az bir doğrulanmış sahibi bulunduğu sürece otomatik olarak yeniden doğrulanırsınız.

### Sahibi ben değilsem nasıl erişim alırım?

Sahipliği kanıtlayamıyorsanız mevcut bir mülk sahibinden size erişim vermesini isteyebilirsiniz. Size erişim verilen mülk, Search Console'u açtığınızda mülk seçicide görünür.

### Türkçe karakterli alan adım Search Console'da çalışır mı?

Evet. Search Console, site URL'si olarak IDNA'yı (uygulamalarda uluslararasılaştırılmış alan adları) destekler; alan adınızı her zamanki gibi yazmanız yeterlidir. Google'ın örneği http://bücher.example.com/ adresidir.

### Alt alan adı ya da alt dizin eklediğimde yeniden doğrulamam gerekir mi?

Genellikle hayır. Bir mülkü doğruladıktan sonra eklediğiniz alt mülkler (m.example.com ya da https://example.com/some/path gibi) üst mülkle aynı yöntemle otomatik doğrulanır.

## Kaynaklar

Erişim tarihi: 8 Aralık 2026.

- [Search Console Yardım, Add a website or platform property to Search Console](https://support.google.com/webmasters/answer/34592?hl=en)
- [Search Console Yardım, Verify your site ownership](https://support.google.com/webmasters/answer/9008080?hl=en)
