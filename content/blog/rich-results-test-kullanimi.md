---
title: "Zengin Sonuçlar Testi (Rich Results Test) Nasıl Kullanılır? Durumlar, Hatalar ve Sınırlar"
seoTitle: "Rich Results Test Nasıl Kullanılır? Adım Adım"
slug: "rich-results-test-kullanimi"
category: "rehber"
description: "Google Zengin Sonuçlar Testi ile yapılandırılmış veri nasıl test edilir: URL ve kod modu, sonuç durumları, tarama ve söz dizimi hataları, aracın sınırları."
keywords: ["rich results test nasıl kullanılır", "zengin sonuçlar testi", "yapılandırılmış veri test aracı", "schema markup validator", "json-ld hata kontrolü"]
publishedAt: "2026-12-08"
updatedAt: "2026-12-08"
author: "Arda Kaya"
relatedServices: ["web-tasarim", "seo"]
---

# Zengin Sonuçlar Testi (Rich Results Test) Nasıl Kullanılır? Durumlar, Hatalar ve Sınırlar

Zengin Sonuçlar Testi (Rich Results Test), bir sayfadaki yapılandırılmış veriden Google Arama'da hangi zengin sonuçların üretilebileceğini gösteren resmî Google aracıdır. Search Console yardım sayfasına göre test, sayfada bulunan zengin sonuç türlerini, yapılandırılmış verideki hataları ve önerileri listeler; bazı türler için sonucun aramada nasıl görünebileceğini de önizler. Araç JSON-LD, RDFa ve Microdata biçimlerini destekler.

Yapılandırılmış verinin ne olduğunu [ayrı bir yazıda](/blog/yapilandirilmis-veri-nedir) anlattık. Bu yazı aracın kendisine odaklanıyor: hangi modda çalıştırılır, çıkan durum ifadeleri ne anlama gelir, sayfaya erişemezse hangi hatayı verir ve neyi garanti etmez. Bilgiler 8 Aralık 2026'da okunan [Search Console yardım sayfasına](https://support.google.com/webmasters/answer/7445569?hl=en) dayanıyor.

## Adım 1: URL mi, kod mu test edeceğinize karar verin

Araç iki girişle çalışır:

| Mod | Ne zaman | Dikkat |
|---|---|---|
| URL | Sayfa yayında ve internetten erişilebilir | Sayfanın tüm kaynakları kimliği doğrulanmamış bir ziyaretçiye açık olmalı |
| Kod | Sayfa henüz yayında değil ya da yalnız bir parçayı denemek istiyorsunuz | Kodu yapıştırıp düzenleyerek testi istediğiniz kadar yeniden çalıştırabilirsiniz |

Yardım sayfasına göre güvenlik duvarı arkasındaki ya da parola korumalı kaynaklar teste açık değildir. Sayfa güvenlik duvarı arkasındaysa ya da yerel makinenizde çalışıyorsa, Google bir tünel üzerinden açmayı önerir.

Araç sayfaya Google-InspectionTool kullanıcı aracısıyla, yani sizin oturum bilgilerinizle değil Google olarak erişir. Bu yüzden robots.txt ile engellenebilir. robots.txt kurallarının nasıl yazıldığını [robots.txt yazımızda](/blog/robots-txt-nedir-nasil-yazilir) anlattık.

## Adım 2: Kullanıcı aracısını seçin

URL ya da kod kutusunun altındaki listeden testin akıllı telefon mu masaüstü mü olarak yapılacağını seçebilirsiniz. Yardım sayfasına göre varsayılan akıllı telefondur, çünkü kullanıcıların çoğu web'de bugün bu şekilde geziniyor. Sitenizin mobil ve masaüstü sürümleri farklı içerik sunuyorsa ikisini de ayrı ayrı test etmek mantıklıdır.

## Adım 3: Sonuç durumunu okuyun

Test sonunda üst kısımda bir durum ifadesi görürsünüz. Yardım sayfasındaki listeden en sık karşılaşılanlar şunlardır (N bulunan öğe sayısıdır):

