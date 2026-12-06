---
title: "robots.txt mi noindex mi? Bir Sayfayı Aramadan Çıkarmanın Doğru Yolu"
seoTitle: "robots.txt mi noindex mi? Sayfayı Aramadan Çıkarma"
slug: "robots-txt-ile-noindex-farki"
category: "rehber"
description: "Bir sayfanın Google'da görünmemesi için robots.txt mi noindex mi? İkisinin farkı, birlikte kullanma hatası ve gizli sayfa için parola koruması."
keywords: ["robots.txt ile noindex farkı", "robots.txt mi noindex mi", "noindex nedir", "sayfayı google'dan kaldırma", "robots.txt engellenen sayfa google'da görünüyor"]
publishedAt: "2026-12-01"
updatedAt: "2026-12-01"
author: "Arda Kaya"
relatedServices: ["web-tasarim", "seo"]
---

# robots.txt mi noindex mi? Bir Sayfayı Aramadan Çıkarmanın Doğru Yolu

robots.txt de noindex de bir sayfayı "engellemek" için anılır, bu yüzden sık karıştırılır. Biri tarayıcının sayfaya girip giremeyeceğini, öteki sayfanın arama sonuçlarında yer alıp almayacağını ilgilendirir. Bir sayfanın Google'da görünmemesini istiyorsanız Google'ın önerdiği yol noindex ya da parola korumasıdır; robots.txt bu iş için bir mekanizma değildir.

## Hangi durumda hangisini kullanmalısınız?

Karar, neyi engellemek istediğinize bağlı:

- Sayfa Google sonuçlarında çıkmasın, ama bağlantıyı bilen ziyaretçi açabilsin: noindex.
- Sayfayı kimse göremesin: parola koruması.
- Sayfanın taranması sunucunuzu yoruyor: robots.txt. Dosyanın yazımı [robots.txt rehberinde](/blog/robots-txt-nedir-nasil-yazilir) anlatılıyor.
- Sayfanın hızla sonuçlardan kalkması gerekiyor: Google'ın Kaldırma aracı, ama etkisi sınırlı süreli; aşağıya bakın.

## Karşılaştırmayı hangi ölçütlerle yapıyoruz?

Karşılaştırma dört ölçüte bakar: aracın neyi denetlediği, sayfanın sonuçlardan çıkıp çıkmadığı, Googlebot'un sayfaya ulaşıp ulaşamayacağı ve gizlilik sağlayıp sağlamadığı.

## robots.txt bu iş için neden uygun değil?

Dosyanın tanımı ve işleyişi için robots.txt rehberine bakın; burada ilgilendiğimiz yön, Google'ın onu bir sayfayı dışarıda tutma mekanizması saymamasıdır. Google'ın teknik gereksinimler sayfası bunu iki yönden tamamlar: robots.txt ile engellenen sayfaların aramada görünmesi pek olası değildir, ama Googlebot'u engellemek taramayı önlese de sayfanın URL'si yine sonuçlarda görünebilir.

Gizlilik açısından bakıldığında durum daha da net. RFC 9309'a göre robots.txt kuralları bir erişim yetkilendirmesi değildir ve dosyada listelenen yollar herkese açıktır. Gizlemek istediğiniz bir yolu dosyaya yazarak onu keşfedilebilir kılmış olursunuz. Google'ın kaldırma belgesi de sayfayı engellemek için robots.txt'in kullanılmamasını söyler.

Perplexity'nin yardım sayfası aynı eğilimi başka bir arama sisteminde gösteriyor: engellenen bir sayfa için alan adı, başlık ve kısa olgusal özet yine de dizinlenebilir. Bu sistemin robots.txt ile ilişkisi [Perplexity ve Bing/Copilot yazısında](/blog/perplexity-ve-bing-copilot-kaynak-olmak) ayrıca işleniyor.

## noindex ne yapar ve neye bağlıdır?

noindex, bir `<meta>` etiketi ya da HTTP yanıt başlığıyla verilen ve noindex'i destekleyen arama motorlarında içeriğin dizinlenmesini önleyen bir kuraldır. Googlebot sayfayı tarayıp etiketi ya da başlığı okuduğunda sayfayı, başka siteler bağlantı verse bile Google Arama sonuçlarından tamamen çıkarır. Robots meta etiketindeki değerin anlamı belgede şöyle geçer: bu sayfayı, medyayı veya kaynağı arama sonuçlarında gösterme. Kural belirtilmezse sayfa dizinlenip gösterilebilir.

Sunucuya kök erişiminiz yoksa noindex özellikle işe yarar, çünkü sayfa bazında denetim sağlar. Meta etiketi ve başlık yolları aynı etkiye sahiptir; hangisini nasıl ekleyeceğiniz ayrı bir konu.

Koşulu unutmayın: noindex'in etkili olması için sayfa ya da kaynak robots.txt ile engellenmemiş ve tarayıcıya erişilebilir olmalıdır.

