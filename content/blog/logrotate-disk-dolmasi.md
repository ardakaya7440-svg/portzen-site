---
title: "Log Dosyaları Diski Dolduruyorsa: logrotate, journald ve Docker Logları"
seoTitle: "Log Dosyaları Diski Dolduruyor: logrotate ile Çözüm"
slug: "logrotate-disk-dolmasi"
category: "altyapi"
description: "Linux sunucuda loglar diski dolduruyorsa: logrotate ile döndürme ve sıkıştırma, journald boyut sınırı, journalctl vacuum ve Docker json-file log sınırları."
keywords: ["log dosyaları diski dolduruyor", "logrotate nasıl kullanılır", "journalctl vacuum", "docker log boyutu sınırlama", "logrotate copytruncate"]
publishedAt: "2026-12-08"
updatedAt: "2026-12-08"
author: "Arda Kaya"
relatedServices: ["sunucu-bakim-guvenlik", "vps-vds-yonetimi"]
---

# Log Dosyaları Diski Dolduruyorsa: logrotate, journald ve Docker Logları

Log dosyalarının diski doldurmasının nedeni çoğu zaman logun yazılması değil, eski logların hiç silinmemesi ya da tek bir dosyanın sınırsız büyümesidir. Linux sunucuda bu üç yerde düzeltilir: klasik metin logları için logrotate, systemd günlüğü (journal) için journald boyut sınırları, Docker konteyner logları için log sürücüsü seçenekleri. Hangisinin sorun olduğunu bulmadan ayar değiştirmek boşa uğraştırır; önce diski dolduran dizini bulun. Bunun için `df` ve `du` ile adım adım ilerleyen [disk doluluk yazımıza](/blog/disk-doluluk-analizi-df-du) bakabilirsiniz.

Aşağıdaki bilgiler logrotate(8), journald.conf(5) ve journalctl(1) kılavuz sayfalarının man7.org'daki sürümlerine ve Docker'ın json-file belgesine dayanıyor (erişim: 8 Aralık 2026).

## Belirti: hangi log türü büyüyor?

Büyüyen dizin size hangi aracın sorumlu olduğunu söyler:

| Büyüyen yer | Kimin logu | Sınırı koyan |
|---|---|---|
| /var/log altındaki metin dosyaları (web sunucusu, uygulama logları) | Uygulamanın kendisi | logrotate |
| /var/log/journal | systemd-journald (kalıcı günlük) | journald.conf ve journalctl |
| Docker'ın veri dizinindeki konteyner logları | Docker json-file sürücüsü | daemon.json ya da konteyner başına log seçenekleri |

Journal ayrımı için journald.conf kılavuzundaki tanım yol gösterir: "System" önekli seçenekler kalıcı dosya sistemindeki, yani /var/log/journal'daki journal dosyalarına, "Runtime" önekli seçenekler bellekteki /run/log/journal'a uygulanır. Kalıcı olan yalnız /var bağlı ve yazılabilir olduğunda ve /var/log/journal dizini varsa kullanılır.

Journal'ın şu an ne kadar yer kapladığını görmek için:

```
journalctl --disk-usage
```

journalctl(1)'e göre bu komut arşivlenmiş ve etkin tüm journal dosyalarının toplam disk kullanımını gösterir.

## Neden olur: logrotate yoksa ya da yanlış ayarlıysa

logrotate, çok sayıda log dosyası üreten sistemlerin yönetimini kolaylaştırmak için tasarlanmış bir araçtır; kılavuz sayfasına göre log dosyalarını otomatik olarak döndürür, sıkıştırır, siler ya da e-postayla gönderir. Her log günlük, haftalık, aylık ya da çok büyüdüğünde işlenebilir.

Araç normalde günlük bir cron işi olarak (systemd kullanılan sistemlerde logrotate.timer ile) çalışır. Kılavuza göre bir logu aynı gün içinde birden fazla değiştirmez; istisnalar, ölçütün log boyutuna dayandığı ve logrotate'in günde birden çok çalıştırıldığı durum ile `-f` ya da `--force` seçeneğidir. Bu ayrıntı sık yaşanan bir sorunu açıklar: `size 100M` yazdınız ama logrotate günde bir çalışıyor; log gün içinde 100 MB'ı çok aşabilir. Bu son çıkarım bizimdir.

Diski dolduran tipik ayar hataları kılavuzdaki seçeneklerden okunabilir:

- `rotate` sayısı çok yüksek ya da -1. Kılavuza göre `rotate count` logun silinmeden ya da e-postayla gönderilmeden önce kaç kez döndürüleceğini belirler; `rotate 0` eski sürümlerin saklanmadan silinmesi, `rotate -1` ise eski logların hiç silinmemesi demektir (yalnız `maxage` etkiler) ve kılavuz bunu dikkatle kullanmayı, performansı ve disk alanını boşa harcayabileceğini yazar.
- Sıkıştırma kapalı. `compress` eski log sürümlerini varsayılan olarak gzip ile sıkıştırır; kılavuzdaki örnek yapılandırma bunu genel seçenek olarak en başa koyar.
- Uygulama eski dosyaya yazmaya devam ediyor. Bazı programlara log dosyasını kapatmaları söylenemez; bu durumda döndürülen dosya büyümeye devam edebilir. Kılavuz bu durum için `copytruncate` ve `delaycompress` seçeneklerini anlatır (aşağıda).

