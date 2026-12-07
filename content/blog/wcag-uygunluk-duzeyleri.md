---
title: "WCAG Uygunluk Düzeyleri: A, AA, AAA ve Beş Gereksinim"
seoTitle: "WCAG A, AA, AAA Düzeyleri ve Beş Gereksinim"
slug: "wcag-uygunluk-duzeyleri"
category: "rehber"
description: "WCAG 2.2'de uygunluk beş gereksinime bağlıdır: A, AA, AAA düzeyleri, tam süreçler, uygunluk iddiasının bileşenleri ve kısmi uygunluk beyanı W3C'ye göre."
keywords: ["wcag uygunluk düzeyleri", "wcag a aa aaa farkı", "wcag uygunluk iddiası", "wcag kısmi uygunluk", "wcag tam süreçler"]
publishedAt: "2026-12-07"
updatedAt: "2026-12-07"
author: "Arda Kaya"
relatedServices: ["web-tasarim"]
---

# WCAG Uygunluk Düzeyleri: A, AA, AAA ve Beş Gereksinim

WCAG 2.2'ye uygunluk için W3C beş uygunluk gereksiniminin tümünün karşılanmasını ister ("In order for a web page to conform to WCAG 2.2, all of the following conformance requirements must be satisfied"). Bunlar WCAG 2.2'nin 5.2 bölümünde sıralanır:

1. 5.2.1 Conformance Level (uygunluk düzeyi)
2. 5.2.2 Full pages (tam sayfalar)
3. 5.2.3 Complete processes (tam süreçler)
4. 5.2.4 Only Accessibility-Supported Ways of Using Technologies (yalnızca erişilebilirlik destekli teknoloji kullanımları)
5. 5.2.5 Non-Interference (müdahale etmeme)

W3C'nin [WCAG 2.2 Tavsiyesi](https://www.w3.org/TR/WCAG22/) 12 Aralık 2024 tarihlidir, [uygunluk anlama belgesi](https://www.w3.org/WAI/WCAG22/Understanding/conformance.html) 16 Kasım 2026'da güncellenmiş (erişim: 7 Aralık 2026).

Anlama belgesi hangi düzeye uygunluk hedefleneceği konusunda şunu söyler: yalnız A, A ve AA birlikte ya da A, AA ve AAA'nın tamamı, bu seçim temelde bir politika kararıdır ("The choice of which specific level to aim for conformance with – just Level A, both Level A and AA, full Level A/AA/AAA – is fundamentally a policy decision"). Bu kaynaklar hangi düzeyin yasal olarak zorunlu olduğunu belirtmez. WCAG 2.2 metninde W3C'nin Erişilebilirlik Yönergeleri Çalışma Grubu, sitelerin önceki sürümlere atıf yapan resmî yükümlülükler olsa bile WCAG 2.2'yi yeni uygunluk hedefi olarak benimsemesini önerir ("recommends that sites adopt WCAG 2.2 as their new conformance target, even if formal obligations mention previous versions"); bu bir W3C önerisidir, bir yükümlülük tarif etmez. Bu yazı hukuki tavsiye değildir; sitenize hangi düzeyin yükümlülük olarak uygulandığını bir hukuk danışmanına sorun.

## Düzeyler arasındaki fark nedir? (5.2.1)

Üç düzey vardır ve her biri bir öncekinin ölçütlerini kapsar. W3C'nin metni üç koşulu şöyle yazar:

| Düzey | Koşul (WCAG 2.2) |
|---|---|
| A | "For Level A conformance (the minimum level of conformance), the web page satisfies all the Level A success criteria, or a conforming alternate version is provided." |
| AA | "For Level AA conformance, the web page satisfies all the Level A and Level AA success criteria, or a Level AA conforming alternate version is provided." |
| AAA | "For Level AAA conformance, the web page satisfies all the Level A, Level AA and Level AAA success criteria, or a Level AAA conforming alternate version is provided." |

Metin tablonun yanına iki not koyar. Birincisi: uygunluk yalnızca belirtilen düzeylerde elde edilebilir, ama yazarlar iddialarında ulaşılan düzeyin ötesindeki tüm düzeylerden başarı ölçütlerini karşılama yönündeki ilerlemeyi raporlamaya teşvik edilir ("authors are encouraged to report (in their claim) any progress toward meeting success criteria from all levels beyond the achieved level of conformance"). İkincisi: AAA uygunluğunun tüm siteler için genel bir politika olarak zorunlu tutulması önerilmez, çünkü bazı içerikler için tüm AAA ölçütlerini karşılamak mümkün değildir ("It is not recommended that Level AAA conformance be required as a general policy for entire sites because it is not possible to satisfy all Level AAA success criteria for some content").