noindex'i yanlış sayfaya koymak, o sayfanın sonuçlardan tamamen çıkması demektir; etiketi eklemeden önce adresin gerçekten aramada görünmemesi gereken bir sayfa olduğundan emin olun.

## İkisini birlikte kullanırsanız ne olur?

Aynı sayfaya hem robots.txt engeli hem noindex koymak sık görülen bir hatadır. Googlebot robots.txt yüzünden sayfayı taramaz, taramadığı için de noindex kuralını hiç göremez. Google'a göre bu durumda sayfa, örneğin başka sayfalar ona bağlantı veriyorsa, arama sonuçlarında yine görünebilir.

```text
User-agent: *
Disallow: /eski-kampanya/
```

Bu dosya yayındayken `/eski-kampanya/` sayfasının `<head>` bölümüne robots meta etiketiyle noindex eklediğinizi düşünün. Googlebot sayfaya girmeyeceği için etiketi hiç okumaz ve noindex işlemez.

Sayfayı aramadan çıkarmak istiyorsanız çözüm sırası şöyle:

1. Sayfada noindex kuralının durduğundan emin olun (URL Denetimi aracıyla Googlebot'un gördüğü HTML'e bakabilirsiniz).
2. robots.txt'teki ilgili `Disallow` satırını kaldırın.
3. Googlebot'un sayfayı yeniden taramasını bekleyin; bu süre sayfanın önemine göre uzayabilir.

Bu üç adım, Google'ın noindex için koyduğu koşulun uygulamadaki karşılığıdır: sayfa robots.txt ile engellenmemeli. Adımların sıralamasını biz yaptık.

> **Uyarı:** Bu çözümü, içeriği gizli kalması gereken bir sayfaya uygulamayın. `Disallow` satırını kaldırdığınızda sayfa yeniden taranabilir olur. Gizli kalması gereken içerik için aşağıdaki parola koruması yolunu seçin.

## Karşılaştırma tablosu

| Ölçüt | robots.txt | noindex |
|---|---|---|
| Ne denetler | Tarayıcıların hangi URL'lere erişebileceğini | Sayfanın dizinlenmesini |
| Sayfayı Google sonuçlarından uzak tutar mı | Google'a göre bunun için bir mekanizma değildir | Evet, sayfayı sonuçlardan tamamen çıkarır |
| Başka sitelerden bağlantı varsa | Engellenen URL yine dizinlenebilir | Bağlantı verilse de sonuçlardan çıkar |
| Googlebot sayfaya ulaşabilmeli mi | Engeller | Evet, sayfa robots.txt ile engelli olmamalı |
| Erişim yetkilendirmesi sağlar mı | Hayır; listelenen yollar herkese açıktır | Hayır; yalnız noindex'i destekleyen arama motorlarında sonuçları etkiler, kullanıcılar sayfaya erişebilir |

## Gerçekten gizli kalması gereken sayfa için ne yapmalı?

Google'ın kaldırma belgesine göre parola koruması, kullanıcıların sayfaya erişimini kısıtlayarak Googlebot'un ve diğer tarayıcıların da erişimini önler. noindex etiketi ise yalnız sayfanın Google sonuçlarında görünmesini engeller; noindex'i desteklemeyen kullanıcılar ve diğer arama motorları sayfaya yine erişebilir.

Sayfanın hızla sonuçlardan kalkması gerekiyorsa Google'ın Kaldırma aracı, sitenizde barındırılan bir sayfayı bir gün içinde sonuçlardan kaldırmak için kullanılır. Aynı belge hemen ardından kaldırmayı kalıcı hâle getirmekten söz eder ve Removals aracıyla yapılan isteklerin yaklaşık 6 ay geçerli kaldığını yazar ("Requests made in the Removals tool last for about 6 months."). Bu nedenle aracı kalıcı çözüm olarak değil hızlı bir ilk adım olarak düşünün; kalıcı kaldırma için noindex ya da erişim kısıtı gerekir; içerik gizli kalması gereken bir içerikse kalıcı adım erişim kısıtıdır, çünkü noindex yalnız Google sonuçlarını etkiler. Belgenin "Make your removal permanent" bölümünü okumanızı öneririz. Aynı belge, içeriğin tüm URL varyasyonlarının (büyük/küçük harf farkları ya da parametreli adresler gibi) korunmasını ya da kaldırılmasını gerektirdiğini söyler.

Kaldırma aracına yalnız sonuçlardan çıkmasını gerçekten istediğiniz adresi girin; yanlış girilen bir adres sitenizin görünür bir sayfasını sonuçlardan düşürebilir.

## Örnek durumlar

Örnek: aşağıdaki üç durum kurgusaldır, gerçek bir vakaya dayanmaz.

Bir işletme, form gönderildikten sonra açılan teşekkür sayfasının aramada çıkmasını istemiyor ve sunucu ayarlarına erişemiyor, ama sayfanın içeriğini düzenleyebiliyor. Burada noindex uygun: sayfa bazında çalışır, kök erişimi gerektirmez; sayfanın robots.txt ile engellenmemiş olması yeterlidir.

