---
title: "html lang Niteliği Nedir? Türkçe Sayfayı Doğru Tanıtmak"
seoTitle: "html lang Niteliği Nedir?"
slug: "html-lang-niteligi-nedir"
category: "web-tasarim"
description: "html lang niteliği sayfanın varsayılan dilini belirtir. Türkçe sayfa için tr değeri, alt öğelerde kalıtım ve WCAG 3.1.1 ile 3.1.2 ölçütleri W3C kaynaklarıyla."
keywords: ["html lang niteliği nedir", "html lang tr", "sayfa dili belirtme", "wcag 3.1.1 sayfanın dili", "lang attribute türkçe"]
publishedAt: "2026-12-01"
updatedAt: "2026-12-01"
author: "Arda Kaya"
relatedServices: ["web-tasarim"]
---

# html lang Niteliği Nedir? Türkçe Sayfayı Doğru Tanıtmak

html lang niteliği, bir web sayfasının varsayılan insan dilini belirten HTML özniteliğidir; Türkçe bir sayfada değeri `tr` olur. WCAG 2.2'nin 3.1.1 Language of Page ölçütüne (Seviye A) göre her web sayfasının varsayılan insan dili programatik olarak belirlenebilir olmalıdır ve html öğesine lang niteliği vermek, web sayfaları için W3C'nin listelediği "yeterli" tekniktir.

Yayın öncesi kontrollerin tamamı [erişilebilir web sitesi kontrol listesi](/blog/erisilebilir-web-sitesi-kontrol-listesi) yazısında; oradaki sayfa dili maddesinin ayrıntısı burada. Bilgiler W3C WAI, WHATWG HTML standardı, IETF RFC 5646 ve IANA kayıt defterine dayanır; hepsi 1 Aralık 2026'da okundu.

## lang niteliği ne işe yarar?

Sayfanın dilini bilen bir yazılım metni daha doğru işler. W3C'nin Anlama belgesi bunu üç örnekle anlatır: ekran okuyucular doğru telaffuz kurallarını yükleyebilir, görsel tarayıcılar karakterleri ve alfabeleri doğru gösterebilir, medya oynatıcıları altyazıları doğru gösterebilir.

H57 tekniği bu listeyi genişletir. Belgenin dilini belirtmek, braille çeviri yazılımının aksanlı karakterler için kontrol kodları koymasını sağlar. Birden çok dili destekleyen konuşma sentezleyiciler sayfanın diline özgü telaffuza ve söz dizimine uyum sağlar. Dil işaretlemesi ayrıca kullanıcı aracılarının sözlük tanımları sunmasına da yardım edebilir.

Ölçütten yararlananları Anlama belgesi dört grupta sayar: ekran okuyucu ya da metni konuşmaya çeviren teknolojiler kullananlar, yazılı materyali akıcı ve doğru okumakta güçlük çekenler, bazı bilişsel, dil ve öğrenme güçlüğü olup metinden sese yazılımı kullananlar ve senkronize medyada altyazıya güvenenler.

## Türkçe sayfa için lang değeri ne olmalı?

Türkçe için değer `tr`'dir. IANA Language Subtag Registry'de `tr` alt etiketi Turkish dilini tanımlar (kayıt tarihi 2005-10-16) ve kaydında Suppress-Script alanı Latn olarak geçer. Bu alan, ilgili yazı sistemi alt etiketinin çoğu uygulama için ayırt edici bilgi eklemediğini belirtir. RFC 5646 de yazı sistemi alt etiketinin, ayırt edici bilgi eklemedikçe kullanılmamasını söyler (SHOULD NOT) ve kullanıcıların kayıt defterindeki Suppress-Script alanını izlemesini ister. Yani Türkçe için `tr-Latn` yazmak gerekmez; kayıt defterine göre Latn yazı sistemi bilgisi ayırt edici değildir.

Aşağıdaki Türkçe örnek kendi örneğimizdir. Biçimi, W3C'nin H57 sayfasındaki Fransızca örnekle aynıdır; orada html öğesi `lang="fr"` taşır ve başlık "document écrit en français" yazar.

```html
<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<title>Türkçe yazılmış belge</title>
</head>
<body>
...
</body>
</html>
```

IANA kaydında "TR" büyük harfli bölge alt etiketi de tanımlıdır ve Türkiye anlamına gelir. `tr-TR` yazımı dil ve bölge alt etiketlerinin birleşimidir. RFC 5646'nın yol gösterici ilkesi "içeriği akıllıca etiketle"dir: mümkün olduğunca kesin, ama gerekçelendirilenden daha ayrıntılı olmayan bir etiket kullanılır. RFC'nin örneğinde Almanca bir e-posta için `de` yeterli olabilir, `de-CH-1996` ise büyük olasılıkla gereğinden kesindir. Bu ilkeyi Türkçe sayfaya uygulamak bizim çıkarımımızdır: bölge bilgisinin içeriğe ayırt edici bir şey katmadığı sayfalarda `tr` yeter. İki yazım da geçerli etikettir. Hangisinin arama sonuçları açısından daha iyi olduğuna dair bir iddia yoktur.