Bir ölçütün karşılanıp karşılanmadığı test edilebilir ifadelerle belirlenir. WCAG 2'nin tüm başarı ölçütleri içeriğin onları karşılayıp karşılamadığını nesnel olarak belirlemek için test edilebilir yazılmıştır; anlama belgesi, ölçütleri test etmenin otomatik test ile insan değerlendirmesinin birleşimini gerektireceğini ekler ("Testing the success criteria would involve a combination of automated testing and human evaluation"). Belge ayrıca içeriğin tüm başarı ölçütlerini karşılasa da çok çeşitli engelli kullanıcılar için her zaman kullanılabilir olmayabileceğini, bu yüzden gerekli işlevsel testlere ek olarak kullanılabilirlik testinin önerildiğini söyler.

Tek tek ölçütlerin ayrıntısına örnek olarak [renk kontrastı yazısına](/blog/renk-kontrasti-nasil-olculur) ve [html lang niteliği yazısına](/blog/html-lang-niteligi-nedir), yayından önce hızlı kontroller için [erişilebilirlik kontrol listesine](/blog/erisilebilir-web-sitesi-kontrol-listesi) bakabilirsiniz.

## Tam sayfa ne demek? (5.2.2)

Uygunluk (ve uygunluk düzeyi) yalnızca tam web sayfaları için geçerlidir ve sayfanın bir bölümü hariç tutulursa elde edilemez ("Conformance (and conformance level) is for full web page(s) only, and cannot be achieved if part of a web page is excluded"). Anlama belgesi de aynı yönde der ki "sayfanın bir kısmının uygun olduğu" biçiminde beyan yapılamaz ("Statements about "part of a page conforming" cannot be made").

Tam sayfa sayfanın duyarlı varyasyonlarını da kapsar: bir tam sayfa, sayfanın çeşitli ekran boyutları için otomatik sunduğu her varyasyonu içerir ve bu varyasyonların her biri uygun olmalıdır ("Each of these variations needs to conform (or needs to have a conforming alternate version) in order for the entire page to conform"). Uygunluk belirlenirken sayfa içeriğinin bir kısmına ait alternatifler, doğrudan sayfadan elde edilebiliyorsa sayfanın parçası sayılır; WCAG örnek olarak uzun açıklamayı ve bir videonun alternatif sunumunu verir. Yazarın denetimi dışındaki içerik yüzünden uygun olamayan sayfaların yazarları kısmi uygunluk beyanını düşünebilir (5.2.2, Note 2); bu beyan aşağıda 5.4'te anlatılıyor.

## Tam süreçler ne anlama gelir? (5.2.3)

Satın alma ya da başvuru gibi adım adım süreçleri olan siteler için bu gereksinim bizce en doğrudan uygulanandır; bu bizim değerlendirmemizdir. Bir web sayfası, bir etkinliği tamamlamak için sırayla tamamlanması gereken adımlardan oluşan bir sürecin sayfa serisinden biriyse, süreçteki tüm sayfalar belirtilen düzeyde ya da daha iyi düzeyde uygun olmalıdır ("When a web page is one of a series of web pages presenting a process (i.e., a sequence of steps that need to be completed in order to accomplish an activity), all web pages in the process conform at the specified level or better"). Parantez içi cümle sonucu açıkça yazar: sürecin herhangi bir sayfası o düzeyde uygun değilse o düzeyde uygunluk mümkün değildir.

WCAG'ın örneği bir çevrimiçi mağazadır: ürün seçmek ve satın almak için kullanılan sayfa serisinde, sürecin parçası olan herhangi bir sayfanın uygun sayılması için serinin baştan sona (ödemeye kadar) tüm sayfaları uygun olmalıdır. Anlama belgesi aynı mantığı şöyle açar: bu hüküm, daha büyük bir sürecin parçası olan bir sayfanın süreç bütününde uygun değilse uygun sayılmasını önler; ödeme ya da alışveriş sürecinin parçası olan özellikler uygun değilse bir alışveriş sitesi uygun sayılmaz.

## Erişilebilirlik destekli teknoloji ve müdahale etmeme (5.2.4 ve 5.2.5)

5.2.4'e göre başarı ölçütlerini karşılamak için yalnızca erişilebilirlik destekli teknoloji kullanım biçimlerine dayanılır; erişilebilirlik destekli olmayan biçimde sağlanan her bilgi ya da işlev, erişilebilirlik destekli bir biçimde de sunulur. Anlama belgesine göre "dayanılan" (relied upon) teknolojilerden söz edildiğinde kastedilen web içeriği teknolojileridir (HTML, CSS, JavaScript gibi); kullanıcı aracıları (tarayıcılar, yardımcı teknolojiler) değildir. Erişilebilirlik destekli olmayan bir teknoloji kullanılabilir, yeter ki tüm bilgi erişilebilirlik destekli teknolojilerle de sunulsun.

