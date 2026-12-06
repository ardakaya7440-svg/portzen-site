---
title: "Google-Extended Nedir? Google Arama ve Yapay Zekâ Denetimi"
seoTitle: "Google-Extended Nedir? Arama Sıralamasını Etkiler mi"
slug: "google-extended-nedir"
category: "rehber"
description: "Google-Extended nedir, hangi Google yapay zekâ kullanımını denetler ve Google Arama görünürlüğünüzü etkiler mi? Google belgelerine göre açıklıyoruz."
keywords: ["google-extended nedir", "google-extended robots.txt", "google-extended arama sıralaması", "google-extended gemini", "google yapay zeka eğitimi engelleme"]
publishedAt: "2026-12-01"
updatedAt: "2026-12-01"
author: "Arda Kaya"
relatedServices: ["seo", "web-tasarim"]
---

# Google-Extended Nedir? Google Arama ve Yapay Zekâ Denetimi

Google-Extended, web yayıncılarının Google'ın taradığı içeriğin, Google'ın ticari olarak sunulan ve yaratıcı ya da bilgilendirici çıktı üreten üretken yapay zekâ ürün ve hizmetlerinin gelecek nesil temel modellerinin eğitiminde kullanılıp kullanılmayacağını yönetmesini sağlayan, bağımsız bir ürün belirtecidir. Google'a göre Google-Extended sitenin Google Arama'ya dahil edilmesini etkilemez ve Google Arama'da sıralama sinyali olarak kullanılmaz.

Bu bilgilerin hepsi Google'ın [Google-Extended sayfasına](https://developers.google.com/crawling/docs/google-extended) dayanır; sayfa "Last updated 2026-11-24 UTC" tarihini taşıyor ve biz 1 Aralık 2026'da okuduk. Aşağıda anlatılan her şey zamana duyarlıdır, belgenin güncel hâline bakmanız gerekir.

## Google-Extended tam olarak neyi kapsar?

Kapsam iki şeyden oluşur: gelecek nesil temel modellerin eğitimi ve bu üretken yapay zekâ ürünlerinde "grounding". Grounding, Google'ın tarifiyle, modele istem anında Google Arama dizininden içerik sağlamaktır; amaç, yanıtın doğruluğunu ve alaka düzeyini artırmaktır. Google-Extended bu kullanımları yönetir, ama Arama'yı ve diğer Arama hizmetlerini kapsamaz.

Belgeye göre belirteç şunlara uygulanmaz: spam, kötüye kullanım, güvenlik tehditleri, dolandırıcılık ve benzeri zararlı içerik ya da davranışları tespit edip önlemek için kullanılan eğitim ve grounding; belirli görevler için eğitilmiş uzmanlaşmış modeller (belge robotik örneğini verir); erişilebilirlik, yazıya dökme ve çeviri özellikleri ve modelleri; ayrıca başka onaylarla kapsanan ürünler. Kapsamın tam listesi belgede durur ve değişebilir; bu yazıdaki özet hepsini saymaz.

## Google-Extended nasıl çalışır?

Mekanizma, Google'ın tarif ettiği üç adımdan oluşur.

1. Site sahibi, sitenin kökündeki robots.txt dosyasına Google-Extended belirtecini yazar. Belirteç diğer robots.txt yönergeleri gibi dosyada durur ve tüm siteye ya da belirli yollara uygulanabilir.
2. Googlebot, GoogleOther ya da eğitim ve grounding ile ilgili diğer Google tarayıcıları bir sayfayı tararken sayfanın Google-Extended durumunu kaydeder. Google ayrı bir "Google-Extended tarayıcısı" çalıştırmaz.
3. Google'ın sistemleri bu durumu, Google-Extended'ı engellemiş sayfa ve siteler için sonraki eğitim ve Arama dışı grounding kullanımını kısıtlamak üzere uygular.

Google'ın ortak tarayıcılar sayfasına göre Google-Extended'ın ayrı bir HTTP kullanıcı aracı dizesi yoktur; tarama mevcut Google kullanıcı aracı dizeleriyle yapılır ve robots.txt'teki belirteç yalnız bir denetim amacıyla kullanılır. Bu yüzden sunucu kayıtlarında bu adı aramak sonuç vermez; bu, belgedeki ifadeden çıkardığımız sonuçtur. Aynı sayfa, Google'ın yaygın tarayıcılarının otomatik tarama sırasında robots.txt kurallarına her zaman uyduğunu da yazar.

