---
title: "FAQ Şeması Hâlâ İşe Yarar mı? Google'ın 2026 Kararı Ne Diyor?"
seoTitle: "FAQ Şeması Hâlâ İşe Yarar mı? Google Kararı"
slug: "faq-schema-halen-ise-yariyor-mu"
category: "rehber"
description: "FAQ şeması hâlâ işe yarar mı? Google'ın SSS zengin sonucunu 2026'da bitirmesini, 2023 kısıtını ve yapay zekâ aramalarını belge tarihleriyle yanıtlıyoruz."
keywords: ["faq schema hâlâ işe yarar mı", "faq şeması", "sss zengin sonucu kaldırıldı", "faqpage işaretlemesi", "google faq rich result"]
publishedAt: "2026-12-01"
updatedAt: "2026-12-01"
author: "Arda Kaya"
relatedServices: ["seo", "web-tasarim"]
---

# FAQ Şeması Hâlâ İşe Yarar mı? Google'ın 2026 Kararı Ne Diyor?

Google'da görünür bir SSS zengin sonucu almak anlamında hayır. Google'ın Arama belge güncelleme günlüğüne göre FAQ zengin sonucu özelliği 7 Mayıs 2026'dan itibaren Google Arama'da görünmüyor. Aşağıdaki tarihler ve alıntılar Google belgelerinin 1 Aralık 2026'da okunan hâlinden alındı; Google belgeyi değiştirirse bu yazının cevabı da eskir.

## Google SSS zengin sonucuna ne yaptı?

### FAQ şeması hâlâ işe yarar mı?

Google Arama'da görünür bir zengin sonuç sağlamak anlamında işe yaramıyor, çünkü özellik kaldırıldı. [Search documentation updates](https://developers.google.com/search/updates) sayfasındaki 8 Mayıs 2026 tarihli "Deprecating the FAQ rich result feature" girdisi, SSS zengin sonucu belgesine kullanımdan kaldırma notu eklendiğini söyler. Notun içeriği şudur: "This feature will no longer appear in Google Search starting May 7, 2026."

Haziran 2026 girdisinde belgenin kendisi de kaldırıldı. Google gerekçeyi tek cümleyle verir: özellik artık Google Arama sonuçlarında gösterilmiyor.

### Bu değişiklikten önce durum neydi?