## lang niteliği alt öğelerde nasıl çalışır?

lang niteliği herhangi bir HTML öğesinde kullanılabilir ve yazıldığı öğenin içeriğinin ve metin içeren niteliklerinin ana dilini belirtir. Değeri geçerli bir BCP 47 dil etiketi olmalıdır; boş dize de kabul edilir. Bir öğede lang yoksa o öğenin dili, ebeveyn öğenin dilidir. HTML standardı bir düğümün dilini şu sırayla belirler:

1. Öğenin kendi lang niteliği.
2. Yoksa ebeveyn öğenin dili.
3. Hiçbiri yoksa sözde (pragma) varsayılan dil.
4. O da yoksa HTTP gibi üst düzey protokolden gelen dil bilgisi; standart bunun son geri dönüş olarak kullanılması gerektiğini yazar.
5. Hiçbiri yoksa dil bilinmez ve dil etiketi boş dizedir.

Sayfanın varsayılan dili ise farklı tanımlanır: bir sayfa birden çok dil kullanıyorsa varsayılan, en çok kullanılan dildir. Diller eşit kullanılıyorsa ilk kullanılan dil varsayılan seçilir. Anlama belgesinin örneğinde Almanya'da hazırlanmış, çoğu Almanca ama bir kısmı İngilizce bir sayfanın varsayılan dili, html öğesindeki lang niteliğiyle Almanca (`de`) olarak belirtilir.

## 3.1.1 ile 3.1.2 arasındaki fark nedir?

3.1.1 sayfanın tamamının varsayılan dilini ister; 3.1.2 Language of Parts ise sayfa içindeki pasajların ve ifadelerin dilini konu alır.

| | 3.1.1 Language of Page | 3.1.2 Language of Parts |
|---|---|---|
| Düzey | A | AA |
| Ne ister | Sayfanın varsayılan insan dili programatik olarak belirlenebilsin | Her pasajın ya da ifadenin dili programatik olarak belirlenebilsin |
| Yeterli teknik | H57: html öğesinde lang | H58: dil değişikliklerini belirtmek için dil nitelikleri |

3.1.2'nin istisnaları özel adlar, teknik terimler, dili belirsiz sözcükler ve çevreleyen metnin diline yerleşmiş sözcük ya da ifadelerdir. İfade bir ya da birkaç sözcükten oluşabilir; istisnalar dışında tek bir sözcük bile ölçüte tabi olabilir. Başka bir dil belirtilmemiş bir pasajın dili sayfanın varsayılan dilidir. Bu sayede tek dilli belgelerde tüm içeriğin dili programatik olarak belirlenebilir. Soldan sağa okunan diller ile sağdan sola okunan diller ya da farklı alfabeler arasında geçişte dilin işaretlenmesi özellikle önemlidir.

Çok dilli sitelerde A düzeyini hedefliyorsanız 3.1.1 sayfası, W3C Çalışma Grubu'nun geliştiricileri 3.1.2'yi de izlemeye kuvvetle teşvik ettiğini yazar; 3.1.2 AA düzeyinde olsa da bu böyledir.

3.1.2 sayfasında bir sınırlama da anlatılıyor. Hesaplanmış erişilebilir ad (accessible name) kullanan durumlarda, örneğin sayfadaki bağlantı listesinde, erişilebilir adlar yapı ya da bilgi taşımayan "düz" dizgilerdir ve dil değişiklikleri yardımcı teknolojilere iletilmez. Anlama belgesi bunun kullanıcı aracılarının ve yardımcı teknolojilerin sınırlamalarından kaynaklandığını, yazarın denetimi dışında kaldığını ve bu yüzden ölçütü başarısız kılmadığını söyler.

## Yayına almadan önce neye bakılır?

H57'nin test prosedürü üç adımdır:

1. Belgenin html öğesini inceleyin.
2. Öğede bir lang niteliği olduğunu doğrulayın.
3. Değerin BCP 47'ye (Tags for Identifying Languages; Matching of Language Tags) ya da halefine uyduğunu ve sayfanın kullandığı ana dili yansıttığını doğrulayın.

Üçüncü adımda yalnızca etiketin geçerli olması yetmez, sayfanın gerçek diliyle örtüşmesi de aranır. Türkçe yazılmış bir sayfada `en` kalmış bir şablon değeri ikinci adımı geçer, üçüncüyü geçemez. Bir tema ya da şablon değiştirdiğinizde bu üç adımı yeniden çalıştırın; şablon değişikliklerinin bakım kapsamında ele alınıp alınmadığını [web sitesi bakım hizmeti kapsamı](/blog/web-sitesi-bakim-hizmeti-kapsami) yazısındaki teklif listesinden öğrenebilirsiniz.

