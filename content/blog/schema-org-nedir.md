---
title: "schema.org Nedir? Tür, Özellik ve Beklenen Tür Nasıl Okunur"
seoTitle: "schema.org Nedir? Tür, Özellik, Beklenen Tür"
slug: "schema-org-nedir"
category: "rehber"
description: "schema.org, web içeriğini tarif eden bir sözlüktür. Tür hiyerarşisini, özellikleri, beklenen türü, üç biçimi ve sayfaya bağlayan beş özelliği öğrenin."
keywords: ["schema.org nedir", "schema org nedir", "schema.org tür ve özellikler", "beklenen tür nedir", "mainEntityOfPage sameAs about url farkı"]
publishedAt: "2026-12-07"
updatedAt: "2026-12-07"
author: "Arda Kaya"
relatedServices: ["web-tasarim", "seo"]
---

# schema.org Nedir? Tür, Özellik ve Beklenen Tür Nasıl Okunur

schema.org, web içeriğine ekleyeceğiniz bilgiyi tarif etmek için kullanılan bir sözcük dağarcığıdır. Başlangıç rehberinin ifadesiyle schema.org sözlüğünü Microdata, RDFa ya da JSON-LD biçimleriyle birlikte kullanırsınız ("You use the schema.org vocabulary along with the Microdata, RDFa, or JSON-LD formats to add information to your Web content").

Aynı rehber gerekçeyi şöyle kurar: web sayfalarının insanların okuyunca anladığı bir temel anlamı vardır, ama arama motorlarının sayfalarda tartışılan şey hakkındaki anlayışı sınırlıdır; Microdata, HTML5 ile gelen ve bunu yapmanıza olanak veren bir etiket kümesidir. Veri modeli sayfasının altbilgisi sürümü V30.1 (2026-09-16) olarak gösteriyor; rehber ve veri modeli sayfalarını 7 Aralık 2026'da okuduk. Sürüm ve ayrıntılar değişebilir.

## Sözlük nasıl düzenlenmiş?

Veri modeli sayfasına göre sözlük bir tür kümesinden ve bir özellik kümesinden oluşur. Türler, her türün birden çok türün alt sınıfı olabildiği bir çoklu kalıtım hiyerarşisinde düzenlenmiştir ("arranged in a multiple inheritance hierarchy where each type may be a sub-class of multiple types").

### Tür hiyerarşisi

Başlangıç rehberi en geniş öğe türünün Thing olduğunu ve dört özelliği bulunduğunu yazar: name, description, url ve image. Daha belirli türler daha geniş türlerle özellik paylaşır: Place, Thing'in daha belirli bir türüdür ve LocalBusiness, Place'in daha belirli bir türüdür; daha belirli öğeler üst türlerinin özelliklerini devralır ("More specific items inherit the properties of their parent"). Tüm öğe türlerinin tam listesini rehber tek bir sayfada gösterir.

Her sayfa film ya da kişi hakkında değildir; rehber schema.org'un birçok başka öğe türü tanımladığını ve her türün kendi özellik kümesi olduğunu söyler.

### Özellik, alan ve değer aralığı

Veri modeline göre her özelliğin bir ya da daha çok türü alan (domain) olarak bulunabilir ve özellik bu türlerden herhangi birinin örnekleri için kullanılabilir. Her özelliğin bir ya da daha çok türü değer aralığı (range) olarak bulunabilir; özelliğin değerleri bu türlerden en az birinin örnekleri olmalıdır. Sayfa, birden çok alan ve aralığa izin verme kararının tamamen pragmatik olduğunu söyler.

### Beklenen tür

Sözlükteki türlere göz attığınızda birçok özelliğin "beklenen türleri" olduğunu görürsünüz. Rehbere göre bu, özelliğin değerinin kendisinin gömülü bir öğe olabileceği anlamına gelir; ancak bunun bir zorunluluk olmadığını da ekler: yalnızca düz metin ya da URL eklemek uygundur ("it's fine to include just regular text or a URL"). Beklenen tür belirtildiğinde o türün alt türü olan bir öğeyi gömmek de uygundur; rehberin örneğinde beklenen tür Place ise LocalBusiness gömülebilir.

Veri modeli sayfası aynı konuya sözlüğün bakışını ekler: beklenen değer Person, Place, Organization ya da Thing'in başka bir alt sınıfı olduğunda çoğu zaman bir metin dizesi gelir. "Bazı veriler hiç veri olmamasından iyidir" ruhuyla arama motorları bu işaretlemeyi sıklıkla kabul eder ("search engines will often accept this markup and do the best we can"). Sayfa bu cümlede "sıklıkla" der; her motorun her durumda kabul edeceğini söylemez.

## Üç biçim, aynı sözlük

