---
title: "n8n Webhook Düğümü Nasıl Kullanılır? Akışı Dışarıdan Tetikleme"
seoTitle: "n8n Webhook Düğümü Nasıl Kullanılır? Adım Adım"
slug: "n8n-webhook-dugumu-kullanimi"
category: "otomasyon"
description: "Bir formdan ya da sistemden n8n akışı nasıl tetiklenir? Webhook düğümünü ekleme, test ve üretim adresi, yanıt modu, kimlik doğrulama ve Cloud zaman aşımı."
keywords: ["n8n webhook düğümü", "n8n webhook nasıl kullanılır", "n8n test url üretim url", "n8n respond to webhook", "n8n webhook kimlik doğrulama"]
publishedAt: "2026-12-01"
updatedAt: "2026-12-01"
author: "Arda Kaya"
relatedServices: ["otomasyon"]
---

# n8n Webhook Düğümü Nasıl Kullanılır? Akışı Dışarıdan Tetikleme

Bir formun ya da başka bir sistemin n8n akışını tetiklemesini istiyorsanız akışın ilk düğümü olarak Webhook düğümünü ekler, düğümün verdiği adrese bir HTTP isteği gönderirsiniz. n8n belgesi bu düğümü, veri almak ve gelen veriye göre bir akış çalıştırmak istediğinizde tetikleyici olarak kullanmanızı söyler ([n8n Docs, Webhook node](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.webhook/), erişim: 1 Aralık 2026). Düğüm akışın sonunda üretilen veriyi geri döndürebildiği için belge onu bir API uç noktasına da benzetir. Kendi tetikleyici düğümü olmayan servislerden akış başlatmanın yolu da budur.

## Başlamadan önce neler gerekir?

Akış oluşturma yetkisiyle girebildiğiniz bir n8n kurulumu ve isteği gönderecek bir taraf yeterlidir. Taraf bir form servisi, başka bir sistem ya da terminaldeki curl olabilir.

1. Bir n8n kurulumu. Kurulum n8n Cloud'da da kendi sunucunuzda da olabilir, ama bu yazıdaki bazı değerler yalnız birine aittir ve her seferinde hangisi olduğu belirtilir. İki seçeneğin genel farkı için [n8n'i kendi sunucunuzda mı bulutta mı çalıştırmalı yazısına](/blog/n8n-kendi-sunucunda-mi-bulutta-mi) bakabilirsiniz.
2. İsteği gönderecek taraf. Belirli bir form servisinin ya da ödeme sağlayıcısının webhook ayarı o ürünün kendi belgesindedir.
3. n8n belgesinin güncel hâli bir akışı üretime almak için "publish" (yayımlama) der. Menü adları n8n sürümüne göre değişebilir. Adlar ve 120 saniye, 16 MB, 100 saniye gibi değerler 1 Aralık 2026 tarihli belgelere göredir; kendi sürümünüzün arayüzünde karşılığına bakın.

## Adım 1: Düğümü ekleyin, yol ve yöntemi seçin

Yeni ya da mevcut bir akışa Webhook düğümünü tetikleyici olarak ekleyin. İki ayar sonradan sorun çıkarmaya en yatkın olanlardır.

Path alanı varsayılan olarak rastgele üretilmiş bir yol içerir; belge bunun amacını diğer webhook düğümleriyle çakışmayı önlemek olarak açıklar. Yolu elle belirleyebilir, içine rota parametreleri de koyabilirsiniz.

HTTP yöntemi için düğüm standart yöntemlerden DELETE, GET, HEAD, PATCH, POST ve PUT'u destekler. Varsayılan olarak düğüm tek bir yöntemle yapılan çağrıları kabul eder. Birden fazla yöntemi aynı düğümde karşılamak için düğüm ayarlarında Allow Multiple HTTP Methods seçeneğini açarsınız; bu durumda düğüm varsayılan olarak GET ve POST çağrılarını kabul eder, başka yöntemleri HTTP Methods alanından eklersiniz ve her yöntem için ayrı bir çıkış oluşur ([n8n Docs, Webhook common issues](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.webhook/common-issues/)). Çağıran servisin hangi yöntemle istek attığını o servisin belgesinden öğrenip düğümdeki ayarla eşleştirin.

