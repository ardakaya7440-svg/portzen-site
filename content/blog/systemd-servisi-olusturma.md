---
title: "systemd Servisi Nasıl Oluşturulur? Bir Uygulamayı Linux'ta Sürekli Çalışır Hale Getirmek"
seoTitle: "systemd Servisi Nasıl Oluşturulur? Adım Adım"
slug: "systemd-servisi-olusturma"
category: "altyapi"
description: "Uygulamanızı sunucu yeniden başlasa da çalışır tutmak için systemd servis dosyası yazma, Restart ayarları, enable --now ve journalctl ile log okuma."
keywords: ["systemd servis oluşturma", "systemd service dosyası", "systemctl enable", "linux servis yazma", "journalctl"]
publishedAt: "2026-12-09"
updatedAt: "2026-12-09"
author: "Arda Kaya"
relatedServices: ["sunucu-kurulumu", "vps-vds-yonetimi"]
---

# systemd Servisi Nasıl Oluşturulur? Bir Uygulamayı Linux'ta Sürekli Çalışır Hale Getirmek

systemd servisi, Linux'ta bir programın arka planda başlatılmasını, durdurulmasını ve çöktüğünde yeniden başlatılmasını tarif eden `.service` uzantılı bir birim (unit) dosyasıdır. Bir web uygulamasını, bir botu ya da bir kuyruk işçisini SSH oturumunda elle çalıştırmak yerine servis olarak tanımladığınızda, sunucu yeniden başladığında da uygulama kendiliğinden ayağa kalkar.

Bu yazı, `/opt/siparis-botu` dizinindeki bir Node.js uygulamasını örnek alarak servis dosyasının nasıl yazılacağını adım adım anlatıyor. Kaynaklar systemd'nin resmî kılavuz sayfalarıdır ([systemd.service](https://www.freedesktop.org/software/systemd/man/latest/systemd.service.html), [systemd.unit](https://www.freedesktop.org/software/systemd/man/latest/systemd.unit.html), systemd.exec, systemctl ve journalctl); 9 Aralık 2026'da okundu. Sunucunun ilk kurulumunu [Linux sunucu kurulumu rehberimizde](/blog/linux-sunucu-kurulumu-rehberi) anlattık.

## Adım 1: Servis dosyasını oluşturun

systemd.unit kılavuzuna göre yöneticinin oluşturduğu sistem birimleri `/etc/systemd/system` dizininde durur. Dosyayı `siparis-botu.service` adıyla burada oluşturun:

```ini
[Unit]
Description=Siparis botu (Node.js)

[Service]
Type=exec
User=siparis
WorkingDirectory=/opt/siparis-botu
EnvironmentFile=/etc/siparis-botu/ortam
ExecStart=/usr/bin/node /opt/siparis-botu/index.js
Restart=on-failure
RestartSec=5
NoNewPrivileges=true
ProtectSystem=full

[Install]
WantedBy=multi-user.target
```

Dosya üç bölümden oluşur. `[Unit]` birimin açıklamasını ve diğer birimlerle ilişkisini, `[Service]` programın nasıl çalıştırılacağını, `[Install]` ise birimin hangi durumda otomatik başlatılacağını tanımlar. Aşağıdaki adımlar `[Service]` ve `[Install]` satırlarını tek tek açıklıyor.

## Adım 2: Type değerini seçin

systemd.service kılavuzuna göre `Type=`, servisin başlangıcının bittiğini servis yöneticisine nasıl bildirdiğini belirler. Değer verilmez ve `ExecStart=` tanımlanırsa varsayılan `simple`'dır.

Kılavuz `simple` ile `exec` arasındaki farkı açıkça yazar. `simple` türünde systemd, ana süreç oluşturulur oluşturulmaz (programın kendisi çalıştırılmadan önce) birimi başlamış sayar. Bunun sonucu olarak `User=` ile seçilen kullanıcı yoksa ya da program dosyası eksikse bile `systemctl start` komutu başarılı görünür. `exec` türünde ise systemd programın gerçekten çalıştırılmasını bekler ve bu hatalarda `systemctl start` başarısız olduğunu bildirir. Kılavuza göre genellikle `exec` daha iyi bir seçimdir; örneğimizde bu yüzden `Type=exec` kullandık.

Diğer türler belirli durumlar içindir. `forking`, başlarken kendini arka plana alan geleneksel UNIX servisleri içindir; kılavuz bu türün kullanılmasını önermez ve yerine `notify`, `notify-reload` ya da `dbus` önerir. `oneshot` ise bir kez çalışıp biten işler içindir; kılavuza göre `RemainAfterExit=` ayarı olmadan bu türdeki servis hiçbir zaman "active" durumuna geçmez, çalıştıktan sonra "dead" olarak görünür.

