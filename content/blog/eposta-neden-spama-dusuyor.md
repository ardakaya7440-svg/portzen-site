---
title: "E-postalarım Neden Spam Klasörüne Düşüyor? Teknik Kontrol Listesi"
seoTitle: "E-posta Neden Spama Düşüyor? Kontrol Listesi"
slug: "eposta-neden-spama-dusuyor"
category: "altyapi"
description: "E-postalarınız spam klasörüne düşüyorsa kimlik doğrulama, DNS, gönderen itibarı ve ileti biçimini Google ve RFC belgelerine göre sırayla kontrol edin."
keywords: ["e-postalarım neden spama düşüyor", "e-posta spam klasörüne düşüyor", "spf dkim dmarc nedir", "e-posta teslim edilebilirlik kontrol listesi", "gmail gönderici gereklilikleri"]
publishedAt: "2026-12-01"
updatedAt: "2026-12-01"
author: "Arda Kaya"
relatedServices: ["hosting-cozumleri"]
---

# E-postalarım Neden Spam Klasörüne Düşüyor? Teknik Kontrol Listesi

Spam klasörüne düşen e-postalarda önce iletinin SPF veya DKIM ile doğrulanıp doğrulanmadığına, sonra From satırındaki alan adının bu doğrulamayla hizalı olup olmadığına, en son gönderen IP adresinin ters DNS kaydına bakın. Google'ın Gmail gönderici belgesine göre bu yöntemlerle kimliği doğrulanmayan iletiler spam olarak işaretlenebilir ya da 5.7.26 hatasıyla reddedilebilir ([Google, E-posta gönderici yönergeleri](https://support.google.com/mail/answer/81126), erişim: 1 Aralık 2026).

## Bu liste kimin için, neyi kapsıyor?

Liste, kendi alan adından e-posta gönderen ve iletilerin gelen kutusuna ulaşmadığını gören işletmeler içindir. Dayanağı Google'ın Gmail gönderici belgeleri, Yahoo'nun gönderici sayfası ve SPF, DKIM, DMARC standartlarıdır. Yalnız teknik teslim edilebilirliği ele alır.

Kapsamın bir sınırı var: Google'ın gereklilikleri kişisel Gmail hesaplarına gönderilen iletiler için yazılmıştır ve Google Workspace hesaplarına giden iletilere uygulanmaz ([Google Workspace Yardım, Gmail gönderici SSS](https://support.google.com/a/answer/14229414)). Kişisel Gmail dışındaki alıcılar için aynı eşiklerin geçerli olduğunu bu belgelerden söyleyemiyoruz. Belgeler zamanla değiştiği için maddeleri uygularken bağlantılardaki güncel hâle bakın.

