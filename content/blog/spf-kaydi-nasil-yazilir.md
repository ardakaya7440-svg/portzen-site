---
title: "SPF Kaydı Nasıl Yazılır? Mekanizmalar, Niteleyiciler ve Sınırlar"
seoTitle: "SPF Kaydı Nasıl Yazılır? Mekanizma ve Sınırlar"
slug: "spf-kaydi-nasil-yazilir"
category: "altyapi"
description: "SPF kaydı: RFC 7208'e göre mekanizmalar, niteleyiciler, 10 DNS sorgusu sınırı, -all ile ~all ve çok göndericili kayıt örnekleri. Yanlış kayıt teslimi bozabilir."
keywords: ["spf kaydı nasıl yazılır", "spf kaydı nedir", "v=spf1 include", "spf -all ~all farkı", "spf 10 dns sorgusu sınırı"]
publishedAt: "2026-12-07"
updatedAt: "2026-12-07"
author: "Arda Kaya"
relatedServices: ["web-tasarim"]
---

# SPF Kaydı Nasıl Yazılır? Mekanizmalar, Niteleyiciler ve Sınırlar

Yanlış bir SPF kaydı iletilerinizin teslimini bozabilir. RFC 7208, "fail" sonuçlarının SMTP işlemi sırasında iletileri reddetmek için kullanılabileceğini yazar ("SPF "fail" results can be used to reject messages during the SMTP transaction") ve bu reddin meşru e-postayı reddetme riski taşıdığını ekler. Kaydınızda olmayan bir göndericinin iletileri de risk altındadır: Google Workspace yardımı, yeni bir posta sunucusu ya da üçüncü taraf gönderici kullanmaya başladığınızda SPF kaydınızı güncellemezseniz yeni göndericilerin iletilerinin spam olarak işaretlenebileceğini söyler ("Otherwise, messages sent by the new senders could be marked as spam").

