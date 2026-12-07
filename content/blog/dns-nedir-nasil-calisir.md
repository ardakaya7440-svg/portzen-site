---
title: "DNS Nedir? Alan Adı Sistemi Nasıl Çalışır"
seoTitle: "DNS Nedir? Alan Adı Sistemi Nasıl Çalışır"
slug: "dns-nedir-nasil-calisir"
category: "altyapi"
description: "DNS'te sorguyu çoğunlukla çözümleyici yapar. Alan ağacı, çözümleyici türleri, TTL, olumsuz önbellek ve IN-ADDR.ARPA ters eşleme RFC'lere göre."
keywords: ["dns nedir", "dns nasıl çalışır", "alan adı sistemi", "dns resolver nedir", "ttl nedir", "ters dns ptr nedir"]
publishedAt: "2026-12-07"
updatedAt: "2026-12-07"
author: "Arda Kaya"
relatedServices: ["web-tasarim"]
---

# DNS Nedir? Alan Adı Sistemi Nasıl Çalışır

Bir program bir alan adının bilgisine ihtiyaç duyduğunda DNS sorgusunu çoğunlukla kendisi üretmez. RFC 1034'e göre kullanıcı genellikle sorguları doğrudan üretmez; bir çözümleyiciye (resolver) istek yapar, çözümleyici de ad sunucularına bir ya da daha fazla sorgu gönderir ("the user does not generate queries directly, but instead makes a request to a resolver which in turn sends one or more queries to name servers").

RFC 1034 ve RFC 1035 Kasım 1987 tarihlidir. RFC 2181 (Temmuz 1997) "Updates: 1034, 1035, 1123", RFC 2308 (Mart 1998) "Updates: 1034, 1035" taşır. Terimler için bu yazı RFC 9499'a (DNS terminolojisi, Mart 2024; "Obsoletes: 8499 Updates: 2308") dayanır; RFC 8499 artık RFC 9499 tarafından geçersiz kılınmıştır. 1987 metnine dayanan cümleler "RFC 1034'e göre" ya da "RFC 1035'e göre" atfıyla verilir. RFC Editor'ın bilgi sayfalarına göre RFC 1034 on dokuz, RFC 1035 yirmi dokuz belge tarafından güncellenmiştir; bu yazı yalnızca aşağıda adı geçen güncellemeleri okudu. Belgeleri 7 Aralık 2026'da okuduk.

## Alan adı ve alan ağacı nedir?

Alan adı, bir ya da daha fazla etiketin sıralı listesidir; etiket ise bir alan adının bir bölümünü oluşturan, sıfır ya da daha fazla sekizlinin (oktet) sıralı listesidir (RFC 9499). RFC 1034'e göre alan alanı tek bir ağaçtan oluşur ve kullanıcı ağacın herhangi bir bölümünden bilgi isteyebilir. Çözümleyici açısından alan sistemi, bilinmeyen sayıda ad sunucusundan oluşur ve her ad sunucusu tüm alan ağacı verisinin bir ya da birden çok parçasını tutar.

Bu parçalara RFC 9499 bölge (zone) der ve RFC 1034 §2.4'ten alıntıyla tanımlar: yetkili bilgi bölge adlı birimler hâlinde düzenlenir ve bu bölgeler, bir bölgedeki veriye yedekli hizmet veren ad sunucularına otomatik olarak dağıtılabilir. Bölgenin içeriğini yerel bilgiden bilen sunucu yetkili sunucudur; tanımı ve NS kaydıyla ilişkisi [domain, hosting ve SSL yazısında](/blog/web-sitesi-altyapisi-domain-hosting-ssl) anlatılıyor.

## Sorgu hangi bileşenlerden geçer?

RFC 1034, çözümleyicileri kullanıcı programlarını alan adı sunucularına bağlayan programlar olarak tanımlar ("Resolvers are programs that interface user programs to domain name servers"). Çözümleyici genellikle kullanıcı programlarının doğrudan erişebildiği bir sistem rutinidir; kullanıcının gözünde alan sistemine yerel bir çözümleyiciye yapılan basit bir prosedür ya da işletim sistemi çağrısıyla erişilir. RFC 9499 bu çerçeveyi şu terimlerle inceltir:

| Terim | RFC 9499'a göre tanım |
|---|---|
| Çözümleyici (resolver) | Bir ad, tür ve sınıf için sorgular yapar ve yanıtlar alır; mantıksal işleve "çözümleme" (resolution) denir |
| Stub çözümleyici | Tüm çözümlemeyi kendisi yapamayan çözümleyicidir; genellikle asıl çözümleme işlevi için özyinelemeli bir çözümleyiciye dayanır |
| Özyinelemeli çözümleyici | Özyinelemeli kipte davranan çözümleyicidir; genellikle aldığı yanıtları önbelleğe alması beklenir, ama bazı özyinelemeli çözümleyiciler önbelleğe almayabilir |
| Özyinelemeli kip | DNS sorgularını alıp yerel önbellekten yanıtlayan ya da nihai yanıtları almak için başka sunuculara sorgu gönderen kip |
| Yinelemeli (iterative) kip | DNS sorgularını alıp başka bir sunucuya yönlendirme (referral) ile yanıtlayan kip |

RFC 1034 istemci için en basit kipin özyinelemeli olduğunu söyler. RFC 2308 ise forwarder'ın, tipik olarak ya internete daha iyi erişime sahip olduğunu ya da birçok çözümleyici arasında paylaşılabilen daha büyük bir önbellek tuttuğunu yazar.

## TTL: bir kayıt ne kadar saklanır?

TTL (time to live), önbelleğe alınabilme süresini belirleyen değerdir. RFC 1035 onu kaynak kaydın, bilginin kaynağına yeniden danışılmadan önce önbellekte tutulabileceği zaman aralığı olarak tanımlar. Aynı cümle onu "32 bit signed integer" olarak yazar. Bu ifade 1987'ye aittir; RFC 2181 daha sonra eski tanımın kaç anlamlı bit olduğu ve değerin işaretli mi işaretsiz mi olduğu konusunda net olmadığını söyler ("is not as clear as it could be, with respect to how many significant bits exist, and whether the value is signed or unsigned") ve değeri belirler: TTL işaretsiz bir sayıdır, en küçük değeri 0, en büyük değeri 2147483647'dir. RFC 9499 aynı sınırı verir ve TTL'yi bir kaynak kaydın en büyük "yaşam süresi" olarak tanımlar. [Domain, hosting ve SSL yazısı](/blog/web-sitesi-altyapisi-domain-hosting-ssl) TTL'yi bu güncel tanımla anlatır.

RFC 2181 §8 üç şey söyler (üçüncüsü sonradan güncellenmiştir):

1. TTL zorunlu bir yaşam süresi değil, en büyük yaşam süresidir ("a maximum time to live, not a mandatory time to live").
2. Uygulamalar aldıkları herhangi bir TTL'ye bir üst sınır koymakta serbesttir ve daha büyük değerleri o üst sınırmış gibi ele alabilir.
3. RFC 2181 en anlamlı biti ayarlı alınan TTL değerlerine tüm değer sıfırmış gibi davranılmasını söylüyordu; RFC 8767 (Mart 2020, "Updates: 1034, 1035, 2181") bunu günceller: en anlamlı biti ayarlı değerler sıfır yerine pozitif olarak yorumlanır ve 7 günlük bir üst sınır önerilir ("interpreting values with the high-order bit set as being positive, rather than 0, and suggests a cap of 7 days").

RFC 8767 ayrıca RFC 1034 ve RFC 1035'teki TTL tanımlarını, verinin TTL süresi bittikten sonra da önbellekte tutulabilmesine izin verecek biçimde günceller ("so that data can be kept in the cache beyond the TTL expiry"). Belge bu yöntemi, yetkili ad sunucularına ulaşılamadığı için süresi dolmuş veriyi yenilemenin mümkün olmadığı durumlarda özyinelemeli çözümleyiciler için tanımlar. Bu yüzden bir kaydı değiştirdiğinizde eski değerin TTL süresince, çözümleyicinin koyduğu üst sınıra kadar ya da serve-stale uygulayan çözümleyicilerde TTL bittikten sonra da görülmeye devam edebilmesi bu tanımlarla uyumludur; bu iki RFC özetinden çıkardığımız bir okumadır, RFC'ler bir süre vermez.