n8n her yol ve HTTP yöntemi birleşimi için yalnız bir webhook kaydına izin verir. İki akış aynı yolu ve yöntemi isterse belge iki çözüm sayar: çakışan akışı yayından kaldırmak ya da bu akışlardan birinin yolunu veya yöntemini değiştirmek.

## Adım 2: Test adresiyle deneyin

Her Webhook düğümü için n8n iki adres üretir, bir test adresi ve bir üretim adresi. Aralarındaki fark, ilk denemelerde en çok kafa karıştıran konudur.

| | Test adresi | Üretim adresi |
|---|---|---|
| Nasıl başlar | Editörde Listen for test event seçilir, kaynaktan bir test olayı tetiklenir | Akış yayımlanır (publish) |
| Ne kadar dinler | 120 saniye | Akış yayından kaldırılana kadar |
| Gelen veri nerede görünür | Editörde | Editörde görünmez, Executions sekmesinde |

Belgeye göre test adresi gelen veriyi editörde görmenizi sağlar ve hata ayıklamada işe yarar ([n8n Docs, Workflow development](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.webhook/workflow-development/)). Listen for test event'e bastıktan sonra 120 saniyeniz var; süre dolarsa tekrar basmanız gerekir.

Kaynak sisteminiz hazır değilse isteği terminalden gönderebilirsiniz. n8n belgesindeki POST örneği şöyledir; adresi kendi düğümünüzün gösterdiğiyle değiştirin:

```bash
curl --request POST https://ORNEK-N8N-ADRESI/webhook/ORNEK-YOL --data 'key=value'
```

Belgedeki örnek adresi açı parantezli bir yer tutucuyla yazar; açı parantezleri kabukta yönlendirme sayılıp komutu bozacağı için buraya almadık. `ORNEK-N8N-ADRESI` ve `ORNEK-YOL` yer tutucudur, kendi düğümünüzün gösterdiği adresle değiştirin.

İstekte kullandığınız yöntem, düğümdeki HTTP Method ayarıyla aynı olmalıdır. Aksi hâlde istek düğümün kabul ettiği yöntemle eşleşmez.

## Adım 3: Yanıt modunu seçin

Respond ayarı, çağıran tarafa ne döneceğini belirler. Belgeye göre dört seçenek vardır:

| Mod | Çağırana ne döner |
|---|---|
| Immediately | Yanıt kodu ve "Workflow got started" iletisi |
| When Last Node Finishes | Yanıt kodu ve akışta çalışan son düğümün çıktısı |
| Using 'Respond to Webhook' Node | Yanıtı Respond to Webhook düğümü tanımlar |
| Streaming response | Akış sürerken veri gerçek zamanlı olarak geri akıtılır; akışta streaming destekleyen düğüm gerekir (örneğin AI agent düğümü) |

Form gönderen bir sistem yalnızca isteğin alındığını bilmek istiyorsa ilk mod yeterli olabilir. Çağıranın akışın ürettiği sonucu beklemesi gerekiyorsa diğer modlara bakarsınız. Düğümün bazı davranışları düğüm sürümüne bağlıdır, bu yüzden kendi sürümünüzde seçenekler farklı görünebilir.

Yanıtı kendiniz biçimlendirecekseniz Webhook düğümünde Respond ayarını "Using 'Respond to Webhook' node" yapın ve akışa Respond to Webhook düğümünü ekleyin ([n8n Docs, Respond to Webhook](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.respondtowebhook/)). Bu moddaki iki davranışı bilmek, çağıranın gördüğü kodu yorumlamanızı kolaylaştırır: akış Respond to Webhook düğümünü çalıştırmadan biterse standart bir iletiyle 200 durumu döner, düğümden önce akış hata verirse hata iletisiyle 500 durumu döner.

## Adım 4: Yayımlamadan önce korumayı ayarlayın

Webhook adresi, adresi çağırabilen herkese açılan bir kapıdır. Düğümün iki koruma ayarı vardır.

