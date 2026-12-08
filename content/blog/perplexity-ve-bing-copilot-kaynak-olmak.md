---
title: "Perplexity ve Bing/Copilot'ta Kaynak Olmak: Kesin Yöntem Var mı?"
seoTitle: "Perplexity ve Copilot'ta Kaynak Olmak"
slug: "perplexity-ve-bing-copilot-kaynak-olmak"
category: "rehber"
description: "Perplexity ve Bing/Copilot yanıtlarında kaynak gösterilmek için resmî belgeler ne söylüyor: bot erişimi, Bing AI Performance raporu, IndexNow ve sınırlar."
keywords: ["perplexity'de kaynak olmak", "copilot'ta kaynak gösterilmek", "bing ai performance", "perplexitybot robots.txt"]
publishedAt: "2026-12-01"
updatedAt: "2026-12-01"
author: "Arda Kaya"
relatedServices: ["seo"]
---

# Perplexity ve Bing/Copilot'ta Kaynak Olmak: Kesin Yöntem Var mı?

Kesin bir yöntem yok: Perplexity ya da Microsoft'un yanıtlarına hangi sayfayı kaynak alacaklarını açıklayan bir ölçüt yayımladığını bulamadık. Okuduğumuz resmî belgelerde şunlar öne çıkıyor: botların siteye erişimi, içeriğinizin yanıtlarda kullanımına dair tercihler, Microsoft tarafında bir atıf raporu ve genel bir içerik rehberi ile IndexNow.

## Perplexity kaynak göstermek için siteyi nasıl tarar?

Perplexity'nin belgelerine göre iki ayrı kullanıcı aracısı var ve görevleri farklı. PerplexityBot arama için çalışır; Perplexity-User ise bir kullanıcı soru sorduğunda tek bir sayfayı ziyaret eder.

| | PerplexityBot | Perplexity-User |
|---|---|---|
| Ne için kullanılır | Perplexity arama sonuçlarında siteleri göstermek ve bağlamak | Kullanıcı soru sorduğunda bir sayfayı ziyaret edip yanıtta bağlantı verebilmek |
| Model eğitimi için içerik toplar mı | Hayır | Hayır |
| robots.txt | Yalnızca robots.txt'e uygun tarar | Kullanıcı isteğiyle çalıştığı için kuralları genellikle yok sayar |

Perplexity, sitenizin sonuçlarda görünmesi için robots.txt'te PerplexityBot'a ve kendi yayımladığı IP aralıklarına izin vermenizi öneriyor. Aynı belgede bir web uygulama güvenlik duvarı (WAF) kullanıyorsanız Perplexity botlarına açıkça izin vermeniz gerekebileceği de yazıyor. Perplexity belgesine göre bu izin kuralında User-Agent eşleştirmesi ile IP adresi doğrulaması birlikte kullanılmalı; yalnız bot adına göre izin vermeyin. robots.txt dosyasının kendisini yazmak için [robots.txt rehberine](/blog/robots-txt-nedir-nasil-yazilir) bakın.

İki aracının ayarları birbirinden bağımsızdır ve bir değişikliğin yansıması 24 saate kadar sürebilir.

### Perplexity yanıtlarında atıf nasıl görünür?

Perplexity soruyu yorumlar, yapay zekâ modelleriyle web'de arar ve her yanıta orijinal kaynaklara bağlanan numaralı atıflar ekler. Hangi sayfanın bu numaralardan birini alacağı belgede açıklanmıyor. PerplexityBot, robots.txt ile engellediğiniz bir siteyi taramaz. Engellememenizin ya da izin vermenizin sayfanın atıf alacağı anlamına geldiği okuduğumuz belgelerde yazmıyor.

### PerplexityBot'u engellerseniz ne olur?

Perplexity Yardım Merkezi'ne göre engellediğiniz bir sayfanın alan adı, başlığı ve kısa bir olgusal özeti yine de dizinlenebilir. Aynı sayfa, Perplexity temel model üretmediği için, izin vermenin içeriğin model ön eğitiminde kullanılması anlamına gelmediğini de belirtir. Engelin etkisini bu belgelenen çerçevenin ötesinde varsaymayın.