## Olumsuz yanıtlar nasıl saklanır?

Olumsuz önbellekleme, bir şeyin var olmadığı, olamayacağı ya da yanıt vermediği bilgisinin saklanmasıdır; olumsuz yanıt ise belirli bir RRset'in var olmadığını ya da RCODE'unun ad sunucusunun yanıt veremediğini gösterdiği yanıttır (RFC 9499, RFC 2308 Bölüm 1'e atıfla). RFC 1034 bu hizmeti "isteğe bağlı" olarak anlatır: ad sunucuları olumsuz sonuçları TTL'lerle dağıtabilir, çözümleyiciler önbelleğe alabilir ve böyle bir bilgi alan çözümleyici yetkili veriye başvurmadan adın TTL süresince var olmadığını varsayabilir. Bu 1987 durumudur. RFC 2308 farklı bir sonuç çıkarır: olumsuz önbellekleme artık DNS çözümleyicisinin isteğe bağlı bir parçası olarak görülmemelidir ("should no longer be seen as an optional part of a DNS resolver"). Aynı belge olumsuz önbelleklemenin olumsuz yanıtlar için yanıt süresini kısalttığını ve tüm çözümleyiciler uygularsa İnternet'teki DNS trafiğinin büyük bir bölümünün ortadan kalkabileceğini yazar.

Olumsuz yanıtın TTL'si yanıtın yetkili bölümüne bölgenin SOA kaydı eklenerek taşınır; yetkili sunucu bu kaydı oluşturduğunda TTL, SOA.MINIMUM alanı ile SOA'nın TTL'sinin minimumundan alınır. Bu TTL normal bir önbellek kaydı gibi geriye sayar ve sıfıra ulaştığında önbelleğe alınmış olumsuz yanıt bir daha kullanılmamalıdır ("MUST NOT be used again"). SOA kaydı olmayan olumsuz yanıtlar ise önbelleğe alınmamalıdır ("SHOULD NOT"): RFC 2308'e göre bir sunucu çifti arasında, kısa TTL ile bile olsa, olumsuz yanıtların sonsuza dek dolaşmasını önlemenin yolu yoktur.

RFC Editor'ın bilgi sayfasına göre RFC 2308'i sekiz belge günceller; aralarında RFC 8020 (NXDOMAIN: There Really Is Nothing Underneath) ve RFC 9520 (Negative Caching of DNS Resolution Failures) vardır. Bu yazı onları okumadı; yukarıdaki RFC 2308 cümleleri 1998 metnine aittir.

## Adresten ada: IN-ADDR.ARPA ve ters sorgu aynı şey mi?

Hayır: RFC 1034 ters sorguları ana makine adreslerini adlara eşlemek için kabul edilebilir bir yöntem saymaz ve bunun için IN-ADDR.ARPA alanını gösterir. RFC 9499 adresten ada eşleme sürecinin genellikle "ters arama" (reverse lookup) olarak bilindiğini ve IN-ADDR.ARPA ile IP6.ARPA bölgelerinin "ters DNS"i desteklediğinin söylendiğini yazar.

RFC 1035 §3.5 bu özel alanı şöyle tarif eder: İnternet, ağ geçidi konumlandırmayı ve İnternet adresinden ana makineye eşlemeyi desteklemek için özel bir alan kullanır; amaç, ana makine adresinden ana makine adına eşleme için garantili bir yöntem sağlamaktır. IN-ADDR.ARPA alanındaki adlar, son ekin yanında en fazla dört etikete sahiptir; her etiket bir İnternet adresinin bir sekizlisini temsil eder ve 0-255 aralığındaki ondalık değerin karakter dizisidir. Ana makine adresleri dört etiketin de belirtildiği adlarla temsil edilir: 10.2.0.52 İnternet adresinin verisi 52.0.2.10.IN-ADDR.ARPA adında bulunur. Adres sırasının tersine çevrilmesi okunması zor olsa da tam olarak bir ağlık adres uzayı olan bölgelerin devredilmesine izin verir. RFC 1035'in 1987'den kalma örnek veritabanı bu alandaki PTR kayıtlarını gösterir (adlar tarihî ARPANET/MILNET örnekleridir):

```
10.IN-ADDR.ARPA.           PTR MILNET-GW.ISI.EDU.
10.IN-ADDR.ARPA.           PTR GW.LCS.MIT.EDU.
18.IN-ADDR.ARPA.           PTR GW.LCS.MIT.EDU.
26.IN-ADDR.ARPA.           PTR MILNET-GW.ISI.EDU.
22.0.2.10.IN-ADDR.ARPA.    PTR MILNET-GW.ISI.EDU.
103.0.0.26.IN-ADDR.ARPA.   PTR MILNET-GW.ISI.EDU.
77.0.0.10.IN-ADDR.ARPA.    PTR GW.LCS.MIT.EDU.
4.0.10.18.IN-ADDR.ARPA.    PTR GW.LCS.MIT.EDU.
103.0.3.26.IN-ADDR.ARPA.   PTR A.ISI.EDU.
6.0.0.10.IN-ADDR.ARPA.     PTR MULTICS.MIT.EDU.
```

Ters sorgu (inverse query) ise başka bir şeydir. RFC 1034'e göre ad sunucuları, belirli bir kaynağı o kaynağa sahip alan adına ya da adlarına eşleyen ters sorguları da destekleyebilir; bu hizmetin uygulanması isteğe bağlıdır, ama tüm ad sunucuları ters sorgu iletisini anlayıp "uygulanmadı" hatası dönebilmelidir. Bu 1987 durumudur: RFC 3425 (Kasım 2002, "Updates: 1035") IQUERY işlemini tümüyle geçersiz ilan eder ("declaring it entirely obsolete") ve ad sunucularının bir IQUERY isteği aldığında "Not Implemented" hatası döndürmesini söyler ("name servers SHOULD return a "Not Implemented" error"); belge, IP adresinden ad bulmak için PTR sorgularının ve ters eşleme kayıtlarının tercih edilen yaklaşım olduğunu yazar ("the widely-used alternate approach of using pointer (PTR) queries and reverse-mapping records is preferable"). Alan sistemi alan adına göre düzenlendiği için ters sorguların tamlığı ya da tekilliği garanti edilemez; belge bunları öncelikle hata ayıklama ve veritabanı bakımı için yararlı sayar. Ters sorgular uygun TTL'yi döndürmeyebilir ve tanımlanan kaydın bir kümenin parçası olduğu durumları (örneğin birden çok adresi olan bir ana makinenin bir adresi) göstermez; bu yüzden ters sorguyla dönen kayıtlar asla önbelleğe alınmamalıdır. RFC 1034 sonucu açıkça yazar: ters sorgular ana makine adreslerini ana makine adlarına eşlemek için kabul edilebilir bir yöntem değildir; bunun yerine IN-ADDR.ARPA alanı kullanılmalıdır ("Inverse queries are NOT an acceptable method for mapping host addresses to host names; use the IN-ADDR.ARPA domain instead"). RFC 1035 §3.5 farkı şöyle koyar: bu iki hizmet ters sorgularla yapılabilecek işlevlere benzer; fark, alan adı uzayının bu bölümünün adrese göre yapılandırılmış olması ve bu yüzden uygun verinin kapsamlı bir arama yapmadan bulunabileceğinin garanti edilebilmesidir. E-posta teslimi bağlamında bir IP adresinin PTR kaydının neden önemli olduğu [e-posta spam yazısında](/blog/eposta-neden-spama-dusuyor) anlatılıyor.

## DNS kaydına dokunmadan önce

Bu yazıdaki RFC'ler kayıt değiştirme adımı vermez; yanlış ya da eksik bir kayıt alan adınıza bağlı siteyi veya e-postayı erişilemez kılabilir. Bu uyarı RFC'lerin değil bizim genel önlemimizin cümlesidir. Değiştirmeden önce mevcut kayıtların tam listesini (metin ya da ekran görüntüsü olarak) kaydedin ve eski değeri elinizde tutun, böylece gerekirse kaydı eski hâline getirebilirsiniz. Kaydı kimin kullandığını doğrulamadan silmeyin. DNS'te tutulan bir kayıt türünün biçimi ve yanlış yazılmasının sonuçları için [CAA kaydı yazısına](/blog/caa-kaydi-nedir) bakın.

## Sıkça Sorulan Sorular

### Alan adı en fazla ne kadar uzun olabilir?

RFC 1035 §3.1'e göre her etiket bir sekizlik uzunluk alanı ve ardından o sayıda sekizli olarak temsil edilir; uzunluk sekizlisinin yüksek dereceli iki biti sıfır olmalıdır ve kalan altı bit etiketi 63 sekizli ya da daha az ile sınırlar. Alan adının toplam uzunluğu (etiket sekizlileri ve etiket uzunluk sekizlileri) 255 sekizli ya da daha azla sınırlıdır. Sınır, adın mesajdaki kodlanmış hâlinin boyutuna bağlıdır ve 1987 metnine aittir.

### NXDOMAIN ile NODATA aynı mı?

RFC 2308'e göre ad hataları (NXDOMAIN) RCODE alanında "Name Error" bulunmasıyla belirtilir ve bu durumda QNAME'in başvurduğu alan adı yoktur. NODATA yanıtı ise yanıttan çıkarsanmalıdır ("A NODATA response has to be inferred from the answer").

### SOA minimum alanı ne anlama gelir?

RFC 2308 bu alanın geçmişte üç anlam taşıdığını yazar: bölgedeki tüm kayıtların asgari TTL değeri, TTL içermeyen kayıtların varsayılan TTL'si ve olumsuz yanıtların TTL'si. İlki pratikte hiç kullanılmadığı için kullanımdan kaldırılmıştır. RFC 9499'a göre alanın anlamı RFC 2308 Bölüm 4 ile güncellenmiştir ve artık yalnızca olumsuz yanıtlar için kullanılan TTL'dir.

### RRset nedir ve içindeki kayıtların TTL'si farklı olabilir mi?

RFC 2181 §5 aynı etiket, sınıf ve türe ama farklı veriye sahip kayıtlardan oluşan gruba Kaynak Kayıt Kümesi (RRSet) der; belirli bir etiket, sınıf ve tür için yapılan sorgu ilişkili RRSet'teki tüm kayıtları döndürür. RFC 2181 §5.2'ye göre bir RRSet içinde farklı TTL kullanımı kullanımdan kaldırılmıştır; bir RRSet'teki tüm kayıtların TTL'si aynı olmalıdır.

### Sıfır TTL ne demek?

RFC 1035'e göre sıfır değeri, kaydın yalnızca o anki işlem için kullanılabileceği anlamına gelir; kayıt önbelleğe alınmamalıdır.

## Kaynaklar

Erişim tarihi: 7 Aralık 2026.

- [IETF, RFC 1034, Domain Names: Concepts and Facilities](https://www.rfc-editor.org/rfc/rfc1034.txt) (Kasım 1987)
- [IETF, RFC 1035, Domain Names: Implementation and Specification](https://www.rfc-editor.org/rfc/rfc1035.txt) (Kasım 1987)
- [IETF, RFC 2181, Clarifications to the DNS Specification](https://www.rfc-editor.org/rfc/rfc2181.txt) (Temmuz 1997)
- [IETF, RFC 2308, Negative Caching of DNS Queries](https://www.rfc-editor.org/rfc/rfc2308.txt) (Mart 1998)
- [IETF, RFC 9499, DNS Terminology](https://www.rfc-editor.org/rfc/rfc9499.txt) (Mart 2024; RFC 8499'u geçersiz kılar)
