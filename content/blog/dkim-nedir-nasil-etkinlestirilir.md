---
title: "DKIM Nedir, Nasıl Etkinleştirilir? Anahtar Çifti, Seçici ve DNS Kaydı Adım Adım"
seoTitle: "DKIM Nedir, Nasıl Etkinleştirilir?"
slug: "dkim-nedir-nasil-etkinlestirilir"
category: "altyapi"
description: "DKIM nedir, e-postanızı nasıl imzalar? Anahtar çifti üretme, seçici (selector), _domainkey TXT kaydı, Google Workspace adımları ve doğrulama."
keywords: ["dkim nedir", "dkim kaydı nasıl eklenir", "dkim selector nedir", "google workspace dkim", "domainkey txt kaydı"]
publishedAt: "2026-12-09"
updatedAt: "2026-12-09"
author: "Arda Kaya"
relatedServices: ["sunucu-bakim-guvenlik", "hosting-cozumleri"]
---

# DKIM Nedir, Nasıl Etkinleştirilir? Anahtar Çifti, Seçici ve DNS Kaydı Adım Adım

DKIM (DomainKeys Identified Mail), bir alan adının sahibinin gönderilen bir e-postanın sorumluluğunu kriptografik bir imzayla üstlenmesini sağlayan standarttır. [RFC 6376](https://www.rfc-editor.org/rfc/rfc6376.html)'ya göre bu sorumluluk iddiası, iletiye eklenen bir imza ve imzalayan alan adının DNS'inden alınan açık anahtarla doğrulanır. Gönderen sunucu her iletiyi özel anahtarla imzalar; alıcı sunucu açık anahtarı DNS'ten çekip imzayı kontrol eder.

Bu yazı DKIM'in nasıl çalıştığını kısaca anlatıyor, ardından anahtar üretmekten doğrulamaya kadar adımları veriyor. Adımlar [Google Workspace'in DKIM kurulum belgesine](https://support.google.com/a/answer/174124) göre yazıldı; başka bir e-posta sağlayıcısı kullanıyorsanız sıralama aynı, ekranlar farklıdır. Kaynaklar 9 Aralık 2026'da okundu.

## DKIM nasıl çalışır?

Google Workspace belgesi süreci iki anahtarla anlatır:

- Açık anahtar: Alan adınızın DNS'inde bir TXT kaydı olarak durur.
- Özel anahtar: E-posta sunucunuza yüklenir ve giden her iletiye bir DKIM imzası ekler.

Alıcının sunucusu, DKIM TXT kaydından açık anahtarı alır ve onunla imzayı okuyup iletiyi doğrular.

RFC 6376'ya göre DKIM, imzalayanın kimliğini iletinin yazarı olarak görünen kişiden ayırır. İmzalayan; yazarın kuruluşu, bir aktarım sunucusu ya da onların adına çalışan biri olabilir. Bu yüzden DKIM'in tek başına "From satırındaki adres gerçek" anlamına gelmediğini bilmek gerekir. From alan adıyla bağlantıyı DMARC kurar; bunu [DMARC raporu yazımızda](/blog/dmarc-raporu-nasil-okunur) anlattık.

## Seçici (selector) nedir?

RFC 6376'ya göre bir alan adının aynı anda birden fazla açık anahtar kullanabilmesi için anahtar ad alanı "seçici" adı verilen parçalara bölünür. Standart, seçicilerin ofis konumlarını, imzalama tarihini ya da tek bir kullanıcıyı gösterebileceğini örnek verir. Seçiciler, örneğin bir reklam sağlayıcısına belirli bir süre için imzalama yetkisi vermek gibi durumlarda gerekir.

Anahtarlar DNS'te `_domainkey` adlı bir alt alanda durur. Standarttaki örneğe göre imzadaki alan adı `d=example.com` ve seçici `s=foo.bar` ise alıcı sunucu açık anahtarı `foo.bar._domainkey.example.com` adresinden sorgular.

Bu, bir işletmenin hem Google Workspace hem de bir bülten servisi üzerinden e-posta gönderebilmesini sağlar: her hizmet kendi seçicisiyle ayrı bir anahtar yayımlar. Bu açıklama standarttaki "birden fazla eşzamanlı anahtar" ilkesinin bir uygulamasıdır.

## Adım 1: Anahtar çiftini üretin

Google Workspace kullanıyorsanız anahtar Yönetici Konsolu'nda üretilir: Uygulamalar, Google Workspace, Gmail, ardından "E-postanın kimliğini doğrula" (Authenticate email). Belgeye göre bu işlem için süper yönetici olarak oturum açmanız gerekir ve Gmail'i kuruluşunuz için açtıktan sonra anahtarı alabilmek için 24 ile 72 saat beklemeniz gerekebilir.

Üretirken iki seçim yaparsınız:

| Ayar | Seçenekler | Belgenin önerisi |
|---|---|---|
| Anahtar uzunluğu | 2048 veya 1024 bit | Alan adı sağlayıcınız destekliyorsa 2048; uzun anahtarlar daha güvenlidir |
| Seçici öneki | Varsayılan `google` | Alan adınızda `google` önekli bir DKIM anahtarı zaten varsa farklı bir önek girin |

Anahtar uzunluğu için standart da aynı yöndedir. DKIM'in algoritma kurallarını güncelleyen [RFC 8301](https://www.rfc-editor.org/rfc/rfc8301.html)'e göre imzalayanlar en az 1024 bitlik RSA anahtarları kullanmak zorundadır ve 2048 bit ya da daha uzun anahtar kullanmaları önerilir. Aynı belge rsa-sha1 algoritmasının imzalamada kullanılmamasını şart koşar.

Google Workspace dışındaysanız belge, önce test iletisi gönderip ileti kaynağındaki DKIM-Signature başlığında `s` değerini bularak seçiciyi öğrenmeyi, sonra alan adı, anahtar uzunluğu ve seçiciyle anahtar çiftini üretmeyi tarif eder. Özel anahtar e-posta sunucusunun yapılandırmasına, açık anahtar alan adına eklenir.

Belgeye göre alan adınızda DKIM zaten varsayılan olarak kurulu olabilir ya da alan adını Google Workspace'e kaydolurken bir Google iş ortağından aldıysanız kurulum gerekmeyebilir. Alan adı sağlayıcınız Squarespace ise anahtar otomatik olarak DNS'e eklenir.

## Adım 2: Açık anahtarı DNS'e ekleyin

Alan adınızın DNS yönetim sayfasında yeni bir TXT kaydı oluşturun:

| Alan | Değer |
|---|---|
| Tür | TXT |
| Ana bilgisayar (Host) | Seçici, ardından `._domainkey`; örneğin `google._domainkey` |
| Değer | `v=DKIM1; k=rsa; p=` ve ardından anahtarınız |

TXT kaydının ne olduğunu [DNS kayıt türleri yazımızda](/blog/dns-kayit-turleri) anlattık. Belge şu noktalara dikkat çeker:

- Bazı alan adı sağlayıcıları TXT kaydının uzunluğunu sınırlar; 2048 bitlik anahtar bu sınıra takılabilir.
- Birden fazla alan adınız varsa her biri için Yönetici Konsolu'ndan ayrı bir anahtar almanız gerekir.
- Kayıt eklendikten sonra DKIM kimlik doğrulamasının çalışmaya başlaması 48 saate kadar sürebilir.

RFC 6376'ya göre `p=` değeri boş bırakılırsa bu, açık anahtarın iptal edildiği anlamına gelir. Eski bir anahtarı kullanımdan kaldırırken bu kural işe yarar.

## Adım 3: Kimlik doğrulamayı başlatın ve test edin

Yönetici Konsolu'nda aynı sayfada alan adını seçip "Kimlik doğrulamayı başlat" (Start authentication) düğmesine basın. Belgeye göre kurulum doğru çalışıyorsa sayfanın üstündeki durum "Authenticating email with DKIM" olarak değişir.

Test için belge şunu önerir: Gmail ya da Google Workspace kullanan birine bir e-posta gönderin. Kendinize test iletisi göndererek DKIM'in açık olduğunu doğrulayamazsınız. Alıcının gelen kutusunda iletinin tüm başlığını açın (Gmail'de Yanıtla'nın yanındaki menüden "Orijinali göster") ve Authentication-Results satırına bakın. Sonuç `DKIM=pass` ya da `DKIM=OK` gibi bir ifade içermelidir. Başlıkta DKIM satırı hiç yoksa iletiler imzalanmıyordur.

## Anahtarı değiştirmek

Seçiciler anahtar değişimini de kolaylaştırır. RFC 6376 seçici adlarına örnek olarak imzalama tarihini (örneğin "january2005", "february2005") verir; yani yeni bir anahtarı yeni bir seçiciyle yayımlayıp imzalamayı ona geçirebilir, eski kaydı ise bir süre sonra kaldırabilirsiniz. Eski anahtarı geçersiz kılmak için standart, kaydın `p=` değerini boş bırakmayı tanımlar; boş değer anahtarın iptal edildiği anlamına gelir. Bu sıralama, standarttaki iki kuralı bir araya getiren bir öneridir.

## İmzayı bozan durumlar

Google belgesine göre giden iletileri değiştiren bir giden ağ geçidi (outbound gateway), örneğin her iletinin altına bir altbilgi ekliyorsa DKIM'i bozabilir; bu ayarların DKIM ile çakışmadığını doğrulamanız gerekir. RFC 6376 ise aktarım sunucularının genellikle ileti içeriğinde önemli bir değişiklik yapmadığını ve bu yüzden imzayı koruduğunu yazar. Buradan, ileti yolda değiştirildiğinde imzanın doğrulamadan geçemeyebileceği sonucu çıkar; bu bizim çıkarımımızdır.

E-postalarınız hâlâ spam klasörüne düşüyorsa diğer nedenleri [spam kontrol listemizde](/blog/eposta-neden-spama-dusuyor) topladık. SPF tarafını [SPF kaydı yazımızda](/blog/spf-kaydi-nasil-yazilir) anlattık.

## Sıkça Sorulan Sorular

### DKIM zorunlu mu?

Google'ın belgesine göre kişisel Gmail hesaplarına e-posta gönderen herkesin SPF ya da DKIM'den en az birini kurması gerekir. Günde 5.000'den fazla ileti gönderen toplu göndericiler için SPF, DKIM ve DMARC'ın üçü de zorunludur.

### Birden fazla hizmetten e-posta gönderiyorum, her biri için ayrı DKIM mi gerekir?

Standart buna izin verir: seçiciler sayesinde bir alan adı aynı anda birden fazla açık anahtar yayımlayabilir. Her hizmetin kendi seçicisi ve kaydı olur. Hizmetin size hangi seçiciyi ve kaydı verdiğini kendi belgesinden öğrenin.

### 2048 bitlik anahtarı DNS'e ekleyemiyorum, neden?

RFC 8301 bunun nedenini açıklar: yaygın kullanılan DNS yapılandırma yazılımları bir TXT kaydında yalnızca tek bir 256 baytlık metin parçasını işleyebildiği için, 1024 bitten belirgin biçimde uzun RSA anahtarları 256 bayta sığmaz. Google'ın belgesi de bazı alan adı sağlayıcılarının TXT kaydı uzunluğunu sınırladığını yazar. Sağlayıcınız uzun kaydı desteklemiyorsa Google belgesine göre 1024 bitlik anahtarı seçebilirsiniz.

### DKIM kurduktan sonra ne yapmalıyım?

Google, SPF ve DMARC'ı da kurmanızı önerir. İsteğe bağlı olarak kuruluş logonuzun iletilerde görünmesi için BIMI'yi de değerlendirebilirsiniz.

## Kaynaklar

Erişim tarihi: 9 Aralık 2026.

- [RFC 6376, DomainKeys Identified Mail (DKIM) Signatures](https://www.rfc-editor.org/rfc/rfc6376.html)
- [RFC 8301, Cryptographic Algorithm and Key Usage Update to DKIM](https://www.rfc-editor.org/rfc/rfc8301.html)
- [Google Workspace Yardım, Set up DKIM](https://support.google.com/a/answer/174124)
