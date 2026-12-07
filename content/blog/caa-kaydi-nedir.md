---
title: "CAA Kaydı Nedir? Hangi Kurum Sertifika Verebilir"
seoTitle: "CAA Kaydı Nedir? Sertifikayı Hangi CA Verebilir"
slug: "caa-kaydi-nedir"
category: "altyapi"
description: "CAA kaydı, alan adınız için hangi sertifika otoritelerinin SSL sertifikası verebileceğini DNS'te belirtir. Biçimi, etiketleri ve sınırları RFC 8659'a göre."
keywords: ["caa kaydı nedir", "caa kaydı nasıl yazılır", "dns caa kaydı", "hangi ca sertifika verebilir", "issue issuewild"]
publishedAt: "2026-12-01"
updatedAt: "2026-12-01"
author: "Arda Kaya"
relatedServices: ["hosting-cozumleri"]
---

# CAA Kaydı Nedir? Hangi Kurum Sertifika Verebilir

CAA (Certification Authority Authorization) kaydı, bir alan adının sahibinin o alan adı için sertifika vermeye yetkili sertifika otoritelerini (CA) DNS'te belirtmesini sağlayan kayıt türüdür. [RFC 8659](https://www.rfc-editor.org/rfc/rfc8659.txt)'a göre CAA kayıtlarını yayımlamak, genel bir CA'nın istenmeyen yanlış sertifika verme riskini azaltacak ek denetimler uygulamasına olanak tanır. Kayıt koymak zorunlu değildir: Let's Encrypt belgesi, CAA ile ilgilenmeyen kişinin genellikle bir şey yapmak zorunda olmadığını yazar.

Sertifikanın ve DNS kayıtlarının genel mantığı [domain, hosting ve SSL yazısında](/blog/web-sitesi-altyapisi-domain-hosting-ssl) anlatılıyor.

## CAA neden var?

