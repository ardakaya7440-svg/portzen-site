---
title: "Googlebot Nasıl Doğrulanır? Ters DNS ve IP Listesiyle Sahte Botu Ayırmak"
seoTitle: "Googlebot Nasıl Doğrulanır? Ters DNS Yöntemi"
slug: "googlebot-dogrulama-ters-dns"
category: "altyapi"
description: "Kayıtlardaki Googlebot isteği gerçek mi? Google'ın anlattığı ters DNS ve ileri DNS kontrolü, host komutu örnekleri ve IP aralığı JSON dosyalarıyla doğrulama."
keywords: ["googlebot nasıl doğrulanır", "googlebot ters dns", "sahte googlebot", "google crawler ip listesi", "googlebot ip doğrulama"]
publishedAt: "2026-12-08"
updatedAt: "2026-12-08"
author: "Arda Kaya"
relatedServices: ["sunucu-bakim-guvenlik", "web-tasarim"]
---

# Googlebot Nasıl Doğrulanır? Ters DNS ve IP Listesiyle Sahte Botu Ayırmak

Bir isteğin gerçekten Googlebot'tan gelip gelmediğini anlamak için kullanıcı aracı (user agent) satırına değil, isteğin geldiği IP adresine bakılır: adresin ters DNS adı Google'ın alanlarından birinde (googlebot.com, google.com ya da googleusercontent.com) olmalı ve bu ad ileri DNS sorgusunda aynı IP'ye geri çözülmelidir. Googlebot'un kendisi için bu ad googlebot.com altındadır; diğer iki alan Google'ın başka tarayıcı ve getiricilerine aittir. Google bu iki adımlı yöntemi [Google tarayıcılarını doğrulama belgesinde](https://developers.google.com/crawling/docs/crawlers-fetchers/verify-google-requests) anlatır ve tek seferlik kontroller için çoğu durumda yeterli sayar. Toplu kontrol içinse Google'ın yayımladığı IP aralığı dosyaları kullanılır.

Belgenin sayfasında "Last updated 2026-11-23 UTC" yazıyor; aşağıdaki adımlar 8 Aralık 2026'da okunan sürüme dayanıyor.

## Kullanıcı aracına neden güvenilmez?

Çünkü bu satırı isteği gönderen taraf kendisi yazar. Google'ın [yaygın tarayıcılar listesi](https://developers.google.com/crawling/docs/crawlers-fetchers/google-common-crawlers) Googlebot'un kullanıcı aracı dizelerini verirken hemen altına "Caution: The HTTP user agent string can be spoofed." uyarısını koyar: HTTP kullanıcı aracı dizesi taklit edilebilir. Google aynı belgelerde tarayıcılarının kendilerini üç şeyle tanıttığını yazar: HTTP kullanıcı aracı başlığı, isteğin kaynak IP adresi ve bu IP'nin ters DNS ana makine adı. İlki taklit edilebildiği için doğrulamada son ikisi kullanılır.

Kayıtlarınızda Googlebot görünce bakacağınız dize de belgede yazar. Googlebot Smartphone için dize "compatible; Googlebot/2.1; +http://www.google.com/bot.html" parçasını içerir; içindeki Chrome sürümü belgeye göre değişen bir yer tutucudur (W.X.Y.Z). Yani dizeyi tam eşleşmeyle aramak yerine "Googlebot" ifadesiyle süzmek, sonra IP'yi doğrulamak daha sağlam bir sıradır.

## Doğrulamadan önce neye ihtiyacınız var?

İki şey yeter: erişim kaydındaki IP adresi ve DNS sorgusu yapabilen bir komut satırı.

IP adresini kayıttan almak sunucuya göre değişir. nginx'in [günlük modülü belgesine](https://nginx.org/en/docs/http/ngx_http_log_module.html) göre yapılandırmada her zaman önceden tanımlı "combined" biçimi bulunur ve bu biçim satırın başına `$remote_addr` değişkenini, sonuna `$http_user_agent` değişkenini yazar. Yani combined biçimli bir nginx kaydında satırın ilk alanı isteği yapan adres, son tırnaklı alanı kullanıcı aracıdır. Sunucunuzun önünde bir ters vekil sunucu ya da CDN varsa kayıttaki ilk alan ziyaretçinin değil o katmanın adresi olabilir; bu durumda gerçek istemci adresinin hangi başlıkla iletildiğine bakmanız gerekir. Bu son cümle bizim çıkarımımızdır, kurulumunuza göre doğrulayın. Ters vekil sunucunun ne yaptığını [nginx reverse proxy yazımızda](/blog/nginx-reverse-proxy-nedir) anlattık.

Google'ın örneklerinde kullanılan komut `host`'tur. Komut, verilen IP için ters (PTR) sorgu, verilen ad için ileri sorgu yapar. Ters DNS'in IN-ADDR.ARPA alanıyla nasıl çalıştığı [DNS nedir yazımızda](/blog/dns-nedir-nasil-calisir) RFC'lere göre açıklanıyor.

## Elle doğrulama dört adımda nasıl yapılır?