## Bing ve Copilot'ta atıf aldığınızı nasıl görürsünüz?

Bing Webmaster Tools'taki AI Performance raporu bunun için var. Microsoft'a göre rapor, yayıncı içeriğinin Copilot'ta, Bing'deki yapay zekâ özetlerinde ve seçili ortak entegrasyonlarda nasıl göründüğünü gösterir. Rapor sonradan genişlemiş ya da değişmiş olabilir; güncel durum için Bing Webmaster Tools'a ve Microsoft'un resmî sayfasına bakın.

Microsoft'un tanıtım yazısında sayılan ölçüler şunlar:

- Toplam atıf: içeriğinizin yapay zekâ yanıtlarında kaynak olarak gösterilme sayısı. Yanıtın neresinde göründüğünü göstermez.
- Ortalama atıf alan sayfa: günlük olarak kaç benzersiz sayfanın atıf aldığı. Sıralama ya da otorite ölçüsü değildir.
- Grounding sorguları: içeriğinize ulaşılırken kullanılan anahtar ifadeler. Microsoft bunların örnek veri olduğunu söylüyor.
- Sayfa bazında atıf ve zaman içindeki eğilim.

Bizim çıkarımımız: rapor atıf sayar ve yerleşimi göstermez, dolayısıyla tıklamayı ya da müşteriyi ölçmez. Satış tarafını ölçmek için formlarınızı ve aramalarınızı ayrıca izlemeniz gerekir.

### Microsoft atıf için ne öneriyor?

Aynı Microsoft yazısı atıf olasılığını artırmak için bir rehber veriyor:

- Konuyu derinleştirin.
- Anahtar bilgiyi kolay başvurulur kılmak için net başlıklar, tablolar ve SSS bölümleri kullanın.
- İddiaları örnek, veri ve kaynakla destekleyin.
- İçeriği güncel tutun ve değişiklikleri IndexNow ile bildirin.
- Metin, görsel ve videoda aynı varlıkları ve kavramları tutarlı anlatın.

Yazı bu rehberin atıf sayısını artıracağına dair güvence vermiyor.

### IndexNow ne işe yarar?

IndexNow, bir adresin değiştiğini arama motorlarına kendiniz bildirmenizi sağlayan bir protokol. Belgesine göre benimseyen motorlar gönderilen adreslerin birbirleriyle otomatik paylaşılacağını kabul eder; yani bir motora yaptığınız bildirim diğer katılımcılara da iletilir. 

## İçeriğinizin yapay zekâ yanıtlarında kullanımını sınırlayabilir misiniz?

Kısmen. Her şirket kendi belgesinde farklı bir tercih mekanizması tanımlıyor ve etkileri belgelenen çerçeveyle sınırlı. Bunlar şirketlerin teknik tercihleridir; içeriğiniz üzerindeki telif ya da lisans haklarına dair hukuki bir değerlendirme değildir.

| Şirket | Tercih nasıl yapılır | Belgeye göre görünürlüğe etkisi |
|---|---|---|
| Perplexity | robots.txt; PerplexityBot uyar, Perplexity-User genellikle yok sayar | Engellenen sayfanın alan adı, başlığı ve kısa özeti dizinlenebilir |
| Microsoft | Bugün NoArchive/NoCache; duyuruya göre 2027'den itibaren yeni "AI Training" ve "AI Grounding" tercihleri (duyuruldu, henüz yürürlükte değil) | Bing arama uygunluğu değişmez; grounding'i engellemek yapay zekâ deneyimlerinde görünürlüğü önemli ölçüde azaltır |
| Google | robots.txt'te Google-Extended | Arama'ya dahil edilmeyi etkilemez, sıralama sinyali değildir |

