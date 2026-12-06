---
title: "Domain, Hosting ve SSL Nedir? Web Sitesi Altyapısının Temelleri"
seoTitle: "Domain, Hosting ve SSL Nedir? Temel Kavramlar"
slug: "web-sitesi-altyapisi-domain-hosting-ssl"
category: "rehber"
description: "Domain, hosting, DNS ve SSL ne işe yarar? .com ve .tr alan adlarında süre ve yenileme farkı dahil, resmî kaynaklara dayanan başlangıç rehberi."
keywords: ["domain nedir hosting nedir ssl nedir", "alan adı nedir", "hosting nedir", "ssl sertifikası nedir", "dns nedir", "web sitesi altyapısı"]
publishedAt: "2026-12-01"
updatedAt: "2026-12-01"
author: "Arda Kaya"
relatedServices: ["web-tasarim"]
---

# Domain, Hosting ve SSL Nedir? Web Sitesi Altyapısının Temelleri

Alan adı (domain), web sitenizin internetteki okunabilir adresidir. Hosting, site dosyalarınızın durduğu ve internete bağlı çalışan sunucudur. SSL ise günlük dilde, sitenizin HTTPS ile sunulmasını sağlayan sertifikaya verilen addır. Üçü bir sitenin çalışması için birlikte durur, ama her biri ayrı bir iş yapar.

Yedek, güncelleme ve sertifika yenilemenin teklifte nasıl sorulacağı [web sitesi bakım hizmeti kapsamı yazısında](/blog/web-sitesi-bakim-hizmeti-kapsami) geçer.

## Alan adı nedir ve nasıl okunur?

Alan adı, internetteki bir web sunucusu için insan tarafından okunabilir bir adrestir. MDN Web Docs'un [alan adı sayfasına](https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_domain_name) göre alan adları internet altyapısının temel parçalarıdır. Bir sunucunun sayısal adresini ezberlemek yerine bir isim yazarsınız ve tarayıcı sizi o sunucuya götürür.

Alan adı noktalarla ayrılmış parçalardan oluşur ve sağdan sola okunur. En sağdaki parça üst düzey alan adıdır (TLD), hemen solundaki parça ikinci düzey alan adıdır. Üst düzey alan adlarının tam listesini ICANN tutar. MDN, ".com" gibi genel uzantıları ve ".us", ".fr", ".se" gibi ülkeye ya da dile bağlı yerel uzantıları ayırır; aşağıda ICANN belgeleri genel uzantıları, TRABİS ise .tr'yi anlatır.

## DNS nedir, hangi kayıtları tutar?

Bilgisayarınız bir alan adının arkasındaki IP adresini bilmiyorsa bir DNS sunucusuna sorar. MDN'ye göre DNS sunucusunun işi, kayıtlı her alan adının hangi IP adresine karşılık geldiğini söylemektir. Alan adı sunucunun kendisine değil, ona giden yola işaret eder.

DNS'in temel standartlarından RFC 1035, kaynak kayıtlarının türlerini tanımlar. A kaydı bir ana makine adresini, NS kaydı yetkili bir ad sunucusunu, CNAME kaydı bir takma adın asıl adını, MX kaydı posta değişimini, TXT kaydı ise metin dizilerini taşır. Bu standart 1987 tarihlidir ve sonraki belgelerle güncellenmiştir.

IETF'nin DNS terimleri belgesi (RFC 8499) yetkili sunucuyu, bir DNS bölgesinin içeriğini yerel bilgiden bilen ve o bölge hakkındaki sorgulara başka sunuculara sormadan yanıt verebilen sunucu olarak tanımlar; bölgenin NS kaydı da onu adlandırır. Özyinelemeli çözümleyici ise aldığı yanıtları genel olarak önbelleğe alması beklenen çözümleyicidir.

Önbellekle ilgili kavram TTL'dir (time to live). RFC 1035'e göre bir kaynak kaydın, bilginin kaynağına yeniden danışılmadan önce önbellekte tutulabileceği süre aralığıdır. RFC 8499 bu değerin 0 ile 2147483647 saniye arasında işaretsiz bir sayı olduğunu söyler. Bir DNS kaydını değiştirdikten sonra eski değerin bir süre daha görülmesi bu önbellekleme ile açıklanabilir; bu bizim çıkarımımızdır. Bu standartlarda tek bir "yayılma süresi" verilmez; sabit süre vaadi bu yüzden yazılmaz.