Microsoft'un e-posta kimlik doğrulama belgesi SPF, DKIM ve DMARC'ı sahte göndericilerden gelen iletileri belirlemeye ve engellemeye yarayan, birbirine bağlı yapı taşları olarak anlatır ([Microsoft Learn, E-posta kimlik doğrulamasına genel bakış](https://learn.microsoft.com/en-us/defender-office-365/email-authentication-about)). **SPF** alan adınız adına posta göndermeye yetkili kaynak sunucuları belirler. **DKIM** iletinin önemli unsurlarının dijital imzasıdır. **DMARC**, SPF veya DKIM'i geçemeyen iletilerde ne yapılacağını belirleyen katmandır.

## Grup 1: Kimlik doğrulama sağlam mı?

Alıcı sunucu "bu ileti gerçekten bu alan adından mı geliyor" sorusunu kimlik doğrulamayla yanıtlar; ilk bakılacak yer burasıdır.

1. SPF veya DKIM'den en az biri var mı? Google, Gmail kişisel hesaplarına gönderen herkesten gönderen alan adları için SPF veya DKIM kimlik doğrulaması ister. Google bu şartı 1 Şubat 2024 itibarıyla koyuyor. SPF için alan adınızın DNS kayıt listesinde bir SPF kaydı olup olmadığına bakın; DKIM için e-posta servisinizin belgesinden ya da panelinden DKIM'in açık olduğunu doğrulayın. SPF kaydı yoksa ve DKIM'in açık olduğunu doğrulayamıyorsanız kaldınız.
2. SPF kaydı alan adınız adına gönderen herkesi içeriyor mu? Google, kaydın alan adınız adına e-posta gönderen tüm kaynakları içermesini ister; bülten ya da CRM hizmeti gibi üçüncü taraf göndericiler kayıtta yoksa onlardan çıkan iletilerin spam işaretlenme olasılığı artar. Alan adınız adına e-posta çıkaran her hizmetin listesini yazıp SPF kaydıyla karşılaştırın; listedeki biri kayıtta yoksa kaldınız.
3. SPF kaydı standarda uyuyor mu? RFC 7208'e göre bir alan adında, yetkilendirme denetiminde birden fazla kaydın seçilmesine yol açacak birden çok SPF kaydı bulunmamalıdır. Aynı standart DNS sorgusu yapan terimlerin (include, a, mx, ptr, exists, redirect) toplamını değerlendirme sırasında 10 ile sınırlar ve sınır aşılırsa sonuç "permerror" olur ([RFC 7208](https://www.rfc-editor.org/rfc/rfc7208.html)). Alan adınızda birden fazla SPF kaydı varsa kaldınız. Terim sınırı için ölçüt vermiyoruz: sınır değerlendirme sırasındaki toplam içindir ve kaydınızda saydığınız terim sayısı bu toplamdan küçük olabilir; bu yüzden kendi sayımınızla "geçtim" demeyin, toplamı sağlayıcınızla doğrulayın. Eklediğiniz her yeni gönderici bu toplamı büyütebilir.
4. DKIM anahtarı yeterince uzun mu? Kişisel Gmail hesaplarına gönderim 1024 bit veya daha uzun bir DKIM anahtarı gerektirir; Google, alan adı sağlayıcınız destekliyorsa 2048 bit önerir. Standart açısından DKIM, imzalayan alan adının sahibinin bir iletinin sorumluluğunu üstlenmesini sağlar ve bu iddia kriptografik imzayla ve imzalayanın alan adından alınan genel anahtarla doğrulanır ([RFC 6376](https://www.rfc-editor.org/rfc/rfc6376.html)). Anahtar 1024 bitin altındaysa kaldınız.
5. From alan adı doğrulamayla hizalı mı? Hizalama, iletide görünen gönderen adresinin alan adının, doğrulamayı yapan SPF ya da DKIM alan adıyla örtüşmesi demektir. Google bunu toplu göndericiler için koşul yapar ve onlardan ayrıca SPF ve DKIM'in ikisini, DMARC'ı da ister; toplu gönderici sayılma eşiği aşağıdaki sorularda. Gmail SSS, From ve kimlik doğrulama hizalanmadığında ya da ileti SPF ve DKIM'in ikisiyle birden doğrulanmadığında sonucun geçici veya kalıcı hata kodları ya da spam klasörü olduğunu yazar. Hizalanmayan bir gönderim görüyorsanız, hacminiz ne olursa olsun bunu düzeltilecekler listesine alın.

DMARC için güncel standart RFC 9989'dur. Mayıs 2026 tarihli bu belge DMARC'ı tanımlar ve RFC 7489 ile RFC 9091'i geçersiz kılar; eski rehberlerde RFC 7489'a yapılan atıf bu yüzden eskimiştir. DMARC, bir iletinin Yazar Alan Adı'nın sahibine, doğrulama başarısız olduğunda ileti işleme tercihini bildirme ve alan adının kullanımı hakkında rapor isteme imkânı verir. Politika kaydı alan adınızın DNS'inde "_dmarc" etiketiyle yayımlanır, örneğin `_dmarc.example.com`. `p=none`, toplu raporların da alındığı durumda bir izleme modudur: alan sahibi doğrulamayı geçemeyen iletiler için bir işleme tercihi bildirmez ([RFC 9989](https://www.rfc-editor.org/rfc/rfc9989.html), erişim: 1 Aralık 2026). Google, SPF, DKIM ve DMARC'ın her zaman kurulmasını ve bunun web sitenizi barındıran alan adı için de yapılmasını önerir. Raporlama ayrı belgelerde tanımlandığı için raporların nasıl okunacağı burada yer almıyor.

## Grup 2: DNS ve gönderen altyapı

Bu grup, iletinin hangi IP adresinden ve hangi bağlantıyla çıktığına bakar.

1. İleri ve ters DNS kayıtları geçerli mi? Google, gönderen alan adlarının ya da IP'lerin geçerli ileri ve ters DNS kayıtlarına, yani PTR kayıtlarına sahip olmasını ister. PTR kaydı, bir IP adresinden ana makine adına giden ters kayıttır. Gönderen IP'nin PTR kaydındaki ana makine adını bulup bu adı ileri yönde sorgulayın; aynı IP'ye dönüyorsa geçtiniz. Google, gönderen IP adresinin PTR kaydındaki ana makine adının IP adresiyle eşleşmesini ayrıca vurgular; kayıt yoksa ya da ad başka bir IP'ye çözülüyorsa kaldınız.
2. Gönderim TLS bağlantısıyla mı yapılıyor? Google, Gmail'e gönderimde TLS bağlantısı ister. E-posta servisinizin ya da sunucunuzun belgesinden TLS'in açık olduğunu doğrulayın; açık değilse ya da doğrulayamıyorsanız kaldınız.
3. Paylaşımlı bir IP kullanıyor musunuz? Google'a göre aynı paylaşımlı IP adresini kullanan tüm göndericilerin etkinliği o adresi kullanan herkesin itibarını etkiler ve kara listedeki IP adreslerinden gelen iletilerin spam işaretlenme olasılığı daha yüksektir. E-posta servisinizin size özel IP mi paylaşımlı IP mi verdiğini sağlayıcınızın belgesinden öğrenin. Paylaşımlıysa sorunun sizden kaynaklanmama ihtimali de vardır.
4. Toplu iletiler ile işlem iletileri ayrı IP'lerden mi çıkıyor? Yahoo bunu "Additional Recommendations" başlığı altında bir öneri olarak verir: toplu ya da pazarlama e-postasını, kullanıcı iletileri, işlem iletileri ve uyarılar için kullandığınız IP'lerden göndermemenizi ister; her IP'nin ve her DKIM alan adının itibarı ayrıdır ([Yahoo Sender Hub, Best practices](https://senders.yahooinc.com/best-practices/)). Bu bir gereklilik değil önerisidir, geçti ya da kaldı ölçütü yoktur; aynı IP'den hem bülten hem fatura e-postası çıkıyorsa itibarın ortak olduğunu bilin.

Bu gruptaki hiçbir maddede DNS sağlayıcınızın panelindeki adımları vermiyoruz; arayüz sağlayıcıya göre değişir. E-postayı web sunucusundan ayırma ve DNS kayıtlarını düzenli yönetme için [işletmeler için özel hosting çözümleri yazısına](/blog/isletmeler-icin-ozel-hosting-cozumleri) bakabilirsiniz. Kayıtları kimin değiştireceği belli değilse bunu bakım sözleşmenizde de netleştirin; sorulacak şeyler için [web sitesi bakım teklifi yazısı](/blog/web-sitesi-bakim-hizmeti-kapsami) bir başlangıç olur. Otomasyon araçlarının gönderdiği bildirimler de alan adınız adına çıkıyorsa SPF listesine girer; örnek olarak [n8n hata bildirimi yazısındaki](/blog/n8n-hata-yonetimi-bildirim) e-posta düğümü bir SMTP sunucusu kullanır.

## Grup 3: Gönderen itibarı

Doğrulama ve DNS doğru olsa da alıcıların iletilerinize ne yaptığı itibarı belirler.

1. Spam oranı eşiğin altında mı? Google, Postmaster Tools'ta raporlanan spam oranının %0,3'ün altında tutulmasını ister. Alan adınızı Google Postmaster Tools'a ekleyip spam oranı göstergesini okuyun; %0,3'ün altındaysa geçtiniz. Google'ın belgesinde eşiğin teslimata etkisine dair bir rakam yok, yalnız altında kalma şartı var.
2. Spam bildirimi alıyor musunuz? Google'a göre alan adınızdan gelen iletiler sık sık spam bildirilirse sonraki iletilerin de spam işaretlenme olasılığı artar ve kullanıcı bildirimleri zamanla alan adı itibarını düşürebilir. Şikâyet sürüyorsa kaldınız.
3. Gönderdiğiniz kişi sizden ileti almak istiyor mu? Google, alıcıların sizden ileti almayı kabul ettiğinden emin olmanızı önerir. Yahoo da satın alınmış listelerle gönderim yapılmamasını ve web sitesinde onay kutusu önceden işaretli olacak biçimde kullanıcıların abone edilmemesini söyler. Bunlar teslim edilebilirlik önerileridir. Listenizdeki her adresin size nereden geldiğini söyleyemiyorsanız kaldınız.

## Grup 4: İleti biçimi

Biçim kontrolleri en ucuz olanlardır, çünkü yalnız iletinin kendisine bakarlar.

1. İleti standart biçimde mi? Google, iletilerin RFC 5322 biçimine uymasını ve Gmail'in From başlığının taklit edilmemesini ister. İletiyi üreten e-posta servisinin ya da uygulamanın standart biçimde ileti ürettiğini belgesinden kontrol edin.
2. İçerik gizleniyor mu? Google, HTML ve CSS ile ileti içeriğini gizlememenizi söyler; gizleme iletilerin spam işaretlenmesine yol açabilir. İletinin kaynak kodunda okurdan saklanan metin ya da görünmez bağlantı varsa kaldınız.
3. Görünen ad yalnız göndericiyi mi tanımlıyor? Google, görünen ada konu ya da ileti içeriği koymamanızı ister. Görünen ad işletmenizin ya da kişinin adından fazlasını taşıyorsa kaldınız.
4. Abonelikten çıkış var mı? Google'a göre pazarlama ve abonelik iletileri tek tıkla abonelikten çıkmayı desteklemeli ve gövdede görünür bir abonelikten çıkma bağlantısı içermelidir; bu, toplu göndericiler için yazılmış bir gerekliliktir. Toplu gönderici değilseniz de çıkış yolunu görünür tutmak alıcıya bir seçenek bırakır.

## Hangi bulgu acil, hangisi bekleyebilir?

Gmail SSS bir yaptırım tablosu verir. Hizalanmama, SPF ve DKIM'in ikisiyle birden doğrulanmama, PTR, TLS ve RFC 5322 ihlallerinde sonuç "Temporary or Permanent Failure codes, or spam foldering" olarak yazılıdır. Spam oranı eşiği, DMARC ve tek tıkla abonelikten çıkış eksiklerinde ise "Delivery support or mitigations unavailable" yazar ([Google Workspace Yardım, Gmail gönderici SSS](https://support.google.com/a/answer/14229414)). Önce ilk gruptaki kalemlere bakın; ikinci gruptaki kalemler için Google'ın destek ya da hafifletme sunmadığını bilerek önceden düzeltin. Düzeltmeden sonra sonucu hemen test etmeyin; bekleme süreleri aşağıdaki sorulardan ikincisinde.

| Bulgu | Tablodaki sonuç | Önlem |
|---|---|---|
| SPF ve DKIM ikisiyle doğrulanmıyor | Hata kodu ya da spam klasörü | SPF ve DKIM'i kurun |
| From alan adı hizalı değil | Hata kodu ya da spam klasörü | SPF ya da DKIM alan adını From alan adıyla örtüştürün |
| PTR yok ya da IP ile uyuşmuyor | Hata kodu ya da spam klasörü | Ters DNS kaydını doğru ana makine adına yönlendirin |
| TLS kapalı | Hata kodu ya da spam klasörü | E-posta servisinizde TLS'i açın |
| İleti RFC 5322 biçiminde değil | Hata kodu ya da spam klasörü | İletiyi üreten uygulamanın biçimini düzeltin |
| Spam oranı %0,3 üzerinde | Destek ya da hafifletme yok | Liste kaynağını gözden geçirin, Postmaster Tools'ta izleyin |
| DMARC kaydı yok | Destek ya da hafifletme yok | `_dmarc` altında bir politika kaydı yayımlayın |
| Tek tıkla abonelikten çıkış yok | Destek ya da hafifletme yok | Pazarlama iletilerine ekleyin |

## Belgelerin vermediği bilgi

Bu yazının dayandığı belgeler alıcı sağlayıcıların sınıflandırma ölçütlerinin tamamını vermiyor ve hangi kelimenin ya da içeriğin spam puanını artırdığına dair bir liste de içermiyor.

## Sıkça Sorulan Sorular

### Gmail'de toplu gönderici sayılma eşiği nedir?

Google'ın üç sayfası eşiği üç farklı ifadeyle yazar. Gönderici yönergeleri sayfası "more than 5,000 messages per day" der; Gmail SSS'nin başlığı "5,000 or more messages a day" der; SSS'nin tanımı ise toplu göndericiyi "close to 5,000 messages or more" ileti gönderen ve bunu "within a 24-hour period" yapan herkes olarak verir ([yönergeler](https://support.google.com/mail/answer/81126), [SSS](https://support.google.com/a/answer/14229414)). "Close to" ifadesi sınıra yakın göndericileri de kapsıyor görünüyor; sınıra yakınsanız toplu gönderici gereklerini uygulamak güvenli taraftır, bu bir çıkarımdır. Bu göndericiler için SPF ve DKIM'in ikisi birden, DMARC (politikası `none` olabilir), From alan adının hizalanması ve pazarlama iletilerinde tek tıkla abonelikten çıkış gerekir. Google 1 Şubat 2024 itibarıyla gönderici gerekliliklerini yürürlüğe aldığını, Kasım 2025'ten itibaren de gereksinimleri karşılamayan trafikte uygulamayı artırdığını ve bu iletilerin geçici ya da kalıcı reddedilme dahil aksaklıklarla karşılaşabileceğini yazar.

### DNS kaydını değiştirdikten sonra ne kadar beklemeliyim?

Google Workspace belgelerine göre SPF kimlik doğrulamasının çalışmaya başlaması 48 saate kadar sürebilir ([SPF kaydı belgesi](https://support.google.com/a/answer/33786)) ve DMARC'ı kurmadan önce SPF ve/veya DKIM kurulumundan sonra 48 saat beklemek gerekir ([DMARC kurulum belgesi](https://support.google.com/a/answer/2466580)). Değişiklikten hemen sonra yapılan bir deneme bu yüzden eski kayıtları görebilir.

### Yahoo adreslerine gönderirken farklı şartlar var mı?

Yahoo'nun gönderici sayfasına göre tüm göndericiler için en az SPF veya DKIM ve %0,3'ün altında spam şikâyet oranı gerekir. Toplu göndericiler için SPF ve DKIM'in ikisi, en az `p=none` bir DMARC politikası ve abonelikten çıkışların 2 gün içinde işlenmesi istenir. Yahoo'nun gereklilikleri Yahoo alıcılarına gönderilen iletiler içindir.

### Tek tıkla abonelikten çıkış neden isteniyor?

RFC 8058'e göre birçok posta sistemi alıcının iletiyi spam ya da önemsiz olarak bildirmesine izin verir ve iletileri sık spam bildirilen gönderici akışlarının teslim edilebilirliği zayıf olma eğilimindedir ([RFC 8058](https://www.rfc-editor.org/rfc/rfc8058.html)). Çıkışı kolaylaştırmak bu yüzden göndericinin de işine yarar; bu sonuç belgedeki gerekçeden bizim çıkarımımızdır. Başlığın tam sözdizimi için Google'ın gönderici belgesine bakın.

## Kaynaklar

Erişim tarihi: 1 Aralık 2026. Belgeler değişebilir; uygulamadan önce güncel hâllerini okuyun.

- [Google, E-posta gönderici yönergeleri](https://support.google.com/mail/answer/81126)
- [Google Workspace Yardım, Gmail gönderici SSS](https://support.google.com/a/answer/14229414)
- [Google Workspace Yardım, SPF kaydı belgesi](https://support.google.com/a/answer/33786)
- [Google Workspace Yardım, DMARC kurulum belgesi](https://support.google.com/a/answer/2466580)
- [RFC 7208, SPF](https://www.rfc-editor.org/rfc/rfc7208.html)
- [RFC 6376, DKIM](https://www.rfc-editor.org/rfc/rfc6376.html)
- [RFC 9989, DMARC](https://www.rfc-editor.org/rfc/rfc9989.html)
- [RFC 8058, tek tıkla abonelikten çıkış](https://www.rfc-editor.org/rfc/rfc8058.html)
- [Microsoft Learn, E-posta kimlik doğrulamasına genel bakış](https://learn.microsoft.com/en-us/defender-office-365/email-authentication-about)
- [Yahoo Sender Hub, Best practices](https://senders.yahooinc.com/best-practices/)