Google'ın komut satırı yöntemi şu sırayı izler:

1. Kayıttaki IP adresi için `host` komutuyla ters DNS sorgusu yapın.
2. Dönen alan adının googlebot.com, google.com ya da googleusercontent.com olduğunu doğrulayın.
3. 1. adımda dönen ad için yine `host` komutuyla ileri DNS sorgusu yapın.
4. Dönen adresin kayıttaki özgün IP ile aynı olduğunu doğrulayın.

Belgedeki ilk örnek şöyledir:

```
host 66.249.66.1
1.66.249.66.in-addr.arpa domain name pointer crawl-66-249-66-1.googlebot.com.

host crawl-66-249-66-1.googlebot.com
crawl-66-249-66-1.googlebot.com has address 66.249.66.1
```

Ters sorgu googlebot.com altında bir ad döndürmüş, ileri sorgu aynı IP'ye geri gelmiş: istek doğrulanmış olur. Belge aynı kalıpla iki örnek daha verir; biri `geo-crawl-35-247-243-240.geo.googlebot.com`, diğeri `rate-limited-proxy-66-249-90-77.google.com` adına çözülen adreslerdir.

Dördüncü adım atlanmamalı. Ters DNS kaydını IP bloğunun sahibi yönetir; yalnız ters sorguya bakarak karar verirseniz, kendi IP'sine googlebot.com ile biten bir PTR yazabilen biri sizi yanıltabilir. İleri sorgu, adın gerçekten Google'ın alanında o IP'yi gösterdiğini sınar. Bu gerekçe bizim açıklamamızdır; Google adımları gerekçesiz sıralar.

## Hangi ad hangi tarayıcı türünü gösterir?

Google tarayıcılarını ve getiricilerini üç türe ayırır; ters DNS maskesi de türe göre değişir.

| Tür | Google'ın tanımı (özet) | Ters DNS maskesi | IP aralığı dosyası |
|---|---|---|---|
| Yaygın tarayıcılar | Googlebot gibi; otomatik taramalarda robots.txt kurallarına her zaman uyar | `crawl-***-***-***-***.googlebot.com` ya da `geo-crawl-***-***-***-***.geo.googlebot.com` | common-crawlers.json |
| Özel durum tarayıcıları | AdsBot gibi; site ile ürün arasında erişim anlaşması olan ya da kötüye kullanıma özgü tarama; robots.txt'e uyabilir de uymayabilir de | `rate-limited-proxy-***-***-***-***.google.com` | special-crawlers.json |
| Kullanıcının tetiklediği getiriciler | Getirmeyi son kullanıcının başlattığı araçlar; örnek Google Site Verifier; robots.txt kurallarını yok sayar | `***-***-***-***.gae.googleusercontent.com` ya da `google-proxy-***-***-***-***.google.com` | user-triggered-fetchers.json, user-triggered-fetchers-google.json, user-triggered-agents.json |

Tablonun pratik sonucu şudur: googleusercontent.com ile biten bir ad her zaman Googlebot değildir. Belgeye göre user-triggered-fetchers.json dosyasındaki IP'ler gae.googleusercontent.com adlarına çözülür ve bu adresler örneğin Google Cloud üzerinde çalışan bir sitenin, kendi kullanıcısının isteğiyle dış RSS beslemelerini getirmesi gibi durumlarda kullanılır. Doğrulama "istek Google altyapısından geldi" sonucunu verir; isteği hangi ürünün yaptığını adın biçiminden okursunuz.

Robots.txt davranışındaki fark da burada önem kazanır. Yaygın tarayıcılar otomatik taramada kurallarınıza uyar, kullanıcının tetiklediği getiriciler uymaz. Robots.txt'te kapattığınız bir yola Google kaynaklı bir istek geldiyse önce türüne bakın. Kuralların nasıl yazıldığı [robots.txt rehberimizde](/blog/robots-txt-nedir-nasil-yazilir) var.

## Çok sayıda IP'yi otomatik nasıl kontrol edersiniz?

Büyük ölçekli kontrolde Google, tarayıcının IP adresini yayımlanmış Google IP listeleriyle eşleştirmeyi önerir. Her tür için ayrı bir JSON dosyası vardır: yaygın tarayıcılar, AdsBot gibi özel tarayıcılar, kullanıcının tetiklediği getiriciler (kullanıcılar ve Google için ayrı) ve kullanıcının tetiklediği ajanlar. Belgeye göre bu dosyalardaki IP adresleri CIDR biçimindedir.

Yaygın tarayıcılar dosyası şu adrestedir: `https://developers.google.com/static/crawling/ipranges/common-crawlers.json`. Dosyada bir `creationTime` alanı ve `ipv4Prefix` ya da `ipv6Prefix` anahtarlı öğelerden oluşan bir `prefixes` dizisi bulunur; yani listede hem IPv4 hem IPv6 blokları yer alır. Liste zamanla değişebildiği için onu bir kez indirip kalıcı bir engelleme ya da izin listesine gömmek yerine düzenli aralıklarla yeniden çekmek daha güvenlidir; bu bizim önerimizdir, Google belgede bir yenileme sıklığı vermez.