## Alan adı satın alınır mı?

MDN'ye göre alan adı satın alınmaz; bir ya da daha fazla yıl için kullanım hakkına ödeme yaparsınız ama alan adının sahibi olmazsınız. MDN, bu hakkın yenilenebildiğini ve yenilemenin başkalarının aynı ada başvurmasından önceliklidir diye yazar. Alan adı süreli bir kullanım hakkı olduğu için düzenli yenilenmesi gerekir; kayıt kuruluşunun süre dolumu bildirimleri kayıtlı alan adı sahibine gider. Siteyi bir ajansa ya da freelancer'a yaptırdıysanız alan adının sizin adınıza mı, onların hesabında mı kayıtlı olduğunu sorun; bu bizim önerimizdir.

Bu bölüm hukuki değerlendirme değildir. Alan adı üzerinde bir anlaşmazlık varsa hukuki destek alın.

### ICANN belgeleri: gTLD alan adları (.com gibi)

ICANN'in [kayıt sahiplerinin hak ve sorumlulukları sayfası](https://www.icann.org/resources/pages/benefits-2013-09-16-en) hangi uzantıları kapsadığını belirtmez; onu ICANN'in yayımladığı haklar ve sorumluluklar olarak okuyun. Süre dolumu politikası sayfası gTLD'ler için yazılmıştır; .tr için ayrı bölüme bakın. Sayfa sorumlulukları beş madde olarak sayar:

1. Kayıt kuruluşunun yayımladığı şart ve politikalara, kayıt kuruluşu, registry ve ICANN politikaları dahil, uymalısınız.
2. Kayıt kuruluşunun güncel Kayıt Sözleşmesi'ni ve güncellemelerini gözden geçirmelisiniz.
3. Alan adının kaydı ve kullanımından tek başına sorumlu olduğunuzu kabul edersiniz.
4. WHOIS gibi dizinlerde yayımlanacak bilgileri doğru vermeli ve değişiklikleri hemen güncellemelisiniz.
5. Kayıt kuruluşunun sorularına on beş gün içinde yanıt vermeli ve hesap verinizi güncel tutmalısınız; otomatik yenilemeyi seçtiyseniz ödeme bilginiz de güncel olmalıdır.

Bu maddelerin tam metni resmî sayfada durur; güncel hâli için sayfaya bakın. Aynı sayfa haklarınızı da sayar: alan adı kaydınız ICANN akredite bir kayıt kuruluşuyla yapılan Kayıt Sözleşmesi'ne tabi olmalıdır, sözleşmeyi her zaman inceleyip kopyasını indirebilirsiniz ve kayıt, yönetim, devir, yenileme ve geri alma süreçleri hakkında doğru ve erişilebilir bilgi alma hakkınız vardır.

Süre dolumunda ne olduğunu ICANN'in [Expired Registration Recovery Policy](https://www.icann.org/resources/pages/errp-2013-02-28-en) sayfası gTLD'ler için anlatır. Kayıt kuruluşları süre dolmadan önce sahibi en az iki kez bilgilendirmelidir: biri yaklaşık bir ay, biri yaklaşık bir hafta önce. Süre dolumundan sonra beş gün içinde kayıt yenilenmemiş ya da silinmemişse yenileme talimatlı bir ek bildirim gönderilmelidir. Kayıt kuruluşu süresi dolan kaydı ilgili politika ve sözleşmelere tabi olarak istediği zaman silebilir; yenilenebilir kalan son en az sekiz gün boyunca mevcut DNS çözümleme yolunu, registry izin verdiği ölçüde, kesmelidir. Sahip yenilerse kayıt kuruluşu DNS yolunu hemen ya da ticari olarak makul en kısa sürede geri yüklemelidir. Sponsorlu olmayan gTLD registry'leri silinmeden hemen sonra 30 günlük bir Redemption Grace Period sunar; bu sürede silinen kayıt, silen kayıt kuruluşu aracılığıyla ve sahibin isteğiyle geri alınabilir, registry bu sırada DNS çözümlemesini kapatır ve devir denemelerini yasaklar.