Varsayılan durumda her genel CA, alan adının denetimini doğruladığı sürece kamusal DNS'teki herhangi bir alan adı için sertifika verebilir. Let's Encrypt [CAA belgesine](https://letsencrypt.org/docs/caa/) göre bu yüzden çok sayıdaki genel CA'dan birinin doğrulama sürecindeki bir hata, her alan adını potansiyel olarak etkiler. CAA, alan adı sahiplerine bu riski azaltma yolu verir. Aynı belge, CAA'nın ilk kez 2013'te standartlaştırıldığını, bugün kullanılan sürümün ise 2019'da RFC 8659 ve RFC 8657 ile standartlaştırıldığını yazar.

CAA, sertifika verilmeden önce CA'nın yapacağı bir yetkilendirme denetimidir. Sertifika verildikten sonra güvenen tarafın yapacağı doğrulama denetimi ise TLSA kaydının işidir. İki kayıt türü zincirin farklı anlarında çalışır.

## CA kaydı nasıl okur?

RFC 8659 ve Let's Encrypt belgesinin anlattığı sıra şöyledir.

1. CA sertifika vermeden önce ilgili CAA kayıt kümesinin yayımlanıp yayımlanmadığına bakmalıdır (RFC'de MUST).
2. Kayıt, sertifikanın istendiği adda aranır. Orada yoksa DNS ad ağacında bir üst ada çıkılır ve DNS köküne ("." hariç) varılana dek bir CAA kümesi bulunursa durulur. Let's Encrypt'in verdiği örnekte www.community.example.org için CA önce bu adı, sonra community.example.org ve example.org adlarını kontrol eder ve bulduğu ilk CAA kaydında durur. Alt alan adındaki kayıt bu nedenle üst alan adındakini geçersiz kılabilir.
3. Küme varsa CA, istek kümeyle tutarlı olmadıkça (ya da CA'nın kendi uygulama belgesinde belirtilmiş bir istisna geçerli olmadıkça) sertifika vermemelidir.
4. Kümede sertifika vermeyi kısıtlayan hiçbir etiket yoksa, örneğin yalnız iodef ya da CA'nın tanımadığı etiketler varsa, RFC'ye göre "CAA does not restrict issuance."

Kayda uygun olmak sertifika verilmesi için tek başına yetmez. RFC 8659'un ifadesi şöyledir: "Conformance with a published CAA record is a necessary, but not sufficient, condition for the issuance of a certificate." CA'nın başka koşulları da vardır.

## Bir CAA kaydı neyden oluşur?

Let's Encrypt'e göre her CAA kaydı aynı temel biçimi izler: bayraklar, etiket ve değer. Bayrak bir tam sayıdır ve neredeyse her zaman hiçbir bayrağın ayarlanmadığını gösteren 0 olmalıdır. Etiket çoğu durumda issue ya da issuewild'dir.

| Etiket | Ne yapar | Ayrıntı |
|---|---|---|
| issue | İlgili CA'dan, alan adını içeren sertifikaları verme yetkisini kayıttaki issuer-domain-name sahibine tanımasını ister | RFC'deki örnekte certs.example.com için iki ayrı issue kaydı vardır ve ca1.example.net ile ca2.example.org dışındaki hiçbir CA sertifika vermemelidir |
| issuewild | Yalnız joker alan adı ("*.") içeren sertifikalar için yetki verir | Joker istekte en az bir issuewild varsa tüm issue özellikleri yok sayılır; joker olmayan ad için issuewild yok sayılır |
| iodef | Kaydın geçtiği alan adları için, güvenlik politikasını ihlal eden sertifika istekleri veya verilmeleri durumunda raporlama yolu belirtir | Değer bir URL'dir; yalnız mailto: ve http/https desteklenir |

Let's Encrypt, issue kaydının çoğu zaman gereken tek kayıt olduğunu yazar. Başka kayıt yokken hem normal ("example.org") hem joker ("*.example.org") sertifika vermeyi denetler. issuewild kaydı yalnız joker ve joker olmayan sertifikalara farklı izin vermek istediğinizde gerekir. Kayıtları çoğunlukla kayıtlı alan adınıza koymak istersiniz, çünkü CA kendisine en yakın kaydı dikkate alır. Let's Encrypt belgesine göre issue etiketi, CA'nın "this domain and its subdomains" için sertifika verip veremeyeceğini denetler; belge ayrıca alt alan adı için ayrı bir kayıt koyarak üsttekini geçersiz kılabileceğinizi yazar. Bu iki bilgiden çıkardığımız sonuç şudur: alt alan adınızın sertifikasını farklı bir CA veriyorsa ve o alt alan adında kendi CAA kaydınız yoksa, üst alan adındaki kayıtta o CA'nın da yer alması gerekir; yoksa o sertifikanın verilmesi ve yenilenmesi engellenebilir. Bu bir çıkarımdır; kaynaklar yenilemeyi ayrıca anmıyor.

## Örnek kayıtlar ve nerede kullanılmazlar

Aşağıdaki örnekler Let's Encrypt belgesinden alınmıştır. Alan adları yer tutucudur.

```
example.org CAA 0 issue "letsencrypt.org"
```

Bu kayıt Let's Encrypt'in example.org için sertifika vermesine izin verir; letsencrypt.org, Let's Encrypt'in CAA için tanımlayıcı alan adıdır. Sertifikalarınızı başka bir CA veriyorsa bu satırı kullanmayın. Issue kaydı olan bir adda, RFC 8659'daki örnekte olduğu gibi, listedekiler dışındaki hiçbir CA sertifika vermemelidir. Başka CA'ların tanımlayıcı alan adlarını CA'nızın kendi belgesinden öğrenin.

```
example.org CAA 0 issue "myca.org;validationmethods=dns-01"
example.org CAA 0 issuewild "myca.org"
```

Burada noktalı virgülden sonra bir parametre gelir. RFC 8659'a göre issue etiketinin parametrelerinin anlamını yalnız ilgili CA belirler ("determined by the Issuer alone"). Let's Encrypt belgesi bugün kullanılan sürümün 2019'da RFC 8659 ve RFC 8657 ile standartlaştığını yazar ve validationmethods ile accounturi parametrelerini tanıdığını belirtir; başka bir CA'nın hangi parametreleri tanıdığını o CA'nın belgesinden öğrenin. Let's Encrypt validationmethods ile hangi doğrulama yöntemlerinin (http-01, dns-01, tls-alpn-01) kullanılabileceğini sınırlar. Sertifikanızı dns-01 dışındaki bir yöntemle aldırıyorsanız bu satırı kullanmayın. Let's Encrypt belgesine göre bu örnekte MyCA example.org için yalnız DNS-01 yöntemiyle sertifika verebilir, joker sertifikaları ise herhangi bir doğrulama yöntemiyle verebilir. Let's Encrypt'in tanıdığı ikinci parametre accounturi, hangi ACME hesaplarının sertifika isteyebileceğini sınırlar; kurulumunuzda sertifikayı hangi hesabın istediğini bilmiyorsanız eklemeyin. "myca.org" yer tutucudur, kopyalanacak bir değer değildir.

Bu örnekler hosting panelinize yapıştırılacak hazır kayıtlar değildir. Kaydı hangi arayüzden gireceğiniz DNS sağlayıcınıza bağlıdır.

## Yanlış bir CAA kaydı sertifika yenilemesini engeller mi?

Engelleyebilir. RFC 8659'a göre ilgili kümede kısıtlama varsa CA, istek kümeyle tutarlı olmadıkça sertifika vermemelidir. Issuer-domain-name taşımayan bir issue değeri hiç sertifika verilmemesini ister, gramere uymayan bir issue değeri de boş sayılır ve sertifika vermeyi yasaklar. Let's Encrypt her sertifikadan önce CAA kayıtlarını kontrol ettiğini yazar. Yenilemenin de yeni bir sertifikanın verilmesi olduğunu düşünürsek, listede olmayan bir CA ya da yanlış yazılmış bir değer yenilemeyi de durdurabilir; kaynaklar yenilemeyi ayrıca anmıyor, bu bizim çıkarımımızdır.

Pratik sonuç, kaydı eklemeden ya da değiştirmeden önce ana alan adınızın ve her alt alan adınızın sertifikasını hangi CA'nın verdiğini bilmektir; bulut, CDN ya da barındırma hizmetinin sizin adınıza aldığı sertifikalar da buna dahildir. Let's Encrypt belgesi bu durum için bir örnek verir: example.org'u kendiniz barındırıp api.example.org'u bir bulut sağlayıcısında çalıştırıyorsanız, example.org'daki kayıtla yalnız Let's Encrypt'e izin verirken api.example.org'a koyacağınız ayrı bir kayıtla o alt alan adı için bulut sağlayıcısının sertifika vermesine izin verebilirsiniz. Sertifika yenilemesinin kim tarafından izlendiği ayrı bir sorudur; [bakım teklifindeki sertifika kalemi](/blog/web-sitesi-bakim-hizmeti-kapsami) bu soruyu ele alır.

## CAA neyi yapmaz?

RFC 8659 güvenlik bölümü sınırı açıkça çizer. CAA kayıtları, alan adı sahibinin CA'ların uymasını istediği bir güvenlik politikasını ifade eder; etkinliği CA'ların kısıtlara uymasına bağlıdır. Belgenin hedefi yanlış sertifika verilme riskini azaltmaktır, yanlış verilmiş bir sertifikaya güvenmeyi önlemek değildir. Yetkili bir CA'nın yanlış sertifika vermesini de CAA engellemez.

Aynı belge güvenen tarafların CAA'yı sertifika doğrulamasında kullanmaması gerektiğini yazar: "Relying Parties MUST NOT use CAA records as part of certificate validation." Gerekçe şudur: CAA kümesi yalnız bugünkü yetki durumunu tarif eder ve kayıtlar sertifikanın geçerlilik süresi boyunca değişebilir.

DNS tarafındaki risk de belgede geçer. CAA kaydının bastırılması ya da sahte bir kayıt eklenmesi, yetkisi olmayan bir CA'dan sertifika alınmasına yol açabilir. RFC 8659 bu yüzden CAA kayıtlarını doğrulamak için DNSSEC kullanımını şiddetle önerir ama zorunlu tutmaz. DNSSEC'in kendisi ayrı bir konudur ve bu yazıda anlatılmıyor.

## Kaydı koymadan önce

Kaydı eklemek için CAA girişine izin veren bir DNS sağlayıcısı gerekir; Let's Encrypt belgesi bu iş için SSLMate'in sağlayıcı listesini anar. Kayıt eklemek ile CAA sorgusuna yanıt vermek ayrı konulardır. Sağlayıcının CAA'yı özel olarak desteklemesi gerekmez, bilinmeyen sorgu türleri için NOERROR yanıtı vermesi yeterlidir.

Kayıtların nerede yönetildiğini bilmek de iş görür. Alan adı kayıt firması, DNS sağlayıcısı ve hosting farklı yerlerde olabilir; [özel hosting yazısı](/blog/isletmeler-icin-ozel-hosting-cozumleri) hangi kaydın nerede yönetildiğinin belgelenmesini önerir.

CAA ile hiç ilgilenmediyseniz ve sertifika sorunu yaşamıyorsanız yapılacak bir şey yoktur: kısıtlayıcı etiket yoksa CAA sertifika vermeyi kısıtlamaz.

## Sıkça Sorulan Sorular

### Hiçbir CA'ya izin vermemek mümkün mü?

Mümkündür. RFC 8659'a göre issuer-domain-name içermeyen bir issue değeri hiç sertifika verilmemesini ister; belgedeki örnek nocerts.example.com için issue ";" kaydıdır. CAA yetkilendirmeleri toplamsaldır: hem boş hem dolu bir issuer-domain-name belirtmek, yalnız dolu olanı belirtmekle aynı sonucu verir. Sertifikası yenilenecek bir adda bu satırı kullanmayın; yenileme dahil hiçbir sertifika verilmesini istemezsiniz.

### Alan adım bir CNAME ise hangi CAA kaydı geçerli olur?

Let's Encrypt'e göre CAA denetimi diğer tüm DNS istekleri gibi CNAME yönlendirmelerini izler. community.example.org, example.forum.com'a CNAME ise CA, example.forum.com üzerindeki CAA kayıtlarına uyar. Hedef adda CAA kaydı yoksa arama hedefin üst adlarına değil, sertifikası istenen adın üst adlarına çıkar: RFC 8659'a göre ağaçta yukarı çıkma yalnız işlenen ad üzerinde yapılır. Bu örnekte example.forum.com'da kayıt yoksa example.org'daki kayıt uygulanır; bir alt alan adınızı CNAME ile bir barındırma ya da CDN hizmetine yönlendiriyorsanız, ana alan adınıza kayıt koymadan önce o hizmetin sertifikayı hangi CA'dan aldığını öğrenin. CNAME kaydı olan bir adda başka kayıt bulunamayacağı için asıl ad ile hedef arasında CAA çakışması olmaz.

### Let's Encrypt CAA hatası verirse ne yapılır?

Let's Encrypt her sertifikadan önce CAA kayıtlarını denetlediği için, CAA kaydı koymamış alan adlarında da hata görülebilir. Hata sürüyorsa DNS sağlayıcısına destek talebi açmanız ya da sağlayıcı değiştirmeniz gerekebilir. Belge sık nedenleri sıralar: SERVFAIL çoğunlukla DNSSEC doğrulama hatasına işaret eder, DNSSEC yoksa yetkili ad sunucusunun NOTIMP dönmesi ikinci nedendir. Zaman aşımı çoğunlukla ad sunucusunun önündeki yanlış yapılandırılmış bir güvenlik duvarının bilinmeyen sorgu türlerini düşürmesinden, SERVFAIL ise ayrıca yetkili ad sunucularının kesintisinden kaynaklanabilir. Hata sürerken alan adı için izin olup olmadığı bilinemez; çünkü hatanın arkasında yasaklayıcı kayıtlar olabilir.

### Bayrak değeri 128 ne anlama gelir?

128, "kritik bit"in ayarlandığını gösterir. Let's Encrypt'e göre CA etiketin içeriğini tanımıyorsa sertifika vermeyi derhal durdurmalıdır. RFC 8659 bunu CA'nın bilinmeyen ya da desteklenmeyen bir özellik etiketi için kritik özellik taşıyan hiçbir ad için sertifika vermemesi diye anlatır ve amacı gelecekteki CAA sürümlerinin yeni anlamlar getirmesine izin vermek olarak açıklar. CA'nızın tanıdığı etiketleri bilmiyorsanız bu bayrağı kullanmayın.

## Kaynaklar

- [IETF RFC 8659, DNS Certification Authority Authorization (CAA) Resource Record](https://www.rfc-editor.org/rfc/rfc8659.txt) (erişim: 01.12.2026)
- [Let's Encrypt Docs, Certification Authority Authorization (CAA)](https://letsencrypt.org/docs/caa/), sayfada "Last updated: October 4, 2026" yazar (erişim: 01.12.2026)