| Durum | Anlamı |
|---|---|
| N valid item(s) detected | Geçerli öğeler bulundu |
| N valid item(s) with warnings detected | Geçerli öğeler var ama uyarılar taşıyor |
| N items detected: Some are invalid | Öğelerin bir kısmı geçersiz |
| N invalid item(s) detected | Bulunan öğeler geçersiz |
| No items detected | Sayfada desteklenen bir öğe bulunamadı |
| URL cannot be crawled | Sayfaya erişilemedi |
| Structured data with syntax errors detected | Söz dizimi hatası var |

Hata ya da uyarı varsa ilgili öğeyi açıp açıklamaya tıklayın. Yardım sayfasına göre bu, kod gezginini ilgili yerde açar ve gezgin sayfanın işlenmiş (rendered) kaynak kodunu kullanır. Bu ayrıntı JavaScript ile eklenen yapılandırılmış veride önemlidir: gördüğünüz kod, tarayıcının sayfayı işledikten sonraki hâlidir.

"No items detected" her zaman hata anlamına gelmez. Araç yalnız desteklediği zengin sonuç türlerini değerlendirir; yardım sayfasındaki liste Article, Breadcrumb, Event, Local business, Organization, Product snippet, Recipe, Review snippet ve Video gibi türleri içerir. Desteklenmeyen bir schema.org türü kullandıysanız araç onu raporlamayabilir.

## Adım 4: Tarama bölümünü kontrol edin

Sonuç sayfasındaki tarama bölümü dört bilgi verir: taramanın başarılı olup olmadığı, hangi kullanıcı aracısıyla yapıldığı, robots.txt'in taramaya izin verip vermediği ve sayfanın getirilip getirilemediği. Yardım sayfasına göre Google sayfayı olağan tarama döngüsünde tarayamıyorsa, örneğin bir robots.txt kuralı ya da noindex yönergesi yüzünden, sayfa test edilemez.

Araç sayfaya erişemediğinde yardım sayfasında tanımlanan hatalardan birini gösterir:

- DNS sunucusu yanıt vermiyor ya da ana makine bilinmiyor: çoğu zaman birkaç dakikada kendiliğinden geçen geçici sorunlardır.
- DNS özel bir IP döndürdü: alan adı 10.0.0.1 gibi özel bir aralığa çözümleniyor.
- Sunucu bağlantı hatası ya da geçersiz yanıt: sunucuya ulaşılamadı veya yanıt çözümlenemedi.
- Geçersiz SSL sertifikası: Google, sertifika geçerli değilse sitedeki HTTPS adresini test etmez.
- robots.txt'e ulaşılamıyor: dosya var ama erişilemiyorsa Google siteyi taramaz.
- Hostload exceeded: site, Google'ın tahminine göre tarama ya da denetim isteklerinde kapasitesinin sınırında; yük düşene kadar test çalışmaz.

Sayfanın bazı kaynakları (görsel, CSS, betik) yüklenemezse araç uyarı verir. Yardım sayfasına göre engellenmiş önemli bir kaynak Google'ın sayfayı anlamasını ciddi biçimde etkileyebilir; yüklenemeyen kaynaklar nedeniyle her çalıştırmada biraz farklı sonuç görmeniz de mümkündür.

## Adım 5: Söz dizimi hatalarını düzeltin

Bazı hatalar ayrıştırıcıyı zengin sonuç türünü belirleyemeden durdurur. Bu durumda yardım sayfasına göre "Syntax errors in items of unknown type" başlıklı bir bölüm görürsünüz. Sık nedenler şunlardır:

- bir alanla değeri arasında iki nokta eksik;
- kapanmayan bir süslü parantez ya da dizide eksik virgül veya köşeli parantez;
- sayı ya da dizi beklenen bir alana metin verilmesi;
- metin içinde geçersiz bir kaçış dizisi, örneğin `\q`;
- dört basamak içermeyen bir Unicode kaçış dizisi;
- tekil olması gereken bir özelliğin iki kez tanımlanması, örneğin iki ayrı `@context`.

Bir uyarı daha: yardım sayfasına göre araç JSON-LD blokları içindeki yorumları yok sayar, ancak JSON-LD standardı yorumları desteklemez ve gerçek kullanımda hataya yol açabilir. Yayından önce JSON-LD'deki yorumları kaldırın.

