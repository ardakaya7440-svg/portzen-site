---
title: "E-posta Geri Sekmesi (Bounce) Nedir? Kalıcı ve Geçici Hata"
seoTitle: "E-posta Bounce Nedir? Kalıcı ve Geçici Hata Kodları"
slug: "eposta-geri-sekmesi-bounce"
category: "altyapi"
description: "E-posta bounce (geri sekme), iletinin teslim edilemedi bildirimiyle dönmesidir. Kalıcı ve geçici hata farkı, 5.1.1 ve 4.2.2 gibi kodlar RFC 5321 ve 3463'e göre."
keywords: ["e-posta bounce nedir", "e-posta geri sekmesi", "kalıcı ve geçici hata", "smtp hata kodları", "5.1.1 hata kodu"]
publishedAt: "2026-12-01"
updatedAt: "2026-12-01"
author: "Arda Kaya"
relatedServices: ["hosting-cozumleri"]
---

# E-posta Geri Sekmesi (Bounce) Nedir? Kalıcı ve Geçici Hata

Hata mesajınızda 5.1.1 ya da 4.2.2 gibi noktalarla ayrılmış üç sayı görüyorsanız, bunlar RFC 3463'ün durum kodlarıdır. İlk sayı hatanın kalıcı mı geçici mi olduğunu söyler, ikincisi sorunun hangi alandan geldiğini, üçüncüsü kesin koşulu. Bounce (geri sekme) ise gönderilen e-postanın alıcıya teslim edilemeyip teslim edilemedi bildirimiyle gönderene geri dönmesinin adıdır.