Microdata, RDFa ve JSON-LD aynı sözlüğü taşıyan biçimlerdir. Başlangıç rehberi Microdata'yı bir film sayfası üzerinden adım adım gösterir (`itemscope`, `itemtype`, `itemprop`); bu adımlar [yapılandırılmış veri yazısında](/blog/yapilandirilmis-veri-nedir) anlatılıyor. Burada yalnız sözlüğü ilgilendiren kısım gerekli: bir özelliğin değeri başka bir öğe olabilir. Rehberin gömülü öğe örneğinde `director` özelliği bir Person'dır:

```
<div itemscope itemtype ="https://schema.org/Movie">
  <h1 itemprop="name">Avatar</h1>
  <div itemprop="director" itemscope itemtype="https://schema.org/Person">
  Director: <span itemprop="name">James Cameron</span> (born <span itemprop="birthDate">August 16, 1954</span>)
  </div>
  <span itemprop="genre">Science fiction</span>
  <a href="../movies/avatar-theatrical-trailer.html" itemprop="trailer">Trailer</a>
</div>
```

Veri modeli sayfasına göre Microdata kullanımı RDFa Lite'a kolayca eşlenir ve schema.org'un tamamı RDFa Lite sözdizimiyle kullanılabilir. Geçişte `itemprop` yerine `property` gelir, `itemscope` düşer ve `itemtype` yerine `typeof` gelir. Sayfa bunun yanında JSON-LD'nin daha yeni bir sözdizimi olduğunu belirtir. JSON-LD'de sıralı liste `@list` anahtar sözcüğüyle ifade edilir; sayfanın örneği:

```
{
  "@context": "https://schema.org",
  "@type": "Recipe",
  "name": "Simple Cake",
  "recipeInstructions": {
    "@list": [
      "Mix ingredients",
      "Bake for 30 minutes",
      "Let it cool"
    ]
  }
}
```

Üç biçimde de URI ve URL'ler için yerleşik temsil vardır: Microdata'da `itemid`, RDFa 1.1'de `resource`, JSON-LD'de `@id`. Veri modeli sayfası `identifier` özelliğinin ve alt özelliklerinin esas olarak içeriğin metin dizesi olarak ifade edildiği durumlarda yararlı olduğunu söyler.

## Bir varlığı sayfayla hangi özellikler ilişkilendirir?

Veri modeli sayfası beş özellik sayar: `mainEntity` ve `mainEntityOfPage` sayfa ile birincil varlık arasındaki ilişkiyi açıkça ifade etmenizi sağlar; ilgili özellikler arasında `sameAs`, `about` ve `url` sayılır ("Related properties include sameAs, about, and url"). Sayfanın çıkış noktası şudur: birçok (ama hepsi değil) sayfanın, sayfanın tarif ettiği bir varlık olan oldukça net bir birincil konusu vardır; örneğin bir restoranın ana sayfası öncelikle o restoran hakkında olabilir.