Kapsam dışı kalanlar: lang niteliğinin arama sonuçlarındaki sıralamaya etkisi (bu konuda resmî bir belge okunmadı), belirli ekran okuyucuların ya da tarayıcıların dil davranışı, WordPress gibi yönetim sistemlerinde niteliği ekleme adımları ve hreflang. Bunların her biri kendi resmî belgesine bakmayı gerektirir.

## Hangi durumda ek bir şey yazmanız gerekmez?

Sayfanızın tamamı Türkçe yazılmışsa ve html öğesinde doğru lang değeri varsa, parçalar için ayrıca nitelik yazmanız gerekmez. Başka dil belirtilmemiş her pasajın dili sayfanın varsayılan dilidir ve tek dilli belgelerde tüm içeriğin dili bu yolla programatik olarak belirlenebilir. Yalnız 3.1.2'nin istisnalarına giren sözcükler (özel ad, teknik terim, dili belirsiz ya da çevreleyen metne yerleşmiş sözcük; örneğin bir ürün adı) işaretlenmeden bırakılabilir.

Sayfa dili tamamsa sıradaki kontrol metin renkleridir; [renk kontrastı nasıl ölçülür](/blog/renk-kontrasti-nasil-olculur) yazısı 1.4.3 ölçütünü adım adım anlatıyor.

## Sıkça Sorulan Sorular

### lang değeri büyük ve küçük harfe duyarlı mı?

Hayır. RFC 5646'ya göre dil etiketleri ve alt etiketleri büyük/küçük harf duyarsız ele alınır ve büyük harf kullanımına ilişkin gelenekler anlam taşımaz; RFC'nin örneğinde `mn-Cyrl-MN` ile `MN-cYRL-mn` aynı anlamdadır. Tutarlılık için kayıt defterindeki biçim önerilir: dil kodu küçük harf, yazı sistemi kodu baş harfi büyük, ülke kodu büyük harf.

### lang boş bırakılırsa ne olur?

Boş dize, ana dilin bilinmediğini bildirir. Niteliği hiç yazmamak ise farklı bir durumdur: o zaman öğe ebeveyninin dilini alır, yukarıdaki sıra işler.

### xml:lang niteliğini de yazmalı mıyım?

Gerekmez. HTML standardı, HTML belgelerindeki HTML öğelerinde XML ad alanındaki lang niteliğinin kullanılmamasını ister. Aynı öğede hem lang hem XML ad alanındaki lang belirtilirse ikisinin değeri, ASCII büyük/küçük harf duyarsız karşılaştırmada tamamen aynı olmalıdır. "xml:lang" yerel adlı nitelik ise dil işlemede etkisizdir.

### Dili HTTP başlığıyla belirtmek yeterli mi?

Hayır. W3C'nin SVR5 tekniği, varsayılan dili HTTP başlığında belirtmeyi 3.1.1 için "öneri" (advisory) tekniği olarak listeler; zorunlu ya da yeterli değildir. Yeterli teknik olarak H57 geçer, yani html öğesinde lang niteliği.

### Anlama belgesindeki teknikleri izlemezsem ölçüt karşılanmaz mı?

Karşılanabilir. Anlama belgeleri bilgilendiricidir, WCAG'ı karşılamak için gerekli değildir ve belgelerin kendisi, ölçütü karşılamanın bu tekniklerde anlatılmayan başka yolları da olabileceğini yazar.

## Kaynaklar

- [W3C WAI, Understanding SC 3.1.1 Language of Page](https://www.w3.org/WAI/WCAG22/Understanding/language-of-page.html) (güncelleme: 9 Mart 2026; erişim: 01.12.2026)
- [W3C WAI, Understanding SC 3.1.2 Language of Parts](https://www.w3.org/WAI/WCAG22/Understanding/language-of-parts.html) (güncelleme: 4 Ekim 2026; erişim: 01.12.2026)
- [W3C WAI, Technique H57: Using the language attribute on the HTML element](https://www.w3.org/WAI/WCAG22/Techniques/html/H57) (güncelleme: 12 Ocak 2026; erişim: 01.12.2026)
- [WHATWG, HTML Living Standard, Global attributes](https://html.spec.whatwg.org/multipage/dom.html) (erişim: 01.12.2026)
- [IETF, RFC 5646: Tags for Identifying Languages (BCP 47)](https://www.rfc-editor.org/rfc/rfc5646.txt) (erişim: 01.12.2026)
- [IANA, Language Subtag Registry](https://www.iana.org/assignments/language-subtag-registry/language-subtag-registry) (dosyanın erişim tarihindeki sürümü; erişim: 01.12.2026)
