---
title: "API 429 (Çok Fazla İstek) Hatası ve Hız Sınırı Yönetimi"
seoTitle: "API 429 Hatası Nasıl Çözülür? Hız Sınırı Yönetimi"
slug: "api-rate-limit-429-hatasi"
category: "otomasyon"
description: "Otomasyonunuz 429 hatası veriyorsa ne yapmalısınız? Retry-After başlığı, harcama sınırı istisnası, yeniden deneme hataları ve n8n'de hız sınırı yönetimi."
keywords: ["api 429 hatası nasıl çözülür", "429 too many requests", "retry-after başlığı", "api hız sınırı nedir", "n8n 429 hatası"]
publishedAt: "2026-12-01"
updatedAt: "2026-12-01"
author: "Arda Kaya"
relatedServices: ["otomasyon"]
---

# API 429 (Çok Fazla İstek) Hatası ve Hız Sınırı Yönetimi

429 aldığınızda sık yapılan bir hata, aynı isteği hemen ve durmadan yeniden göndermektir. OpenAI belgesine göre başarısız istekler de dakika başı sınıra sayılır; bu yüzden isteği sürekli yeniden göndermek işe yaramaz ([OpenAI, Rate limits](https://platform.openai.com/docs/guides/rate-limits)). Sağlayıcı sayfalarına 1 Aralık 2026'da bakıldı; davranışlar sürümle değişebilir.

## 429 ne demek ve yanıtta neyi okumalısınız?

429, kullanıcının belirli bir sürede çok fazla istek gönderdiğini bildiren HTTP durum kodudur; [RFC 6585](https://www.rfc-editor.org/rfc/rfc6585.txt) bunu "rate limiting" olarak adlandırır. Aynı RFC'ye göre yanıtın gövdesi koşulu açıklayan ayrıntı içermelidir (SHOULD) ve ne kadar beklenmesi gerektiğini gösteren bir Retry-After başlığı içerebilir (MAY). Başlık zorunlu değildir.

RFC ayrıca sunucunun kullanıcıyı nasıl tanımladığını ve istekleri nasıl saydığını belirlemediğini söyler: sınır kaynak başına, tüm sunucuda ya da bir sunucu kümesinde uygulanabilir. Sayacı ne belirliyorsa o sağlayıcının belgesinde aranmalıdır.

Retry-After başlığını [RFC 9110](https://www.rfc-editor.org/rfc/rfc9110.txt) tanımlar: sunucu, kullanıcı aracısının sonraki isteği yapmadan önce ne kadar beklemesi gerektiğini bu başlıkla bildirir. Değer bir HTTP tarihi ya da saniye sayısı olabilir; "Retry-After: 120" iki dakika bekleyin demektir.

## Hata 1: Her 429'u geçici sanmak

Her 429 geçici bir hız sınırı değildir. Anthropic'te aylık harcama sınırına ulaşıldığında da API 429 döndürür. Hata türü rate_limit_error ile aynıdır, ama yanıtta retry-after başlığı yoktur ve SDK'nın otomatik denemeleri dahil her yeniden deneme erişim geri gelene kadar başarısız olur. Messages API'de bu durum error.details.error_code alanındaki enforced_spend_limit_reached değeriyle ayırt edilir ([Anthropic, Rate limits](https://platform.claude.com/docs/en/api/rate-limits)).

OpenAI belgesi benzer bir ilke yazar: kota, faturalama ya da sizin harekete geçmenizi gerektiren hataları yeniden denemeyin. Aynı HTTP durumları başka hatalar için de kullanılabildiğinden, kurtarma eylemi seçmeden önce hata gövdesine bakın.

| Durum | İşaret | Ne yapılır |
|---|---|---|
| Geçici hız sınırı | Yanıtta retry-after olabilir | Beklenip yeniden denenir |
| Harcama sınırı (Anthropic) | retry-after yok, enforced_spend_limit_reached | Yeniden denemeyi durdurun; erişimin geri gelmesini bekleyin |
| Kota ya da faturalama hatası (OpenAI) | Hata gövdesi | Yeniden denemeyin; gerekli eylemi yapın |

## Hata 2: Retry-After'ı yok saymak ya da her yanıtta var saymak

Anthropic'e göre yanıtta retry-after varsa o kadar saniye beklenip yeniden denenir; belge daha erken denemelerin başarısız olabileceğini yazar ve her 429'un bu başlığı taşımadığını da ekler. OpenAI yanıtın Retry-After içerebileceğini söyler ve değeri asgari süre saymayı önerir: en az o kadar bekleyin ve birçok istemci aynı anda yeniden denemesin diye küçük bir rastgele gecikme ekleyin.

Başlık yoksa ya da geçersizse OpenAI, jitter'lı üstel geri çekilmeye (exponential backoff with jitter) dönmeyi ve hem deneme sayısını hem de toplam yeniden deneme süresini sınırlamayı önerir. Geri çekilme mantığının ayrıntısı ayrı bir konudur; burada yalnızca iki sınırı akılda tutun: deneme sayısı ve toplam süre.

## Hata 3: Yalnızca dakikalık istek sayısına bakmak

Sınır birden fazla ölçüte bağlı olabilir ve hangisine önce ulaşılırsa o devreye girer. Anthropic Messages API'de sınırlar model sınıfı başına dakikadaki istek (RPM), girdi token (ITPM) ve çıktı token (OTPM) olarak ölçülür; hangisi aşılırsa 429 hatası hangi sınırın aşıldığını anlatır. OpenAI'nin ölçütleri RPM, günde istek (RPD), dakikada token (TPM), günde token (TPD), dakikada görsel (IPM) ve bazı akışlı ses modelleri için dakikada ses dakikasıdır. OpenAI'ye göre RPM sınırı 20 ise, 20 istek yalnızca 100 token içerse bile sınırı doldurur. OpenAI'de sınırlar kullanıcı düzeyinde değil, kuruluş ve proje düzeyinde tanımlanır. Token'ların nasıl sayıldığı için [token yazısına](/blog/token-nedir-llm-maliyeti) bakabilirsiniz.

İstek sayınız ve token'ınız sınırın içinde görünse bile 429 gelebilir. OpenAI, istek hızı çok çabuk artarsa rate_limit_error türünde slow_down kodunun dönebileceğini yazar; çözüm Retry-After'a uymak, istek hızını düşürmek ve sonra kademeli artırmaktır. Anthropic de kullanımda ani bir artışın 429 hatalarına yol açabileceğini söyler.

## Hata 4: Yeniden deneme döngülerini üst üste kurmak

Uygulamanız yeniden deneme yapıyorsa ve kullandığınız SDK de yapıyorsa istekler çoğalabilir. OpenAI belgesine göre resmî SDK'ların her biri uygun 429 ve 503 yanıtlarını ayarlarına bağlı olarak otomatik dener; Retry-After'ın, özellikle uzun gecikmelerin işlenişi SDK sürümüne ve yapılandırmaya göre değişir. Uygulamada ayrıca yeniden deneme yönetiyorsanız SDK denemelerini kapatın ya da hesaba katın ki iç içe döngüler istekleri çarpmasın.

## n8n'de bu hatalar nasıl önlenir?

n8n belgesine göre bir düğüm API hız sınırına çarpınca hata verir; servisten 429 alınırsa hata iletisi "The service is receiving too many requests from you" olur. Sınırı öğrenmek için ilgili servisin API belgesine bakılır ([n8n, Handle rate limits](https://docs.n8n.io/integrations/builtin/rate-limits/)). İki yol vardır.

1. Retry On Fail ayarı: n8n belgesine göre en çok beş deneme ve denemeler arası en çok 5 saniye bekleme sağlar. Bu yüzden yalnız kısa beklemeler için uygundur.
2. Daha uzun beklemeler için gruplama (batching) ya da Loop Over Items ile Wait düğümü birlikte kullanılır. HTTP Request düğümündeki Batching seçeneğinde Items per Batch, duraklamadan önce kaç istek gönderileceğini; Batch Interval ise gruplar arası gecikmeyi milisaniye olarak belirler. Her girdi öğesi ayrı bir HTTP isteği üretir.

HTTP Request düğümü API'nin Retry-After başlığına otomatik uymaz. Başlıktaki süreyi dikkate almak için bekleme düzenini sizin kurmanız gerekir. Hata olduğunda size nasıl haber verileceği için [n8n hata yönetimi ve bildirim](/blog/n8n-hata-yonetimi-bildirim) yazısına bakın. Bu düzeni bir ajansa yaptırıyorsanız hata sorularının nasıl sorulacağı [yapay zekâ otomasyon ajansı yazısında](/blog/yapay-zeka-otomasyon-ajansi-ne-yapar) anlatılıyor.

Bu bölüm yalnızca bu üç sağlayıcının belgelerini kapsar. Google Sheets, CRM ya da ödeme sağlayıcıları gibi üçüncü taraf API'lerin sınırlarını bu yazıda incelemedik; ilgili servisin belgesine bakın.

## 429 aldığınızda kontrol sırası

1. Hata gövdesine ve error kodlarına bakın: bu geçici bir sınır mı, harcama ya da kota sorunu mu?
2. Geçiciyse yanıttaki retry-after süresini bekleyin; yoksa jitter'lı geri çekilmeye geçin ve deneme sayısını ile toplam süreyi sınırlayın.
3. Hangi ölçütün aşıldığına bakın: istek sayısı mı, token mı? Sonra istek hızını düşürüp kademeli artırın.
4. SDK'nın ve kendi kodunuzun aynı hatayı iki kez yeniden denemediğinden emin olun.

## Sıkça Sorulan Sorular

### 429 yanıtları önbelleğe alınır mı?

Hayır. RFC 6585'e göre 429 durum kodlu yanıtlar bir önbellekte saklanmamalıdır (MUST NOT).

### Sınır kullanıcı başına mı uygulanır?

RFC 6585 bunu sunucuya bırakır; kullanıcı kimlik bilgilerine ya da çerez oturumuna göre tanımlanabilir. OpenAI'de sınırlar kullanıcı değil, kuruluş ve proje düzeyindedir.

### Kalan hakkımı yanıttan görebilir miyim?

Anthropic yanıt başlıklarında sınırı, kalan kullanımı ve yenilenme zamanını (RFC 3339 biçiminde) bildirir; örnekler anthropic-ratelimit-requests-limit, -remaining ve -reset başlıklarıdır, token için ayrıca benzerleri vardır. Başlık adları sağlayıcıdan sağlayıcıya farklıdır.

### Dakikada 60 istek sınırı saniyede bir istek anlamına gelebilir mi?

Anthropic belgesine göre evet. Sınırlama token bucket algoritmasıyla yapılır: kapasite sabit aralıklarla sıfırlanmak yerine azami sınıra kadar sürekli yenilenir. Dakikada 60 istek saniyede 1 istek olarak uygulanabilir ve kısa patlamalar sınırı aşıp hataya yol açabilir.

### Retry-After başka durum kodlarıyla da gelir mi?

RFC 9110'a göre 503 (Service Unavailable) ile gönderildiğinde hizmetin ne kadar süre kullanılamaz olacağını, 3xx yönlendirmesiyle gönderildiğinde yönlendirilmiş isteği yapmadan önce beklenmesi istenen asgari süreyi gösterir.

## Kaynaklar

- IETF, [RFC 6585, Additional HTTP Status Codes](https://www.rfc-editor.org/rfc/rfc6585.txt) (erişim: 1 Aralık 2026)
- IETF, [RFC 9110, HTTP Semantics](https://www.rfc-editor.org/rfc/rfc9110.txt) (erişim: 1 Aralık 2026)
- Claude Platform Docs, [Rate limits](https://platform.claude.com/docs/en/api/rate-limits) (erişim: 1 Aralık 2026)
- OpenAI API Docs, [Rate limits](https://platform.openai.com/docs/guides/rate-limits) (erişim: 1 Aralık 2026)
- n8n Docs, [Handle rate limits](https://docs.n8n.io/integrations/builtin/rate-limits/) (erişim: 1 Aralık 2026)