Microsoft'un yeni tercihleri duyuruldu ama henüz yürürlükte değil. Şirket, NoArchive ve NoCache etiketlerinin yerini AI Training ve AI Grounding tercihlerinin alacağını açıkladı. Duyuruya göre AI Training tercihi robots.txt'te site ya da yol düzeyinde veya sayfa düzeyinde ayarlanır; AI Grounding yalnızca sayfa düzeyindedir ve siteyi kapsayan bir robots.txt ayarı yoktur. Hiçbir tercih yayımlamazsanız ikisi de varsayılan olarak izinlidir. Microsoft grounding için Disallow ya da DisallowExtended seçmenin yapay zekâ deneyimlerinde görünürlüğü önemli ölçüde azaltacağını, Bing arama uygunluğunu ise etkilemeyeceğini yazıyor; hiçbir seçimin dahil olmayı, trafiği ya da ödemeyi garanti etmediğini de ekliyor. Grounding, içeriğin yapay zekâ üretimli yanıtlara girdi olarak kullanılması demektir.

Duyurulan takvim şöyle: 15 Aralık 2026'da, o tarihte NoArchive veya NoCache kullanan siteler için geçici geçiş tercihleri Bing Webmaster Tools'ta açılır; 1 Şubat 2027'de yeni tercihler taranan sayfalarda geçerli olmaya başlar; 1 Mart 2027'den sonra NoArchive ve NoCache eğitim ya da grounding tercihi olarak okunmaz. Ayrıntı ve güncel durum için [Microsoft'un duyuru yazısına](https://blogs.bing.com/search/2026/10/your-content-your-choice-clearer-preferences-for-training-and-grounding/) bakın.

Bugünkü etiketlerin davranışı, Microsoft'un 2023 tarihli yazısına göre şöyle: NOARCHIVE etiketli içerik Bing Chat yanıtlarında yer almıyor ve model eğitiminde kullanılmıyor; NOCACHE etiketli içerik ise yanıtlarda yalnızca adres, başlık ve snippet ile gösterilebiliyor. İkisinde de sayfa arama sonuçlarında görünmeye devam ediyor.

Google'ın eğitim ve grounding denetimi için [Google-Extended yazısına](/blog/google-extended-nedir) bakın. OpenAI botlarının arama, eğitim ve kullanıcı eylemi ayrımı [OpenAI botları yazısında](/blog/openai-botlari-farki) anlatılıyor.

## "Atıf garantisi" iddiası neden dayanaksızdır?

Çünkü atıf alacak kaynağı seçen bir ölçüt belgelendiğini bulamadık; Microsoft yalnızca genel bir rehber veriyor.

Bir de şu varsayım var: Bing'de iyi dizinlenen sayfanın Copilot'ta atıf alacağı varsayımı. Microsoft, geleneksel arama sonuçlarında sayfaları dizinleyip sıralamanın grounding olmadığını yazıyor. İki kavram arasında bir bağ kurabilmek için kaynağımız yok, o yüzden kurmuyoruz.

Bir ajansın ya da danışmanın "Perplexity'de ilk sıraya çıkarırız" demesi halinde sorulacak tek soru şu: bu iddia hangi resmî belgeye dayanıyor? Belge gösteremiyorsa söz, sonuç değil tahmindir. 

## Bu cevaplar hangi durumlarda değişir?

Microsoft'un NoArchive ve NoCache yerine getirdiği tercihler bir geçiş sürecinde; yukarıdaki tarihleri ve güncel durumu Microsoft'un resmî duyurusundan kontrol edin. AI Performance raporunun ölçüleri de değişmiş olabilir. IndexNow belgesinde sayfa tarihi görünmüyor; okuduğunuz sürümün güncel olup olmadığını kaynak sayfada doğrulayın.

## Bu hafta hangi adımları atabilirsiniz?

1. robots.txt dosyanızı tarayıcıda açın ve PerplexityBot için bir engel satırı olup olmadığına bakın. Bilerek engellediyseniz nedenini kaydedin.
2. Web uygulama güvenlik duvarınızda ya da barındırma hizmetinizde Perplexity botlarını engelleyen bir kural olup olmadığını sorun; izin verecekseniz bot adı ile IP doğrulamasını birlikte kullanın.
3. Bing Webmaster Tools hesabınız varsa AI Performance raporunu açın ve atıf alan sayfaları not edin. Ölçüler tanıtım yazısındakinden farklı olabilir.
4. Müşterinizin soracağı üç soruyu Perplexity'ye yazın ve yanıtlardaki numaralı atıflara bakın. Tek denemeyi kanıt saymayın; tarihiyle saklayın ve bir ay sonra tekrarlayın.
5. Önemli sayfalarınızı güncel tutun ve değiştiğinde IndexNow ile bildirin.

## Sıkça Sorulan Sorular

### IndexNow anahtarı nasıl hazırlanır?

Belgeye göre anahtar en az 8, en çok 128 karakter olmalı. Belge iki doğrulama yolundan birini şöyle tarif ediyor: anahtar dosyasını sitenizin kökünde {anahtar}.txt adıyla barındırmak. Kurulumun tamamını, toplu gönderimi ve yanıt kodlarını [IndexNow yazımızda](/blog/indexnow-nedir-nasil-kurulur) anlattık.

### IndexNow'a gönderdiğim adres dizinlendi mi demektir?

Hayır. IndexNow belgesi HTTP 200 yanıtının yalnızca arama motorunun adresinizi aldığını gösterdiğini, dizinleme garantisi vermediğini söylüyor.

### Perplexity ayarını değiştirdim, ne zaman yansır?

Perplexity bunun 24 saate kadar sürebileceğini yazıyor. Aynı süre sınırı PerplexityBot ve Perplexity-User için ayrı ayarlarda da geçerli; ikisi birbirinden bağımsız çalışıyor.

### Eski NOARCHIVE etiketini kullanmayı sürdürmeli miyim?

Microsoft bu etiketlerin yerini yeni AI Training ve AI Grounding tercihlerinin alacağını duyurdu. Duyuruya göre yeni tercihler 1 Şubat 2027'de taranan sayfalarda geçerli olmaya başlar ve 1 Mart 2027'den sonra NoArchive ve NoCache eğitim ya da grounding tercihi olarak okunmaz. 15 Aralık 2026'da açılan geçici geçiş tercihleri yalnız o tarihte NoArchive veya NoCache kullanan siteler içindir. Bu nedenle etiketi, geçiş adımlarını Microsoft'un duyurusundan okumadan kaldırmayın.

### Google'da yapay zekâ özelliklerinden gelen trafiği nerede görürüm?

Google, AI özelliklerinden gelen trafiğin Search Console'da genel arama trafiğine dahil olduğunu ve Performans raporunda "Web" arama türü altında raporlandığını yazıyor. Atıf sayısı değil, genel arama trafiği içindeki tıklama ve gösterim görürsünüz.

## Kaynaklar

- [Perplexity Docs, Bots / crawlers](https://docs.perplexity.ai/guides/bots) (erişim: 01.12.2026)
- [Perplexity Yardım Merkezi, How does Perplexity follow robots.txt?](https://www.perplexity.ai/help-center/en/articles/10354969-how-does-perplexity-follow-robots-txt) (erişim: 01.12.2026)
- [Perplexity Yardım Merkezi, How does Perplexity work?](https://www.perplexity.ai/help-center/en/articles/10352895-how-does-perplexity-work) (erişim: 01.12.2026)
- [Bing Webmaster Blog, Introducing AI Performance in Bing Webmaster Tools Public Preview](https://blogs.bing.com/webmaster/February-2026/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview) (erişim: 01.12.2026)
- [Bing Blog, Your content, your choice: clearer preferences for training and grounding](https://blogs.bing.com/search/2026/10/your-content-your-choice-clearer-preferences-for-training-and-grounding/) (erişim: 01.12.2026)
- [Bing Webmaster Blog, Announcing new options for webmasters to control usage of their content in Bing Chat](https://blogs.bing.com/webmaster/september-2023/Announcing-new-options-for-webmasters-to-control-usage-of-their-content-in-Bing-Chat) (erişim: 01.12.2026)
- [IndexNow, Documentation](https://www.indexnow.org/documentation) (erişim: 01.12.2026)
- [Google, Google-Extended](https://developers.google.com/crawling/docs/google-extended) (erişim: 01.12.2026)
- [Google Search Central, AI features and your website](https://developers.google.com/search/docs/appearance/ai-features) (erişim: 01.12.2026)