Belirteci engellemek istiyorsanız dosyadaki grup şu biçimdedir. İlk satırı Google'ın belgesindeki robots.txt örneğinden aldık, ikinci satırı robots.txt'in genel sözdiziminden biz türettik ve canlı bir sitede test etmedik.

```
User-agent: Google-Extended
Disallow: /
```

Bu iki satırı dosyada ayrı bir grup olarak, başka User-agent satırlarıyla aynı grubun içine koymadan ekleyin; Googlebot ya da `User-agent: *` grubuna `Disallow: /` eklemek sitenin Arama için taranmasını durdurur. Değişiklikten önce dosyanın bir kopyasını saklayın. Sözdiziminin ayrıntısı için [robots.txt nedir ve nasıl yazılır](/blog/robots-txt-nedir-nasil-yazilir) yazısına bakın. Her alan adının kendi robots.txt dosyası vardır ve Google'ın belgesine göre içeriğinizin yayımlandığı ya da dağıtıldığı her alan adında robots.txt denetimlerini uygulamak site sahibinin sorumluluğundadır.

## Google-Extended Google Arama görünürlüğünü etkiler mi?

Hayır. Google'ın belgesindeki cümle açıktır: Google-Extended sitenin Google Arama'ya dahil edilmesini etkilemez ve Arama'da sıralama sinyali olarak kullanılmaz. Okuru endişelendiren "yapay zekâ eğitimini kapatırsam aramadan düşer miyim" sorusu, belgeye göre bu belirteçle ilgili değildir.

Bu yanıtın kapsamı o cümleyle sınırlıdır. Belge Google-Extended'ın "başka hiçbir etkisi olmadığını" söylemez; yalnız Arama'ya dahil edilme ve sıralama için konuşur.

Arama tarafındaki erişim denetimi başka yerdedir. Google'ın yapay zekâ özellikleri sayfasına göre yapay zekâ Arama'nın içine yerleşiktir ve sitelerin Arama için taranmasını yönetme denetimi Googlebot'a yönelik robots.txt yönergeleridir. Aynı sayfa, AI Overviews ya da AI Mode'da yer almak için ek bir gereklilik olmadığını söyler. Bu yüzden Googlebot'u robots.txt ile engellemek, yapay zekâ özelliklerinden çıkmanın değil sitenin Arama için taranmasını durdurmanın yoludur; Arama'daki üretken yapay zekâ özellikleri için aşağıdaki Search Console kontrolü kullanılır. Google'ın diğer sistemlerindeki yapay zekâ eğitimi ve grounding için ise Google-Extended'a bakılır.

## AI Overviews ve AI Mode içeriğimi nasıl kullanır, bunu ne yönetir?

Arama'daki üretken yapay zekâ özelliklerinde (AI Overviews ve AI Mode gibi) içeriğinizin grounding için kullanımını yönetmek için Google-Extended değil, Google Search Console'daki "Search generative AI control" kullanılır. Bu kontrol iki seçenek sunar. Varsayılan seçenek, sitenizin bağlantı ve içeriğinin Arama'daki üretken yapay zekâ özelliklerine dahil edilmesidir. İkinci seçenek hariç tutmaktır; hariç tutarsanız sitenin bağlantıları ve içeriği bu özelliklerde görünmez ve bu özelliklerden gösterim ya da trafik gelmez.

Bu kontrolün yan etkisi olmadığını da Google'ın Search Console yardımı belirtir: kontrol, yapay zekâ eğitimini etkilemez ve Arama'nın diğer bölümlerinde bir sıralama ya da dahil edilme sinyali olarak kullanılmaz. Eğitimi sınırlamak için Google-Extended kullanılır. Kontrolün adı ve yeri zamanla değişebilir.

Yani iki ayrı düğme var: eğitim ve Arama dışı grounding için robots.txt'teki Google-Extended, Arama'daki üretken yapay zekâ özellikleri için Search Console'daki kontrol. Hangisini ne yönde ayarlayacağınız işletmenizin amacına bağlıdır; hariç tutma tercihi Arama'daki bu özelliklerden gösterim ve trafik almamak anlamına gelir.

## Google-Extended Gemini'yi denetler mi?

Belge bu soruyu yanıtlamıyor: Kaynaklar'da listelenen Google-Extended sayfasında ve ortak tarayıcılar sayfasında "Gemini" adı geçmiyor (ham metinde sayı sıfır, 1 Aralık 2026). Belgenin kullandığı ifade "Google'ın ticari olarak sunulan üretken yapay zekâ ürün ve hizmetleri"dir; hangi ürünlerin bu kapsama girdiği bu ifadenin ötesinde anlatılmıyor.