## Araç neyi garanti etmez?

Önizleme bir tahmindir. Yardım sayfası Google'ın sayfanın burada gösterildiği gibi görüneceğini ya da gösterilen görünümlerden herhangi birinin uygulanacağını garanti etmediğini, her arama için kullanıcının arama geçmişi ve konumu gibi değişkenlere göre en iyi sonucu göstermeye çalıştığını yazar. Geçerli bir sonuç, zengin sonucun aramada çıkacağı anlamına gelmez; Google'ın uygunluk kuralları ve içerik politikaları ayrıca geçerlidir. Sayfada görünmeyen içeriğin işaretlenmemesi gibi kuralları [LocalBusiness yazımızda](/blog/localbusiness-yapilandirilmis-veri) örnekledik.

Google'a özgü olmayan genel bir doğrulama için Google [yapılandırılmış veri test araçları sayfasında](https://developers.google.com/search/docs/appearance/structured-data) Schema Markup Validator'ı önerir. Bu araç schema.org işaretlemesinin tamamını Google'a özgü uyarılar olmadan doğrular. Google'ın önerdiği sıra önce Zengin Sonuçlar Testi, genel şema doğrulaması için ise Schema Markup Validator'dır.

## Yayından sonra: Search Console raporları

Zengin Sonuçlar Testi tek bir sayfayı o an test eder. Yayından sonra tüm sitedeki durumu izlemek için Search Console'daki zengin sonuç raporları kullanılır. [Rapor yardım sayfasına](https://support.google.com/webmasters/answer/7552505?hl=en) göre bu raporlar Geliştirmeler (Enhancements) bölümünde durur, her zengin sonuç türü için ayrı bir rapor bulunur ve sayılar sayfaları değil öğeleri yansıtır.

Raporlar iki tür sorunu ayırır. Kritik sorun öğenin zengin sonuç olarak görünmesini engeller ve öğe geçersiz sayılır; kritik olmayan sorunlar ise öğenin görünümünü iyileştirmek için öneridir. Yardım sayfasına göre raporlar algılanan tüm öğelerin tam listesi değil, kaliteyi değerlendirmeye yarayan bir örneklemdir; raporda görünmeyen bir adresin yapılandırılmış verisini URL Denetimi aracıyla kontrol edebilirsiniz. Search Console'u henüz kurmadıysanız [kurulum yazımızdan](/blog/google-search-console-kurulumu) başlayabilirsiniz.

## Sıkça Sorulan Sorular

### Test sonuçlarını başkasıyla paylaşabilir miyim?

Evet. Yardım sayfasına göre Paylaş düğmesiyle oluşan bağlantıyı herkes izin gerekmeden görebilir ve bağlantılar yaklaşık 90 gün geçerlidir. Search Console her çalıştırmada kodu ve test durumunu kaydeder; çalıştırmadan sonra sayfa adresini yer imlerine eklerseniz geçmişe dönebilirsiniz, ancak bu yer imlerine herkes erişebilir.

### FAQ işaretlemesi testte geçerli görünüyor ama aramada çıkmıyor, neden?

Testte geçerli görünmek zengin sonuç garantisi değildir; ayrıca bazı türlerin gösterimi Google tarafından sınırlandırılmıştır. FAQ zengin sonucunun bugünkü durumunu [FAQ şeması yazımızda](/blog/faq-schema-halen-ise-yariyor-mu) ele aldık.

### Eski Structured Data Testing Tool'a ne oldu?

Google'ın test araçları sayfasına göre Google'a özgü doğrulama bu araçtan kaldırıldı ve araç Schema Markup Validator adıyla yeni bir alan adına taşındı.

## Kaynaklar

Erişim tarihi: 8 Aralık 2026.

- [Search Console Help, Rich Results Test](https://support.google.com/webmasters/answer/7445569?hl=en)
- [Google Search Central, Schema Markup Testing Tools](https://developers.google.com/search/docs/appearance/structured-data)
- [Search Console Help, Rich result status reports](https://support.google.com/webmasters/answer/7552505?hl=en)