## Adım 3: Kullanıcıyı ve çalışma ortamını belirleyin

systemd.exec kılavuzuna göre sistem servisleri için varsayılan kullanıcı `root`'tur; `User=` ile başka bir kullanıcı belirlenebilir. Uygulamayı yalnızca kendi dosyalarına erişebilen ayrı bir kullanıcıyla çalıştırmak, bir güvenlik açığı olduğunda etkiyi sınırlar. Bu son cümle kılavuzda değil, yaygın güvenlik pratiğinden çıkardığımız bir gerekçedir.

`WorkingDirectory=`, çalıştırılan süreçlerin çalışma dizinini belirler. Kılavuza göre ayarlanmazsa sistem servisleri için varsayılan kök dizindir; uygulamanız göreli yollarla dosya okuyorsa bu ayarı mutlaka verin.

`EnvironmentFile=`, ortam değişkenlerini bir metin dosyasından okur. Kılavuza göre dosya satır satır değişken atamalarından oluşur; boş satırlar, `=` içermeyen satırlar ve `;` ya da `#` ile başlayan satırlar yok sayılır ve dosya UTF-8 ile kodlanmış olmalıdır.

## Adım 4: Çökme durumunda yeniden başlatma

systemd.service kılavuzuna göre `Restart=` ayarının varsayılan değeri `no`'dur, yani ayar verilmezse çöken servis yeniden başlatılmaz. Kılavuz, uzun süre çalışan servisler için önerilen seçimin `on-failure` olduğunu yazar; amaç hatalardan otomatik toparlanmayı deneyerek güvenilirliği artırmaktır.

| Ayar | Ne zaman yeniden başlatır |
|---|---|
| `no` | Hiçbir zaman (varsayılan) |
| `on-failure` | Sıfırdan farklı çıkış kodu, beklenmeyen sinyal, zaman aşımı ya da watchdog |
| `on-abnormal` | Beklenmeyen sinyal, zaman aşımı ya da watchdog; sıfırdan farklı çıkış kodunda değil |
| `always` | Temiz çıkış dahil her durumda |

Kılavuza göre servis systemd'nin kendi işlemiyle, örneğin `systemctl stop` ile durdurulduğunda bu ayardan bağımsız olarak yeniden başlatılmaz.

`RestartSec=`, yeniden başlatmadan önce beklenecek süredir; kılavuza göre varsayılanı 100 milisaniyedir. Bu varsayılanla sürekli çöken bir uygulama saniyede yaklaşık on kez yeniden başlatılmaya çalışılır; örnekte bu yüzden 5 saniye verdik.

Sonsuz döngüye karşı bir sınır da vardır. systemd.unit kılavuzuna göre `StartLimitIntervalSec=` ve `StartLimitBurst=` ayarları, belirli bir süre içinde izin verilen başlatma sayısını belirler; bu sayıyı aşan birimin yeniden başlatılmasına izin verilmez. Bu ayarlar `[Service]` bölümüne değil `[Unit]` bölümüne yazılır.

## Adım 5: Temel korumaları ekleyin

systemd.exec kılavuzu servisin yetkilerini sınırlayan çok sayıda ayar tanımlar. Örneğimizde iki tanesini kullandık:

- `NoNewPrivileges=true`: Kılavuza göre servis süreci ve alt süreçleri, örneğin setuid bitleri aracılığıyla hiçbir zaman yeni yetki kazanamaz. Kılavuz bunu bir sürecin yetkisini yeniden yükseltememesini sağlamanın en basit ve en etkili yolu olarak tanımlar.
- `ProtectSystem=full`: Kılavuza göre `/usr`, `/boot` ve `/efi` dizinlerini ve `full` değeriyle `/etc` dizinini bu servis için salt okunur yapar. `strict` değeri ise `/dev`, `/proc` ve `/sys` dışında tüm dosya sistemini salt okunur yapar; uygulamanın yazması gereken dizinleri bu durumda ayrıca izin vermeniz gerekir.

## Adım 6: Etkinleştirin ve başlatın

```bash
sudo systemctl daemon-reload
sudo systemctl enable --now siparis-botu.service
sudo systemctl status siparis-botu.service
```

systemctl kılavuzuna göre `daemon-reload` systemd yapılandırmasını yeniden yükler ve tüm birim dosyalarını yeniden okur. Kılavuz bunun servisin kendi `reload` komutuyla karıştırılmaması gerektiğini de not eder.

