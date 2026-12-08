---
title: "Product Yapılandırılmış Verisi: Ürün Snippet'i mi, Satıcı Listelemesi mi? Zorunlu Alanlar ve Örnek"
seoTitle: "Product Yapılandırılmış Verisi Nasıl Eklenir?"
slug: "product-yapilandirilmis-veri"
category: "rehber"
description: "E-ticaret sayfanıza Product işaretlemesi nasıl eklenir? Ürün snippet'i ile satıcı listelemesi farkı, zorunlu alanlar, offers, availability ve test adımları."
keywords: ["product schema", "ürün yapılandırılmış veri", "merchant listing nedir", "product snippet", "e-ticaret schema markup"]
publishedAt: "2026-12-09"
updatedAt: "2026-12-09"
author: "Arda Kaya"
relatedServices: ["web-tasarim", "seo"]
---

# Product Yapılandırılmış Verisi: Ürün Snippet'i mi, Satıcı Listelemesi mi? Zorunlu Alanlar ve Örnek

Product yapılandırılmış verisi, bir ürün sayfasındaki ad, görsel, fiyat, stok durumu ve değerlendirme gibi bilgileri Google'a makine tarafından okunabilir biçimde bildiren schema.org işaretlemesidir. Google'ın [ürün işaretlemesi tanıtım belgesine](https://developers.google.com/search/docs/appearance/structured-data/product) göre bu işaretlemeyi ürün sayfalarına eklediğinizde ürün bilgileriniz Google Arama'da, Google Lens dahil, daha zengin biçimlerde görünebilir: kullanıcılar fiyatı, stok durumunu, değerlendirme puanlarını ve kargo bilgisini doğrudan arama sonucunda görebilir.

Bu yazı, Google'ın iki farklı ürün işaretlemesi türünü karşılaştırıyor, satıcı listelemesi için zorunlu ve önerilen alanları sıralıyor, bir örnek veriyor ve yayın öncesi test adımlarını anlatıyor. Kaynaklar Google Search Central'ın ürün belgeleridir (satıcı listelemesi ve ürün snippet'i belgeleri 8 Eylül 2026, tanıtım belgesi 10 Aralık 2025 tarihinde güncellenmiş); 9 Aralık 2026'da okundu. Yapılandırılmış verinin genel mantığını [yapılandırılmış veri nedir yazımızda](/blog/yapilandirilmis-veri-nedir) anlattık.

## İki tür: hangisini kullanmalısınız?

Google ürün yapılandırılmış verisini iki ana sınıfa ayırır:

| | Ürün snippet'i (product snippet) | Satıcı listelemesi (merchant listing) |
|---|---|---|
| Hangi sayfa | Ürünün doğrudan satın alınamadığı sayfalar, örneğin editoryal ürün incelemeleri | Müşterinin ürünü sizden satın alabildiği sayfalar |
| Öne çıkan seçenekler | Artılar ve eksiler gibi daha fazla inceleme bilgisi | Giysi bedeni, kargo ve iade gibi ayrıntılı ürün bilgisi |
| Zorunlu alanlar | `name` ve `review`, `aggregateRating` ya da `offers` alanlarından biri | `name`, `image` ve `offers` |
| Teklif türü | `Offer` ya da `AggregateOffer` | Yalnızca `Offer` |
| Fiyat | Sıfırdan büyük olma şartı yok | Sıfırdan büyük olmalı |

Tablodaki satırlar Google'ın ürün snippet'i ve satıcı listelemesi belgelerinden derlenmiştir. Belgeye göre satıcı listelemesi `AggregateOffer` kabul etmez, çünkü satıcı listelemesi deneyimlerinde yer alabilmek için ürünün satıcısının siz olmanız gerekir.

İki tür arasında örtüşme vardır. Tanıtım belgesine göre satıcı listelemesi için zorunlu ürün bilgilerini eklemek, ürün sayfalarınızı genellikle ürün snippet'i için de uygun hale getirir. Belge, iki türün kendi geliştirmeleri olduğu için ikisini de incelemenizi ve ne kadar çok özellik eklerseniz sayfanın o kadar çok geliştirme için uygun olabileceğini yazar.

Ürünü sitenizden satıyorsanız satıcı listelemesi gereksinimleri sizin için geçerlidir; tanıtım belgesi bu türü, müşterilerin ürünü sizden satın alabildiği sayfalar için tanımlar.

## Satıcı listelemesi için alanlar

### Product düzeyinde

Satıcı listelemesi belgesine göre zorunlu alanlar şunlardır:

- `name`: Ürünün adı.
- `image`: Ürün fotoğrafının adresi. Belgeye göre ürünü açıkça gösteren, örneğin beyaz arka planlı görseller tercih edilir; görsel adresleri taranabilir ve dizine eklenebilir olmalı ve işaretlenen içeriği temsil etmelidir. En iyi sonuç için 16x9, 4x3 ve 1x1 oranlarında, genişlik ile yükseklik çarpımı en az 50 bin piksel olan birden fazla yüksek çözünürlüklü görsel önerilir.
- `offers`: Ürünün satış teklifi, iç içe bir `Offer` olarak.

Önerilen alanlardan bazıları şunlardır: `description` (belgeye göre zorunlu değil ama güçlü biçimde önerilir), `brand.name` (en fazla bir marka adı), `aggregateRating`, `color`, `category` ve `gtin` gibi küresel ürün tanımlayıcıları. Belge, uygun olan tüm küresel tanımlayıcıların eklenmesini önerir.

### Offer düzeyinde

Zorunlu alanlar:

- `price`: Ürünün güncel, geçerli fiyatı. Satıcı listelemesinde sıfırdan büyük olmalıdır. Fiyat `priceSpecification` içinde de verilebilir; ikisi birden verilirse Google `offers.price` değerini kullanır.
- `priceCurrency`: Para birimi, üç harfli ISO 4217 biçiminde. Türk lirası için `TRY`.

Önerilen alanlardan en önemlisi `availability`'dir. Belgedeki değerlerden bazıları: `InStock` (stokta), `OutOfStock` (stokta yok), `PreOrder` (ön sipariş), `BackOrder` (tedarik bekleniyor), `Discontinued` (üretimi durdu), `InStoreOnly` (yalnızca mağazada). Belgeye göre tek bir değer verilmelidir.

## Örnek

Aşağıdaki örnek, Google belgesindeki JSON-LD örneğinin yapısını izleyerek hayalî bir ürün için hazırladığımız sadeleştirilmiş bir gösterimdir:

```json
{
  "@context": "https://schema.org",
  "@type": "Product",
  "name": "Seramik Kahve Fincanı, 250 ml",
  "image": [
    "https://ornekmagaza.com.tr/gorsel/fincan-1x1.jpg",
    "https://ornekmagaza.com.tr/gorsel/fincan-4x3.jpg",
    "https://ornekmagaza.com.tr/gorsel/fincan-16x9.jpg"
  ],
  "description": "El yapımı, bulaşık makinesinde yıkanabilir seramik fincan.",
  "brand": { "@type": "Brand", "name": "Örnek Atölye" },
  "offers": {
    "@type": "Offer",
    "url": "https://ornekmagaza.com.tr/urun/seramik-fincan",
    "priceCurrency": "TRY",
    "price": 450.00,
    "availability": "https://schema.org/InStock",
    "itemCondition": "https://schema.org/NewCondition"
  }
}
```

## Kurallar ve dikkat edilecekler

Satıcı listelemesi belgesi işaretlemenin nereye konacağını da sınırlar:

- Ürün zengin sonuçları yalnızca tek bir ürüne ya da aynı ürünün varyantlarına odaklanan sayfaları destekler. Belgenin örneğine göre "mağazamızdaki ayakkabılar" belirli bir ürün değildir. Google, ürünleri listeleyen ya da kategori sayfaları yerine ürün sayfalarına işaretleme eklemeye odaklanmayı önerir.
- Ürünü birden fazla para biriminde satıyorsanız her para birimi için ayrı bir URL kullanın.
- Belgeye göre tüm alışveriş sonuçları için en iyi sonuç, Product verisini ilk HTML'e koymaktır. JavaScript ile üretilen işaretleme, alışveriş taramalarını daha seyrek ve daha az güvenilir hale getirebilir; bu da fiyat ve stok gibi hızlı değişen içerik için sorun olabilir.
- Google, satıcı listelemesindeki ürün verisini arama sonuçlarında göstermeden önce doğrulamaya çalışabilir. Bu yüzden işaretlemedeki fiyat ve stok bilgisi sayfada görünen bilgiyle aynı olmalıdır; bu cümlenin ikinci yarısı bizim önerimizdir.
- Belge, ateşli silahlar, keyif verici uyuşturucular, tütün ve elektronik sigara ürünleri ile kumarla ilgili ürünler gibi yaygın olarak yasaklanmış ya da düzenlemeye tabi ürünleri tanıtan içeriğe izin vermez.

Ürünlerinizin varyantları (beden, renk) varsa tanıtım belgesi ürün varyantı işaretlemesini önerir; iki tür de varyantları destekler. Aynı belge, iade politikası ve sadakat programı gibi işletme politikalarının ayrı ayrı ürünler yerine Organization işaretlemesi altında tanımlanmasını önerir. Organization işaretlemesini [Organization yazımızda](/blog/organization-yapilandirilmis-veri) anlattık.

## Test ve yayın

Satıcı listelemesi belgesi şu sırayı önerir:

1. Zorunlu alanları ekleyin ve yönergelere uyun.
2. Kodunuzu Zengin Sonuçlar Testi ile doğrulayın ve kritik hataları düzeltin. Belgeye göre kritik olmayan uyarıları düzeltmek de yapılandırılmış verinin kalitesini artırabilir, ama zengin sonuç için gerekli değildir. Aracın kullanımını [Rich Results Test yazımızda](/blog/rich-results-test-kullanimi) anlattık.
3. Birkaç sayfayı yayımlayın ve Google'ın sayfayı nasıl gördüğünü URL Denetimi aracıyla test edin. Sayfanın robots.txt, `noindex` ya da giriş zorunluluğu ile engellenmediğinden emin olun.
4. Yeniden tarama ve dizine ekleme için zaman tanıyın; belgeye göre Google'ın yayımlanan bir sayfayı bulup taraması birkaç gün sürebilir.
5. Gelecekteki değişikliklerden Google'ı haberdar etmek için site haritası gönderin.

Ürün snippet'i belgesi bir ayrıntıyı da not eder: ürün snippet'i için `offers` alanını `review` ya da `aggregateRating` olmadan verirseniz Zengin Sonuçlar Testi'nin ürün snippet'i bölümü bir uyarı gösterebilir. Bu uyarı, yalnızca satıcı listelemesine odaklanan bir sayfada beklenen bir durumdur.

## Yayından sonra Search Console'da izleme

Belgeye göre Search Console'a kaydolmak Google Arama'da yer almak için gerekli değildir, ama Google sitenizi nasıl gördüğünüzü anlamanıza yardım eder. Google, yapılandırılmış veriyi ilk kez yayımladıktan sonra, yeni şablonlar yayımladığınızda ya da kodu güncellediğinizde ve trafiği dönemsel olarak incelerken Search Console'a bakmayı önerir. Sayfalar dizine eklendikten sonra ilgili zengin sonuç durum raporunda geçerli öğe sayısının artması, geçersiz öğe sayısının artmaması beklenir. Geçersiz öğe sayısı birden artarsa belgeye göre bunun nedeni çalışmayan yeni bir şablon olabilir.

## Sıkça Sorulan Sorular

### Kategori sayfama Product işaretlemesi ekleyebilir miyim?

Google bunu önermez. Satıcı listelemesi belgesine göre ürün zengin sonuçları yalnızca tek bir ürüne ya da aynı ürünün varyantlarına odaklanan sayfaları destekler ve işaretlemenin ürün sayfalarına eklenmesi önerilir.

### İşaretlemeyi ekledim, zengin sonuç neden görünmüyor?

Tanıtım belgesine göre arama sonucu geliştirmeleri her deneyimin kendi takdirine göre gösterilir ve zamanla değişebilir. Google bu yüzden hangi deneyimin kullanacağını düşünmeden mümkün olduğunca zengin ürün bilgisi sağlamayı önerir.

### Fiyatı JavaScript ile güncelliyorum, sorun olur mu?

Belgeye göre JavaScript ile üretilen Product işaretlemesi alışveriş taramalarını daha seyrek ve daha az güvenilir hale getirebilir. JavaScript kullanıyorsanız Google, sunucunuzun Google'dan gelen artan trafiği karşılayacak kadar işlem kaynağına sahip olmasını önerir.

## Kaynaklar

Erişim tarihi: 9 Aralık 2026.

- [Google Search Central, Introduction to Product structured data](https://developers.google.com/search/docs/appearance/structured-data/product)
- [Google Search Central, Merchant listing (Product, Offer) structured data](https://developers.google.com/search/docs/appearance/structured-data/merchant-listing)
- [Google Search Central, Product snippet (Product, Review, Offer) structured data](https://developers.google.com/search/docs/appearance/structured-data/product-snippet)