Kayıt kuruluşları yenileme, süre sonrası yenileme ve geri alma ücretlerini kayıt anında makul biçimde erişilebilir kılmalıdır. Aynı sayfanın notlarında, GNSO'nun önerdiği en iyi uygulama olarak kayıt kuruluşlarının alan adıyla ilişkili olmayan ikincil bir e-posta adresi istenmesini tavsiye etmesi yer alır; böylece süre dolumunda hatırlatmalar ulaşabilir. Politika kayıt kuruluşunun yükümlülüklerini yazar; kayıt kuruluşu süresi dolan kaydı istediği zaman silebildiği ve geri alma ayrı bir işlem olduğu için yenilemeyi süre dolmadan yapın. Sayfa, politikanın 21 Şubat 2024'te güncellenmiş bir sürümünün yayımlandığını da belirtir; güncel hâli için sayfadaki bağlantıya bakın.

### .tr alan adlarında TRABİS'in anlattığı kurallar

ICANN'in süre dolumu politikası gTLD kayıtları için yazılmıştır; .tr alan adları için TRABİS'in yayımladığı bilgilere bakın. TRABİS'in [sıkça sorulan sorular sayfasına](https://www.trabis.gov.tr/FAQ/1) göre TRABİS, ".tr" uzantılı alan adı sisteminin ve merkezi veritabanının işletilmesini ve başvuruların gerçek zamanlı yapılmasını sağlayan sistemdir. Kurumsal yapı değişmiş olabileceği için güncel durumu TRABİS'in resmî sayfasından doğrulayın; burada mevzuat yorumu yapmıyoruz.

Aynı sayfaya göre .tr alan adları "a.b.tr" ve "a.tr" yapısındadır. "a" kısmı yalnız harf (a-z), rakam (0-9) ve tireden oluşmalı, en az iki ve en fazla altmış üç karakter olmalı, tireyle başlamamalı ya da bitmemeli, yalnız üçüncü ve dördüncü karakterleri birlikte tire olmamalı, başkasına tahsisli olmamalı ve tahsise kapalı adlar listesinde yer almamalıdır.

Alan adı bir defada en az bir, en fazla beş yıl için tahsis edilir; yenileme sonrası tahsis süresi de beş yılı aşamaz. Kayıt kuruluşu, tahsis süresi bitmeden asgari üç ay önce sahibi asgari elektronik posta yoluyla bilgilendirir ve yenilemek isteyen sahip bu üç aylık süre içinde başvurmalıdır. Bildirim kayıt kuruluşundaki e-posta adresine gittiği için bu adresin size ait ve güncel olduğundan emin olun; süre dolduktan sonrası belgelenmediği için yenilemeyi bu üç aylık süre içinde yapın. TRABİS'e göre tahsis belgeli ve belgesiz iki yöntemle yapılır; belgesiz tahsiste "ilk gelen ilk alır" kuralı geçerlidir ve alan adı rezerve edilemez. Sahip alan adından feragat edebilir; feragat edilen günden itibaren kullanım iki ay durdurulur, bu sürede sahibin başvurusuyla tahsis yenilenebilir, aksi hâlde alan adı yeniden tahsise açılır. Kayıt kuruluşu tahsis, başvuru, yenileme ve iptal işlemlerine aracılık eden taraftır ve sahipler isterse kayıt kuruluşlarını değiştirebilir.

Süre dolduktan sonraki süreç için kayıt kuruluşunuzun ve TRABİS'in güncel bilgisine bakın.

## Hosting nedir?

Hosting, site dosyalarını saklayan ve internete bağlı çalışan web sunucusunun kullanım hizmetidir. MDN'nin [web sunucusu sayfasına](https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_web_server) göre "web sunucusu" terimi donanımı, yazılımı ya da ikisinin birlikte çalışmasını anlatabilir. Donanım tarafında sunucu, siteyi oluşturan dosyaları (HTML, görseller, CSS, JavaScript) saklayan ve internete bağlanan bir bilgisayardır. Yazılım tarafında en azından bir HTTP sunucusu bulunur.