`enable`, birim dosyasının `[Install]` bölümündeki tanıma göre sembolik bağlantılar oluşturur. systemd.unit kılavuzunun örneğine göre `WantedBy=multi-user.target` satırı olan bir birim için `/etc/systemd/system/multi-user.target.wants/` altında bir bağlantı oluşur ve bu bağlantı systemd'ye `multi-user.target` başlatılırken birimi de başlatmasını söyler. systemctl kılavuzuna göre `enable` tek başına birimi başlatmaz; `--now` seçeneği etkinleştirmeyle birlikte başlatmayı da yapar.

## Adım 7: Logları okuyun

```bash
journalctl -u siparis-botu.service -f
```

journalctl kılavuzuna göre `-u` belirtilen birimin mesajlarını, systemd'nin bu birimle ilgili mesajlarını ve birimin çökme kayıtlarını gösterir. `-f` ise en son kayıtları gösterip yeni kayıtlar eklendikçe yazdırmaya devam eder. Log dosyalarının diski doldurma sorununu [logrotate yazımızda](/blog/logrotate-disk-dolmasi) ele aldık.

## Sonradan değişiklik yapmak

Servis dosyasını değiştirdikten sonra `daemon-reload` çalıştırmayı unutmak yaygın bir hatadır. systemctl kılavuzuna göre `systemctl edit` komutu bir "drop-in" parçası ya da ana birim dosyasını düzenler ve düzenleme bitince yapılandırmayı otomatik olarak yeniden yükler. systemd.unit kılavuzu, bir dağıtımın sağladığı birim dosyasını değiştirmek için iki yol tarif eder: dosyayı `/etc/systemd/system` altına kopyalayıp değiştirmek ya da yalnızca değiştirmek istediğiniz ayarları içeren bir drop-in dosyası eklemek. Kılavuza göre ikinci yolun avantajı, dağıtımın birim dosyasına getirdiği güncellemelerin otomatik olarak uygulanmaya devam etmesidir.

Uygulamanın önüne bir web sunucusu koyacaksanız [Nginx ters vekil yazımıza](/blog/nginx-reverse-proxy-nedir) bakabilirsiniz.

## Sıkça Sorulan Sorular

### systemctl start başarılı dedi ama uygulama çalışmıyor, neden?

`Type=simple` kullanıyorsanız bu beklenen bir durumdur. systemd.service kılavuzuna göre bu türde `systemctl start`, seçilen kullanıcı yoksa ya da program dosyası eksikse bile başarılı görünür. `Type=exec` kullanırsanız bu hatalar başlatma sırasında bildirilir. Her iki durumda da `journalctl -u` çıktısı nedeni gösterir.

### Tek seferlik bir yedekleme betiği için de servis yazabilir miyim?

Evet, `Type=oneshot` bunun içindir. Kılavuza göre `oneshot` servisleri temiz bir çıkışta hiçbir zaman yeniden başlatılmaz; bu türde `Restart=always` ve `Restart=on-success` reddedilir. systemd.unit kılavuzu birim türleri arasında zamanlayıcıyı (`.timer`) da sayar; betiği belirli aralıklarla çalıştırmak bu yazının kapsamı dışındadır.

### Servis neden durdu ya da yeniden başladı, nereden bakarım?

systemctl kılavuzuna göre `systemctl status`, birimin çalışma durumu bilgisini ve ardından günlükteki en son kayıtları gösterir. Ayrıntı için `journalctl -u` ile servis mesajlarına bakın; systemd'nin bu birimle ilgili mesajları da bu çıktıda yer alır.

### Servisi root olmadan, kendi kullanıcımla çalıştırabilir miyim?

systemd her kullanıcı için ayrı bir servis yöneticisi de çalıştırır. systemctl kılavuzuna göre `systemctl edit` gibi komutlar `--system` (varsayılan) yerine `--user` ile çağrıldığında çağıran kullanıcının birim dosyaları üzerinde çalışır. systemd.exec kılavuzuna göre ise root dışındaki bir kullanıcının kullanıcı servislerinde kullanıcı kimliği değiştirilemez; bu yüzden `User=` için geçerli tek değer, kullanıcı servis yöneticisini çalıştıran kullanıcının kendisidir. Bir sunucu uygulaması için sistem servisi ve ayrı bir servis kullanıcısıyla çalışmayı öneriyoruz; bu öneri kılavuzda yer almaz.

## Kaynaklar

Erişim tarihi: 9 Aralık 2026.

- [systemd.service](https://www.freedesktop.org/software/systemd/man/latest/systemd.service.html)
- [systemd.unit](https://www.freedesktop.org/software/systemd/man/latest/systemd.unit.html)
- [systemd.exec](https://www.freedesktop.org/software/systemd/man/latest/systemd.exec.html)
- [systemctl](https://www.freedesktop.org/software/systemd/man/latest/systemctl.html)
- [journalctl](https://www.freedesktop.org/software/systemd/man/latest/journalctl.html)
