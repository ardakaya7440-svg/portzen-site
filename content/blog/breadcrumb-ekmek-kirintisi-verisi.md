---
title: "Breadcrumb (Ekmek Kırıntısı) Verisi Nasıl Eklenir? JSON-LD ile Adım Adım"
seoTitle: "Breadcrumb Verisi Nasıl Eklenir?"
slug: "breadcrumb-ekmek-kirintisi-verisi"
category: "rehber"
description: "BreadcrumbList işaretlemesini JSON-LD ile eklemenin adımları: zorunlu özellikler, position ve item kuralları, doğrulama ve izleme. Google belgesine göre."
keywords: ["breadcrumb yapılandırılmış veri nasıl eklenir", "breadcrumb schema", "ekmek kırıntısı işaretlemesi", "breadcrumblist json-ld", "breadcrumb google"]
publishedAt: "2026-12-01"
updatedAt: "2026-12-01"
author: "Arda Kaya"
relatedServices: ["seo", "web-tasarim"]
---

# Breadcrumb (Ekmek Kırıntısı) Verisi Nasıl Eklenir? JSON-LD ile Adım Adım

Önce sayfanıza giden tipik bir kullanıcı yolunu yazın: ana bölüm, alt bölüm, sonra sayfanın kendisi. Google, kırıntıların URL yapısını yansıtmak yerine sayfaya giden tipik bir kullanıcı yolunu temsil etmesini önerir. Bu yol elinizde olunca geri kalanı, BreadcrumbList türünde bir JSON-LD bloğu yazmaktan ibarettir.

Hazır olması gerekenler:

- Her kırıntının sayfa adresi ve kullanıcıya gösterilen adı.
- Google'ın erişebildiği bir sayfa: robots.txt, noindex etiketi ya da oturum açma gereksinimiyle engellenmemiş olmalı. İşaretleme doğru olsa da sayfa engelliyse Google onu göremez; robots.txt ile noindex'in farkı için [robots.txt ve noindex karşılaştırmasına](/blog/robots-txt-ile-noindex-farki) bakın.
- JSON-LD ekleyebildiğiniz bir şablon.

Bilgiler Google Search Central'ın Breadcrumb belgesine (sayfa altbilgisinde "Last updated 2026-09-08") ve schema.org'un BreadcrumbList sayfasına dayanır; ikisi de 1 Aralık 2026'da okundu.

## Ekmek kırıntısı işaretlemesi ne sağlar?

Google, sayfa gövdesindeki ekmek kırıntısı işaretlemesini arama sonuçlarında sayfanın bilgisini kategorize etmek için kullanır. Belge gerekçeyi şöyle verir: kullanıcılar çok farklı sorgularla aynı sayfaya gelebilir ve kırıntı, sayfanın içeriğini o aramanın bağlamı içinde kategorize eder.

Sayfadaki kırıntı yolu ise sayfanın site hiyerarşisindeki konumunu gösterir ve kullanıcıların siteyi anlamasına, gezmesine yardımcı olabilir. Kullanıcı, yolun son kırıntısından başlayarak hiyerarşide her seferinde bir düzey yukarı çıkabilir. Google'a göre özellik masaüstünde, Google Arama'nın bulunduğu tüm bölge ve dillerde kullanılabilir. Belge mobil görünüm hakkında bir cümle içermez.

## Adım 1: Kırıntı yolunu çizin

Yolu bir hiyerarşi olarak yazın. Bir kitap sitesinde Books, Science Fiction, Award Winners gibi. Google'ın tek yollu örneği tam olarak budur: sayfaya yalnızca bir yoldan gidilebiliyorsa sayfa bu tek yolu belirtir.

Kırıntı listesinde sayfanın kendisi ve üst düzey yol (sitenizin alan adı ya da ana makine adı) için ListItem eklemeniz zorunlu değildir. Buna rağmen liste en az iki ListItem içermelidir; Google "To specify breadcrumbs, define a BreadcrumbList that contains at least two ListItems" der. Bu yüzden iki düzeyli bir yolda ikisini de yazarsınız. Kontrol: yoldaki her kırıntı, kullanıcının o sayfaya giderken gerçekten geçebileceği bir yer olmalı.