| Özellik | Kaynaktaki tarifi |
|---|---|
| `mainEntity` | Yalnız birincil varlık için kullanılmalıdır ("should be used for only the primary one") |
| `mainEntityOfPage` | Bu şeyin tarif edilen ana varlık olduğu bir sayfayı (ya da başka bir CreativeWork'ü) belirtir; birkaç varlıktan hangisinin o sayfanın ana varlığı olduğunu netleştirmeye yarar |
| `sameAs` | Bir varlığı onu dolaylı olarak tanımlayan bir sayfaya bağlar; iyi bilinen sayfaları öne çıkarır |
| `about` | Birden çok varlığa ya da konuya işaret edebilir |
| `url` | Daha resmî ya da yetkili sayfalara, örneğin öğenin resmî sitesine ayrılmalıdır |

Sayfa `sameAs` ile `url`'nin ikisinin de `mainEntityOfPage`'e benzediğini söyler. Farkları şöyle koyar: `sameAs` iyi bilinen sayfaları vurgularken `mainEntityOfPage` birkaç varlıktan hangisinin sayfanın ana varlığı olduğunu netleştirmeye yarar ("Whereas sameAs emphasises well known pages, the mainEntityOfPage property serves more to clarify which of several entities is the main one for that page"). `mainEntityOfPage` herhangi bir sayfada kullanılabilir, o varlık için yetkili sayılmayan sayfalarda bile. Sayfanın ürün örneğinde `sameAs`, üreticinin resmî sitesindeki özellik sayfasına işaret edebilir; `mainEntityOfPage` ise çeşitli perakendecilerin sitelerinde aynı ürünün ayrıntı sayfalarında kullanılabilir.

`about` ile `mainEntity` arasında sayfa iki fark sayar. Birincisi, `about` birden çok varlığa ya da konuya işaret edebilir, `mainEntity` yalnız birincil varlık içindir. İkincisi, bazı sayfaların birincil varlığı başka bir varlığı tarif eder: bir haber makalesi ya da ürün incelemesinde `mainEntity` makaleye ya da incelemeye, `about` ise kişiye ya da ürüne işaret etmelidir.

Öğe koleksiyonu olan sayfalarda her öğe ayrı ayrı işaretlenir ve her biri için ilgili sayfaya bağlantı `url` özelliğiyle verilir. Rehberin örneği iki kişiyi böyle işaretler:

```
<div itemscope itemtype="https://schema.org/Person">
  <a href="alice.html" itemprop="url">Alice Jones</a>
</div>
<div itemscope itemtype="https://schema.org/Person">
  <a href="bob.html" itemprop="url">Bob Smith</a>
</div>
```

## Hangi içerik işaretlenir?

Başlangıç rehberi kuralı şöyle koyar: genel olarak ne kadar çok içerik işaretlerseniz o kadar iyidir; ancak genel bir kural olarak yalnız sayfayı ziyaret edenlerin görebildiği içeriği işaretlemelisiniz, gizli div'lerdeki ya da başka gizli sayfa öğelerindeki içeriği değil ("you should mark up only the content that is visible to people who visit the web page and not content in hidden div's or other hidden page elements"). Rehberin ilgili başlığı bunu "More is better, except for hidden text" diye özetler.

## schema.org sözlüğünün sınırı nedir?

Veri modeli sayfası sözlüğün neyi hedeflemediğini açıkça yazar: sitede sunulan tür hiyerarşisi dünyanın "küresel bir ontolojisi" olarak tasarlanmamıştır ve schema.org evrensel bir ontoloji olarak amaçlanmamıştır. Sözlüğün diğer sözcük dağarcıklarıyla, temel veri modelini ve JSON-LD, Microdata ve RDFa gibi altta yatan standartları paylaşanlarla birlikte kullanılması beklenir. Sözlüğün kanonik makine temsili RDF/Turtle'dır.

Sayfa katılığa da pragmatik bakar. Yapılandırılmış veri işaretlemesinin schema.org'u hep çok katı izlemesi arama uygulamaları için yararlı olabilir, ama pratikte gerçekçi değildir; bu yüzden schema.org çok esnek bir veri modeline dayanır ve uyumluluğa pragmatik yaklaşır. Tür/özellik ilişkilendirmeleri resmî kurallardan çok "yönergelere" benzer. Veri modeli sayfasının araç geliştiricilere ve şema yazarlarına ayrılmış bölümü, yayıncıların ve webmaster'ların çoğunun o bölümdeki ayrıntılar hakkında endişelenmesine gerek olmadığını yazar ("Most publishers and webmasters needn't worry about these details").

Okuduğumuz Veri modeli sayfasında Google zengin sonuçlarına ya da Google Arama'ya özgü bir kural geçmez; başlangıç rehberinde de sıralamaya etki iddiası yoktur. Google'ın belirli türleri nasıl kullandığı ayrı belgelerin konusudur: [Article yapılandırılmış verisi](/blog/article-yapilandirilmis-veri), [FAQ şemasının güncel durumu](/blog/faq-schema-halen-ise-yariyor-mu) ve [breadcrumb işaretlemesi](/blog/breadcrumb-ekmek-kirintisi-verisi) yazılarında anlatılıyor.

## Sıkça Sorulan Sorular

### schema.org hangi arama motorları için yazıldı?

Başlangıç rehberi işaretlemenin başlıca arama motorlarının anlayabileceği biçimde yazıldığını söyler ve Google, Microsoft, Yandex ile Yahoo!'yu sayar.

### Bir şey aynı anda iki türde olabilir mi?

Evet. Veri modeli sayfasına göre bir schema.org varlık tanımının birbirinden bağımsız birkaç türün özelliklerini içermesi hata değildir; örneğin bir şey aynı anda hem Book hem Product olabilir ve her iki türün özellikleriyle yararlı biçimde tarif edilebilir.

### Bir özelliğe birden çok değer verilebilir mi?

Veri modeli sayfasına göre varsayılan olarak schema.org'daki her özellik birden çok değer alabilir. Microdata ve RDFa'da bu genellikle özellik etiketinin tekrarlanmasıyla, JSON-LD'de değer dizisiyle temsil edilir.

## Kaynaklar

Erişim tarihi: 7 Aralık 2026.

- [schema.org, Getting started](https://schema.org/docs/gs.html) (sayfa geliştirme sürümü notu taşır; sürüm ve tarih bilgisi yok)
- [schema.org, Data model](https://schema.org/docs/datamodel.html) (sayfa altbilgisinde sürüm V30.1, 2026-09-16)
