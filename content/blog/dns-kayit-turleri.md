---
title: "DNS Kayıt Türleri: A, AAAA, CNAME, MX, TXT ve NS Ne İşe Yarar?"
seoTitle: "DNS Kayıt Türleri: A, AAAA, CNAME, MX, TXT"
slug: "dns-kayit-turleri"
category: "altyapi"
description: "A, AAAA, CNAME, MX, TXT ve NS kayıtları ne işe yarar? RFC'lere göre her kaydın tanımı, CNAME'in kısıtları, MX önceliği ve TXT'nin kullanım alanları."
keywords: ["dns kayıt türleri", "a kaydı nedir", "cname kaydı nedir", "mx kaydı nedir", "txt kaydı nedir"]
publishedAt: "2026-12-08"
updatedAt: "2026-12-08"
author: "Arda Kaya"
relatedServices: ["hosting-cozumleri", "sunucu-bakim-guvenlik"]
---

# DNS Kayıt Türleri: A, AAAA, CNAME, MX, TXT ve NS Ne İşe Yarar?

DNS kayıt türü, bir alan adı için DNS'te tutulan bilginin ne tür bir bilgi olduğunu belirten etikettir: bir IP adresi mi, başka bir ad mı, e-posta sunucusu mu, yoksa serbest metin mi. DNS'in temel belirtimi [RFC 1035](https://www.rfc-editor.org/rfc/rfc1035) her kaynak kaydının (resource record) bir türü olduğunu tanımlar ve A, NS, CNAME, SOA, PTR, MX ve TXT gibi türleri sayısal değerleriyle listeler. IPv6 adresleri için kullanılan AAAA türü sonradan [RFC 3596](https://www.rfc-editor.org/rfc/rfc3596) ile eklenmiştir.

Alan adı paneline girip "kayıt ekle" dediğinizde açılan listedeki seçenekler bunlardır. Bu yazı en sık kullanılan altı türü, ilgili RFC'lerdeki tanımlarına ve sık yapılan hatalara göre anlatıyor. DNS'in genel işleyişini ve TTL'i [DNS nedir yazımızda](/blog/dns-nedir-nasil-calisir) ele aldık. Kaynaklar 8 Aralık 2026'da okundu.

## Altı kayıt türü bir bakışta

| Tür | RFC'deki tanım | Tipik kullanım |
|---|---|---|
| A | Bir ana makine adresi (32 bit IPv4 adresi) | Alan adını sunucunun IPv4 adresine bağlamak |
| AAAA | Tek bir IPv6 adresi | Alan adını sunucunun IPv6 adresine bağlamak |
| CNAME | Bir takma adın asıl (kanonik) adı | `www` gibi bir adı başka bir ada yönlendirmek |
| MX | Posta değişimi (mail exchange) | Alan adına gelen e-postanın hangi sunucuya gideceği |
| TXT | Metin dizileri | Doğrulama kodları, SPF gibi e-posta politikaları |
| NS | Yetkili ad sunucusu | Alan adının hangi DNS sunucularında tutulduğu |

## A ve AAAA: adı adrese bağlamak

RFC 1035'e göre A kaydının verisi 32 bitlik bir İnternet adresidir, yani bir IPv4 adresidir. Belirtim birden çok İnternet adresi olan ana makinelerin birden çok A kaydı olacağını da yazar; aynı ad için birden fazla A kaydı tanımlamak bu yüzden geçerlidir.

RFC 3596'ya göre AAAA, İnternet sınıfına özgü ve tek bir IPv6 adresi saklayan kayıt türüdür; IANA'nın atadığı tür değeri 28'dir. Sunucunuzun IPv6 adresi varsa A kaydının yanına bir AAAA kaydı eklenir.

## CNAME: bir adı başka bir ada yönlendirmek

RFC 1035'e göre CNAME kaydı, sahibi olduğu ad için kanonik ya da asıl adı belirtir ve sahibi olan ad bir takma addır. Örneğin `www.ornek.com` için `ornek.com`'u gösteren bir CNAME, `www`'nin bir takma ad olduğunu söyler; RFC 1035'e göre ad sunucuları bazı durumlarda sorguyu kanonik ad üzerinden yeniden başlatabilir; yani çözümleyici asıl adın kayıtlarına bakarak yanıtı tamamlar.

CNAME'in en önemli kuralı [RFC 1034](https://www.rfc-editor.org/rfc/rfc1034)'te yazılıdır: bir düğümde CNAME kaydı varsa orada başka veri bulunmamalıdır. RFC'ye göre bu kural, kanonik ad ile takma adlarının verisinin farklı olamamasını ve önbellekteki bir CNAME'in diğer kayıt türleri için yetkili sunucuya sormadan kullanılabilmesini sağlar.

Bu kuralın pratik sonucu şudur: alan adının kendisinde (kök, yani `ornek.com`) zaten NS ve SOA kayıtları bulunduğu için oraya CNAME eklenmez; CNAME genellikle `www` ya da `blog` gibi alt adlarda kullanılır. Bu çıkarım bizimdir ve RFC 1034'teki kuraldan gelir; kökte bir yönlendirme gerekiyorsa DNS sağlayıcınızın bu durum için ne önerdiğine bakın.

## MX: e-postanın gideceği sunucu

RFC 1035'e göre MX kaydının iki alanı vardır. Tercih (preference) alanı, aynı sahip addaki diğer MX kayıtları arasında bu kayda verilen önceliği belirten 16 bitlik bir tam sayıdır ve düşük değerler tercih edilir. Değişim (exchange) alanı ise sahip ad için posta değişimi yapmaya istekli ana makineyi belirtir.

Yani `10 mx1.ornek.com` ve `20 mx2.ornek.com` şeklinde iki MX kaydı varsa, gönderen sunucular önce önceliği 10 olanı dener. İş e-postası hizmeti kullanıyorsanız MX değerlerini sağlayıcınız verir.

[RFC 2181](https://www.rfc-editor.org/rfc/rfc2181)'in 10.3 bölümü burada sık yapılan bir hatayı yasaklar: MX kaydının değerindeki alan adı bir takma ad olmamalıdır. RFC'ye göre bu ad bir ya da daha fazla adres kaydına sahip olmalıdır ve başka kayıtları olabilir ama asla CNAME kaydı olamaz. Aynı kural NS kayıtlarının değeri için de geçerlidir.

## TXT: serbest metin ve doğrulama kayıtları

RFC 1035'e göre TXT kayıtları açıklayıcı metin tutmak için kullanılır ve metnin anlamı bulunduğu alana bağlıdır. Belirtime göre TXT verisi bir ya da daha fazla karakter dizisinden oluşur; her dizi bir uzunluk baytı ve ardından gelen karakterlerden oluşur ve uzunluk baytı dahil en fazla 256 bayt olabilir. Uzun bir değer bu yüzden birden fazla diziye bölünerek yazılır.

Bugün TXT kayıtlarının en yaygın kullanımı iki gruptur:

- E-posta kimlik doğrulaması. [RFC 7208](https://www.rfc-editor.org/rfc/rfc7208)'e göre SPF kayıtları yalnız DNS TXT kaydı olarak yayımlanmalıdır; SPF'in deneysel döneminde desteklenen başka kayıt türlerinin kullanımı sona ermiştir. SPF kaydının nasıl yazıldığını [ayrı bir yazıda](/blog/spf-kaydi-nasil-yazilir) anlattık.
- Sahiplik doğrulaması. Google Search Console gibi hizmetler alan adı sahipliğini bir TXT kaydıyla doğrular; adımlarını [Search Console kurulumu yazımızda](/blog/google-search-console-kurulumu) ele aldık.

## NS: alan adını hangi sunucular yönetiyor?

RFC 1035'e göre NS kaydı yetkili bir ad sunucusunu belirtir. Alan adınızın kayıtlarını hangi DNS sağlayıcısında düzenlediğinizi NS kayıtları belirler. Alan adını bir sağlayıcıdan aldığınız hâlde DNS'i başka bir sağlayıcıda yönetiyorsanız, NS kayıtları o sağlayıcının sunucularını gösterir; bu durumda diğer kayıtları da orada düzenlemeniz gerekir.

Yukarıda değinildiği gibi RFC 2181'e göre NS kaydının değeri de bir takma ad olmamalıdır.

NS kayıtlarının yanında her bölgede bir de SOA kaydı bulunur. RFC 1035'teki tür listesine göre SOA bir yetki bölgesinin başlangıcını işaretler. CNAME kuralı yüzünden kökte CNAME kullanılamamasının nedenlerinden biri de bu kayıttır.

## Kayıt değiştirmeden önce

DNS değişiklikleri önbellekler yüzünden hemen her yerde görünmez; kaydın TTL değeri ne kadar uzunsa eski değer o kadar uzun süre görülebilir. Bu konuyu ve TTL'i [DNS nedir yazımızda](/blog/dns-nedir-nasil-calisir) ayrıntılı anlattık.

Bu yazıda ele almadığımız iki tür daha sık karşınıza çıkabilir. PTR kaydı RFC 1035'te bir alan adı işaretçisi olarak tanımlanır ve IP adresinden ada giden ters sorgularda kullanılır; Googlebot'un kimliğini doğrulamak için nasıl kullanıldığını [Googlebot doğrulama yazımızda](/blog/googlebot-dogrulama-ters-dns) gösterdik. CAA kaydı ise alan adınız için hangi sertifika yetkililerinin sertifika verebileceğini sınırlar; [CAA kaydı yazımızda](/blog/caa-kaydi-nedir) anlattık.

## Sıkça Sorulan Sorular

### Aynı ad için hem A hem CNAME kaydı olabilir mi?

Hayır. RFC 1034'e göre bir düğümde CNAME kaydı varsa orada başka veri bulunmamalıdır; bu yüzden aynı ad için hem CNAME hem A kaydı tanımlanmaz.

### MX kaydı bir CNAME'i gösterebilir mi?

RFC 2181'e göre hayır. MX kaydının değerindeki ad bir takma ad olmamalı, doğrudan adres kayıtlarına sahip olmalıdır.

### Bir alan adında birden fazla TXT kaydı olabilir mi?

Evet. RFC 2181'e göre çoğu kayıt türü aynı ad, sınıf ve türle ama farklı veriyle birden fazla kez bulunabilir; böyle bir gruba kaynak kayıt kümesi (RRset) denir. Ancak her kaydı kullanan protokolün kendi kuralları vardır; RFC 7208'e göre bir alan adının SPF denetiminde birden fazla kaydın seçilmesine yol açacak kayıtları olmamalıdır ve birden fazla SPF kaydı bulunursa denetim kalıcı hata (permerror) sonucu verir.

## Kaynaklar

Erişim tarihi: 8 Aralık 2026.

- [RFC 1034, Domain Names: Concepts and Facilities](https://www.rfc-editor.org/rfc/rfc1034)
- [RFC 1035, Domain Names: Implementation and Specification](https://www.rfc-editor.org/rfc/rfc1035)
- [RFC 2181, Clarifications to the DNS Specification](https://www.rfc-editor.org/rfc/rfc2181)
- [RFC 3596, DNS Extensions to Support IP Version 6](https://www.rfc-editor.org/rfc/rfc3596)
- [RFC 7208, Sender Policy Framework (SPF)](https://www.rfc-editor.org/rfc/rfc7208)