Başka bir işletmenin müşterilere özel fiyat dosyası var. Dosya aramada çıkmasa bile bağlantıyı bilen herkes açabiliyorsa sorun çözülmemiştir. Burada parola koruması gerekir; çünkü noindex yalnız Google sonuçlarını etkiler.

Üçüncü işletmenin binlerce filtre kombinasyonu botların sunucuyu yormasına yol açıyor. Burada derdin kaynağı taramadır, dizinleme değil. Bu durum robots.txt'in asıl işine uyar. Yine de dosya yalnız tarayıcıların uymayı seçtiği bir yönergedir, bu yüzden yükün kaynağı tanınmayan bir bot ise tek başına yetmeyebilir.

## Karar özeti

Sayfa yalnız Google'da görünmesin diyorsanız noindex ile başlayın ve sayfayı robots.txt ile engellemeyin. Kimsenin görmemesi gerekiyorsa parola koruması kullanın. Derdiniz sunucuyu yoran botlarsa robots.txt'e yazın. Acil bir kaldırma gerekiyorsa Kaldırma aracı var, ama etkisi yaklaşık 6 aylıktır; arkasından noindex ya da erişim kısıtı gelmelidir; gizli içerikte erişim kısıtı. Bir sonraki somut adımınız, kaldırmak istediğiniz adreslerin listesini çıkarıp her birinin hangi gruba girdiğini işaretlemek olsun.

## Sıkça Sorulan Sorular

### noindex ne kadar sürede etkili olur?

Google kesin süre vermez. Sayfa noindex eklendikten sonra hâlâ sonuçlarda görünüyorsa muhtemelen Googlebot sayfayı o tarihten beri taramamıştır; sayfanın önemine göre yeniden ziyaret aylar sürebilir. Yeniden tarama URL Denetimi aracıyla istenebilir.

### Sayfayı site haritasından çıkarırsam Google'dan kalkar mı?

Hayır. Google'a göre bir URL'yi site haritasından çıkarmak, Google'ın o URL'yi başka web sayfalarındaki bağlantılar yoluyla bulursa taramasını ya da dizinlemesini engellemez. Sayfayı aramadan uzak tutmak için noindex gerekir. Site haritasının ne işe yaradığını [sitemap.xml yazısında](/blog/sitemap-xml-nedir-nasil-hazirlanir) anlattık.

### noindex'i robots.txt dosyasına yazabilir miyim?

Hayır. Google, noindex kuralının robots.txt dosyasında belirtilmesini desteklemez. Kural bir `<meta>` etiketiyle ya da HTTP yanıt başlığıyla verilir.

### noindex'in çalıştığını nasıl anlarım?

Google, URL Denetimi aracının Googlebot'un taramada aldığı HTML'i gösterdiğini söyler; etiketin Googlebot'a ulaşıp ulaşmadığını oradan görebilirsiniz. Search Console'daki Sayfa dizinleme raporu da Googlebot'un noindex çıkardığı sayfaları izlemeye yarar.

### noindex koyduğum sayfa Google'ın yapay zekâ özetlerinde yer alır mı?

Google'a göre AI Overviews ve AI Mode'da destekleyici bağlantı olmak için sayfanın dizinde olması ve snippet ile gösterilmeye uygun olması gerekir. noindex'li bir sayfa dizinden çıkacağı için bu koşulu karşılamaması beklenir.

## Kaynaklar

- [Google Search Central, Introduction to robots.txt](https://developers.google.com/search/docs/crawling-indexing/robots/intro) (erişim: 01.12.2026)
- [Google Search Central, Block Search indexing with noindex](https://developers.google.com/search/docs/crawling-indexing/block-indexing) (erişim: 01.12.2026)
- [Google Search Central, Remove your site info from Google](https://developers.google.com/search/docs/crawling-indexing/remove-information) (erişim: 01.12.2026)
- [Google Search Central, Robots meta tag, data-nosnippet, and X-Robots-Tag specifications](https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag) (erişim: 01.12.2026)
- [Google Search Central, Technical requirements](https://developers.google.com/search/docs/essentials/technical) (erişim: 01.12.2026)
- [Google Search Central, What is a sitemap](https://developers.google.com/search/docs/crawling-indexing/sitemaps/overview) (erişim: 01.12.2026)
- [Google Search Central, AI features and your website](https://developers.google.com/search/docs/appearance/ai-features) (erişim: 01.12.2026)
- [IETF, RFC 9309 Robots Exclusion Protocol](https://www.rfc-editor.org/rfc/rfc9309.html) (erişim: 01.12.2026)
- [Perplexity Help Center, How does Perplexity follow robots.txt?](https://www.perplexity.ai/help-center/en/articles/10354969-how-does-perplexity-follow-robots-txt) (erişim: 01.12.2026)