Kimlik doğrulama için belge beş seçenek sunar: Basic auth, Header auth, JWT auth, n8n User Auth (OAuth2) ve None. n8n User Auth seçeneğinde yalnız bu n8n kurulumuna giriş yapmış kullanıcılar çağırabilir (belge); bu yüzden giriş yapmayan bir dış form servisinin bu seçenekle çağıramayacağı bizim çıkarımımızdır. IP(s) Allowlist ise adresi kimin çağırabileceğini sınırlar. Listenin dışındaki IP adreslerinden gelen erişim 403 hatası alır; liste boş bırakılırsa tüm IP adresleri adresi çağırabilir.

İki ayarı birlikte okuyunca bir sonuç çıkıyor: kimlik doğrulama None ve izin listesi boşsa düğüm ne kimlik ister ne de IP kısıtlar, yani adresi öğrenen herkes akışı çalıştırabilir. Bu, belgedeki iki ayardan çıkardığımız bir sonuçtur, belgede tek cümleyle yazmaz. Belge rastgele yolu çakışmayı önlemek için anlatır; korunmak için kimlik doğrulama ve IP izin listesi seçeneklerini sunar. Yukarıdaki iki ayardan en az birini açın; dışarıdan çağrılan bir adreste kimlik doğrulamayı tercih edin, çünkü n8n bir ters vekilin arkasındaysa IP izin listesinin doğru çalışması ayrıca vekil ayarına bağlıdır (aşağıdaki SSS).

İmza doğrulama, kimlik bilgilerinin güvenli saklanması ve webhook adresinin HTTPS üzerinden sunulması ayrı konulardır ve bu yazıda anlatılmaz.

## Adım 5: Yayımlayın ve üretim adresini kullanın

Üretim adresi, akışı yayımladığınızda kaydedilir; belge, üretim webhook'u kullanmadan önce akışın kaydedilmiş ve yayımlanmış olması gerektiğini ayrıca vurgular. Test adresi yalnız 120 saniye dinlediği için çağıran sistemin kalıcı ayarına üretim adresini yazmanız gerekir.

Üretim adresinde gelen veri editörde görünmez. İsteğin ulaşıp ulaşmadığını görmek için akışın Executions sekmesini açar ve ilgili çalıştırmayı seçersiniz ([n8n Docs, Webhook node](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.webhook/)).

Çalıştığını doğrulamak için sırayla şunlara bakın:

1. Çağıran taraf, seçtiğiniz yanıt moduna uygun bir yanıt alıyor mu? Immediately modunda yanıt kodu ve "Workflow got started" iletisi beklenir.
2. Executions listesinde isteğe karşılık gelen bir çalıştırma görünüyor mu?
3. Çalıştırmayı açtığınızda gelen veri, çağıranın gönderdiğiyle aynı mı?

## Sık takılınan yerler

Webhook düğümünde Only Run If seçeneği, bir ifade doğruysa akışı çalıştırır. Eşleşmeyen istekler bir çalıştırma oluşturulmadan 200 yanıtı alır. Bu yüzden çağıran taraf başarılı yanıt görürken Executions listesi boş kalabilir; böyle bir tablo gördüğünüzde önce bu ifadeye bakın. İfade değerlendirilemezse n8n bir uyarı kaydeder ve isteği engellemeden geçirir, bu da Only Run If'in bir güvenlik denetimi gibi kullanılmaması gerektiği anlamına gelir.

Bir webhook'la başlayan akış bir gün başarısız olursa bunu sessizce kaçırmak istemezsiniz. Başarısız çalıştırmadan haberdar olmak için hata iş akışı kurulumu [n8n hata yönetimi ve bildirim yazısında](/blog/n8n-hata-yonetimi-bildirim) ayrıca anlatılıyor.

## Sınırlar: yük boyutu ve Cloud zaman aşımı