SPF kaydı, hangi sunucuların bir alan adını "HELO" ve "MAIL FROM" kimlikleri için kullanmaya yetkili olduğunu, hangilerinin olmadığını bildiren bir DNS kaydıdır ("An SPF record is a DNS record that declares which hosts are, and are not, authorized to use a domain name for the "HELO" and "MAIL FROM" identities"). [RFC 7208](https://www.rfc-editor.org/rfc/rfc7208.txt) Nisan 2014'te yayımlanmış bir Internet Standards Track belgesidir; RFC 4408'i geçersiz kılar ve RFC Editor'ın bilgi sayfasına göre RFC 8616, RFC 7372 ve RFC 8553 tarafından güncellenmiştir. Bu üç güncelleme belgesi okunmadı. Google Workspace yardımının [SPF kurulumu sayfası](https://support.google.com/a/answer/33786) 3 Aralık 2026'da güncellenmiş (erişim: 7 Aralık 2026); sayfadaki kayıtlar ve adımlar Google Workspace kullanıcıları içindir.

DKIM, DMARC ve hizalama için [e-posta spam kontrol listesine](/blog/eposta-neden-spama-dusuyor), hata kodları için [bounce yazısına](/blog/eposta-geri-sekmesi-bounce) bakın. RFC 7208 metninde DMARC, DKIM ya da Gmail gönderici gereksinimi geçmez.

## Önce tüm göndericilerinizi belirleyin

Google'ın SPF kurulumundaki ilk adım, e-posta gönderen tüm göndericileri belirlemektir. Kaydınız, kuruluşunuz (alan adınız) için e-posta gönderen tüm sunucuların alan adlarını (ya da IP adreslerini) içermelidir ("Your SPF record should include the domains (or IP addresses) of all servers that send email for your organization (domain)"). Google göndericilere şu örnekleri verir:

- Web sunucuları
- Şirket içi posta sunucuları (örneğin Microsoft Exchange)
- Barındırma (hizmet) sağlayıcınızın kullandığı posta sunucuları
- Giden posta ağ geçitleri
- Otomatik e-posta gönderen hizmetler (örneğin "Contact us" formları)
- Alan adınız için e-posta gönderen üçüncü taraf sağlayıcılar ya da hizmetler

Google bu bilgiyi web sitesi yöneticinizden ya da üçüncü taraf hizmetlerden almanız gerekebileceğini yazar.

## Mevcut kaydı okuyun, ikinci kayıt eklemeyin

RFC 7208 aynı sahip adı için birden çok SPF kaydına izin vermez ("multiple SPF records are not permitted for the same owner name"); kalan küme birden fazla kayıt içeriyorsa değerlendirme "permerror" sonucuyla biter. Bu kural [e-posta spam kontrol listesinde](/blog/eposta-neden-spama-dusuyor) da özetlendi. Google Workspace yardımı da SPF kayıtlarının her zaman v=spf1 etiketiyle başladığını yazar. SPF kayıtları yalnızca DNS TXT (tip 16) kaynak kaydı olarak yayımlanır ("SPF records MUST be published as a DNS TXT (type 16) Resource Record (RR) [RFC1035] only").

Bu yüzden akış şöyledir:

1. DNS yönetim panelinizde alan adınızın TXT kayıtlarını listeleyin ve `v=spf1` ile başlayan kaydı bulun. Google, alan adınızda SPF'in varsayılan olarak zaten kurulu olabileceğini ya da alan adını Google Workspace'e kaydolurken bir Google ortağından aldıysanız SPF kurmanız gerekmediğini yazar.
2. Mevcut kaydın içindeki her değeri (`include:`, `ip4:`, `mx` ve benzerleri) aynen bir yere kopyalayın. Bu hem yedeğinizdir hem karşılaştırma listenizdir.
3. Her değeri göndericiler listenizle eşleştirin. Listede olup kayıtta bulunmayan göndericileri not edin.
4. Eksik göndericileri aynı kayda ekleyin ve yeni `include:` terimlerini kaydın sonundaki `all` mekanizmasından ÖNCE yazın: RFC'ye göre `all`'dan sonra listelenen mekanizmalar hiç test edilmez ve yok sayılır ("Mechanisms listed after "all" MUST be ignored"); kayıtta `all` varsa her `redirect` değiştiricisi de yok sayılır. Yeni bir kayıt oluşturmayın: tek kayıtta birleştirin.
5. Kayıtta artık kullanılmayan gönderici varsa çıkarın; Google, kullanılmayan alan adlarını ya da IP adreslerini kayıttan çıkararak SPF kaydınızı güncel tutmanızı söyler. Bir göndericinin gerçekten kullanılmadığından emin değilseniz kayıtta bırakın: kayıtta olmayan bir göndericinin iletileri spam olarak işaretlenebilir. Bu uyarı bizim önerimizdir.
6. Aşağıdaki sınırları sayın, sonra yayımlayın. Yayından sonra bir göndericinin iletileri reddedilir ya da spama düşerse 2. adımda kopyaladığınız eski kaydı aynen geri yazın.

Google'ın tablosundaki satırlardan birleştirilmiş üç göndericili bir örnek (değerleri sağlayıcı belgesiyle doğrulayın):

```
v=spf1 include:_spf.google.com include:amazonses.com include:servers.mcsv.net ~all
```

Yeni `include:` terimleri `~all`'dan öncedir. RFC 7208, SPF kayıtlarını değiştirirken eski politikanın tüm meşru e-postanın makul olarak denetlenmiş olabileceği zamana kadar geçerli kalması için bir geçiş dönemi sağlanmasını ister ("there is a transition period so that the old policy remains valid until all legitimate email can reasonably expect to have been checked").

## Kayıt nasıl görünür?

RFC'nin örnek kaydı şudur:

```
v=spf1 +mx a:colo.example.com/28 -all
```

RFC bu kaydı şöyle okur: sürümü "spf1" olan ve üç yönergeli bir kayıt: `+mx`, `a:colo.example.com/28` (buradaki `+` örtüktür) ve `-all`. Aynı kayıt bir alan adı bölge dosyasında şu satırla yayımlanabilir:

```
example.com.          TXT "v=spf1 +mx a:colo.example.com/28 -all"
```

Örnekteki adlar RFC'nin yer tutucularıdır; bu kaydı kendi alan adınıza bu hâliyle yazmayın.

Sözdizimi RFC'nin ABNF gösterimindedir:

```
terms            = *( 1*SP ( directive / modifier ) )
directive        = [ qualifier ] mechanism
qualifier        = "+" / "-" / "?" / "~"
mechanism        = ( all / include
                   / a / mx / ptr / ip4 / ip6 / exists )
modifier         = redirect / explanation / unknown-modifier
```

Kaydın sözdizimi önce doğrulanır ve kayıtta herhangi bir yerde sözdizimi hatası varsa değerlendirme başka yorumlama yapmadan hemen "permerror" sonucuyla biter. Yayımlanmış kayıt birden çok karakter dizisi içeriyorsa kayıt, bu diziler arasına boşluk eklenmeden birleştirilmiş gibi işlenir ("MUST be treated as if those strings are concatenated together without adding spaces"); birden çok dizili TXT kayıtları, tek bir karakter dizisinin 255 sekizli üst sınırını aşacak kayıtları oluşturmak için yararlıdır.

## Niteleyiciler ne söyler?

Her mekanizma soldan sağa sırayla değerlendirilir; eşleşirse işlem biter ve niteleyici değeri kaydın sonucu olarak döndürülür, eşleşmezse sonraki mekanizmayla devam edilir. Niteleyici isteğe bağlıdır ve varsayılanı `+`'dır ("The qualifier is optional and defaults to "+"").

| Niteleyici | Sonuç | RFC'nin tarifi |
|---|---|---|
| `+` | pass | "A "pass" result is an explicit statement that the client is authorized to inject mail with the given identity." |
| `-` | fail | Mekanizma eşleşir ve niteleyici `-` ise "fail" sonucu döndürülür |
| `~` | softfail | "A "softfail" result is a weak statement by the publishing ADMD that the host is probably not authorized." |
| `?` | neutral | "A "neutral" result means the ADMD has explicitly stated that it is not asserting whether the IP address is authorized." |

Hiçbir mekanizma eşleşmiyorsa ve `redirect` değiştiricisi yoksa sonuç "neutral" olur; bu, kayıtta son yönerge olarak `?all` belirtilmiş gibidir. Alıcı tarafında ise RFC, alıcı yazılımının iletiyi yalnızca "softfail" sonucuna dayanarak reddetmemesini (SHOULD NOT), ama normalden daha yakın incelemeye tabi tutabileceğini söyler.

## Mekanizmalar ve değiştiriciler

RFC 5. bölümde temel mekanizmaları (`all`, `include`) ve belirlenmiş gönderici mekanizmalarını (`a`, `mx`, `ptr`, `ip4`, `ip6`, `exists`) ayırır. Her birinin RFC'deki tarifi şöyledir; açılı parantezli adlar RFC'nin yer tutucularıdır.

| Mekanizma | RFC 7208'in söylediği |
|---|---|
| `all` | "The "all" mechanism is a test that always matches." `all`'dan sonra listelenen mekanizmalar hiç test edilmez ve yok sayılmalıdır |
| `include` | "The "include" mechanism triggers a recursive evaluation of check_host()." Bir alan adının idari olarak bağımsız birden çok alan adını belirtmesine olanak tanır |
| `a` | `This mechanism matches if <ip> is one of the <target-name>'s IP addresses.` |
| `mx` | `This mechanism matches if <ip> is one of the MX hosts for a domain name.` |
| `ip4`, `ip6` | `These mechanisms test whether <ip> is contained within a given IP network.` CIDR uzunluğu verilmezse `ip4` için `/32`, `ip6` için `/128` kabul edilir |
| `exists` | `This mechanism is used to construct an arbitrary domain name that is used for a DNS A record query.` |
| `ptr` | `This mechanism tests whether the DNS reverse-mapping for <ip> exists and correctly points to a domain name within a particular domain.` RFC ayrıca "This mechanism SHOULD NOT be published" der ve listesinde "ptr (do not use)" yazar |

Değiştiriciler mekanizma değildir: eşleşme ya da eşleşmeme döndürmez, ek bilgi sağlar. `redirect` ve `exp` kaydın sonunda yer almalıdır (SHOULD) ve her biri bir kayıtta en çok bir kez bulunabilir; `redirect`, paylaşılan ortak bir politikayı birleştirmek içindir. RFC'nin örnekleri:

```
v=spf1 +mx redirect=_spf.example.com
```

```
la.example.com. TXT "v=spf1 redirect=_spf.example.com"
ny.example.com. TXT "v=spf1 redirect=_spf.example.com"
sf.example.com. TXT "v=spf1 redirect=_spf.example.com"
_spf.example.com. TXT "v=spf1 mx:example.com -all"
```

## DNS sorgusu sınırı: RFC ile Google'ın cümlesi ayrı ayrı

RFC 7208 terimlerin bir kısmının değerlendirme sırasında DNS sorgusuna yol açtığını, bir kısmının açmadığını söyler. DNS sorgusuna yol açan terimlerin tam listesi şudur: "the "include", "a", "mx", "ptr", and "exists" mechanisms, and the "redirect" modifier." SPF uygulamalarının bu terimlerin toplam sayısını değerlendirme sırasında 10 ile sınırlaması zorunludur ve sınır aşılırsa uygulama "permerror" döndürmek zorundadır ("If this limit is exceeded, the implementation MUST return "permerror""). `all`, `ip4` ve `ip6` mekanizmaları ile `exp` değiştiricisi değerlendirme sırasında DNS sorgusuna yol açmaz ve bu sınıra tabi değildir (`exp` yalnızca daha sonraki bir zamanda arama yapar).

RFC bu genel sınıra üç ayrıntı ekler. Birincisi: `mx` mekanizması değerlendirilirken sorgulanan MX kayıtlarının sayısı da 10'luk genel sınıra dahildir ("the number of "MX" resource records queried is included in the overall limit of 10 mechanisms/modifiers that cause DNS lookups"); `ptr` için sorgulanan PTR kayıtları da dahildir. İkincisi: bu sınıra ek olarak her MX kaydının değerlendirilmesi 10'dan fazla adres kaydının (A ya da AAAA) sorgulanmasına yol açmamalıdır ve bu aşılırsa `mx` mekanizması "permerror" üretmelidir; `ptr` için aynı sınır aşılırsa ilk 10'dan sonraki kayıtlar yok sayılır. Üçüncüsü: sorgu sonucu cevap sayısı 0 olan (RCODE 0) ya da "Name Error" (RCODE 3) dönen "void" aramalar için RFC iki sınırı önerir ("SPF implementations SHOULD limit "void lookups" to two") ve sınır aşılırsa sonuç "permerror" olur.

Google Workspace yardımının sınırı ise farklı bir şeyi sayar: bir SPF kaydı en fazla 10 `include:` etiketi içerebilir ("An SPF record can have up to 10 include : tags"). RFC'nin sınırı yukarıdaki altı terimin toplamı içindir; RFC metninde `include` etiketi sayısı için ayrı bir sınır yoktur. Bu yüzden çok göndericili bir kayıtta yalnız `include` sayısını değil, `a`, `mx`, `ptr`, `exists` ve `redirect` terimlerini de sayın. Ancak kendi sayımınız toplamın alt sınırıdır: RFC `include`'u başka bir kaydın özyinelemeli değerlendirmesini başlatan bir mekanizma olarak tanımlar ("triggers a recursive evaluation of check_host()") ve sınır değerlendirme boyunca toplam içindir ("during SPF evaluation"). Bu yüzden eklediğiniz her göndericinin kendi kaydındaki terimler de değerlendirmede çalışabilir; bu, iki RFC cümlesinden çıkardığımız bir okumadır. [E-posta spam kontrol listesi](/blog/eposta-neden-spama-dusuyor) de aynı nedenle kendi sayımınızla "geçtim" demenizi önermiyor: toplamı sağlayıcınızla doğrulayın.

"permerror" ne demektir? RFC'ye göre alan adının yayımlanmış kayıtlarının doğru yorumlanamadığı anlamına gelir ve çözülmesi için DNS operatörü müdahalesi gerektiren bir hata durumudur ("This signals an error condition that definitely requires DNS operator intervention to be resolved"). Alıcı bu sonuçla ne yapacağını kendi politikasıyla seçer: RFC iletiyi reddetmeyi bir seçenek olarak sayar, daha az müdahaleci seçenek olarak iletiyi, zorluğa dair bir not ve/veya günlük kaydıyla teslim etmeyi anar.

## "-all" mı, "~all" mı?

RFC 7208 Bölüm 2.1: "If ADMDs choose to publish SPF records and want to support receivers making negative authorization determinations, it is necessary for them to publish records that end in "-all", or redirect to other records that do; otherwise, no definitive determination of authorization can be made." Yani `-all`, alıcıların olumsuz (yetkisiz) karar verebilmesini desteklemek isteyen yayıncılar içindir; aksi halde kesin bir yetki kararı verilemez.

Google Workspace yardımı ise SPF kaydınızda `~all` kullanmanızı önerir ve `~all` etiketinin alıcı sunuculara, kayıtta listelenmeyen sunuculardan gelen iletileri spam olarak işaretlemelerini söylediğini yazar ("Google recommends you use ~all in your SPF record" / "The ~all tag tells receiving servers to mark messages as spam if they're from servers that aren't listed in the SPF record"). Google sayfası `-all` ya da `+all` için bir nitelendirme vermez; yalnız `~all`'ı önerir.

## Çok göndericili kayıt nasıl yazılır?

Google'ın yalnızca Google Workspace ile e-posta gönderen alan adları için verdiği basit kayıt şudur:

```
v=spf1 include:_spf.google.com ~all
```

`include:_spf.google.com` değeri Google Workspace'in değeridir. Başka göndericileriniz de varsa Google, SPF kaydında her gönderici alan adının (ya da IP adresinin) önünde `include:` etiketi kullanmanızı söyler ("Use the include: tag in front of each sender domain (or IP address) in your SPF record"). Google sayfasındaki tabloda Google Workspace ile birlikte kullanılan yaygın göndericiler için şu kayıtlar verilir:

| Gönderici | Kayıt (Google'ın tablosundaki biçim) |
|---|---|
| Google Workspace ve Amazon | `v=spf1 include:_spf.google.com include:amazonses.com ~all` |
| Google Workspace ve GoDaddy | `v=spf1 include:_spf.google.com include:secureserver.net ~all` |
| Google Workspace ve Mailchimp | `v=spf1 include:_spf.google.com include:servers.mcsv.net ~all` |
| Google Workspace ve Microsoft Office 365 | `v=spf1 include:_spf.google.com include:spf.protection.outlook.com ~all` |
| Google Workspace ve Salesforce | `v=spf1 include:_spf.google.com include:_spf.salesforce.com ~all` |
| Google Workspace ve Shopify | `v=spf1 include:_spf.google.com include:shops.shopify.com ~all` |
| Google Workspace ve Zendesk | `v=spf1 include:_spf.google.com include:mail.zendesk.com ~all` |

Her satır Google Workspace'i kullanan bir alan adı içindir. Google sayfası tabloyu bir kılavuz olarak kullanmanızı ve alan adlarını kendi göndericilerinizin alan adlarıyla değiştirmenizi söyler ("Or, use the SPF records in the table as a guide" / "Replace the domains with the domains of your email senders"). Google Workspace kullanmıyorsanız `include:_spf.google.com` değerini yazmayın. Tablodaki üçüncü taraf değerlerinin güncel olup olmadığını sağlayıcının belgesinden doğrulayın; bu değerler zamanla değişebilir.

## Kaydı DNS'e eklemek ve beklemek

Google Workspace yardımına göre SPF, alan adınıza bir SPF DNS TXT kaydı eklenerek kurulur ("Set up SPF by adding an SPF DNS TXT record"). Kayıt türü TXT'dir; Host alanında, kaydı eklediğiniz alan adıyla aynı alan adı (alt alan adı değil) kullanılıyorsa `@` simgesi girilir. Adımlar alan sağlayıcısına göre değişir ("Steps for adding an SPF record vary, depending on the domain host"). RFC 7208 her SPF kaydının DNS ağacında ait olduğu sahip adına yerleştirildiğini, sahip adının altındaki bir alt alan adına yerleştirilmediğini yazar ("not in a subdomain under the owner name").

SPF kimlik doğrulamasının çalışmaya başlaması 48 saate kadar sürebilir ("It can take up to 48 hours for SPF authentication to start working"). Bu süre Google Workspace sayfasının cümlesidir. DNS kayıtları, alan adının yönetimi ve TTL kavramı [Domain, hosting ve SSL yazısında](/blog/web-sitesi-altyapisi-domain-hosting-ssl) anlatılıyor.

## Yayımlamadan önce elinizde olması gerekenler

DNS'e dokunmadan önce dört şeyi yazılı hâle getirin: mevcut TXT kayıtlarının birebir kopyası, göndericilerin listesi, her göndericinin sağlayıcı belgesindeki SPF değeri ve yeni kaydın terim sayımı (toplamın alt sınırı) ile sağlayıcınızın doğrulaması.

## Sıkça Sorulan Sorular

### Alt alan adlarım için ayrı SPF kaydı gerekir mi?

Google Workspace yardımına göre evet: alt alan adı kullanıyorsanız her alt alan adı için ayrı bir SPF kaydı eklemelisiniz ("If you use subdomains, you must add an SPF record for each subdomain").

### SPF kaydını tırnak içine almam gerekir mi?

Bazı alan adları için gerekir. Google Workspace yardımı, bazı alan adlarının SPF kaydı dizesinin tırnak içine alınmasını gerektirdiğini yazar ("Some domains require you to enclose the SPF record string in quotes"). Panelinizin hangi biçimi istediğini sağlayıcınızın talimatından öğrenin.

### Hiç e-posta göndermeyen alan adım için SPF kaydı yazılır mı?

RFC 7208, hiçbir ana makinenin DNS alan adlarını HELO ya da MAIL FROM'da kullanmaya yetkili olmadığını bildirmek isteyen yöneticilerin, e-posta adreslerinin alan kısmında kullanılmayan ve posta çıkarması beklenmeyen alan adları için bunu söyleyen SPF kayıtları yayımlayabileceğini yazar.

### "temperror" sonucu ne demektir?

RFC'ye göre "temperror", SPF doğrulayıcısının denetim sırasında geçici (genellikle DNS) bir hatayla karşılaştığı anlamına gelir ve sonraki bir yeniden deneme DNS operatörü eylemi olmadan başarılı olabilir ("A later retry may succeed without further DNS operator action").

## Kaynaklar

- [IETF RFC 7208, Sender Policy Framework (SPF)](https://www.rfc-editor.org/rfc/rfc7208.txt) (erişim: 07.12.2026; Nisan 2014; RFC 8616, RFC 7372 ve RFC 8553 ile güncellenmiş: [RFC Editor bilgi sayfası](https://www.rfc-editor.org/info/rfc7208))
- [Google Workspace Yönetici Yardımı, Set up SPF](https://support.google.com/a/answer/33786) (erişim: 07.12.2026; sayfa son güncelleme 3 Aralık 2026)