Paylaşımlı hosting, VPS ve ayrılmış sunucu için okuduğumuz resmî bir tanım yok; türlerin farkı için [VPS, VDS ve fiziksel sunucu farkları yazısına](/blog/vps-vds-fiziksel-sunucu-farklari), karar için [kendi sunucunuzu kurmak mı, bulut sunucu mu kiralamak yazısına](/blog/kendi-sunucunu-kurmak-mi-bulut-sunucu-mu) bakın.

## Domain ve hosting birlikte nasıl çalışır?

Bir ziyaretçi sitenize girdiğinde şu sıra işler:

1. Ziyaretçi tarayıcıya alan adınızı yazar.
2. Bilgisayarı alan adının IP adresini bilmiyorsa bir DNS sunucusuna sorar ve karşılığını öğrenir.
3. Tarayıcı o IP adresindeki web sunucusuna ulaşır.
4. Sunucu site dosyalarını tarayıcıya gönderir.

Dördüncü adımda gönderilen dosyaların nasıl hazırlandığı, sunucunun statik ya da dinamik olmasına göre değişir; ayrım aşağıdaki soruda.

## SSL ve HTTPS neden gerekli?

web.dev'in [HTTPS yazısına](https://web.dev/articles/why-https-matters) göre HTTPS, sitenizle kullanıcıların tarayıcıları arasındaki iletişimin değiştirilmesini önlemeye yardımcı olur ve iletişimin dışarıdan pasif dinlenmesini engeller. Birçok yeni tarayıcı özelliği de HTTPS gerektirir. MDN bunu "güvenli bağlam" kavramıyla anlatır: belgeler kaynaklarını HTTPS bağlantısıyla aldıklarında güvenli bağlam olur ve birçok Web API'si ile özellik yalnız güvenli bağlamda kullanılabilir.

HTTP Strict-Transport-Security (HSTS) başlığı tarayıcıya sunucuya yalnız HTTPS ile erişilmesi gerektiğini ve gelecekteki HTTP denemelerinin otomatik HTTPS'e yükseltileceğini bildirir; MDN'ye göre HSTS bir ana makineyi yalnız alan adıyla tanımlar. Başlığın yapılandırması sunucu yönetimi konusudur ve burada ele alınmıyor.

### Sertifika ücretli mi, ne kadar geçerli?

