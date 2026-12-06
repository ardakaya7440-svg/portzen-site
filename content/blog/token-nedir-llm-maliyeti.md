---
title: "Token Nedir? Yapay Zekâ API Maliyeti Neye Bağlı"
seoTitle: "Token Nedir? Yapay Zekâ Maliyeti Neye Bağlı"
slug: "token-nedir-llm-maliyeti"
category: "ai"
description: "Token nedir; girdi, çıktı, önbellekli girdi ve muhakeme token'ları yapay zekâ API faturasını nasıl etkiler? Belgelere göre, fiyat rakamı vermeden."
keywords: ["token nedir llm maliyeti", "token nedir yapay zeka", "yapay zeka api maliyeti", "llm token sayma", "girdi çıktı token farkı"]
publishedAt: "2026-12-01"
updatedAt: "2026-12-01"
author: "Arda Kaya"
relatedServices: ["ai-bot"]
---

# Token Nedir? Yapay Zekâ API Maliyeti Neye Bağlı

**Token**, yapay zekâ modellerinin metni işlerken kullandığı birimdir. [OpenAI'nin yardım sayfasına](https://help.openai.com/en/articles/4936856-what-are-tokens-and-how-to-count-them) göre bir token bir karakter, bir kelimenin parçası, tam bir kelime ya da bir noktalama işareti olabilir; boşluklar da metnin nasıl bölüneceğini etkiler. Token sayısı kelime sayısı değildir. Token tabanlı API fiyatı ise aynı sayfaya göre modele ve token kategorisine bağlıdır.

Bilgiler OpenAI, Anthropic ve Google'ın geliştirici belgelerinden, 1 Aralık 2026 erişimiyle alınmıştır; sayfalar değişebilir.

## Bir token kaç kelimeye denk gelir?

İngilizce için kaba tahminle bir token, bir kelimenin yaklaşık dörtte üçüne denk gelir; Türkçe için bu sağlayıcıların token sayfalarında bir oran bulunmaz. OpenAI İngilizce metin için 1 token'ın yaklaşık 4 karakter, 100 token'ın yaklaşık 75 kelime olduğunu yazar. Google, Gemini modelleri için 1 token'ı yaklaşık 4 karakter, 100 token'ı yaklaşık 60-80 İngilizce kelime olarak verir ve uzun kelimelerin birkaç token'a bölündüğünü ekler ([Gemini API belgesi](https://ai.google.dev/gemini-api/docs/tokens.md.txt)).

İkisi de tahmindir. OpenAI, diğer dillerde karakter, kelime ve token arasındaki ilişkinin farklı olabileceğini açıkça belirtir. Türkçe metninizin kaç token tuttuğunu öğrenmenin yolu, kendi örnek metninizi sağlayıcının sayma aracıyla saymaktır; bu araçları aşağıda anlatıyoruz.

## Faturada hangi token türleri ayrı kalem olur?

Girdi, çıktı, önbellekli girdi ve muhakeme token'ları ayrı kategorilerdir ve OpenAI'ye göre girdi, önbellekli girdi ve çıktı token'ları farklı fiyatlanabilir. Tablo, OpenAI'nin yardım sayfasındaki ayrımı özetler.

| Tür | Ne demek | Faturaya yansıması |
|---|---|---|
| Girdi (prompt) | İsteğe verdiğiniz token'lar | Ayrı bir fiyat kategorisi |
| Çıktı | Modelin ürettiği token'lar | Ayrı bir fiyat kategorisi |
| Önbellekli girdi | İstem önbelleklemesiyle yeniden kullanılan girdi token'ları | Fiyatı önbelleksiz girdiden farklı olabilir |
| Muhakeme (reasoning) | Muhakeme modelinin görünür yanıttan önce içeride kullandığı token'lar | Çıktı token'ı olarak faturalanır |

Muhakeme satırı en kolay gözden kaçan kalemdir. Bu token'lar yanıt metni olarak görünmez, ama OpenAI belgesine göre çıktı kullanımına sayılır; bu yüzden kısa görünen bir yanıt, ekranda görünen metnin düşündürdüğünden fazla token kullanabilir. Anthropic de düşünme (thinking) token'larının çıktı token'ı olarak ve üretildikleri anda bir kez faturalandığını yazar ([Anthropic, Context windows](https://platform.claude.com/docs/en/build-with-claude/context-windows)).

Birim fiyatı da tek başına yeterli bir ölçüt sayılmaz. OpenAI'ye göre milyon token başına düşük fiyat, toplam maliyetin düşük olacağı anlamına gelmez, çünkü modeller aynı metni farklı token'laştırabilir ve farklı miktarda çıktı ya da muhakeme üretebilir.

Anthropic'in [fiyat sayfası](https://platform.claude.com/docs/en/about-claude/pricing) iki ayrı mekanizma tanımlar. İstem önbellekleme çarpanları temel girdi token fiyatına göre belirlenir ve önbellekten okuma, standart girdi fiyatının bir kesri üzerinden yapılır. Batch API ise büyük hacimli istekleri eşzamansız işler ve hem girdi hem çıktı token'larında indirim uygular. İndirim oranları ve çarpanlar zamana duyarlıdır; güncel değerler için sayfaya bakın.

## Aynı metin her modelde aynı sayıda token eder mi?

Hayır. OpenAI, aynı metnin modele, kodlamaya (encoding) ve dile göre farklı sayıda token üretebileceğini yazar. Anthropic'in [token sayma belgesi](https://platform.claude.com/docs/en/build-with-claude/token-counting) daha da somuttur: Claude 4.7 ve sonrası modeller yeni bir tokenizer kullanır; aynı girdi metni önceki modellere göre daha fazla token üretebilir ve artışın tam miktarı içeriğe ve iş yüküne göre değişir. Belge, sayımı kullanacağınız modelle yeniden yapmayı önerir. Bu bilgi belgedeki model ailelerine özgüdür ve sürümle değişebilir; kendi metninizi kullanacağınız modelle sayın.

Bizim çıkarımımız şu: iki modeli karşılaştırırken liste fiyatlarını yan yana koymak yetmez. Aynı örnek metni ikisine de gönderip kullanım bilgisini karşılaştırmak, hem token'laştırma farkını hem de üretilen çıktı miktarını görünür kılar.

## İsteğin token sayısına yalnız mesajınız mı girer?

Hayır. OpenAI'ye göre düz metnin token sayısı, bir API isteğindeki tüm token'ları içermeyebilir; mesaj yapısı, araçlar, şemalar, görseller ve dosyalar tam girdi sayısını etkiler.

En sık atlanan parça araç tanımlarıdır. OpenAI'nin [fonksiyon çağırma belgesi](https://platform.openai.com/docs/guides/function-calling), çağrılabilir fonksiyon tanımlarının modelin bağlam sınırına sayıldığını ve girdi token'ı olarak faturalandığını yazar. Sınıra takılındığında önerdiği adımlar: baştan yüklenen fonksiyon sayısını azaltmak, mümkünse açıklamaları kısaltmak ya da yalnız gerektiğinde yüklenen araçlar için tool search kullanmak. Araçların nasıl çalıştığı [araç çağırma (tool calling) yazısında](/blog/tool-calling-fonksiyon-cagirma) anlatılıyor; maliyet tarafı yalnızca burada, yani tanımların her istekte girdi olarak yüklendiği noktada.

Anthropic'e göre istekteki her şey bağlam penceresine sayılır: sistem istemi, messages içindeki her mesaj (araç sonuçları, görseller ve belgeler dahil) ve araç tanımları. Modelin ürettiği çıktı da, düşünme dahil, sayılır ([Anthropic, Context windows](https://platform.claude.com/docs/en/build-with-claude/context-windows)).

Bir şeyi de ayırmak gerekir. OpenAI'ye göre bağlam penceresi, çıktı sınırı gibi istek boyutu sınırları, API hız sınırlarından ve aylık kullanım ya da harcama sınırlarından ayrıdır. Hız sınırına takılınca alınan 429 hatası [API 429 hatası yazısında](/blog/api-rate-limit-429-hatasi) anlatılıyor.

## Token sayısını göndermeden önce ve sonra nasıl görürsünüz?

Üç sağlayıcı da sayma yolu sunar, ama her biri farklı bir şeyi sayar. Sırayla:

1. Göndermeden önce girdiyi sayın. OpenAI, Responses girdisi için girdi-token sayma API'si sunar; sayım, mesaj rolleri gibi biçimlendirme token'larını da içerir. Anthropic'in sayma uç noktası, mesajı göndermeden önce Claude'a gidecek girdi token sayısını verir. Gemini'de count_tokens çağrısı yalnız girdinin token sayısını döndürür.
2. Sayımın sınırını bilin. OpenAI'ye göre girdi sayımı, modelin üreteceği çıktı token'ını önceden tahmin etmez. Anthropic sayının bir tahmin olduğunu, sistem optimizasyonları için eklenen token'ların sayıma dahil olabileceğini ama bunların faturalanmadığını yazar.
3. Model değiştirirken sayımı yeniden yapın. Tokenizer farkı yüzünden eski modelde ölçtüğünüz sayı yenisi için geçerli olmayabilir.
4. İstekten sonra gerçek tüketimi yanıttaki kullanım (usage) bilgisinden okuyun. OpenAI belgesi bunu açıkça önerir; alan adları uç noktaya göre değişir.

Bu belgelerden çıkardığımız pratik sonuç, bütçeyi tek bir "kelime başına token" oranına dayandırmamak, kendi gerçek mesajlarınızdan oluşan küçük bir örnek kümeyi sayıp kullanım bilgisiyle karşılaştırmaktır.

## Bu ayrıntıya ne zaman ihtiyacınız olmaz?

Ücretlendirmeniz token yerine başka bir birimle yapılıyorsa bu yazıdaki fatura kalemleri sözleşmenizi anlatmaz; sözleşmenizdeki ölçü birimine bakın. Yapay zekâ otomasyonunun kavramsal çerçevesi için [yapay zekâ otomasyonu nedir](/blog/yapay-zeka-otomasyonu-nedir) yazısı, bir ajanstan teklif alırken hangi soruları soracağınız için [yapay zekâ otomasyon ajansı ne yapar](/blog/yapay-zeka-otomasyon-ajansi-ne-yapar) yazısı daha uygun başlangıç noktalarıdır.

Bir sonraki somut adım şudur: gerçek kullanımınızdan beş on örnek mesaj seçin, kullanacağınız sağlayıcının sayma aracıyla sayın ve çıkan sayıları kendi notunuza yazın.

## Sıkça Sorulan Sorular

### Aynı istekte birden fazla yanıt istersem maliyet nasıl değişir?

Birden fazla tamamlama üretilmesini destekleyen uç nokta ve modellerde ek tamamlamalar da token harcar. OpenAI, Chat Completions'ta n değeri 1'in üzerindeyse üretilen tüm seçeneklerin token'larının faturalandığını yazar. Aynı belge, bu parametrelerin başka bir API ya da modelde desteklendiğini varsaymamayı söyler.

### Kullanım bilgisinin alan adları nedir?

OpenAI'ye göre Chat Completions prompt_tokens, completion_tokens ve total_tokens bildirir; Responses ise input_tokens, output_tokens ve total_tokens bildirir. Alan adları sürüme göre değişebileceğinden kodunuzu yazmadan önce güncel belgeye bakın.

### Token saymak ücretli mi?

Anthropic'e göre token sayma ücretsizdir, ancak kullanım kademenize bağlı dakika başına istek sınırlarına tabidir. OpenAI ve Gemini için sayma çağrılarının koşulları ilgili belgelerde yer alır.

### Gemini'de görseller de token sayılır mı?

Google belgesine göre Gemini API'ye giren ve çıkan her şey token'laştırılır; buna metin, görsel dosyaları ve metin dışı diğer modaliteler dahildir. Çağrı maliyeti de kısmen girdi ve çıktı token sayısına bağlıdır.

## Kaynaklar

- OpenAI Help Center, [Understanding and counting tokens](https://help.openai.com/en/articles/4936856-what-are-tokens-and-how-to-count-them) (erişim: 1 Aralık 2026)
- OpenAI API Docs, [Function calling](https://platform.openai.com/docs/guides/function-calling) (erişim: 1 Aralık 2026)
- Claude Platform Docs, [Context windows](https://platform.claude.com/docs/en/build-with-claude/context-windows) (erişim: 1 Aralık 2026)
- Claude Platform Docs, [Pricing](https://platform.claude.com/docs/en/about-claude/pricing) (erişim: 1 Aralık 2026)
- Claude Platform Docs, [Token counting](https://platform.claude.com/docs/en/build-with-claude/token-counting) (erişim: 1 Aralık 2026)
- Google AI for Developers, [Understand and count tokens (Gemini API)](https://ai.google.dev/gemini-api/docs/tokens.md.txt) (erişim: 1 Aralık 2026)
