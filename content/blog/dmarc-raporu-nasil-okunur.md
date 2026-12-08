---
title: "DMARC Raporu Nasıl Okunur? Toplu (rua) Raporun Alanları ve Sık Görülen Sorunlar"
seoTitle: "DMARC Raporu Nasıl Okunur?"
slug: "dmarc-raporu-nasil-okunur"
category: "altyapi"
description: "DMARC toplu raporundaki XML alanları ne anlatır? source_ip, count, disposition, hizalama sonuçları, override nedenleri ve rapordan sorun çıkarma."
keywords: ["dmarc raporu nasıl okunur", "dmarc rua raporu", "dmarc xml raporu", "dmarc aggregate report", "dmarc hizalama hatası"]
publishedAt: "2026-12-09"
updatedAt: "2026-12-09"
author: "Arda Kaya"
relatedServices: ["sunucu-bakim-guvenlik", "hosting-cozumleri"]
---

# DMARC Raporu Nasıl Okunur? Toplu (rua) Raporun Alanları ve Sık Görülen Sorunlar

DMARC toplu raporu, alan adınız adına e-posta gönderen sunucuların listesini ve bu iletilerin SPF, DKIM ve DMARC sonuçlarını özetleyen, alıcı e-posta sunucularının size gönderdiği bir XML dosyasıdır. Raporun biçimini tanımlayan [RFC 9990](https://www.rfc-editor.org/rfc/rfc9990.html)'a göre bu raporlar günlük ya da daha sık gönderilir ve hem DMARC doğrulamasından geçen hem de geçemeyen iletilerin verisini içerir.

Bu yazı ham raporun hangi alanlardan oluştuğunu, her alanın neyi gösterdiğini ve raporu okurken hangi sorunlara bakmanız gerektiğini anlatıyor. DMARC'ın güncel tanımı Mayıs 2026 tarihli [RFC 9989](https://www.rfc-editor.org/rfc/rfc9989.html)'dur; RFC 9990 ile birlikte eski RFC 7489'u geçersiz kılar. Kaynaklar 9 Aralık 2026'da okundu.

## Raporu nasıl alırsınız?

RFC 9989'a göre toplu rapor istemek için DMARC kaydına `rua` etiketi eklenir. Standarda göre kayıtta `rua` etiketi yoksa alan sahibi toplu rapor istememiş sayılır ve alıcının rapor için veri toplaması gereksizdir. DMARC kaydı alan adınızın başına `_dmarc` eklenmiş bir DNS adında, örneğin `_dmarc.example.com` altında yayımlanır. Örnek bir kayıt:

```
v=DMARC1; p=none; rua=mailto:dmarc-rapor@example.com
```

[Google Workspace'in DMARC raporları belgesine](https://support.google.com/a/answer/10032472) göre raporlar genellikle günde bir kez e-postayla gelir ve alan adınızdan e-posta alan her sunucu ayrı bir rapor gönderir. Belge, büyük kuruluşların günde yüzlerce hatta binlerce rapor alabileceğini yazar ve raporlar için ayrı bir grup ya da posta kutusu açmayı önerir.

Raporların başka bir alan adındaki adrese gitmesini istiyorsanız o alan adına da bir DNS kaydı eklemeniz gerekir. Google belgesindeki örnekte `examplepetstore.com` alan adının raporları `myownpersonaldomain.com` adresine gidiyorsa, `examplepetstore.com._report._dmarc.myownpersonaldomain.com` adında, değeri `v=DMARC1;` olan bir TXT kaydı eklenir.

## Dosya ve e-posta biçimi

RFC 9990'a göre rapor bir XML dosyasıdır ve GZIP ile sıkıştırılması önerilir. Dosya adı şu kalıpla kurulur: alıcı, politika alan adı, başlangıç ve bitiş zaman damgası. Standarttaki örnek:

```
mail.receiver.example!example.com!1013662812!1013749130.xml.gz
```

E-postanın konu satırı da standarda göre "Report Domain:" ile başlar, ardından politika alan adı ve "Submitter:" ile raporu üreten taraf gelir. Raporlarınızı süzgeçle ayrı bir klasöre almak için bu kalıp kullanılabilir.

## Raporun bölümleri

RFC 9990'a göre raporun ilk düzeyinde şu öğeler bulunur:

| Öğe | Ne anlatır |
|---|---|
| `report_metadata` | Raporu gönderen kuruluşun adı ve iletişim adresi, rapor kimliği ve rapor dönemi (`date_range`) |
| `policy_published` | Alıcının sizin alan adınızda gördüğü DMARC politikası: `p`, `sp`, `np`, `adkim`, `aspf` ve test modu |
| `record` | Her gönderen IP için en az bir kayıt; asıl veri buradadır |

Rapor dönemi Unix zaman damgasıyla (1970'ten bu yana geçen saniye) yazılır ve standarda göre genellikle UTC 00:00'da başlayan tek bir günü kapsar. Bir raporda yalnızca bir DMARC politika alan adı bulunur, ancak birden fazla From alan adı olabilir; her From alan adı ayrı bir `record` oluşturur.

## Bir `record` nasıl okunur?

Her kayıt üç parçadan oluşur. Aşağıdaki örnek, standarttaki alanlara göre hazırladığımız sadeleştirilmiş bir gösterimdir; gerçek raporlarda ek alanlar olabilir:

```xml
<record>
  <row>
    <source_ip>203.0.113.25</source_ip>
    <count>42</count>
    <policy_evaluated>
      <disposition>none</disposition>
      <dkim>fail</dkim>
      <spf>fail</spf>
    </policy_evaluated>
  </row>
  <identifiers>
    <header_from>example.com</header_from>
    <envelope_from>bulten.example.net</envelope_from>
  </identifiers>
  <auth_results>
    <dkim><domain>example.net</domain><selector>s1</selector><result>pass</result></dkim>
    <spf><domain>bulten.example.net</domain><result>pass</result></spf>
  </auth_results>
</record>
```

Alanların anlamı şöyledir:

- `source_ip`: Bağlanan sunucunun IP adresi. `count`: Bu IP'den gelen ve aynı sonucu alan ileti sayısı.
- `policy_evaluated`: DMARC'ın uygulanmış hali. `disposition` alıcının uyguladığı işlem; `dkim` ve `spf` ise standarda göre DMARC hizalama testinin sonuçlarıdır.
- `identifiers`: `header_from` iletinin From alan adı, `envelope_from` SPF denetiminin uygulandığı MAIL FROM alan adıdır.
- `auth_results`: DKIM ve SPF'in DMARC açısından yorumlanmamış ham sonuçları. DKIM için imzadaki alan adı (`d=`) ve seçici (`s=`) de yazılır.

Bu ayrım raporun en önemli noktasıdır. Örnekteki kayıtta `auth_results` içinde DKIM ve SPF geçmiştir, ama `policy_evaluated` içinde ikisi de `fail` görünür. RFC 9989'a göre DMARC yalnızca From alan adıyla hizalı bir DKIM ya da SPF sonucunu kabul eder; çünkü kötü niyetli biri de kendi alan adı için geçerli bir imza ya da SPF kaydı yayımlayabilir. Örnekte imza `example.net` ile atılmıştır, SPF ise `bulten.example.net` için geçmiştir; From alan adı `example.com`'dur. Standarttaki hizalama tablosuna göre aynı kurumsal alan adını paylaşmayan alan adları arasında hizalama oluşmaz. `disposition` değerinin `none` olması, alıcının `p=none` politikasını uyguladığını gösterir.

## Raporda nelere bakmalı?

Google belgesi her kaydın bir IP adresinden gönderilen ileti sayısını, SPF, DKIM ve DMARC sonuçlarını ve alıcının yaptığı işlemi özetlediğini yazar. Belgeye göre raporlar şunları gösterir: alan adınız adına hangi sunucuların ve üçüncü taraf hizmetlerin e-posta gönderdiği, iletilerin yüzde kaçının DMARC'tan geçtiği, hangi kaynakların başarısız olduğu ve alıcının kimliği doğrulanmamış iletilere ne yaptığı.

Bunu pratik bir sıraya koyarsak:

1. Tanıdığınız kaynaklar: Kendi e-posta sağlayıcınızın, bülten ve fatura sistemlerinizin IP'lerini bulun. Bunlarda DMARC başarısızsa sorun büyük olasılıkla eksik DKIM imzası ya da hizalanmamış SPF alan adıdır. DKIM kurulumunu [DKIM yazımızda](/blog/dkim-nedir-nasil-etkinlestirilir), SPF'i [SPF kaydı yazımızda](/blog/spf-kaydi-nasil-yazilir) anlattık.
2. Tanımadığınız kaynaklar: Alan adınızı sizin bilginiz dışında kullanan IP'ler sahte gönderim olabilir. Google belgesi de raporların olası spam gönderenlere karşı uyarı verebileceğini belirtir.
3. `reason` alanı: Alıcı sizin politikanızdan farklı bir işlem uyguladıysa bu alan nedenini söyler. RFC 9990'daki değerler şunlardır: `local_policy` (alıcının yerel politikası), `mailing_list` (ileti bir e-posta listesinden gelmiş), `policy_test_mode` (kaydınızdaki `t` test etiketi), `trusted_forwarder` (bilinen bir yönlendirici) ve `other`.

Sıralamadaki yorumlar standarttaki alan tanımlarından çıkardığımız okuma önerileridir.

## Okurken bilmeniz gereken iki ayrıntı

Birincisi, bir iletide birden fazla DKIM imzası olabilir. RFC 9989'a göre imzalardan herhangi biri From alan adıyla hizalıysa ileti DMARC açısından geçer. RFC 9990 da bir iletideki bazı imzaların geçip bazılarının kalabileceğini ve raporlayanın hangi imzaları rapora ekleyeceğine dair bir öncelik sırası olduğunu yazar. Bu yüzden `auth_results` içinde başarısız bir imza görmek, iletinin DMARC'tan kaldığı anlamına gelmez.

İkincisi, politikayı rapor dönemi ortasında değiştirirseniz raporlar karışık görünebilir. RFC 9990'a göre alıcı, eski politikaya ya da iki politikanın karışımına dayanan tek bir rapor üretebilir; bu raporda yine de tek bir `policy_published` öğesi bulunur. Politika değişikliğinden sonraki bir iki günün raporlarını bu gözle okuyun.

## Politikayı sıkılaştırmak

Google belgesi, alıcı sunucuların iletilerinizi nasıl doğruladığını anladıkça politikayı `none` değerinden `quarantine` ya da `reject` değerine geçirmeyi önerir. RFC 9989 ise `p=reject` politikasının yönlendirme adresleri, rol adresleri ve e-posta listeleri gibi dolaylı ileti akışlarında sorun çıkarabileceği uyarısını yapar.

Bir sürüm farkına da dikkat edin. Google Workspace'in DMARC kurulum belgesi kademeli geçiş için `pct` etiketini önerir. RFC 9989 ise `pct` etiketini kaldırmış, bu işlevin bir kısmının yerine `t` (test modu) etiketini koymuştur. Bu fark nedeniyle kaydınızda hangi etiketi kullanacağınızı e-posta sağlayıcınızın güncel belgesine göre seçin.

E-postalarınız hâlâ spam klasörüne düşüyorsa [spam kontrol listemize](/blog/eposta-neden-spama-dusuyor) bakın. Kaydın DNS'teki yerini [DNS kayıt türleri yazımızda](/blog/dns-kayit-turleri) anlattık.

## Sıkça Sorulan Sorular

### Raporları elle okumak zorunda mıyım?

Hayır. Google, ham raporların okunmasının zor olabileceğini belirtir ve çok sayıda rapor alıyorsanız ya da okumakta yardıma ihtiyacınız varsa raporları alan, yöneten ve analiz eden bir üçüncü taraf DMARC hizmeti kullanmayı önerir.

### Rapor hiç gelmiyor, neden?

En sık neden DMARC kaydında `rua` etiketinin olmamasıdır; RFC 9989'a göre bu etiket yoksa alan sahibi toplu rapor istememiş sayılır. Raporlar başka bir alan adına gidiyorsa o alan adındaki `_report._dmarc` doğrulama kaydını da kontrol edin.

### Hata raporu (ruf) ile toplu rapor (rua) aynı şey mi?

Hayır. RFC 9989'a göre `rua` toplu raporlar, `ruf` ise belirli biçimlerde başarısız olan tek tek iletilerle ilgili ayrıntılı hata raporları için kullanılır.

## Kaynaklar

Erişim tarihi: 9 Aralık 2026.

- [RFC 9990, DMARC Aggregate Reporting](https://www.rfc-editor.org/rfc/rfc9990.html)
- [RFC 9989, Domain-Based Message Authentication, Reporting, and Conformance (DMARC)](https://www.rfc-editor.org/rfc/rfc9989.html)
- [Google Workspace Yardım, About DMARC reports](https://support.google.com/a/answer/10032472)
- [Google Workspace Yardım, Set up DMARC](https://support.google.com/a/answer/2466580)
