---
title: "n8n'de Hata Yönetimi: Başarısız Akışı Bildirimle Yakalamak"
seoTitle: "n8n Hata Yönetimi: Başarısız Akış Bildirimi"
slug: "n8n-hata-yonetimi-bildirim"
category: "otomasyon"
description: "n8n'de bir iş akışı sessizce başarısız olursa nasıl öğrenirsiniz? Error Trigger ile hata iş akışı kurma, kasıtlı hatayla sınama ve yakalanamayan durumlar."
keywords: ["n8n hata yönetimi", "n8n error workflow", "n8n error trigger", "n8n stop and error", "n8n hata bildirimi"]
publishedAt: "2026-12-01"
updatedAt: "2026-12-01"
author: "Arda Kaya"
relatedServices: ["otomasyon"]
---

# n8n'de Hata Yönetimi: Başarısız Akışı Bildirimle Yakalamak

n8n'de başarısız bir çalıştırmadan haberdar olmanın yolu, Error Trigger düğümüyle başlayan ayrı bir iş akışı kurup izlemek istediğiniz iş akışının ayarlarında bunu "hata iş akışı" olarak seçmektir. n8n belgesi bunu şöyle özetler: hata iş akışıyla, bir iş akışı çalıştırması başarısız olduğunda n8n'in nasıl yanıt vereceğini siz belirlersiniz ([n8n Docs, Error handling](https://docs.n8n.io/flow-logic/error-handling/), erişim: 1 Aralık 2026).

## Başlamadan önce neler gerekir?

Elinizde şunlar olmalı: izlemek istediğiniz, tetikleyiciyle kendiliğinden çalışan en az bir iş akışı, n8n'den e-posta çıkarabilecek bir SMTP sunucusunun bilgileri ve n8n arayüzünde iş akışı oluşturma yetkisi. n8n'in Send Email düğümü SMTP e-posta sunucusu kullanarak e-posta gönderir ([n8n Docs, Send Email](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.sendemail/)). Kurulumun n8n Cloud'da mı yoksa kendi sunucunuzda mı çalıştığı bu kurulumu değiştirmez; iki seçeneğin farkı için [n8n'i kendi sunucunuzda mı bulutta mı çalıştırmalı yazısına](/blog/n8n-kendi-sunucunda-mi-bulutta-mi) bakabilirsiniz.

Terimler sürüme göre değişir: n8n belgesinin güncel hâli bir iş akışını üretime almak için "publish" (yayımlama) der. Menü adları ve ayar yerleri sürüme göre farklı olabilir. Bu yazıdaki adlar erişim tarihindeki belgelere göredir, kendi arayüzünüzdeki karşılığına bakın.

## Adım 1: Hata iş akışını oluşturun

Yeni bir iş akışı açın ve ilk düğüm olarak Error Trigger'ı ekleyin; n8n belgesi iş akışına örnek olarak "Error Handler" adını önerir. Hata iş akışı mutlaka Error Trigger ile başlamalıdır ([n8n Docs, Error Trigger](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.errortrigger/)). İş akışını kaydedin.

Error Trigger, otomatik bir çalıştırma başarısız olduğunda ilgili iş akışının ayarlarında seçili hata iş akışını başlatır ve ona başarısızlığın ayrıntılarını iletir. Aynı hata iş akışını birden çok iş akışı için kullanabilirsiniz.

## Adım 2: Bildirim düğümünü ekleyin

Error Trigger'dan sonra bir Send Email düğümü ekleyin ve SMTP bilgilerinizi girin. n8n belgesi hata iş akışında e-posta ya da Slack uyarısı göndermeyi örnek olarak verir.

Mesajın içeriği için Error Trigger'ın aldığı varsayılan veri işe yarar. Belgeye göre bu veri başarısız çalıştırmanın kimliğini ve adresini, son çalışan düğümü, hata mesajını ve iş akışının adını içerir. Bir e-postanın ilk okunuşta "hangi iş akışı, hangi adımda, hangi mesajla düştü" sorularını yanıtlaması için konuya iş akışı adını, gövdeye son çalışan düğümü ve hata mesajını koymak yeterlidir. Bildirim metnini kendi ekibinizin okuyacağı biçimde yazın.

Çalıştırma kimliği ve adresi bir şartla gelir: çalıştırmanın veritabanına kaydedilmiş olması gerekir. Workflow Settings'te başarısız üretim çalıştırmalarının kaydedilip kaydedilmeyeceğini belirleyen bir seçenek bulunur ([n8n Docs, Workflow settings](https://docs.n8n.io/workflows/settings/)). Bildiriminize çalıştırma bağlantısı koymak istiyorsanız bu seçeneğin açık olduğundan emin olun; varsayılan değerini doğrulamadık, kendi ayarınıza bakın.

## Adım 3: Hata iş akışını yayımlayın

Error Trigger kullanan iş akışının yayımlanmış olması gerekir; n8n belgesi bunu açıkça yazar. Taslak hâlde bıraktığınız bir hata iş akışı, bağlandığı iş akışları başarısız olduğunda çalışmaz.

## Adım 4: İzlenecek iş akışlarına bağlayın

İzlemek istediğiniz iş akışını açın, Options bölümünden Settings'e girin ve Error workflow alanında az önce oluşturduğunuz iş akışını seçin, sonra kaydedin (Error Trigger belgesindeki sırayla). Workflow Settings'te bu alan "Error Workflow (to notify when this one errors)" adını taşır ve mevcut iş akışı başarısız olursa tetiklenecek iş akışını seçtirir ([n8n Docs, Workflow settings](https://docs.n8n.io/workflows/settings/)). Bu bağlantıyı her iş akışı için ayrı ayrı yapmanız gerekir.

## Adım 5: Kasıtlı bir hatayla sınayın

Hata iş akışını sınamanın tuzağı şudur: n8n belgesine göre hata iş akışlarını iş akışını elle çalıştırarak sınayamazsınız, çünkü Error Trigger yalnızca otomatik bir iş akışı hata verdiğinde çalışır. Editörde Execute Workflow'a basmak bu yüzden size bildirim getirmez. Manuel çalıştırmalar editörden yapılır, production çalıştırmalar ise bir iş akışı sürümü yayımlanınca otomatik çalışır ([n8n Docs, Executions](https://docs.n8n.io/workflows/executions/)).

Güvenli bir sınama için küçük bir deneme iş akışı kurun:

1. Tetikleyici olarak Schedule Trigger ekleyin. Belge, Schedule Trigger kullanan iş akışının kaydedilip yayımlanması gerektiğini söyler ([n8n Docs, Schedule Trigger](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.scheduletrigger/)). Saat dilimini de ayarlayın; iş akışı ya da örnek saat dilimi yapılandırılmazsa n8n varsayılan olarak EDT (New York) saat dilimini kullanır, bu da denemenin beklediğiniz saatte çalışmamasına yol açabilir.
2. Ardına Stop And Error düğümünü koyun. Bu düğüm özel hata mesajı göstermek, belirli koşullarda çalıştırmayı başarısız kılmak ve hata iş akışlarına özel hata bilgisi göndermek için vardır; Error Message ve Error Object adlı iki işlemi bulunur ([n8n Docs, Stop And Error](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.stopanderror/)). Error Message işlemine tanıyabileceğiniz bir metin yazın.
3. Deneme iş akışının ayarlarında Error workflow olarak Adım 1'deki iş akışını seçin ve deneme iş akışını yayımlayın.
4. Zamanlayıcının çalışmasını bekleyin ve e-postanın gelmesini kontrol edin.
5. Sınama bitince deneme iş akışını kapatın ya da silin; aksi hâlde her zamanlayıcı turunda yeni bir hata bildirimi alırsınız.

## Çalıştığını nasıl doğrularsınız?

Hata e-postası geldiyse ve metninde Adım 5'te yazdığınız hata mesajı görünüyorsa zincir uçtan uca çalışıyor demektir. Ayrıca n8n belgesi hataları incelemek için iki yol önerir: Executions listesine bakmak (tek bir iş akışınınkine ya da erişebildiğiniz tüm iş akışlarınınkine) ve Log streaming'i etkinleştirmek. Deneme çalıştırmasının orada başarısız olarak görünmesini beklersiniz.

## Hata iş akışı hangi durumlarda sessiz kalır?

Hata iş akışı yalnız n8n'in "başarısız" saydığı çalıştırmalarda devreye girer. Belge, hata iş akışlarının genellikle düğüm ayarlarındaki hatalar ya da iş akışının belleğinin tükenmesi gibi nedenlerle başarısız olan çalıştırmalarda çalıştığını yazar. Sessiz kalan durumların bir kısmı bu tanımın dışında kalır.

### Hataya rağmen devam eden düğümler

Düğüm ayarlarındaki On Error seçeneğinin üç değeri vardır. Stop Workflow, hata olduğunda tüm iş akışını durdurur. Continue, hataya rağmen son geçerli veriyle sonraki düğüme geçer. Continue (using error output) ise hata bilgisini sonraki düğüme aktarıp orada işlenmesine izin verir ([n8n Docs, Nodes](https://docs.n8n.io/workflows/components/nodes/)). Belge Continue'nun hata iş akışını tetikleyip tetiklemediğini yazmıyor; "hataya rağmen devam" ifadesinden çıkardığımız sonuç, çalıştırmanın başarısız sayılmayabileceği ve bildirim gelmeyebileceğidir. Bu seçeneği kullandığınız düğümlerde sınamadan güvenmeyin. Retry On Fail ise başarısız çalıştırmada düğümü başarılı olana ya da deneme sayısı dolana kadar yeniden çalıştırır; n8n belgesi en çok beş deneme yazar ([n8n Docs, Handle rate limits](https://docs.n8n.io/integrations/builtin/rate-limits/)).

### 4xx ve 5xx dönen HTTP istekleri

HTTP Request düğümü varsayılan olarak yalnız 2xx yanıt kodunu başarı sayar. Never Error seçeneğini açarsanız dönen koddan bağımsız olarak başarı döner ([n8n Docs, HTTP Request](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.httprequest/)). Bir servis hata kodu döndürürken akışınız yeşil görünüyorsa önce bu seçeneğe bakın.

### Yayımlanmamış zamanlanmış akış

Belge, Schedule Trigger kullanan iş akışının kaydedilip yayımlanması gerektiğini söyler ([n8n Docs, Schedule Trigger](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.scheduletrigger/)). Yayımlanmamış bir akıştan zamanlanmış çalıştırma beklenmez; çalıştırma hiç başlamadığı için ortada başarısızlık da bildirim de olmaz, bu çıkarım bizimdir. Zamanlanmış akışlarınızın hâlâ yayımlı olduğunu ve saat diliminin doğru olduğunu zaman zaman kontrol edin.

### Hatasız ama işe yaramayan sonuçlar

Bir adım hata vermeden, ama işinize yaramayan bir sonuçla (örneğin hiç kayıt döndürmeyen bir sorguyla) tamamlanırsa çalıştırma n8n açısından hata olmayabilir. Belge, Stop And Error düğümünü seçtiğiniz koşullarda çalıştırmayı bilerek başarısız kılıp hata iş akışını tetiklemek için kullanmanızı önerir. Hangi sonuçların sizin işiniz için hata olduğunu siz tanımlarsınız; "boş liste" bu tanıma bir örnektir.

## Bu kurulumun sınırları

Hata iş akışının işi bildirim göndermektir. Bildirim gelen bir çalıştırmada hangi kayıtların işlendiğini ve hangilerinin işlenmediğini ayrıca kontrol etmeniz gerekir.

## Bir sonraki iyileştirme

Hata e-postasının kimde birikeceğini, kimin bakacağını ve hangi hataların acil sayılacağını bir sayfaya yazın. Telegram gibi bir mesajlaşma kanalına bildirim göndermek istiyorsanız [Telegram botlarıyla işletme otomasyonu yazısındaki](/blog/telegram-bot-ile-isletme-otomasyonu) akışlar kanal tarafını anlatıyor. Otomasyonu dışarıdan bir ekip yürütüyorsa hata bildiriminin kime ve hangi kanaldan gideceğini kurulumdan önce sormak için [otomasyon ajansı yazısına](/blog/yapay-zeka-otomasyon-ajansi-ne-yapar) ve otomasyonun ne olduğunu hatırlamak için [yapay zekâ otomasyonu yazısına](/blog/yapay-zeka-otomasyonu-nedir) bakabilirsiniz.

## Sıkça Sorulan Sorular

### Tetikleyici düğümde hata olursa hata iş akışına ne gelir?

n8n belgesine göre hata ana iş akışının tetikleyici düğümünden geliyorsa, sonraki bir aşamadan değil, hata iş akışına giden veri farklıdır: execution içinde daha az, trigger içinde daha fazla bilgi bulunur. Belge ayrıca execution.id ve execution.url alanlarının çalıştırmanın veritabanına kaydedilmesini gerektirdiğini ve ana iş akışının tetikleyici düğümünde hata varsa bulunmadığını yazar; çünkü bu durumda iş akışı hiç çalışmamıştır.

### Log streaming nedir, her planda var mı?

Log streaming, n8n olaylarını kendi günlük ve izleme araçlarınıza göndermenizi sağlar. Belgeye göre hem n8n Cloud'da hem kendi sunucuda Enterprise planda sunulur ([n8n Docs, Log streaming](https://docs.n8n.io/log-streaming/)). Plan kapsamı değişebileceği için kendi planınızı n8n'in güncel belgesinden doğrulayın.

### Bildirimi e-posta yerine Slack'e gönderebilir miyim?

n8n belgesi hata iş akışında e-posta ya da Slack uyarısı göndermeyi örnek olarak verir. Slack düğümünün kimlik doğrulama gereksinimleri ayrı bir belge sayfasında anlatılır ve bu yazı o sayfaya dayanmıyor; Slack'i seçecekseniz o sayfayı ayrıca okuyun.

### Error Trigger kullanan iş akışı kendisini mi izler?

Belgeye göre Error Trigger düğümü içeren bir iş akışı, varsayılan olarak kendisini hata iş akışı olarak kullanır. Başka iş akışlarını izlemesini istiyorsanız o iş akışlarının ayarında seçmeniz, yani Adım 4'ü uygulamanız gerekir.

## Kaynaklar

Erişim tarihi: 1 Aralık 2026. n8n belgeleri sık güncellenir; arayüz adları ve plan kapsamı için güncel sayfalara bakın.

- [n8n Docs, Error handling](https://docs.n8n.io/flow-logic/error-handling/)
- [n8n Docs, Error Trigger](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.errortrigger/)
- [n8n Docs, Workflow settings](https://docs.n8n.io/workflows/settings/)
- [n8n Docs, Stop And Error](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.stopanderror/)
- [n8n Docs, Nodes](https://docs.n8n.io/workflows/components/nodes/)
- [n8n Docs, HTTP Request](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.httprequest/)
- [n8n Docs, Executions](https://docs.n8n.io/workflows/executions/)
- [n8n Docs, Send Email](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.sendemail/)
- [n8n Docs, Log streaming](https://docs.n8n.io/log-streaming/)
- [n8n Docs, Handle rate limits](https://docs.n8n.io/integrations/builtin/rate-limits/)
- [n8n Docs, Schedule Trigger](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.scheduletrigger/)
