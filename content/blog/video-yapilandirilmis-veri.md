---
title: "Video Yapılandırılmış Verisi: VideoObject Özellikleri ve Örnek"
seoTitle: "Video Yapılandırılmış Verisi: VideoObject Örneği"
slug: "video-yapilandirilmis-veri"
category: "rehber"
description: "VideoObject ile video işaretleme: Google'ın JSON-LD örneği, zorunlu ve önerilen özellikler, Clip, SeekToAction ve LIVE rozeti, küçük resim kuralları."
keywords: ["video yapılandırılmış veri", "videoobject json-ld", "video schema nasıl eklenir", "clip seektoaction", "live rozeti broadcastevent"]
publishedAt: "2026-12-07"
updatedAt: "2026-12-07"
author: "Arda Kaya"
relatedServices: ["web-tasarim", "seo"]
---

# Video Yapılandırılmış Verisi: VideoObject Özellikleri ve Örnek

Videoyu Google'a VideoObject ile tarif edersiniz. Google'a göre kendisi videonuzun ayrıntılarını otomatik anlamaya çalışır, ama VideoObject ile işaretleyerek video sonuçlarında gösterilen açıklama, küçük resim adresi, yükleme tarihi ve süre gibi bilgileri etkileyebilirsiniz ("While Google tries to automatically understand details about your video, you can influence the information that's shown in video results"). Google Search Central'ın [video yapılandırılmış verisi belgesi](https://developers.google.com/search/docs/appearance/structured-data/video) 24 Eylül 2026'da, [Video SEO en iyi uygulamaları sayfası](https://developers.google.com/search/docs/appearance/video) 18 Aralık 2025'te güncellenmiş; ikisini de 7 Aralık 2026'da okuduk.

Google videoların birkaç farklı yerde görünebildiğini yazar: ana arama sonuçları sayfası, Video modu, Google Görseller ve Google Discover ("including the main search results page, Video mode, Google Images, and Google Discover"). Belge aynı zamanda sınırı da koyar: yapılandırılmış veriyi kullanan özelliklerin arama sonuçlarında görüneceği garanti edilmez ("Google does not guarantee that features that consume structured data will show up in search results").

## Google'ın standart video örneği nasıl görünür?

Google'ın örneği, bir izleme sayfasının `head` bölümüne konan JSON-LD'dir. VideoObject'in kendisi schema.org'da "A video file." diye tanımlanır ve Thing > CreativeWork > MediaObject > VideoObject hiyerarşisinde yer alır. Örneğin `application/ld+json` türündeki script öğesinin içeriği şöyledir:

```
{
  "@context": "https://schema.org",
  "@type": "VideoObject",
  "name": "Introducing the self-driving bicycle in the Netherlands",
  "description": "This spring, Google is introducing the self-driving bicycle in Amsterdam, the world's premier cycling city. The Dutch cycle more than any other nation in the world, almost 900 kilometres per year per person, amounting to over 15 billion kilometres annually. The self-driving bicycle enables safe navigation through the city for Amsterdam residents, and furthers Google's ambition to improve urban mobility with technology. Google Netherlands takes enormous pride in the fact that a Dutch team worked on this innovation that will have great impact in their home country.",
  "thumbnailUrl": [
    "https://example.com/photos/1x1/photo.jpg",
    "https://example.com/photos/4x3/photo.jpg",
    "https://example.com/photos/16x9/photo.jpg"
   ],
  "uploadDate": "2024-03-31T08:00:00+08:00",
  "duration": "PT1M54S",
  "contentUrl": "https://www.example.com/video/123/file.mp4",
  "embedUrl": "https://www.example.com/embed/123",
  "interactionStatistic": {
    "@type": "InteractionCounter",
    "interactionType": { "@type": "WatchAction" },
    "userInteractionCount": 5647018
  },
  "creator": {
    "@type": "Organization",
    "name": "Google Netherlands",
    "url": "https://www.example.com"
  },
  "regionsAllowed": ["US", "NL"]
}
```

Aynı sayfa her JSON-LD örneğinin Microdata karşılığını da verir. VideoObject yapılandırılmış verisi kullanıcıların videoyu izleyebildiği bir sayfaya eklenmelidir; kullanıcıları videoyu izleyemeyecekleri bir sayfaya yönlendirmek Google'a göre kötü bir kullanıcı deneyimidir ("It's a bad user experience to point users to a page where they can't watch the video").

## Hangi özellikler zorunlu?

Google'a göre bir işaretlemenin Google Arama'da kullanılmaya uygun olması için zorunlu VideoObject özellikleri bulunmalıdır; yoksa Google videoyla ilgili bilgiyi çıkaramayabilir ("If you don't include the required properties, Google may not be able to extract any information about the video"). Zorunlu üç özellik şunlardır:

| Özellik | Google'ın tarifi |
|---|---|
| `name` | "The title of the video"; sitedeki her video için benzersiz metin kullanılmalı |
| `thumbnailUrl` | "A URL pointing to the video's unique thumbnail image file" |
| `uploadDate` | "The date and time the video was first published, in ISO 8601 format" |

`uploadDate` için Google saat dilimi bilgisinin verilmesini önerir; verilmezse Googlebot'un kullandığı saat dilimini esas alır ("otherwise, we will default to the timezone used by Googlebot").

## Hangi özellikler önerilir?

Önerilen özelliklerin tam listesi Google sayfasında şöyledir:

| Özellik | Google'ın söylediği |
|---|---|
| `contentUrl` | Videonun içerik dosyalarını getirmesi için Google'a en etkili yol; sayfa adresini değil video dosyasının kendi adresini yazın |
| `creator` (ya da `author`), `creator.name`, `creator.url` | "The person or organization that created or published the video"; kişi ya da kuruluş belirtilirse `name` veya `alternateName` verilmeli |
| `description` | Videonun açıklaması; her video için benzersiz metin, HTML etiketleri yok sayılır |
| `duration` | ISO 8601 biçiminde süre; örnek: `PT00H30M5S` "otuz dakika beş saniye" |
| `embedUrl` | Oynatıcının kendi adresi; videonun bulunduğu sayfaya bağlanmayın |
| `expires` | Video artık kullanılamayacaksa tarih ve saat; süresi dolmuyorsa bu bilgiyi vermeyin |
| `hasPart` | Önemli bölümler varsa iç içe yerleştirilen Clip özellikleri |
| `ineligibleRegion` | Videoya izin verilmeyen bölge; belirtilmezse her yerde izinli sayılır; ülkeler iki ya da üç harfli ISO 3166-1 biçiminde; `regionsAllowed` da desteklenir |
| `interactionStatistic` | Etkileşim sayıları; WatchAction (izlenme), LikeAction (beğeni ya da olumlu oy), CommentAction (yorum), ShareAction (yeniden paylaşım) |
| `publication` | Canlı yayın için iç içe yerleştirilen BroadcastEvent özellikleri |

İki ayrıntı sayfanın kendi cümleleridir. `contentUrl` için Google videonun yaşadığı sayfaya bağlanmamanızı, adresin video dosyasının gerçek içerik baytlarına ait olmasını ister ("Don't link to the page where the video lives; this must be the URL of the video file's actual content bytes itself"); `contentUrl` kullanılamıyorsa alternatif olarak `embedUrl` verilmelidir. Ekim 2019'dan itibaren Google belgelerinde `interactionCount` yerine `interactionStatistic` önerilir; `interactionCount` desteklenmeye devam eder ("While we continue to support interactionCount, we recommend interactionStatistic moving forward").

schema.org'un VideoObject sayfasında Google'ın listesinde olmayan özellikler de bulunur: bir ses ya da video nesnesi için `transcript`, `videoFrameSize` ve `videoQuality` gibi. Bunlar Google'ın zorunlu ve önerilen listesinden ayrı bir listedir; hangi özelliğin Google için kullanıldığını her zaman Google sayfasından kontrol edin.

## Videodaki bölümler nasıl işaretlenir: Clip ve SeekToAction

Google Arama videodaki bölümleri otomatik algılayıp önemli anları gösterebilir; sizin yapılandırılmış veriyle ya da YouTube açıklamasıyla belirttiğiniz önemli anlara öncelik verir ("We will prioritize key moments set by you, either through structured data or the YouTube description"). Bunun iki işaretleme yolu vardır.

**Clip**, her bölümün tam başlangıç ve bitiş zamanını ve gösterilecek etiketi belirtir ve Google Arama'nın kullanılabildiği tüm dillerde desteklenir. Clip özellikleri zorunlu değildir, ama Google'ın otomatik gösterebileceği bölümler yerine sizin belirttiğiniz zaman damgalarının ve etiketlerin gösterilmesini istiyorsanız eklenmelidir. Gereken özellikler `name` (klibin açıklayıcı başlığı), `startOffset` (videonun başından itibaren saniye cinsinden başlangıç) ve `url`'dir; klip adresi videoyla aynı URL yoluna işaret etmeli ve zamanı belirten ek sorgu parametreleri içermelidir. `endOffset` klibin bitiş zamanıdır. Google'ın örneği:

```
{
  "@context": "https://schema.org/",
  "@type": "VideoObject",
  "name": "Cat video",
  "duration": "PT10M",
  "uploadDate": "2024-07-19T08:00:00+08:00",
  "thumbnailUrl": "https://www.example.com/cat.jpg",
  "description": "Watch this cat jump over a fence!",
  "contentUrl": "https://www.example.com/cat_video_full.mp4",
  "ineligibleRegion": "US",
  "hasPart": [{
    "@type": "Clip",
    "name": "Cat jumps",
    "startOffset": 30,
    "endOffset": 45,
    "url": "https://www.example.com/example?t=30"
  },
  {
    "@type": "Clip",
    "name": "Cat misses the fence",
    "startOffset": 111,
    "endOffset": 150,
    "url": "https://www.example.com/example?t=111"
  }]
}
```

Clip ve SeekToAction için ortak koşullar şunlardır: video URL'sinde başlangıç noktası dışında bir noktaya derin bağlantı verilebilmeli ("The video must have the ability to deep link into some point other than the start point in the video URL"), VideoObject yapılandırılmış verisi kullanıcıların videoyu izleyebildiği bir sayfaya eklenmeli, toplam video süresi en az 30 saniye olmalı ve video VideoObject belgesindeki zorunlu özellikleri içermelidir. Yalnız Clip için ek koşul: aynı sayfada tanımlanan aynı videonun hiçbir iki klibi aynı başlangıç zamanını paylaşmamalıdır. Yalnız SeekToAction için ek koşul: Google'ın video içerik dosyalarınızı getirebilmesi gerekir ("Google must be able to fetch your video content files").

**SeekToAction**, zaman damgalarının URL yapınızda nerede bulunduğunu Google'a bildirir ve Google'ın önemli anları kendisinin belirlemesine izin verir. Google bunun İngilizce, İspanyolca, Portekizce, İtalyanca, Çince, Fransızca, Japonca, Almanca, Türkçe, Korece, Felemenkçe ve Rusça dillerinde desteklendiğini yazar. Önemli anları kendiniz belirlemek istiyorsanız SeekToAction yerine Clip kullanmanız gerekir. URL'deki zaman damgası kısmı `{seek_to_second_number}` yer tutucusuyla değiştirilir:

```
{
  "@context": "https://schema.org",
  "@type": "VideoObject",
  "potentialAction" : {
    "@type": "SeekToAction",
    "target": "https://video.example.com/watch/videoID?t={seek_to_second_number}",
    "startOffset-input": "required name=seek_to_second_number"
  }
}
```

Önemli anlar özelliğinden tamamen çıkmak isterseniz (Google'ın videonuz için otomatik gösterme çabaları dahil) `nosnippet` meta etiketi kullanılır.

## Canlı yayın nasıl işaretlenir: BroadcastEvent ve LIVE rozeti

LIVE rozeti, herhangi bir süre canlı yayınlanan herhangi bir herkese açık videoya uygulanabilir ("The LIVE badge can be applied to any public video that is live-streamed for any length of time"). BroadcastEvent özellikleri zorunlu değildir, ama videonuzun LIVE rozetiyle gösterilmesini istiyorsanız eklemeniz gerekir. Özellikler VideoObject içine `publication` olarak yerleştirilir; `publication` videonun ne zaman canlı yayınlanacağını tarif eder ve liste ya da tek örnek olabilir. `isLiveBroadcast`, video canlı yayınlandıysa, yayınlanıyorsa ya da yayınlanacaksa `true` yapılır. Google'ın iç içe örneği:

```
{
  "@context": "https://schema.org/",
  "@type": "VideoObject",
  "name": "Cat video",
  "publication": {
    "@type": "BroadcastEvent",
    "name": "First scheduled broadcast",
    "isLiveBroadcast": true,
    "startDate": "2018-10-27T14:00:00+00:00",
    "endDate": "2018-10-27T14:37:14+00:00"
  }
}
```

Zaman alanlarının anlamı Google'ın cümlelerinde açıktır. `startDate` geçmişte ya da şimdiyse yayının gerçekten başladığını, gelecekteyse o zamanda başlamasının planlandığını gösterir. Yayın bittikten ve artık canlı olmadıktan sonra `endDate` vermek gereklidir ("It's required to provide the endDate once the video has finished and is no longer live"); beklenen bitiş yayın başlamadan bilinmiyorsa yaklaşık bir `endDate` önerilir. `endDate` geçmişte ya da şimdiyse yayının gerçekten bittiğini, gelecekteyse o zamanda bitmesinin planlandığını gösterir. Canlı yayın videosunun doğru zamanda taranması için Google Indexing API kullanılmasını ister ve bu API'nin yalnız canlı yayın videolarını desteklediğini yazar.

Google'ın tam LIVE örneğinde `contentUrl` özelliği "contentURL" diye, URL büyük harfle yazılmıştır; schema.org'da özelliğin adı `contentUrl`'dir. Kendi işaretlemenizde `contentUrl` yazın.

## Küçük resim ve video dosyası için hangi kurallar var?

Video SEO en iyi uygulamaları sayfasına göre videonun, kararlı bir URL'de bulunan geçerli bir küçük resmi olmalıdır ("The video must have a valid thumbnail that's available at a stable URL"). Desteklenen küçük resim biçimleri BMP, GIF, JPEG, PNG, WebP, SVG ve AVIF'tir; boyut en az 60x30 piksel olmalıdır, daha büyüğü tercih edilir. Küçük resim piksellerinin en az yüzde 80'inin alfa (saydamlık) değeri 250'den büyük olmalıdır; bu ölçüt sayfanın 18 Aralık 2025 tarihli sürümüne aittir.

Google şu video dosya türlerini işleyebilir: 3GP, 3G2, ASF, AVI, DivX, M2V, M3U, M3U8, M4V, MKV, MOV, MP4, MPEG, OGV, QVT, RAM, RM, VOB, WebM, WMV ve XAP. Veri URL'leri desteklenmez. Google, video, embed, iframe ya da object HTML öğesiyle referans verilen videoları bulabilir.

## İşaretleme yönergeleri aşarsa ne olur?

Google, işaretlemenin yapılandırılmış veri yönergelerinin dışında tekniklerle yapıldığını algılarsa siteye manuel işlem uygulayabileceğini yazar ("your site may receive a manual action"). Yapılandırılmış veriyle ilgili bir manuel işlem alındıysa sayfadaki yapılandırılmış veri yok sayılır, sayfa yine de Google Arama sonuçlarında görünebilir; sorunları düzeltmek için Manuel İşlemler raporu kullanılır.

## Yayımladıktan sonra nasıl doğrulanır?

Doğrulama akışı Google'ın yapılandırılmış veri belgelerinin hepsinde aynıdır ve [Article rehberinde](/blog/article-yapilandirilmis-veri) ayrıntılı anlatılıyor. Video için de adımlar aynıdır: kodu Rich Results Test ile doğrulayıp kritik hataları düzeltin, birkaç sayfa yayımlayıp URL Denetleme aracıyla Google'ın sayfayı nasıl gördüğünü test edin; sayfanın robots.txt, noindex etiketi ya da oturum açma gereksinimiyle engellenmediğinden emin olun. noindex ile robots.txt farkı [robots.txt ve noindex yazısında](/blog/robots-txt-ile-noindex-farki) anlatılıyor. Bir Google özelliğinin kaldırılmasının işaretlemeyi nasıl etkilediğini [FAQ şeması yazısı](/blog/faq-schema-halen-ise-yariyor-mu) gösteriyor.

## Kendi video sayfanızda ilk adım

Önerimiz: izleme sayfanızdaki başlığı, açıklamayı, küçük resim adresini, yayın tarihini ve süreyi Google'ın örneğindeki alanlara karşılık getirin; `name` ve `description` başka bir video sayfasında tekrarlanmasın, `contentUrl` video dosyasını göstersin.

## Sıkça Sorulan Sorular

### uploadDate için saat dilimi yazmalı mıyım?

Google yazmanızı önerir; verilmezse Googlebot'un kullandığı saat dilimi esas alınır. Google'ın örneklerindeki `2024-03-31T08:00:00+08:00` biçimi saat dilimi ekini de içerir.

### contentUrl ile embedUrl arasındaki fark nedir?

schema.org'a göre `contentUrl` medya nesnesinin gerçek baytlarıdır (örneğin video dosyası); `embedUrl` ise belirli bir videonun oynatıcısına işaret eden URL'dir.

### Video işaretlemesi sıralamayı yükseltir mi?

Google'ın video yapılandırılmış verisi sayfası sıralamaya etkisinden söz etmez; yalnız uygunluk koşullarını ve özellikleri anlatır. Sayfanın tek garanti cümlesi, yapılandırılmış veriyi kullanan özelliklerin sonuçlarda görüneceğinin garanti edilmediğidir.

## Kaynaklar

- [Google Search Central, Video structured data](https://developers.google.com/search/docs/appearance/structured-data/video) (erişim: 07.12.2026; sayfa son güncelleme 24 Eylül 2026)
- [Google Search Central, Video SEO best practices](https://developers.google.com/search/docs/appearance/video) (erişim: 07.12.2026; sayfa son güncelleme 18 Aralık 2025)
- [schema.org, VideoObject](https://schema.org/VideoObject) (erişim: 07.12.2026; sayfada sürüm ya da tarih görünmüyor)