## Çözüm 1: logrotate yapılandırması

Varsayılan yapılandırma dosyası /etc/logrotate.conf, varsayılan durum dosyası /var/lib/logrotate.status'tur. Kılavuz genellikle tek bir yapılandırma dosyası kullanılmasını ve gereken diğer dosyaların `include` yönergesiyle eklenmesini önerir; `include` bir dizin gösterirse dizindeki dosyalar alfabetik sırayla okunur. Güvenlik nedeniyle yapılandırma dosyaları grup ya da herkes tarafından yazılabilir olmamalıdır.

Kılavuzdaki örnekten bir bölüm:

```
compress

/var/log/messages {
    rotate 5
    weekly
    postrotate
        /usr/bin/killall -HUP syslogd
    endscript
}
```

Kılavuzun açıklamasına göre ilk satır genel seçenektir: loglar döndürüldükten sonra sıkıştırılır. /var/log/messages beş haftalık döndürmeden geçtikten sonra silinir. Log döndürüldükten sonra (ama eski sürüm sıkıştırılmadan önce) `postrotate` bloğundaki komut çalışır; buradaki örnek syslogd'a HUP sinyali göndererek yeni dosyaya geçmesini sağlar.

Disk dolmasına karşı en çok işe yarayan seçenekler kılavuzdaki tanımlarıyla şunlardır:

| Seçenek | Ne yapar |
|---|---|
| `rotate 5` | Log 5 kez döndürülür, sonra silinir (ya da `mail` varsa gönderilir) |
| `size 100M` | Log yalnız bu boyutu aşarsa döndürülür; zaman aralığı seçenekleriyle birlikte kullanılmaz |
| `maxsize 100M` | Log bu boyutu aşınca, belirtilen zaman aralığından (daily, weekly...) önce bile döndürülür |
| `maxage 30` | 30 günden eski döndürülmüş loglar silinir; yaş yalnız log döndürülecekken kontrol edilir |
| `compress` | Eski sürümler sıkıştırılır (varsayılan gzip) |
| `missingok` | Log dosyası yoksa hata vermeden sonrakine geçer |
| `notifempty` | Boş log döndürülmez |

`size` ile `maxsize` farkı önemlidir. Kılavuza göre `size` zaman aralığı seçenekleriyle karşılıklı dışlayıcıdır; `maxsize` ise "haftalık döndür, ama arada çok büyürse beklemeden döndür" davranışını verir.

Değişikliği uygulamadan önce deneme yapın. Kılavuza göre `-d` (`--debug`) hata ayıklama kipini açar: loglarda hiçbir değişiklik yapılmaz, durum dosyası güncellenmez, yalnız hata ayıklama iletileri yazılır.

```
logrotate -d /etc/logrotate.conf
```

Yeni bir yapılandırma ekledikten sonra hemen döndürmek isterseniz `-f` kullanılabilir; kılavuz bunun yeni girdiler eklendikten ya da eski loglar elle silindikten sonra yararlı olabileceğini yazar.

## Çözüm 2: Uygulama log dosyasını bırakmıyorsa

İki yol var. `copytruncate`, eski dosyayı taşıyıp yenisini oluşturmak yerine bir kopyasını alır ve özgün dosyayı yerinde sıfır boyuta kırpar. Kılavuza göre bu, log dosyasını kapatması söylenemeyen ve eski dosyaya sonsuza kadar eklemeye devam edebilecek programlar için kullanılır. Bedeli de yazılıdır: kopyalama ile kırpma arasında çok kısa bir zaman aralığı vardır ve bu arada bazı log verileri kaybolabilir.

`delaycompress` ise önceki log dosyasının sıkıştırılmasını bir sonraki döndürme döngüsüne erteler; yalnız `compress` ile birlikte etkilidir. Kılavuz bunu, log dosyasını kapatması söylenemeyen ve bir süre önceki dosyaya yazmaya devam edebilecek programlar için önerir.

Uygulamanız sinyalle yeni dosyaya geçebiliyorsa `postrotate` ile o sinyali göndermek, veri kaybı riski taşıyan `copytruncate`'ten daha temiz bir yoldur. Bu tercih bizim önerimizdir; uygulamanızın hangi sinyali desteklediğini kendi belgesinden kontrol edin.

## Çözüm 3: journald günlüğüne sınır koymak

journald.conf(5)'e göre `SystemMaxUse=` journal'ın en fazla ne kadar disk kullanacağını, `SystemKeepFree=` ise systemd-journald'ın başka kullanımlar için ne kadar boş alan bırakacağını belirler. journald iki sınıra da uyar ve küçük olanı kullanır. Varsayılanlar dosya sisteminin boyutunun sırasıyla %10'u ve %15'idir ve hesaplanan her varsayılan 4G ile sınırlıdır.