## Adım 2: BreadcrumbList kapsayıcısını kurun

BreadcrumbList, listedeki tüm öğeleri tutan kapsayıcıdır. Google'ın desteklediği zorunlu özellik itemListElement'tir: belirli bir sırayla listelenmiş kırıntı dizisi ve her biri bir ListItem'dır.

schema.org tanımı aynı yöndedir. BreadcrumbList, bağlantılı web sayfaları zincirinden oluşan bir ItemList'tir; genellikle en az URL ve adlarıyla tanımlanır ve tipik olarak geçerli sayfayla biter. Sırayı position özelliği kurar. Gelenek, listenin ilk öğelerinin kırıntı yolunun başlangıcına, yani site ya da bölüm ana sayfasına karşılık gelmesidir.

## Adım 3: Her ListItem için üç özellik yazın

Google ListItem için üç zorunlu özellik ister:

| Özellik | Tür | Anlamı |
|---|---|---|
| item | URL ya da Thing alt türü | Kırıntıyı temsil eden web sayfasının adresi |
| name | Metin | Kullanıcıya gösterilen kırıntı başlığı |
| position | Tam sayı | Kırıntının yoldaki konumu; 1 yolun başlangıcıdır |

position için schema.org da aynı yönde konuşur: değerlerin özel bir anlamı yoktur ama tam sayı olmaları, örneğin listenin ilk öğesi için 1'den başlamaları beklenir.

item iki biçimde verilebilir. Birincisi URL'dir, örneğin `"item": "https://example.com/books"`. İkincisi Thing'tir; JSON-LD'de adresi @id ile belirtirsiniz (Microdata'da href ya da itemid, RDFa'da about, href ya da resource kullanılır). Yolun son öğesinde item zorunlu değildir; yazmazsanız Google içeren sayfanın adresini kullanır. item'ı adresle değil adı olan bir Thing ile veriyorsanız name da zorunlu değildir.

## Adım 4: JSON-LD bloğunu yazın

Aşağıdaki blok, Google belgesinin tür tanımları bölümündeki örnekle aynı alanları ve değerleri taşır. Adresler Google'ın yer tutucusudur (example.com); kendi sayfalarınızın adres ve adlarıyla değiştirin.

```json
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [{
    "@type": "ListItem",
    "position": 1,
    "name": "Books",
    "item": "https://example.com/books"
  },{
    "@type": "ListItem",
    "position": 2,
    "name": "Authors",
    "item": "https://example.com/books/authors"
  },{
    "@type": "ListItem",
    "position": 3,
    "name": "Ann Leckie",
    "item": "https://example.com/books/authors/annleckie"
  }]
}
```

Örnekte üç kırıntı var ve position 1'den 3'e artıyor. Google belgesi aynı örneği JSON-LD, RDFa ve Microdata ile verir; burada JSON-LD seçildi. Bloğun sayfaya nasıl yerleştirildiği [Article yapılandırılmış verisi rehberinde](/blog/article-yapilandirilmis-veri) anlatılıyor.

Belgenin tek yol örneğinde (Books › Science Fiction › Award Winners) son öğe için item yazılmadığını görürsünüz; kural yukarıda anlatılan son öğe kuralıdır. Üçüncü kırıntıya item eklemek de geçerlidir, çünkü bu özellik yalnızca zorunlu değildir.

Şablonunuzu bir yönetim sistemi yönetiyorsa Google, entegre bir eklenti kullanmanın daha kolay olabileceğini söyler. Hangi eklentinin ne yaptığı ayrı bir konudur.

## Adım 5: Yayımlamadan önce doğrulayın

Bloğu Rich Results Test'te çalıştırın ve BreadcrumbList türünün ayrıştırıldığını, kritik hata çıkmadığını kontrol edin. Doğrulama akışının genel hâli (birkaç sayfayı yayına alıp URL Inspection ile sınamak dahil) yukarıda bağlantısı verilen Article rehberindeki doğrulama bölümünde anlatılıyor.