Let's Encrypt'in [sık sorulan sorular sayfasına](https://letsencrypt.org/docs/faq/) göre Let's Encrypt sertifikalar için ücret almaz. Entegratörler, örneğin barındırma sağlayıcıları, bazı durumlarda simgesel bir ücret isteyebilir. Teklifinizde sertifika için ayrı bir kalem görürseniz neye karşılık geldiğini, yani kurulum mu yenileme mi olduğunu sorun.

Let's Encrypt'in varsayılan sertifikaları 90 gün geçerlidir; bu süre ayarlanamaz ve istisna yoktur. Aynı sayfa, 90 günlük sertifikaların her 60 günde bir yenilenmesini önerir. Sektör genelinde de süreler kısalıyor. CA/Browser Forum'un Baseline Requirements belgesine (sürüm 2.3.1, 4 Ekim 2026) göre kamuya açık sertifikalarda azami geçerlilik 15 Mart 2026 ile 15 Mart 2027 arasında verilenler için 200 gündür; sonraki dönemler için belge 15 Mart 2027'den itibaren 100 gün ve 15 Mart 2029'dan itibaren 47 gün sınırı koyar. Bu değerler zamana duyarlıdır; güncel sürüme bakın. Azami süre bir sınırdır ve bir sertifika otoritesi bundan kısa süreli sertifika verebilir.

### Sertifika türleri nasıl ayrılır?

Baseline Requirements belgesi sertifika türlerini politika tanımlayıcılarıyla ayırır: Domain Validated (DV), Organization Validated (OV) ve Individual Validated (IV). Let's Encrypt'in hangi türü sunduğu aşağıdaki soruda.

## Kavramlar nerede karışır?

Alan adı sunucunun adresidir; sunucu ise site dosyalarını saklayan bilgisayar ile HTTP sunucusu yazılımıdır. Biri alınınca diğeri kendiliğinden alınmış olmaz. Sertifika da yedek yerine geçmez; sertifika bağlantıyı korur, yedek sitenin kendisini.

## Siteyi kurmadan önce sorulacaklar

1. Alan adı hangi hesapta kayıtlı, yenileme bilgileri kimde ve uzantı gTLD mi, .tr mi?
2. Alan adını hangi DNS sunucuları sunucuya bağlıyor?
3. Site dosyaları hangi sunucuda duruyor ve o sunucuyu kim işletiyor?
4. Site statik mi, yoksa veritabanı kullanıyor mu?
5. Sertifikayı kim kuruyor, yenilemeyi kim izliyor?
6. Yedek alınıyor mu ve kopyası nerede duruyor?

## Sıkça Sorulan Sorular

### DNS değişikliği ne kadar sürede görülür?

RFC 1034, 1035 ve 8499'da sabit bir süre verilmez. TTL, bir kaydın önbellekte ne kadar tutulabileceğini anlatır ve çözümleyiciler önbelleğe alırken bu değeri kullanır. Bu yüzden "şu kadar saatte görünür" demek yerine kaydın TTL değerine bakmak gerekir.

### Statik site ile dinamik site arasındaki fark nedir?

Statik bir web sunucusu bir bilgisayar ile bir HTTP sunucusundan oluşur ve barındırdığı dosyaları tarayıcıya olduğu gibi gönderir. Dinamik sunucu bunun üstüne genellikle bir uygulama sunucusu ve veritabanı ekler; dosyaları göndermeden önce günceller.

### Hosting'i kim işletir?

MDN'ye göre özel bir web sunucusu genellikle üçüncü bir taraf tarafından işletilir ve iyi bir barındırma sağlayıcısı bulmak web sitesi kurmanın önemli bir parçasıdır. MDN sağlayıcı seçim ölçütleri vermez.

### Let's Encrypt ile OV ya da joker sertifika alınır mı?

OV ve EV sertifikaları Let's Encrypt sunmaz; yalnız DV sunar. Alan adı denetimi için HTTP-01 meydan okuması yalnız 80 numaralı bağlantı noktasında yapılabilir ve joker sertifika için kullanılamaz. DNS-01 meydan okuması joker sertifika verilmesine izin verir ve DNS üzerinde kontrol sahibi olduğunuzu kanıtlamanızı ister.

### HTTPS sayfasında HTTP ile gelen görsel ne olur?

MDN, HTTPS ile yüklenmiş bir sayfanın HTTP gibi güvensiz bir protokolle getirilen kaynaklar kullanmasına "karışık içerik" der. Tarayıcılar bu durumda görsel, video ve ses isteklerini HTTP'den HTTPS'e otomatik yükseltir, diğer tüm kaynak türlerindeki güvensiz istekleri engeller.

## Kaynaklar

Erişim tarihi: 1 Aralık 2026.

- [MDN Web Docs, What is a domain name?](https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_domain_name)
- [MDN Web Docs, What is a web server?](https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_web_server)
- [MDN Web Docs, Secure contexts](https://developer.mozilla.org/en-US/docs/Web/Security/Secure_Contexts)
- [MDN Web Docs, Mixed content](https://developer.mozilla.org/en-US/docs/Web/Security/Mixed_content)
- [MDN Web Docs, Strict-Transport-Security](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Strict-Transport-Security)
- [web.dev, Why HTTPS matters](https://web.dev/articles/why-https-matters)
- [ICANN, Registrants' Benefits and Responsibilities](https://www.icann.org/resources/pages/benefits-2013-09-16-en)
- [ICANN, Expired Registration Recovery Policy](https://www.icann.org/resources/pages/errp-2013-02-28-en)
- [TRABİS, Sıkça Sorulan Sorular](https://www.trabis.gov.tr/FAQ/1)
- [IETF, RFC 1035](https://www.rfc-editor.org/rfc/rfc1035.html), [RFC 1034](https://www.rfc-editor.org/rfc/rfc1034.html) ve [RFC 8499](https://www.rfc-editor.org/rfc/rfc8499.html)
- [Let's Encrypt, FAQ](https://letsencrypt.org/docs/faq/) ve [Challenge Types](https://letsencrypt.org/docs/challenge-types/)
- [CA/Browser Forum, Baseline Requirements for TLS Server Certificates](https://github.com/cabforum/servercert/blob/main/docs/BR.md)