Gemini uygulamalarına web içeriği sağlama ya da dışlama denetimi anlatan, yayıncıya yönelik bir resmî belge de bulamadık. Okuduğumuz tek ilgili sayfa, Gemini uygulamalarının yanıtlarda bazen kaynak ve ilgili içerik gösterdiğini, her yanıtta bağlantı ya da kaynak bulunmadığını anlatan [yardım sayfasıdır](https://support.google.com/gemini/answer/14143489); bu bir yayıncı denetimi değil, kaynak gösterim davranışıdır.

## Google-Extended neyi vaat etmez?

Belirteç yalnız kendi tanımladığı kullanımı yönetir. Belge, Google-Extended'ın başka sitelerdeki içeriğe müdahale etmediğini söyler; bu konunun ayrıntısı sıkça sorulan sorulardadır. Belge, engelin geçmiş eğitim verisini sildiğini de söylemez: belirteç "gelecek nesil modellerin eğitimi" için tanımlıdır. İlk bölümde sayılan kapsam dışı kalemler (spam ve güvenlik amaçlı kullanımlar, erişilebilirlik, yazıya dökme ve çeviri gibi) de bu belirteçle kapatılamaz.

Google ayrıca, ortak makine okunur eğitim tercihi sinyalini (user-agent: `__usage_ai-training` biçiminde) 2027'nin başında desteklemeyi planladığını yazar. Belge bunu bir niyet olarak yazar.

## Google-Extended'a ihtiyacınız yok mu?

robots.txt'te belirtmediğiniz her şeyin varsayılan olarak taranabileceğini Google'ın robots.txt rehberi yazar; dolayısıyla bu belirteç için kural yazmadıysanız kısıtlama koymamışsınız demektir. Eğitim ve Arama dışı grounding kullanımı konusunda bir tercihiniz yoksa yapacak bir şey yok. Tercihiniz varsa kural yazmadan önce iki şeyi netleştirin: karar yalnız bu kullanımları ilgilendirir, Arama sıralamasını ilgilendirmez; ve Arama'daki üretken yapay zekâ özellikleri için ayrı bir kontrol aranmalıdır.

OpenAI tarafında aynı tür denetim farklı botlar üzerinden kurulur; karşılaştırma için [OpenAI botları arasındaki fark](/blog/openai-botlari-farki) yazısına, Perplexity ve Bing tarafı için [Perplexity ve Bing/Copilot'ta kaynak olmak](/blog/perplexity-ve-bing-copilot-kaynak-olmak) yazısına geçebilirsiniz.

## Sıkça Sorulan Sorular

### Sayfayı Google Arama'dan tamamen kaldırmak için ne yapılır?

Search Console yardım sayfasına göre içeriğin Google Arama'da hiç görünmemesi için noindex kullanılır. Arama'dan kaldırma noindex'in işidir. robots.txt ile noindex arasındaki fark için [robots.txt mi noindex mi](/blog/robots-txt-ile-noindex-farki) yazısına bakın.

### Search generative AI control değişikliği ne zaman etkili olur?

Search Console yardımına göre içerik, kontrol devreye girdikten sonra 1-2 gün içinde hariç tutulur; önbellek ve Google sistemlerindeki yayılma yüzünden bazı içeriklerin hariç tutulması daha uzun sürebilir. Bu süre zamana duyarlıdır, belgenin güncel hâline bakın.

### Google-Extended engeli sitemin hiç anılmayacağı anlamına mı geliyor?

Hayır. Google'ın belgesine göre modeller, Google-Extended'ı engellemiş alan adlarına yine de atıf ya da bağlantı verebilir. Belirteç ayrıca başka sitelerdeki aynı ya da benzer içeriğin kullanımını önlemez; başka siteler sizden söz eder ya da bağlantı verirse sitenizden yine de söz edilebilir.

## Kaynaklar

Erişim tarihi: 1 Aralık 2026. Belgelerin güncel hâline bakın.

- [Google Search Central, Google-Extended](https://developers.google.com/crawling/docs/google-extended)
- [Google Search Central, Google's common crawlers](https://developers.google.com/crawling/docs/crawlers-fetchers/google-common-crawlers)
- [Search Console Yardım, Search generative AI control](https://support.google.com/webmasters/answer/16908024)
- [Google Search Central, AI features and your website](https://developers.google.com/search/docs/appearance/ai-features)
- [Gemini Apps Yardım, View related sources](https://support.google.com/gemini/answer/14143489)
- [Google Search Central, Create and submit a robots.txt file](https://developers.google.com/search/docs/crawling-indexing/robots/create-robots-txt)