Kılavuzda dikkat edilmesi gereken bir ayrıntı var: dosya sistemi başka bir nedenle dolarsa journald daha fazla yer kullanmayı durdurur ama mevcut dosyaları silerek yer açmaz. Yani disk başka bir şey yüzünden dolduysa journal'ı ayrıca temizlemeniz gerekebilir.

Hemen yer açmak için journalctl'in temizleme seçenekleri kullanılır:

```
journalctl --vacuum-size=500M
journalctl --vacuum-time=2weeks
```

journalctl(1)'e göre `--vacuum-size=` en eski arşivlenmiş journal dosyalarını, kapladıkları alan belirtilen boyutun altına inene dek siler; `--vacuum-time=` belirtilen süreden eski arşivlenmiş dosyaları siler. İkisi yalnız arşivlenmiş dosyalara dokunur, etkin dosyalara dokunmaz; bu yüzden işlemden sonra `--disk-usage` çıktısı beklediğiniz kadar düşmeyebilir. Bu komutlardaki 500M ve 2weeks değerleri örnektir; kendi diskinize göre seçin.

## Çözüm 4: Docker konteyner logları

Docker'ın [json-file günlük sürücüsü belgesine](https://docs.docker.com/engine/logging/drivers/json-file/) göre Docker varsayılan olarak tüm konteynerlerin standart çıktı ve standart hatasını yakalar ve JSON biçiminde dosyalara yazar. `max-size` seçeneğinin varsayılanı -1, yani sınırsızdır. Sınır koymazsanız çok konuşan bir konteynerin logu diski doldurabilir.

Belgedeki örnek, daemon.json'da varsayılan sürücüyü json-file yapıp otomatik döndürmeyi açar:

```
{
  "log-driver": "json-file",
  "log-opts": {
    "max-size": "10m",
    "max-file": "3"
  }
}
```

Belgenin üç uyarısı var. `log-opts` değerleri metin olarak verilmelidir; `max-file` gibi sayılar da tırnak içinde yazılır. `max-file` yalnız `max-size` de ayarlıysa etkilidir. En önemlisi: değişikliğin etkili olması için Docker yeniden başlatılmalıdır ve bu yalnız yeni oluşturulan konteynerleri etkiler; mevcut konteynerler yeni yapılandırmayı kendiliğinden kullanmaz. Konteyner başına ayar için `docker run` komutuna `--log-opt max-size=10m` gibi seçenekler verilebilir.

Belge ayrıca bu dosyaların yalnız Docker daemon tarafından erişilmek üzere tasarlandığını, dış araçlarla bu dosyalara müdahale etmenin Docker'ın günlük sistemini bozabileceğini ve kaçınılması gerektiğini yazar. Bu nedenle konteyner loglarına logrotate kuralı yazmak yerine sürücü seçeneklerini kullanın.

Docker'ın genel mantığını [Docker nedir yazımızda](/blog/docker-nedir-isletmeler-icin), sunucu kurulumundaki temel adımları [Linux sunucu kurulumu rehberimizde](/blog/linux-sunucu-kurulumu-rehberi) bulabilirsiniz.

## Sıkça Sorulan Sorular

### logrotate'in çalışıp çalışmadığını nasıl anlarım?

Kılavuzda varsayılan durum dosyası olarak /var/lib/logrotate.status gösterilir. `-v` ayrıntılı kipte döndürme sırasında ileti gösterir; `-d` ise hiçbir şeyi değiştirmeden ne yapılacağını yazdırır. Kılavuza göre döndürme sırasında hata olursa logrotate sıfır olmayan bir çıkış koduyla biter, ancak durum dosyası yine güncellenir.

### Döndürülen dosyalara sayı yerine tarih eklenebilir mi?

Evet. `dateext` eski sürümleri sayı yerine YYYYMMDD gibi bir tarih ekiyle arşivler; biçim `dateformat` ile değiştirilir. Kılavuza göre tarih biçimi sözlük sırasıyla sıralanabilir olmalıdır (önce yıl, sonra ay, sonra gün), çünkü logrotate hangi dosyaların eski olduğunu bulmak için dosya adlarını sıralar.

### Loglarımı silmek yerine başka bir dizine taşıyabilir miyim?

`olddir` yönergesi logları döndürme için belirtilen dizine taşır. Kılavuza göre bu dizin, `copy`, `copytruncate` ya da `renamecopy` seçenekleri kullanılmadıkça döndürülen log dosyasıyla aynı fiziksel aygıtta olmalıdır. Göreli bir yol yazarsanız log dosyasının bulunduğu dizine göre yorumlanır.

## Kaynaklar

Erişim tarihi: 8 Aralık 2026.

- [logrotate(8), Linux manual page (man7.org)](https://man7.org/linux/man-pages/man8/logrotate.8.html) (sayfa, projenin deposundan 2026-08-04'te alınmış)
- [journald.conf(5), Linux manual page (man7.org)](https://man7.org/linux/man-pages/man5/journald.conf.5.html)
- [journalctl(1), Linux manual page (man7.org)](https://man7.org/linux/man-pages/man1/journalctl.1.html)
- [Docker Docs, JSON File logging driver](https://docs.docker.com/engine/logging/drivers/json-file/)
