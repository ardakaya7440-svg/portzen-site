---
title: "Let's Encrypt Sertifikasını Otomatik Yenileme: Certbot Zamanlayıcısı, Kancalar ve Deneme Çalıştırması"
seoTitle: "Let's Encrypt Otomatik Yenileme Kurulumu"
slug: "lets-encrypt-otomatik-yenileme"
category: "altyapi"
description: "Let's Encrypt sertifikası ne zaman yenilenmeli, Certbot'un otomatik yenilemesi nasıl kontrol edilir, kancalar ve --dry-run nasıl kullanılır; adım adım."
keywords: ["let's encrypt otomatik yenileme", "certbot renew", "ssl sertifikası otomatik yenileme", "certbot dry-run", "certbot deploy hook"]
publishedAt: "2026-12-08"
updatedAt: "2026-12-08"
author: "Arda Kaya"
relatedServices: ["sunucu-bakim-guvenlik", "vps-vds-yonetimi"]
---

# Let's Encrypt Sertifikasını Otomatik Yenileme: Certbot Zamanlayıcısı, Kancalar ve Deneme Çalıştırması

Let's Encrypt sertifikasını otomatik yenilemek, sertifikanın süresi dolmadan yenisinin elle müdahale gerekmeden alınmasını sağlayan zamanlanmış bir görev kurmak demektir. Let's Encrypt'in [SSS sayfasına](https://letsencrypt.org/docs/faq/) göre varsayılan sertifikalar 90 gün geçerlidir ve bu süre değiştirilemez; kuruluş 90 günlük sertifikaları 60 günde bir yenilemeyi önerir. Yani her sertifika yılda birkaç kez yenilenir ve bunu elle yapmak, bir tarihin kaçması anlamına gelir.

Bu yazı en yaygın ACME istemcisi olan Certbot üzerinden ilerliyor ve 8 Aralık 2026'da okunan [Certbot kullanım belgesine](https://eff-certbot.readthedocs.io/en/stable/using.html) dayanıyor. Başka bir istemci ya da barındırma panelinin yerleşik sertifika özelliği kullanıyorsanız mantık aynı kalır, komutlar değişir.

## Başlamadan önce bilinmesi gerekenler

Üç olgu yenileme planını doğrudan etkiler:

| Olgu | Kaynak | Sonucu |
|---|---|---|
| Varsayılan sertifika 90 gün, isteğe bağlı kısa ömürlü sertifika 6 gün geçerli | Let's Encrypt SSS | Elle takip pratik değil |
| Let's Encrypt süre dolum e-posta hizmetini kapattı | [Let's Encrypt duyurusu](https://letsencrypt.org/docs/expiration-emails/) (25 Haziran 2025) | "Uyarı e-postası gelir" varsayımı artık geçerli değil |
| Elle (--manual) alınan sertifikalar kanca betikleri olmadan otomatik yenilenmez | Certbot belgesi | Bu sertifikalar ayrıca ele alınmalı |

İkinci satır özellikle önemli: eskiden süre dolmadan gelen hatırlatma e-postalarına güvenen biri artık bu uyarıyı almaz. Yenilemenin çalıştığını kendiniz doğrulamanız gerekir.

## Adım 1: Otomatik yenileme zaten kurulu mu bakın

Certbot belgesine göre çoğu Certbot kurulumu otomatik yenileme önceden yapılandırılmış olarak gelir: `certbot renew` komutunu düzenli çalıştıran zamanlanmış bir görev kurulur. Linux ve BSD'de bunu iki yerde arayın:

```bash
systemctl list-timers | grep -i certbot
grep -r "certbot renew" /etc/crontab /etc/cron.d/ 2>/dev/null
```

Belgeye göre komut tipik olarak `/etc/crontab` ya da `/etc/cron.*/*` altındaki bir cron girdisinde veya bir systemd zamanlayıcısında bulunur. Windows'taki Certbot otomatik yenileme görevini önceden kurulu getirir. macOS'ta Homebrew ile kurulduysa Certbot'un kendi kurulum talimatlarına bakmak gerekir.

İkisinde de bir şey yoksa Adım 3'e geçin. Belge, sistemde önceden kurulmuş bir görev olup olmadığından emin değilseniz de elle görev eklemenin güvenli olduğunu, Certbot'un iki görevin birlikte bulunduğu durumu kaldıracak biçimde tasarlandığını yazar.

## Adım 2: Yenilemenin ne zaman tetiklendiğini anlayın

`certbot renew` yalnız yenilenmeye hazır sertifikaları yeniler. Belgeye göre Certbot 4.0.0'dan bu yana bir sertifika, ömrünün üçte birinden azı kaldığında yenilenmeye hazır sayılır; ömrü 10 gün ya da daha kısa olan sertifikalarda bu eşik ömrün yarısıdır. 4.0.0'dan önce eşik sabit 30 gündü.

Bu eşik Let's Encrypt'in [entegrasyon rehberindeki](https://letsencrypt.org/docs/integration-guide/) öneriyle uyumludur: rehber, sertifikaları toplam ömürlerinin üçte biri kaldığında yenilemeyi önerir; bugünkü 90 günlük sertifikalar için bu, süre dolmadan 30 gün önce demektir. Rehber ayrıca her sertifika için ACME Renewal Information (ARI) uç noktasının günde en az iki kez kontrol edilmesini ve sabit eşiğin ARI'ye yedek olarak kullanılmasını önerir.

Komut yakın zamanda dolmayan sertifikalara dokunmadığı için belgeye göre istediğiniz sıklıkta çalıştırılabilir; çoğu çalıştırmada hiçbir işlem yapmaz.

## Adım 3: Zamanlanmış görev yoksa ekleyin

Belge, görevi elle kurmak için şu satırı verir. Satır `/etc/crontab`'a günde iki kez (00:00 ve 12:00) çalışan bir görev ekler ve her çalıştırmadan önce sıfır ile bir saat arasında rastgele bir süre bekler:

```bash
SLEEPTIME=$(awk 'BEGIN{srand(); print int(rand()*(3600+1))}'); echo "0 0,12 * * * root sleep $SLEEPTIME && certbot renew -q" | sudo tee -a /etc/crontab > /dev/null
```

Belge bu talimatların macOS için geçerli olmadığını ayrıca belirtir. Cron ve systemd zamanlayıcılarının günlüklerini nerede tuttuğunu ve bu günlüklerin diski doldurmaması için ne yapılacağını [logrotate yazımızda](/blog/logrotate-disk-dolmasi) anlattık.

## Adım 4: Web sunucusu için kancaları ayarlayın

Sertifika yenilendikten sonra web sunucusu yeni dosyaları okumazsa ziyaretçiler eski sertifikayı görmeye devam edebilir. Certbot bunun için üç tür kanca sunar:

| Kanca | Ne zaman çalışır |
|---|---|
| `--pre-hook` | Yenilenmesi gereken bir sertifika için her denemeden önce |
| `--post-hook` | Her denemeden sonra |
| `--deploy-hook` | Yalnız başarılı bir yenilemeden sonra |

Belgedeki örnek, sertifikası standalone eklentisiyle alınmış ve yenileme sırasında web sunucusunun durdurulması gereken bir kurulum içindir:

```bash
certbot renew --pre-hook "service nginx stop" --post-hook "service nginx start"
```

Kancalar yalnız bir sertifikanın yenilenmesi gerektiğinde çalıştığı için bu komut sık çalıştırılsa da web sunucusu gereksiz yere durmaz. Yalnız başarılı yenilemeden sonra bir şey yapmak istiyorsanız, örneğin sunucuya yeniden yükleme sinyali göndermek, `--deploy-hook` kullanın.

Kancalar komut satırı yerine dosya olarak da verilebilir. Yapılandırma dizini `/etc/letsencrypt` ise `renewal-hooks/pre`, `renewal-hooks/deploy` ve `renewal-hooks/post` alt dizinlerindeki çalıştırılabilir dosyalar sırasıyla bu kancalar olarak alfabetik sırayla çalışır. Belgeye göre bir kanca sıfırdan farklı bir çıkış koduyla biterse hata yazdırılır ama yenileme yine de denenir.

## Adım 5: Deneme çalıştırmasıyla test edin

Kurulumu gerçek bir sertifika almadan test etmek için:

```bash
sudo certbot renew --dry-run
```

Certbot belgesine göre `--dry-run`, sertifikaları diske kaydetmeden `renew` ya da `certonly` işlemini dener ve özel bir sunucu belirtilmedikçe Let's Encrypt'in test (staging) sunucusunu kullanır. Deploy kancaları deneme çalıştırmasında varsayılan olarak çalışmaz; `--run-deploy-hooks` seçeneği eklenirse deneme başarılı olduğunda çalışır. Belgeye göre bu durumda kanca, deneme sırasında alınan geçici test sertifikasını değil, o an etkin olan sertifikayı kullanır.

Deneme önemlidir, çünkü gerçek ortamda tekrarlanan başarısız denemeler sınırlara takılabilir. Let's Encrypt'in [sınırlar sayfasına](https://letsencrypt.org/docs/rate-limits/) göre aynı tanımlayıcı kümesi için 7 günde en fazla 5 sertifika verilebilir ve bu sınır geçici olarak sıfırlanamaz. Aynı sayfaya göre ARI ile koordine edilen yenilemeler tüm sınırlardan muaftır.

## Yenileme ayarını değiştirmek gerekirse

Site başka bir dizine taşındığında ya da doğrulama yöntemi değiştiğinde yenileme ayarlarının da değişmesi gerekir. Önce sunucudaki sertifikaları ve kalan sürelerini görün:

```bash
sudo certbot certificates
```

Belgeye göre bu komut her sertifikanın adını, kapsadığı alan adlarını, son geçerlilik tarihini ve dosya yollarını listeler. Buradaki sertifika adı `--cert-name` ile tek bir sertifikayı seçmek için kullanılır.

Belgenin önerdiği sıra iki adımlıdır. Önce değiştirilen seçenekle bir deneme çalıştırması yapılır; örneğin webroot dizini taşınmışsa `certbot renew --cert-name example.com --webroot-path /yeni/dizin --dry-run`. Deneme başarılıysa aynı komut `--dry-run` yerine `--force-renewal` ile bir kez çalıştırılır ve yeni ayar sonraki yenilemeler için kalıcı olur. Belge, sertifika yetkilisinin sınırları kısa sürede birden çok yenilemeyi engelleyebileceği için ikinci adımın yalnız bir kez yapılmasını önerir.

Ayarlar `/etc/letsencrypt/renewal/` altındaki sertifikaya özel dosyalarda durur. Belge bu dosyaları elle düzenlemeyi önermez, çünkü yanlış bir düzenleme Certbot'un yenileme yapabilmesini bozabilir; yine de düzenlenecekse önce dosyanın yedeğini almayı ve sonucu `certbot renew --dry-run` ile sınamayı tavsiye eder.

## Yenileme başarısız olursa nereye bakılır?

Sınırlar sayfası doğrulama hatalarının tipik nedenlerini yöntem başına ayırır:

- HTTP-01 ve TLS-ALPN-01 yöntemlerinde hatalar genellikle Let's Encrypt doğrulama sunucularının sunucunuza ulaşmasını engelleyen ağ ya da güvenlik duvarı ayarlarından kaynaklanır.
- DNS-01 yönteminde hatalar çoğu zaman ilk kurulumda atlanan adımlardan ya da yazım hatalarından kaynaklanır.

Alan adınızda sertifika yetkilisini sınırlayan bir CAA kaydı varsa, Let's Encrypt'in de izinli olduğundan emin olun; CAA kaydını [ayrı bir yazıda](/blog/caa-kaydi-nedir) ele aldık. DNS değişikliklerinin neden hemen görünmediğini [DNS yazımız](/blog/dns-nedir-nasil-calisir) anlatıyor.

## Sıkça Sorulan Sorular

### Let's Encrypt sertifikasının süresi uzatılabilir mi?

Hayır. SSS sayfasına göre varsayılan sertifikalar 90 gün, isteğe bağlı kısa ömürlü sertifikalar 6 gün geçerlidir ve bu süreler için istisna yoktur. Let's Encrypt 90 günlük sertifikaları 60 günde bir, 6 günlük sertifikaları üç günde bir yenilemeyi önerir.

### Sertifikanın süresi dolmadan e-posta uyarısı gelir mi?

Let's Encrypt süre dolum e-posta hizmetini sonlandırdı. Yenilemenin çalıştığını zamanlanmış görevi ve deneme çalıştırmasını kontrol ederek ya da kendi izleme aracınızla doğrulamanız gerekir.

### Docker konteynerinde her açılışta yeni sertifika almak sorun olur mu?

Entegrasyon rehberine göre konteynerler her başladığında sertifika alacak biçimde kurulur ve sertifikalar ile anahtarlar kalıcı bir yerde saklanmazsa sınırlara takılma olasılığı yüksektir. Sertifikaları kalıcı bir birimde saklamak bu yüzden gereklidir.

## Kaynaklar

Erişim tarihi: 8 Aralık 2026.

- [Certbot, User Guide](https://eff-certbot.readthedocs.io/en/stable/using.html)
- [Let's Encrypt, FAQ](https://letsencrypt.org/docs/faq/) (son güncelleme 28 Nisan 2025)
- [Let's Encrypt, Integration Guide](https://letsencrypt.org/docs/integration-guide/) (son güncelleme 23 Haziran 2025)
- [Let's Encrypt, Expiration Email Service Shut Down](https://letsencrypt.org/docs/expiration-emails/) (son güncelleme 25 Haziran 2025)
- [Let's Encrypt, Rate Limits](https://letsencrypt.org/docs/rate-limits/) (son güncelleme 5 Ağustos 2026)