Görünür sonuç 2023'ten beri çoğu site için zaten düzenli değildi. Google'ın Ağustos 2023 tarihli [Changes to HowTo and FAQ rich results](https://developers.google.com/search/blog/2023/08/howto-faq-changes) yazısı, FAQ zengin sonuçlarının yalnızca "well-known, authoritative government and health websites" için gösterileceğini, diğer sitelerde ise "will no longer be shown regularly" olduğunu bildirdi.

Aynı yazı HowTo zengin sonuçlarındaki değişikliği de duyurdu. HowTo'nun ayrıntısı bu yazının konusu değildir. 2023'teki kısıt 2026 kararıyla geçersizleşti; onu yalnızca tarihçe olarak okuyun.

### Mevcut FAQPage işaretlemesini kaldırmalı mıyım?

Google 2023 yazısında yapılandırılmış veriyi siteden çıkarabileceğinizi, ancak "there's no need to proactively remove it" diyerek proaktif olarak kaldırmanın gerekmediğini yazmıştı. 2026 duyurusuna dayanan ayrı bir kaldırma ya da bırakma tavsiyesi vermiyoruz.

Kalan işaretleme için Google'ın [genel yapılandırılmış veri yönergeleri](https://developers.google.com/search/docs/appearance/structured-data/sd-policies) geçerlidir. Yönerge, işaretlemenin sayfa içeriğinin doğru bir temsili olmasını ister ve okura görünmeyen içeriğin işaretlenmemesini söyler. Kalite yönergelerinin ihlali, sözdizimi doğru işaretlemenin bile zengin sonuç olarak gösterilmesini engelleyebilir ya da spam sayılmasına yol açabilir. İşaretlemeyi bırakıyorsanız her sorunun ve cevabın sayfada okura görünen metinle birebir aynı olması gerekir.

Google'ın aynı yönergesi (sayfa altbilgisinde "Last updated 2026-07-10") bu kuralı somutlaştırır: JSON-LD bir sanatçıyı tanımlıyorsa HTML gövdesi de aynı sanatçıyı anlatmalıdır. Sayfanın odağıyla ilgisiz ya da yanıltıcı içerik, örneğin sahte yorumlar, işaretlenmemelidir ve yapılandırılmış veri kullanıcıyı aldatmak için kullanılmamalıdır. Yönerge ayrıca işaretlemede mümkün olan en belirli schema.org türünün ve özellik adlarının kullanılmasını ister ve zengin sonuca uygun olmak için üç biçimden birini sayar: JSON-LD (önerilen), Microdata ya da RDFa.

## SSS bölümü yazmak ve yapay zekâ aramaları

### SSS bölümü yazmak yine de mantıklı mı?

Okur için yararlı olabilir; bu bizim gerekçemizdir ve Google'ın bir ödül vaadine dayanmaz. Bölümü FAQPage işaretlemesi olmadan da yazabilirsiniz.

### FAQPage işaretlemesi yapay zekâ özetlerinde yer almamı sağlar mı?

Google'ın AI özellikleri belgesine göre AI Overviews ve AI Mode'da yer almak için ek bir gereksinim yoktur. Belge "There's also no special schema.org structured data that you need to add" der ve yeni makine okunur dosya, AI metin dosyası ya da işaretleme oluşturmanıza da gerek olmadığını yazar. Destekleyici bağlantı olabilmek için sayfanın dizinde olması ve Google Arama'da snippet ile gösterilmeye uygun olması gerekir ("a page must be indexed and eligible to be shown in Google Search with a snippet"). Hizmet sayfalarının bu açıdan nasıl kurulacağını [web sitesi kontrol listesinde](/blog/web-sitesi-musteriye-nasil-donusturulur) anlattık; kaynak [AI özellikleri belgesidir](https://developers.google.com/search/docs/appearance/ai-features).

Perplexity ve Bing/Copilot için belgelenen koşulları [kaynak olmak yazımızda](/blog/perplexity-ve-bing-copilot-kaynak-olmak) topladık.

### AEO ya da GEO adıyla FAQ şeması satan hizmetlere ne demeli?

Google'ın [üretken yapay zekâ aramasına yönelik rehberi](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) "AEO" (answer engine optimization) ve "GEO" (generative engine optimization) terimlerini anar. Rehber, Google Arama açısından üretken yapay zekâ aramasına yönelik optimizasyonun arama deneyimi için optimizasyon olduğunu, dolayısıyla yine SEO olduğunu söyler. Bu adla işaretleme sunan bir hizmet teklifi alırsanız, teklifin dayandığı belgeyi sorun; Google'ın AI özellikleri sayfası özel bir işaretleme gerekmediğini yazıyor.

## FAQPage, Question, Answer ve QAPage nasıl tanımlı?

### FAQPage schema.org'da nasıl tanımlı?

schema.org'da FAQPage, WebPage'in bir alt türüdür (Thing > CreativeWork > WebPage > FAQPage). Tanım, bir ya da daha fazla sık sorulan soru sunan bir WebPage'dir. Sayfanın birincil içeriği, Thing'den miras alınan mainEntity özelliğiyle verilir: "Indicates the primary entity described in some page or other CreativeWork." schema.org mainEntity'yi zorunlu işaretlemez. Google'ın FAQ belgesi kaldırıldığı için FAQPage'in Google açısından zorunlu ya da önerilen özelliklerini anlatan güncel bir resmî belge de yoktur.

### Question ve Answer neyi taşır?

Question, çevrimiçi yanıt arayan bir kullanıcıdan gelen ya da bir SSS belgesinde toplanan belirli bir sorudur. Kabul edilen yanıt acceptedAnswer ile, olası diğer yanıtlar suggestedAnswer ile (yanlış da olabilir) verilir; answerCount soruya verilen yanıt sayısını taşır. Answer ise bir soruya sunulan yanıttır: doğru, fikir bildiren ya da yanlış olabilir.

### QAPage ile FAQPage arasındaki fark nedir?

schema.org'a göre QAPage, belirli bir soruya ve onun yanıtlarına odaklanan bir WebPage'dir; örnek olarak soru-yanıt siteleri ve SSS belgeleri verilir. FAQPage'in tanımı da QAPage'e "see also" ile atıf yapar. Google'ın Q&A belgesi (sayfa altbilgisinde "Last updated 2026-09-08") ise ayrı bir zengin sonuç özelliğini anlatır: QAPage, Question ve Answer türleriyle işaretlenen sayfalar zengin sonuca uygundur, Google'ın sayfa için daha iyi bir snippet üretmesine yardım eder ve zengin sonuç gösterilmese de yanıtların içeriği temel sonuçta görünebilir.

Belgenin kuralları bu özelliğin tek soru için tasarlandığını gösterir. Sayfada tam olarak bir Question beklenir ve o soru QAPage'in mainEntity özelliği altında yer alır; sayfa başına bir QAPage ve bir Question tanımı olabilir. Question için answerCount (yanıt yoksa 0), acceptedAnswer ya da suggestedAnswer ve name zorunludur; yanıtsız sorular zengin sonuca uygun değildir. Önerilen özellikler arasında author, author.url ve comment vardır. Birden çok soruyu alt alta listeleyen bir SSS sayfası bu tek soru kalıbına oturmaz.

## Cevap hangi durumlarda değişir?

Cevabın dayandığı Google belge günlüğü sayfası 27 Kasım 2026 UTC'de güncellenmiş görünüyordu; ürün davranışı sonradan değişebilir ve değiştiğinde bu yazının cevabı da değişir. 2023 kısıtı artık yalnızca tarihçedir.

Sitenizde FAQPage işaretlemesi varsa bugün şu sırayla bakabilirsiniz:

1. İşaretlemenin hangi sayfa şablonundan geldiğini bulun.
2. Her Question ve Answer çiftini sayfada okura görünen metinle karşılaştırın. Sayfada görünmeyen bir soru ya da cevap varsa işaretlemeden çıkarın.
3. İşaretlemeyi bırakıp bırakmamaya, bakım yükünü ve yukarıdaki yönergeyi tarttıktan sonra karar verin. Google'ın 2023 yazısı kaldırmayı zorunlu tutmuyordu.

Blog yazılarınızda kullanabileceğiniz Article işaretlemesini [Article yapılandırılmış verisi rehberinde](/blog/article-yapilandirilmis-veri) adım adım anlattık. Yapılandırılmış veri taşıyan sayfaların robots.txt ya da noindex ile kapatılmaması konusu da orada.

## Sıkça Sorulan Sorular

### Eski SSS belgesinin adresi hâlâ açılıyor mu?

Belge Haziran 2026'da kaldırıldı. Eski FAQ yapılandırılmış veri adresi (structured-data/faqpage) günlük sayfasındaki #removing-faq-rich-result bölümüne 301 ile yönlendirilir. Bu adresi eski bir rehberde görürseniz artık bir kullanım kılavuzuna değil, kaldırma notuna gidersiniz.

### Yapılandırılmış veri sorunu sıralamamı düşürür mü?

Google'ın genel yönergelerine göre yapılandırılmış veri sorunu manuel işleme yol açabilir. Yönerge, yapılandırılmış veri manuel işleminin sayfanın zengin sonuç görünümüne uygunluğunu kaybetmesi anlamına geldiğini ve sayfanın Google web aramasındaki sıralamasını etkilemediğini söyler. Manuel işlem Search Console'daki Manuel İşlemler raporundan kontrol edilir. Aynı yönerge, Rich Results Test'e göre doğru işaretlenmiş olsa bile yapılandırılmış verinin arama sonuçlarında görüneceğini garanti etmez.

### ChatGPT aramasında yer almak için ne gerekir?

OpenAI'nin ChatGPT search yardım sayfasına göre sitenin dahil edilmeye uygun olması için OAI-SearchBot'un taramasına izin verilmelidir ("allow OAI-Searchbot to crawl the site"). Sayfa yerleşimin garanti olmadığını da belirtir. FAQPage işaretlemesinden söz etmez; ayrıntı için [OpenAI'nin ChatGPT search sayfasına](https://help.openai.com/en/articles/9237897-chatgpt-search) bakın.

## Kaynaklar

- [Google Search Central, Search documentation updates](https://developers.google.com/search/updates) (erişim: 01.12.2026)
- [Google Search Central Blog, Changes to HowTo and FAQ rich results](https://developers.google.com/search/blog/2023/08/howto-faq-changes) (erişim: 01.12.2026)
- [Google Search Central, General structured data guidelines](https://developers.google.com/search/docs/appearance/structured-data/sd-policies) (erişim: 01.12.2026)
- [Google Search Central, AI features and your website](https://developers.google.com/search/docs/appearance/ai-features) (erişim: 01.12.2026)
- [Google Search Central, Optimizing for generative AI search](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) (erişim: 01.12.2026)
- [OpenAI Yardım, ChatGPT search](https://help.openai.com/en/articles/9237897-chatgpt-search) (erişim: 01.12.2026)
- [schema.org, FAQPage](https://schema.org/FAQPage), [Question](https://schema.org/Question), [Answer](https://schema.org/Answer) ve [QAPage](https://schema.org/QAPage) (erişim: 01.12.2026)
- [Google Search Central, Q&A (QAPage) structured data](https://developers.google.com/search/docs/appearance/structured-data/qapage) (erişim: 01.12.2026)