Kod anlamları IETF'nin iki belgesine dayanır: SMTP'yi tanımlayan [RFC 5321](https://www.rfc-editor.org/rfc/rfc5321.txt) ve durum kodlarını tanımlayan [RFC 3463](https://www.rfc-editor.org/rfc/rfc3463.txt). İletinin spam klasörüne düşmesi ayrı bir sorundur ve [e-postalar neden spama düşüyor yazısında](/blog/eposta-neden-spama-dusuyor) ele alınıyor.

## Bir ileti ne zaman geri döner?

RFC 5321 Bölüm 6.2'ye göre teslim edilemeyen ve SMTP işlemi sırasında reddedilemeyen iletiler "bounce" edilir, yani teslim edilemedi bildirimiyle geri döndürülür. Bölüm 6.1'e göre alıcı sunucu DATA komutuna "250 OK" ile yanıt verip postayı kabul ettiğinde, iletiyi teslim etme ya da aktarma sorumluluğunu üstlenir. Sunucu iletiyi önemsiz nedenlerle kaybetmemelidir. Kabulden sonra bir teslim hatası olursa bildirim iletisini oluşturup göndermelidir.

Kabulden sonra teslim hatası görmek bu yüzden şaşırtıcı değildir. RFC 5321 bazı hataları kaçınılmaz sayar: alıcı sunucu RCPT komutlarındaki tüm adresleri "yumuşak" bir alan adı sistemi hatası nedeniyle doğrulayamamış olabilir, hedef bir posta listesi olabilir ya da sunucu bir aktarıcıdır ve iletiyi teslim eden sisteme o anda ulaşamıyordur.

## Adım 1: İlk rakama bakın, kalıcı mı geçici mi?

RFC 5321'e göre yanıt kodunun ilk basamağı yanıtın iyi, kötü ya da eksik olduğunu belirtir. İlk basamak için dört değer vardır.

| İlk basamak | RFC'deki adı | Anlamı |
|---|---|---|
| 2yz | Positive Completion | Olumlu tamamlanma |
| 3yz | Positive Intermediate | Olumlu ara yanıt |
| 4yz | Transient Negative Completion | Geçici olumsuz: komut kabul edilmedi, ancak hata koşulu geçicidir ve eylem yeniden istenebilir |
| 5yz | Permanent Negative Completion | Kalıcı olumsuz: komut kabul edilmedi ve gönderen aynı isteği (aynı sırada) tekrarlamamalıdır |

RFC, 4yz ile 5yz ayrımı için pratik bir ölçüt de verir: komut biçimi ya da gönderici ve alıcı özellikleri hiç değişmeden tekrarlandığında başarılı olabilen yanıtlar 4yz'dir. Belge "geçici" kavramına anlam vermenin zor olduğunu da yazar, çünkü iki sistemin yoruma anlaşması gerekir; her yanıtın süre değeri farklı olabilir.

Günlük dilde 5yz'ye "sert" (hard), 4yz'ye "yumuşak" (soft) bounce denir. Bu terimler RFC 5321 ve RFC 3463'te geçmez; belgeler 4yz ile 5yz'yi kullanır. "Sert" ve "yumuşak" sözcüklerini yaklaşık karşılık olarak okuyun.

"Kalıcı" sözcüğü düzeltilemez demek değildir. RFC 5321, bazı "kalıcı" hata koşullarının da düzeltilebileceğini söyler; örneğin yazım hatası düzeltilince ya da hesap durumu değişince insan kullanıcı komut dizisini yeniden başlatmak isteyebilir.

## Adım 2: Üç parçalı durum kodunu okuyun

RFC 3463'e göre durum kodu, "." ile ayrılmış üç sayısal alandan oluşur: sınıf, konu, ayrıntı. Belgedeki örnek 2.1.23'tür. Alt kodlar başında sıfır olmadan yazılır. İlk alt kod teslim denemesinin başarılı olup olmadığını gösterir. İkincisi teslim anormalliğinin olası kaynağını, üçüncüsü kesin hata koşulunu gösterir.

Sınıf alanı için üç değer önemlidir.

- 2.X.X başarıdır.
- 4.X.X "persistent transient failure", yani kalıcı geçici hatadır: gönderilen ileti geçerlidir ama geçici bir koşulun sürmesi gönderim denemelerinin terk edilmesine ya da gecikmesine yol açmıştır. RFC'ye göre ileride gönderim başarılı olabilir.
- 5.X.X kalıcı hatadır: RFC, bunun iletinin mevcut biçimiyle yeniden gönderilmesiyle çözülmesinin olası olmadığını yazar. Başarılı teslim için iletide ya da hedefte bir değişiklik gerekir.

Konu alanı, sorunun hangi alandan geldiğini gösterir.

| Konu alt kodu | Anlamı |
|---|---|
| X.0 | Diğer ya da tanımsız durum |
| X.1 | Adresleme durumu; hatalar genellikle gönderen tarafından düzeltilip yeniden denenebilir |
| X.2 | Posta kutusu durumu; alıcının denetiminde varsayılır |
| X.3 | Posta sistemi durumu; hedef sistem yöneticisinin denetiminde varsayılır |
| X.4 | Ağ ve yönlendirme durumu |
| X.5 | Posta teslim protokolü durumu |
| X.6 | İleti içeriği veya ortam durumu |
| X.7 | Güvenlik veya politika durumu |

## Adım 3: Ayrıntı koduna bakın

Aşağıdaki kodlar RFC 3463'ün tanımlarıdır. Belge çözüm reçetesi vermez; kodun neyi anlattığını söyler.

| Kod | RFC'nin açıklaması | Kalıcı mı geçici mi | Çıkarılabilecek sonuç |
|---|---|---|---|
| X.1.1 | Hedef posta kutusu adresi hatalı; kutu mevcut değil ("@"in solundaki kısım geçersiz) | Yalnız kalıcı hata için kullanışlı | Adresin "@" işaretinin solundaki kısmı kontrol etmek gerekir |
| X.1.2 | Hedef sistem adresi hatalı; hedef sistem yok ya da posta kabul edemez ("@"in sağındaki kısım) | Yalnız kalıcı hata için kullanışlı | Alan adı kısmını kontrol etmek gerekir |
| X.1.3 | Adresin söz dizimi geçersiz | Yalnız kalıcı hata için kullanışlı | Adres biçimini düzeltmek gerekir |
| X.2.1 | Posta kutusu var ama ileti kabul etmiyor | Kutu hiç yeniden etkinleşmeyecekse kalıcı, geçici devre dışıysa geçici | Hangisi olduğunu kod tek başına söylemez |
| X.2.2 | Posta kutusu dolu; kullanıcı kotayı ya da fiziksel kapasiteyi aşmış | Kalıcı geçici hata olarak kullanılmalı | Alıcı ileti silerek yer açabilir |
| X.3.4 | İleti, sistemin ileti başına boyut sınırından büyük | Yalnız kalıcı hata için kullanışlı | İleti olduğu gibi yeniden gönderilirse sonucun değişmesi olası değildir |
| X.4.4 | Posta sistemi sonraki atlamayı belirleyememiş; dizin sunucusunda yönlendirme bilgisi yok | Hem kalıcı hem kalıcı geçici hata için kullanışlı | Bir alan adı için yalnız SOA kaydı döndüren DNS sorgusu RFC'deki örnektir |
| X.7.1 | Teslim yetkilendirilmemiş, ileti reddedilmiş; gönderen hedefe göndermeye yetkili değil | Yalnız kalıcı hata için kullanışlı | Ana bilgisayar ya da alıcı başına filtreleme sonucu olabilir; belge filtrelemenin yerindeliğini tartışmaz |

X.4.4 satırındaki DNS örneğini okurken DNS kayıtlarının ne işe yaradığını bilmek yardımcı olur; kayıt türleri [domain, hosting ve SSL yazısında](/blog/web-sitesi-altyapisi-domain-hosting-ssl) anlatılıyor.

Bu satırlardan biri kalıcı bir hatayı gösteriyorsa, RFC 3463'ün 5.X.X tanımı geçerlidir: iletiyi aynı biçimiyle yeniden göndermenin sorunu çözmesi olası değildir, ileti ya da hedefte bir değişiklik gerekir. RFC pazarlama listesi önerisi vermez, SMTP istemcisinin davranışını tarif eder.

## Geçici hatada gönderen sunucu ne yapar?

RFC 5321'e göre hemen iletilemeyen posta kuyruğa alınmalı ve gönderen tarafından periyodik olarak yeniden denenmelidir (MUST). Bir hedefe yönelik deneme başarısız olduktan sonra gönderen yeniden denemeyi geciktirmelidir (MUST). Genel olarak yeniden deneme aralığı en az 30 dakika olmalıdır (SHOULD). Denemeler ileti iletilene ya da gönderen vazgeçene dek sürer ve vazgeçme süresi genellikle en az 4-5 gün olmalıdır. Yeniden deneme parametreleri yapılandırılabilir olmalıdır.

Belge deneyimin hataların genelde geçici olduğunu gösterdiğini yazar; hedef sistem ya da bağlantısı çökmüştür. Bu yüzden ilk saatte iki bağlantı denemesi, sonra iki-üç saatte bir deneme önerir. Teslim edilemedi bildirimleri için standart iletilerden daha kısa bir azami deneme sayısı uygun olabilir.

Bu değerler RFC'nin önerileridir ve gerçek sunucular farklı değerler kullanabilir. Kendi posta servisinizin ne kadar bekleyip vazgeçtiğini RFC'den varsaymayın; sağlayıcınızın belgesine bakın. Kuyruğu temizleme ya da iletileri yeniden gönderme komutları kapsam dışındadır, çünkü sunucuya göre değişir. Posta servisini web sunucusundan ayırma kararı [özel hosting yazısında](/blog/isletmeler-icin-ozel-hosting-cozumleri) ele alınıyor.

RFC 5321 olumsuz yanıtların önbelleğe alınması konusunda da uyarır: SMTP istemcileri sunuculardan gelen olumsuz yanıtları önbelleğe alırken çok dikkatli olmalıdır (SHOULD), MAIL komutuna verilen 5yz yanıtlar önbelleğe alınmamalıdır (MUST NOT).

## Bu kodlar neyi anlatmaz?

RFC'ler bounce oranı için bir eşik ya da "listeyi şu orana ulaşınca temizleyin" türünden bir kural vermez. Gmail, Outlook ve Yahoo'nun kendi hata iletileri ve özel kodları da burada ele alınmadı, çünkü yalnız RFC'deki anlamlar kaynak alındı. Teslim edilemedi bildiriminin iç alanları (RFC 3464) ve geri dönüş yolu ayarları da kapsam dışıdır.

Kodun ikinci alanı sorunun alanını (adres, posta kutusu, posta sistemi, ağ, protokol, içerik ya da politika) gösterir; kesin koşula üçüncü alandan bakılır. Gönderen tarafının doğrulama ve itibar durumunun alıcı filtrelerinde oynadığı rol başta bağlantısı verilen spam yazısındadır; burada kodun RFC'deki anlamıyla yetinilir.

Geri dönen bir iletiyle karşılaştığınızda sırayı şöyle izleyin: önce ilk rakam, sonra konu alt kodu, sonra ayrıntı. Kod kalıcı bir adres hatasını gösteriyorsa adresi düzeltmeden aynı iletiyi yeniden göndermenin sonuç vermesi olası değildir.

## Sıkça Sorulan Sorular

### Bounce iletisi kime gider?

Zarfın dönüş yolundaki (reverse-path) adrese gider. RFC 5321'e göre bu bildirim boş ("<>") dönüş yolu ile gönderilmelidir ve alıcısı zarf dönüş yolundaki adres olmalıdır. Dönüş yolu zaten boşsa alıcı SMTP bildirim göndermemelidir.

### E-posta hiç geri dönmeden kaybolabilir mi?

RFC 5321'e göre iletiyi bildirim vermeden sessizce düşürmek uygulamada mümkündür. Belge bunu "son derece tehlikeli" bulur ve yalnız iletinin ciddi biçimde sahte ya da uygunsuz olduğuna çok yüksek güven duyulan durumlarda düşünülmesini söyler. Beklediğiniz bir bounce gelmediyse bu ihtimal ve boş dönüş yolu durumu ayrı ayrı kontrol edilebilir.

### Tanımadığım bir kod görürsem ne anlama gelir?

RFC 5321 gönderenin belirtilmemiş kodları da ele almaya hazır olmasını ve bunu yalnız ilk basamağı yorumlayarak yapmasını ister (MUST). İlk basamak 4 ise geçici, 5 ise kalıcı hata sayılır. RFC 3463 de istemcilerin ayrıntı alt kodunu tanımıyorsa konu alt kodundaki genel hatayı bildirmesini söyler; sınıf alt kodu her koşulda tanınmalıdır.

### 2.1.5 gibi bir kod görürsem hata mı var?

Hayır. X.1.5 "Destination address valid" olarak tanımlanır: belirtilen posta kutusu adresi geçerliydi ve bu kod olumlu teslim raporları için kullanılmalıdır. Başındaki 2 sınıf alt kodu başarıyı gösterir. X.1.4 ise adresin hedef sistemde bir ya da daha fazla alıcıyla eşleştiğini söyler.

## Kaynaklar

- [IETF RFC 5321, Simple Mail Transfer Protocol](https://www.rfc-editor.org/rfc/rfc5321.txt) (erişim: 01.12.2026)
- [IETF RFC 3463, Enhanced Mail System Status Codes](https://www.rfc-editor.org/rfc/rfc3463.txt) (erişim: 01.12.2026)