5.2.5'e göre erişilebilirlik destekli olmayan ya da uygun olmayan biçimde kullanılan teknolojiler kullanıcıların sayfanın geri kalanına erişme yeteneğini engellemez. Ayrıca sayfa bir bütün olarak, dayanılmayan herhangi bir teknoloji bir kullanıcı aracında açıkken, kapalıyken ve desteklenmiyorken de uygunluk gereksinimlerini karşılamaya devam eder. Bunlara ek olarak dört ölçüt sayfadaki tüm içeriğe uygulanır, uygunluk için dayanılmayan içerik dahil, çünkü bunları karşılamamak sayfanın herhangi bir kullanımına müdahale edebilir: 1.4.2 Audio Control, 2.1.2 No Keyboard Trap, 2.3.1 Three Flashes or Below Threshold ve 2.2.2 Pause, Stop, Hide. Uygunluk sağlayamayan bir sayfa (örneğin bir uygunluk test sayfası ya da örnek sayfa) uygunluk kapsamına ya da bir uygunluk iddiasına dahil edilemez (5.2.5'in notu).

## Uygunluk iddiası ne zaman gerekir, neleri içermelidir? (5.3)

Yazarlar iddia yapmadan da WCAG 2.2'ye uygun olabilir ("Authors can conform to WCAG 2.2 without making a claim"); anlama belgesi de uygun olmak için herhangi bir iddia yapmanın gerekmediğini yazar. İddia yapılırsa metin belirli bilgileri zorunlu kılar. Zorunlu bileşenler (5.3.1):

1. İddianın tarihi ("Date of the claim").
2. Kılavuzun başlığı, sürümü ve URI'si; WCAG 2.2'nin örnek biçimi şudur: "Web Content Accessibility Guidelines 2.2 at https://www.w3.org/TR/WCAG22/".
3. Karşılanan uygunluk düzeyi (A, AA ya da AAA).
4. İddianın yapıldığı web sayfalarının kısa bir tanımı; örneğin iddianın yapıldığı URI'lerin listesi ve alt alan adlarının iddiaya dahil olup olmadığı.
5. Dayanılan web içeriği teknolojilerinin bir listesi.

Bir uygunluk logosu kullanılırsa bu bir iddia oluşturur ve yukarıdaki zorunlu bileşenlerle birlikte verilmelidir. İddia bir sayfayı, bir sayfa serisini ya da birden çok ilgili web sayfasını kapsayabilir ("a conformance claim may be made to cover one page, a series of pages, or multiple related web pages"). WCAG iddia yapıldığında bu bileşenlerin bulunmasını ister. Zorunlu bileşenlere ek olarak metin kullanıcılara yardımcı olacak ek bilgiyi de önerir; iki örnek: iddia edilen düzeyin ötesinde karşılanan başarı ölçütlerinin listesi ve içeriği test etmek için kullanılan kullanıcı aracılarının (yardımcı teknolojiler dahil) listesi.

Anlama belgesi iddiayı schema.org metadata ile zenginleştiren bir işaretleme örneği de içerir; belge örneğin WCAG 2.0 için yazıldığını, aynı yapının WCAG 2.2 iddiaları için de geçerli olduğunu söyler. Belgeye göre uygunluk iddiaları genellikle uygunluk kapsamındaki her web sayfasında yer almaz. Belirli bir tarihten sonra eklenen içerik için ayrı iddia ya da farklı tarihler için farklı WCAG sürümlerinin iddia edilmesi WCAG 2.2'de yasaklanmamıştır, yeter ki hangi sayfaların hangi sürüme uygunluk iddia ettiği açık olsun.

## Üçüncü taraf içerik varsa kısmi uygunluk beyanı nasıl yazılır? (5.4)

Anlama belgesine göre sayfadaki tüm içerik, üçüncü taraf içerik dahil, tüm WCAG ölçütlerini karşılıyorsa sayfa uygundur. İçeriğin yazarın kontrolü dışında kalmasının bir nedeni üçüncü taraf tarafından sağlanmasıdır (bloglar, portallar, haber siteleri). Yazar üçüncü taraf bir uygulama kullanmaya karar verirse WCAG gereksinimlerini karşılayan ürünleri seçmelidir.