Yapılandırılmış verinin sayfa içeriğini doğru temsil etmesi gibi genel yönergeleri [FAQ şeması yazısında](/blog/faq-schema-halen-ise-yariyor-mu) topladık.

## Adım 6: Yayından sonra izleyin

Google dizine eklediği sayfalar için ilgili Zengin sonuç durumu raporuna bakmanızı ister. İdeal durumda geçerli öğeler artar, geçersiz öğeler artmaz. Geçerli öğelerde, geçersiz öğe artışıyla dengelenmeyen bir azalma, yapılandırılmış verinin artık sayfalarınıza gömülmediğini gösterebilir. Sorun gidermede yapılandırılmış veri hataları listesi ve Unparsable structured data (ayrıştırılamayan yapılandırılmış veri) raporu kontrol edilir. Gelecekteki değişikliklerden Google'ı haberdar etmek için site haritası göndermeyi öneren belge, bunun Search Console Sitemap API ile otomatikleştirilebileceğini de söyler. Site haritasını nasıl hazırlayacağınızı [sitemap.xml rehberinde](/blog/sitemap-xml-nedir-nasil-hazirlanir) bulabilirsiniz.

## Ekmek kırıntısı işaretlemesi neyi vaat etmez?

Google belgesi ekmek kırıntısının sıralamayı ya da tıklamayı artırdığını söylemiyor; yalnızca bilginin kategorize edilmesinden ve kullanıcı gezintisinden söz ediyor. Kırıntının arama sonucunda tam olarak nasıl görüneceği ve Türkiye'de nasıl göründüğü belgede yer almaz, çünkü belge arayüz ayrıntısı vermez. Sitedeki sayfa içi gezinti bağlantılarının işaretlemeyle birebir eşleşmesinin gerekip gerekmediğini de belge yazmaz.

Önerimiz, tek bir sayfada yolu çizip ilk bloğu yazmak ve Rich Results Test'ten geçirmektir; şablon düzeyine ancak o sayfada çalıştığını gördükten sonra geçin.

## Sıkça Sorulan Sorular

### Bir sayfa için birden fazla kırıntı yolu belirtebilir miyim?

Evet. Sitede bir sayfaya birden çok yoldan gidilebiliyorsa tek bir sayfa için birden fazla kırıntı yolu belirtebilirsiniz. Google'ın örneği Books › Science Fiction › Award Winners ile Literature › Award Winners yollarını verir; JSON-LD'de iki BreadcrumbList bir dizi içinde yer alır.

### Eski data-vocabulary.org işaretlemem hâlâ çalışır mı?

Google, data-vocabulary.org işaretlemesinin artık zengin sonuç özellikleri için uygun olmadığını yazar. Belge geçiş adımlarını anlatmaz; burada yalnız bu uyarı aktarılır.

### Search Console'a kaydolmam şart mı?

Hayır. Google, Google Arama sonuçlarında yer almak için Search Console'a kaydolmanın zorunlu olmadığını yazar. Kaydolursanız Zengin sonuç durumu ve ayrıştırılamayan yapılandırılmış veri raporları izlemede işinize yarar.

### Breadcrumb eklersem zengin sonuç garanti mi?

Hayır. Google, yapılandırılmış veriyi kullanan özelliklerin arama sonuçlarında görüneceğini garanti etmez. Ayrıca arama sonuçlarında ekmek kırıntısıyla görünmeye uygun olmak için yönergelere uymak gerekir; Google işaretlemenin yönerge dışı tekniklerle kullanıldığını fark ederse siteye manuel işlem uygulayabilir. Yapılandırılmış veriye manuel işlem uygulanırsa sayfadaki yapılandırılmış veri yok sayılır, sayfa yine de Google Arama sonuçlarında görünebilir.

## Kaynaklar

- [Google Search Central, Breadcrumb (BreadcrumbList) structured data](https://developers.google.com/search/docs/appearance/structured-data/breadcrumb) (erişim: 01.12.2026)
- [schema.org, BreadcrumbList](https://schema.org/BreadcrumbList) (erişim: 01.12.2026)