Otomatik eşleştirmenin mantığı basittir: kayıttaki IP'nin, JSON dosyasındaki CIDR bloklarından birinin içinde olup olmadığına bakılır. Bunu ister bir betikle ister güvenlik duvarı ya da CDN kuralıyla yapın, kaynağın Google'ın kendi dosyası olması gerekir.

Google, Dialogflow web kancaları gibi başka Google IP adreslerinden gelen erişimler için de genel Google IP listesine (`https://www.gstatic.com/ipranges/goog.json`) bakılmasını söyler. Bu genel liste Googlebot'a özgü değildir; bir IP'nin orada olması onun tarayıcı olduğunu göstermez.

## Doğrulama sonucuna göre ne yapılır?

Ters ve ileri sorgu tutarsa istek Google'dan gelmiştir. Googlebot sunucunuzu yoruyorsa engellemek yerine Google'ın önerdiği yola bakın: [Google tarayıcılarına genel bakış belgesi](https://developers.google.com/crawling/docs/crawlers-fetchers/overview-google-crawlers), sitenizin tarama isteklerine yetişemediği durumda tarama hızını düşürebileceğinizi ve tarayıcılara uygunsuz HTTP yanıt kodu göndermenin sitenizin Google ürünlerinde görünüşünü etkileyebileceğini yazar.

Tutmazsa, yani kullanıcı aracında Googlebot yazdığı halde ters ad Google alanlarından biri değilse ya da ileri sorgu başka bir adrese çıkıyorsa, istek Google'dan gelmemiştir. Bu istekleri nasıl ele alacağınız (hız sınırı, engelleme, yalnız izleme) sizin güvenlik kararınızdır. Kural yazarken engellemeyi kullanıcı aracına göre değil doğrulama sonucuna göre kurun; aksi halde gerçek Googlebot'u da kesebilirsiniz.

Aynı belgede bir ayrıntı daha var: Google'ın tarayıcıları dünyanın birçok veri merkezine dağıtılmış binlerce makinede çalıştığı için kayıtlarınızda birçok farklı IP'den gelen ziyaret görmeniz olağandır. Google çoğunlukla ABD'deki IP adreslerinden çıkış yapar; sitenin ABD'den gelen istekleri engellediğini fark ederse başka ülkelerdeki adreslerden taramayı deneyebilir. Ülke bazlı engelleme kuralı kullanıyorsanız bu davranışı hesaba katın.

Yapay zekâ botlarının doğrulaması aynı mantıkla ama şirketlerin kendi yayımladığı listelerle yapılır. OpenAI botları için durum [OpenAI botları yazımızda](/blog/openai-botlari-farki) anlatılıyor.

## Sıkça Sorulan Sorular

### Googlebot'u yalnız IP listesine bakarak doğrulayabilir miyim?

Evet. Google iki yöntem sunar: tek seferlik bakışlar için komut satırıyla ters ve ileri DNS sorgusu, büyük ölçekli kontrol için IP'yi yayımlanmış JSON listeleriyle eşleştirme. Listeyle eşleştirmede güncel dosyayı kullandığınızdan emin olun.

### Ters DNS adı google.com ile bitiyor; bu istek Googlebot mu?

Her zaman değil. Google'ın tablosuna göre rate-limited-proxy ile başlayan google.com adları özel durum tarayıcılarına (AdsBot gibi), google-proxy ile başlayanlar kullanıcının tetiklediği getiricilere aittir. Googlebot gibi yaygın tarayıcılar googlebot.com altındaki crawl- ya da geo-crawl- adlarını kullanır.

### IPv6 adresinden gelen istek nasıl doğrulanır?

Aynı adımlarla. Google'ın komut satırı adımları yalnız "erişen IP adresi" der, IPv4 ile IPv6 arasında ayrım yapmaz; yaygın tarayıcılar JSON dosyasında da IPv6 blokları bulunur. IPv6 adreslerinin ters eşlemesi IP6.ARPA alanında tutulur; DNS yazımız bu alanı RFC 9499'a dayanarak kısaca anar.

## Kaynaklar

Erişim tarihi: 8 Aralık 2026.

- [Google Crawling Infrastructure, Verify requests from Google crawlers and fetchers](https://developers.google.com/crawling/docs/crawlers-fetchers/verify-google-requests) ("Last updated 2026-11-23 UTC")
- [Google Crawling Infrastructure, Google's common crawlers](https://developers.google.com/crawling/docs/crawlers-fetchers/google-common-crawlers) ("Last updated 2026-12-04 UTC")
- [Google Crawling Infrastructure, Overview of Google crawlers and fetchers](https://developers.google.com/crawling/docs/crawlers-fetchers/overview-google-crawlers) ("Last updated 2026-06-12 UTC")
- [Google, common-crawlers.json](https://developers.google.com/static/crawling/ipranges/common-crawlers.json)
- [nginx, Module ngx_http_log_module](https://nginx.org/en/docs/http/ngx_http_log_module.html)