WCAG 2.2'nin 5.4 bölümü, sonradan ek içerik eklenecek web sayfaları için bir "kısmi uygunluk beyanı" tarif eder; bu durumlarda sayfaların kontrol edilemeyen içeriğinin ne olacağını ilk yayın anında bilmek mümkün değildir. İki seçenek vardır:

1. **En iyi bilgiye dayanan uygunluk kararı.** Bu tür bir sayfa iki iş günü içinde izlenip onarılırsa (uygun olmayan içerik kaldırılır ya da uygun hale getirilirse) uygunluk kararı ya da iddiası yapılabilir ("within two business days"). Uygun olmayan içeriği izlemek ya da düzeltmek mümkün değilse uygunluk iddiası yapılamaz. Anlama belgesi de yazarın onayı olmadan değişebilen içeriğin izlenmesini ister, çünkü bir zamanlar uygun olan sayfa birdenbire uygun olmayabilir.
2. **Kısmi uygunluk beyanı.** Sayfanın uygun olmadığı, ama belirli parçalar kaldırılırsa uygun olabileceği beyan edilir. Beyanın biçimi WCAG'da şöyle verilir:

```
"This page does not conform, but would conform to WCAG 2.2 at level X if the following parts from uncontrolled sources were removed."
```

Beyanda söz edilen kontrolsüz içerik yazarın denetiminde olmayan içeriktir ve kullanıcıların tanıyabileceği biçimde tarif edilmelidir. Örneğin açıkça işaretlenmemişse "kontrol etmediğimiz tüm parçalar" diye tarif edilemez. Anlama belgesi bu beyanın bir uygunsuzluk beyanı olduğunu ve bazı kullanıcıların sayfadaki bazı içeriğe erişemeyebileceğini hatırlatır. Anlama belgesine göre bu beyan ancak sayfa yalnızca gerçekten yazarın denetimi dışındaki nedenlerle uygun değilse yapılabilir ("only for reasons that are legitimately outside the author's control"); kendi içeriğinizdeki eksikler için kullanılamaz.

5.5, sayfanın kullandığı dil ya da dillerde erişilebilirlik desteği olsaydı uygun olacak sayfalar için "dil nedeniyle kısmi uygunluk beyanı" tanımlar; biçimi şöyledir:

```
"This page does not conform, but would conform to WCAG 2.2 at level X if accessibility support existed for the following language(s):"
```

## İddia metnine geçmeden önce

Önerimiz: bir sitenin ya da teklifin uygunluk cümlesini yazmadan önce beş şeyi bir sayfaya yazın: hangi düzey, hangi sayfalar (alt alan adları dahil mi), dayanılan teknolojiler, sitede tamamlanması gereken süreçler (satın alma, başvuru gibi) ve üçüncü taraf içerik varsa kimde olduğu. Bir uygunluk iddiası, kapsamdaki her sayfanın ve her sürecin seçilen düzeyi tam olarak karşıladığını söyler; teklif ya da sözleşmede bu cümleyi kapsam test edilmeden bir taahhüt olarak yazmayın.

## Sıkça Sorulan Sorular

### Henüz kurulmamış bir ürün için uygunluk iddiası yapılabilir mi?

WCAG 2.2'ye göre müşterinin sitesine kurulmadan önce URI'si olmayan web tabanlı ürünler, ürünün kurulduğunda uygun olacağını belirten bir beyan yapabilir ("Web-based products that do not have a URI prior to installation on the customer's website may have a statement that the product would conform when installed").

### Anlama belgeleri WCAG'ı karşılamak için şart mı?

Hayır. Anlama belgesi kendisini "Informative explanations, not required to meet WCAG" diye tanımlar. Belgeye göre bir standarda uygunluk standardın gereksinimlerini karşılamaktır ve WCAG 2'de gereksinimler başarı ölçütleridir.

### Kontrol edemediğim içerik, kontrol ettiğim içeriğin erişilebilirliğini etkiler mi?

WCAG 2.2'nin 5.4 bölümü, kontrolsüz içeriğin kontrol edilen içeriğin erişilebilirliğini de etkileyebileceğini söyler ("the uncontrolled content can affect the accessibility of the controlled content as well").

## Kaynaklar

- [W3C, Web Content Accessibility Guidelines (WCAG) 2.2](https://www.w3.org/TR/WCAG22/) (erişim: 07.12.2026; W3C Tavsiyesi, 12 Aralık 2024)
- [W3C WAI, Understanding Conformance](https://www.w3.org/WAI/WCAG22/Understanding/conformance.html) (erişim: 07.12.2026; sayfa güncelleme tarihi 16 Kasım 2026)