Webhook gövdesi için azami yük boyutu 16 MB'tır. Kendi sunucusunda n8n çalıştıranlar bu değeri N8N_PAYLOAD_SIZE_MAX ortam değişkeniyle değiştirebilir. Üretim sunucusunda ortam değişkeni değiştirmeden önce mevcut ayarı not edin ve değişikliği planlı bir zamanda yapın.

Bu sayfalarda yanıt süresiyle ilgili sınır yalnız n8n Cloud için belgelenmiştir. Cloud, kötü amaçlı trafiğe karşı Cloudflare kullanır ve webhook'unuz 100 saniye içinde yanıt vermezse gelen istek 524 durum koduyla başarısız olur. Belge uzun süren işler için iki ayrı webhook önerir: biri uzun süren süreci başlatıp hemen yanıt verir, ikincisi aralıklarla çağrılıp sürecin durumunu sorgular ve süreç bitince sonucu döndürür. Kendi sunucunuzda çalışan n8n için aynı değerin geçerli olduğu belgelenmemiştir; kendi sunucuya ait bir zaman aşımı değeri kaynaklarda yer almıyor.

## Yayından sonra neye bakılır?

Webhook'u yayımladıktan sonraki ilk gün, gerçek istekleri Executions listesinden izleyin. Çalıştırma sayısını kaynak sistemin gönderdiği istek sayısıyla karşılaştırmak, Only Run If gibi filtrelerin ya da yöntem uyuşmazlığının istekleri düşürüp düşürmediğini gösterir. Ardından hata iş akışını bağlayın ve kimlik doğrulama ayarınızı bir kez daha gözden geçirin. n8n'in bir ters vekilin arkasında çalıştığı kurulumlar için [Nginx ters vekil yazısı](/blog/nginx-reverse-proxy-nedir) bu katmanın ne yaptığını anlatır.

## Sıkça Sorulan Sorular

### Webhook düğümünü başka bir n8n akışından tetikleyebilir miyim?

Evet. n8n belgesi, bir akıştan Webhook düğümünü çağırmak için HTTP Request düğümünün kullanılabileceğini söyler. Yöntem olarak Webhook düğümündeki HTTP Method ayarında seçtiğinizi kullanın.

### Respond to Webhook düğümü birden çok kez çalışırsa ne olur?

Düğüm yalnız ilk gelen veri öğesiyle bir kez çalışır. Aynı akışta ilkinden sonra ikinci bir Respond to Webhook düğümü çalışırsa akış bunu yok sayar; çağırana ilk düğümün yanıtı gider.

### Bağlantı önizleyiciler ya da web tarayıcıları gibi botlar akışı tetikler mi?

Düğümdeki Ignore Bots seçeneği, bağlantı önizleyiciler ve web tarayıcıları gibi botlardan gelen istekleri yok sayar. Bir bağlantı sohbet uygulamasında paylaşılıyorsa ve önizleme isteği akışınızı gereksiz yere çalıştırıyorsa bu seçeneği açmak mantıklıdır.

### IP izin listesine eklediğim adresten bağlanamıyorum, ne kontrol etmeliyim?

n8n belgesi önce n8n'in bir ters vekilin (reverse proxy) arkasında çalışıp çalışmadığına bakmanızı söyler. Arkasında çalışıyorsa N8N_PROXY_HOPS ortam değişkeni, n8n'in arkasında bulunduğu ters vekil sayısına ayarlanır. Ayarı yaptıktan sonra izin listesinde olmayan bir dış adresten de bir istek gönderin; belgeye göre bu istek 403 hatası almalıdır. Ortam değişkeni ve ters vekil ayarlarına dokunmak üretim trafiğini etkileyebilir; değiştirmeden önce mevcut yapılandırmayı yedekleyin.

## Kaynaklar

- n8n Docs, Webhook node: https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.webhook/ (erişim: 1 Aralık 2026)
- n8n Docs, Webhook node, Workflow development: https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.webhook/workflow-development/ (erişim: 1 Aralık 2026)
- n8n Docs, Webhook node, Common issues: https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.webhook/common-issues/ (erişim: 1 Aralık 2026)
- n8n Docs, Respond to Webhook node: https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.respondtowebhook/ (erişim: 1 Aralık 2026)
