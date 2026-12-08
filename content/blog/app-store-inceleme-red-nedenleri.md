---
title: "App Store'da Uygulama Neden Reddedilir? Apple'ın Yazdığı Red Gerekçeleri"
seoTitle: "App Store İnceleme Red Nedenleri: Apple Yönergeleri"
slug: "app-store-inceleme-red-nedenleri"
category: "web-tasarim"
description: "Apple'ın yönergeleri ve App Review yardım sayfalarında yazan red gerekçeleri, inceleme hedefleri ve reddedildikten sonra izlenecek yollar, madde numaralarıyla."
keywords: ["app store inceleme reddedildi nedenleri", "app store red nedenleri", "apple app review guidelines", "uygulama neden reddedilir", "app store itiraz"]
publishedAt: "2026-12-08"
updatedAt: "2026-12-08"
author: "Arda Kaya"
relatedServices: ["web-tasarim"]
---

# App Store'da Uygulama Neden Reddedilir? Apple'ın Yazdığı Red Gerekçeleri

Apple, App Store'a gönderilen her uygulamanın uzmanlarca incelendiğini ve ayrıca kötü amaçlı yazılım ile kullanıcı güvenliğini, gizliliğini etkileyebilecek yazılımlar için taramadan geçirildiğini yazar. Reddin gerekçeleri [App Review Yönergeleri'nde](https://developer.apple.com/app-store/review/guidelines/) numaralı maddeler hâlinde, bunların uygulamadaki karşılıkları ise Apple'ın [App Review sayfasında](https://developer.apple.com/distribute/app-review/) ve App Review yardım sayfalarında anlatılır. Bu yazı oradan bir seçkidir, maddelerin tamamı değildir.

Yönergeler beş bölümde düzenlenmiştir: Güvenlik, Performans, İş, Tasarım ve Hukuki. Yönergeler sayfasında "Last Updated: October 16, 2026" yazıyor; yardım sayfaları tarih göstermiyor ve hepsini 1 Aralık 2026'da okuduk. Apple yönergelerin yaşayan bir belge olduğunu söyler, bu yüzden madde numaralarını göndermeden önce güncel sayfadan doğrulayın.

Bir sıralama vermiyoruz, çünkü Apple vermiyor. Tek istisna Apple'ın kendi cümlesidir: çözülmemiş sorunların ortalama olarak %40'ından fazlası, çökmeleri, yer tutucu içeriği ve eksik bilgiyi kapsayan 2.1 (Uygulama Bütünlüğü) maddesiyle ilgilidir. Apple ayrıca reklam ağları, analitik hizmetleri ve üçüncü taraf SDK'lar dahil uygulamadaki her şeyin yönergelere uygunluğundan geliştiricinin sorumlu olduğunu yazar.

## Apple hangi yaygın sorunları sayıyor?

Apple, incelemeye hazırlanmaya yardımcı olmak için en yaygın sorunları 14 başlıkta toplar: çökmeler ve hatalar, bozuk bağlantılar, yer tutucu içerik, eksik bilgi, gizlilik politikası sorunları, belirsiz veri erişim istekleri, yanlış ekran görüntüleri, zayıf kullanıcı arayüzü, web kırpıntıları/içerik toplayıcılar/bağlantı koleksiyonları, benzer uygulamaların tekrar gönderilmesi, kopyacılar, kullanıcıları yanıltma, yeterli kalıcı değer sunmama ve yanlış tüzel kişiliğin göndermesi. Yönergelerdeki "Göndermeden önce" listesi ise kendisinin yönergelerin yerine geçmediğini ve onay garantisi vermediğini yazar: "This doesn't replace the guidelines or guarantee approval".

## Eksik, çöken ya da erişilemeyen uygulama neden reddedilir?

Yönerge 2.1(a)'ya göre gönderilen sürüm nihai olmalı: gerekli tüm meta veri ve çalışan URL'ler eklenmeli, yer tutucu metin, boş web siteleri ve geçici içerik temizlenmelidir. Uygulama cihazda hata ve kararlılık açısından denenmeli, giriş varsa demo hesap bilgisi eklenmeli ve arka uç hizmeti açık olmalıdır. Apple eksik uygulama paketlerini ve çöken ya da belirgin teknik sorun gösteren ikili dosyaları reddedeceğini yazar. App Review sayfası da tüm uygulamalar için güncel iletişim bilgili bir kullanıcı destek bağlantısı ve gizlilik politikası bağlantısı gerektiğini, girişli özellikler varsa geçerli bir demo hesap kullanıcı adı ve parolası verilmesi gerektiğini söyler.

Apple'ın "Provide information for a complete review" sayfası bunu ayrıntılandırır. İnceleme için gereken her şey App Store Connect'teki App Review Information bölümüne eklenmelidir; Apple'ın ifadesiyle gerekli bilgi ve belgeleri baştan göndermek daha hızlı ve öngörülebilir bir inceleme sağlayabilir, eksik gönderimler reddedilir. Demo kimlik bilgileri güncel olmalıdır: inceleme başlamadan süresi dolan ya da değişen bilgiler reddedilmeye yol açabilir. Hesap doğrulama kodu gerekiyorsa Notes alanına önceden eklenmelidir. Yeni uygulamalarda konsept ve iş modeli, güncellemelerde nelerin değiştiği, test edilen cihaz modelleri ve işletim sistemleri, çekirdek işlev için kullanılan harici hizmetler ve bölgesel farklar anlatılır. Gerekli donanımı olan uygulamalar fiziksel bir Apple cihazında çalışan bir video (ekran kaydı değil) sunmalıdır.

Meta veriye yazdığınız web adreslerinin inceleme günü yanıt verdiğinden emin olmak için siteyi izleyen birinin olması gerekir; bu bizim önerimizdir. Alan adı ve sunucu tarafı [domain, hosting ve SSL yazısında](/blog/web-sitesi-altyapisi-domain-hosting-ssl), hata fark etme kalemleri [bakım hizmeti kapsamı yazısında](/blog/web-sitesi-bakim-hizmeti-kapsami) anlatılıyor.

## Meta veri ve pazarlama anlatımı neden reddedilme sebebi olur?

Yönerge 2.3'e göre gizlilik bilgisi, açıklama, ekran görüntüleri ve önizlemeler dahil tüm meta veri uygulamanın temel deneyimini doğru yansıtmalı ve güncel tutulmalıdır. Yönerge 2.3.3 ayrıca ekran görüntülerinin uygulamayı kullanımda göstermesini, yalnız başlık sanatı, giriş sayfası ya da açılış ekranı olmamasını ister.

Yönerge 2.3.1(a) iki şey söyler. Birincisi, tüm yeni özellikler ve ürün değişiklikleri App Store Connect'teki Notes for Review bölümünde ayrıntıyla belirtilmeli ve incelemeye erişilebilir olmalıdır; Apple'ın ifadesiyle genel açıklamalar reddedilir ("generic descriptions will be rejected"). İkincisi, uygulamayı yanıltıcı biçimde pazarlamaktır: sunmadığı içerik veya hizmeti öne çıkarmak ya da yanlış fiyat vurgulamak, App Store içinde ya da dışında olsun, uygulamanın App Store'dan kaldırılması veya alternatif dağıtımla yüklenmesinin engellenmesi ve geliştirici hesabının sonlandırılması için gerekçedir. Yönerge 2.3.1(b) ise ayrı bir cümledir: ağır ya da tekrarlanan davranış Apple Developer Program'dan çıkarılma gerekçesidir.

## Web sitesini uygulamaya çevirmek yeterli mi?

Apple'ın yönergelerine göre uygulamanın yeniden paketlenmiş bir web sitesinden fazlasını sunması gerekir. Yönerge 4.2 (Minimum İşlevsellik), uygulamanın bu ötesine geçen özellik, içerik ve arayüz içermesini ister; "özellikle yararlı, benzersiz veya uygulama gibi" olmayan uygulama App Store'a ait değildir. Yönerge 4.2.2, kataloglar dışında uygulamaların öncelikle pazarlama materyali, reklam, web kırpıntısı, içerik toplayıcı ya da bağlantı koleksiyonu olmaması gerektiğini ekler. Apple, App Store modeli ihtiyacınıza uymuyorsa Safari ile web deneyiminin de bir seçenek olduğunu belirtir. Web teknolojisiyle kurulabilen uygulamaların ne olduğunu [PWA yazısında](/blog/pwa-nedir) anlattık.

Yönerge 4.2.6'ya göre ticari bir şablondan veya uygulama üretim hizmetinden oluşturulan uygulamalar, doğrudan içeriğin sağlayıcısı tarafından gönderilmedikçe reddedilir. Bu hizmetler müşterileri adına uygulama göndermemeli, müşterilerinin özelleştirilmiş uygulamalar oluşturmasını sağlayan araçlar sunmalıdır. Apple, şablon sağlayıcıları için kabul edilebilir bir seçenek olarak tüm müşteri içeriğini barındıran tek bir ikili dosyayı, yani toplu ("picker") modeli gösterir.

## Çoğaltılmış ve ayırt edilemeyen uygulamalar

Yönerge 4.3(a), aynı uygulamanın birden fazla Bundle ID'sini oluşturmamayı söyler. Apple'ın örneği, her şehir için ayrı harita uygulaması yerine her şehirde arama yapılabilen tek bir harita uygulamasıdır. Apple bu uygulamaların gereksiz uygulama sayısına yol açtığını ve kullanıcıların istediği uygulamayı bulmasını zorlaştırdığını yazar. Konuma, spor takımına ya da üniversiteye özgü sürümler varsa tek uygulama gönderip varyasyonları uygulama içi satın alma ile sunmayı düşünmenizi önerir.

Yönerge 4.3(b), halihazırda yaygın olarak bulunandan ayırt edilemeyen uygulamalar göndermemeyi söyler. Apple'a göre mevcut kategorilerin ya da popüler uygulamaların fırsatçı varyantları App Store'da keşfi bozar ve genel uygulama kalitesini düşürür. Flaşör, ses efektleri, duvar kâğıdı, basit zamanlayıcı, fal ve flört gibi köklü kategorilerde anlamlı biçimde farklı ya da geliştirilmiş bir deneyim sunulmadıkça yeni gönderimler kabul edilmez. Güncellenmeyen, geliştirilmeyen ya da müşteri çekmeyen bu tür uygulamalar kaldırılabilir; bu türden tekrarlanan gönderimler Apple Developer Program'dan çıkarılmaya yol açabilir.

## Güncel API ve işletim sistemi uyumu

Yönerge 2.5.1'e göre uygulamalar yalnız herkese açık API'leri kullanabilir ve piyasadaki güncel işletim sisteminde çalışmalıdır; kullanımdan kaldırılan özellikler aşamalı olarak bırakılmalıdır.

## Gizlilik, hesap silme ve düzenlemeye tabi alanlar için Apple ne istiyor?

Bu başlık hukuki konulara girer; yalnız Apple'ın cümlelerini aktarıyoruz ve hukuki yorum yapmıyoruz. Aşağıdakiler Apple'ın inceleme şartlarıdır; bunları karşılamak yasal yükümlülüklerinizi karşıladığınız anlamına gelmez ve onay garantisi de değildir.

Yönerge 5.1.1(i)'ye göre tüm uygulamalar gizlilik politikasına App Store Connect meta veri alanında ve uygulama içinde kolay erişilebilir biçimde bir bağlantı içermelidir. Politika açıkça şunları yapmalıdır: uygulamanın ya da hizmetin varsa hangi veriyi topladığını, bunu nasıl topladığını ve verinin tüm kullanımlarını belirtmek; kullanıcı verisini paylaştığı her üçüncü tarafın (analitik araçları, reklam ağları, üçüncü taraf SDK'lar ve kullanıcı verisine erişecek ana şirket, iştirak ya da ilişkili kuruluşlar dahil) gizlilik politikasında belirtilen ve yönergelerin gerektirdiği aynı ya da eşdeğer veri korumasını sağlayacağını doğrulamak; veri saklama ve silme politikalarını açıklamak ve kullanıcının rızayı nasıl geri çekebileceğini ve verilerinin silinmesini nasıl isteyebileceğini tarif etmek. Yönerge 5.1.1(iii) ve (iv) ise uygulamaların yalnız temel işlevselliğiyle ilgili verilere erişim istemesini, kullanıcıları gereksiz veri erişimine onay vermeye kandırmamasını ya da zorlamamasını ister. 5.1.1'in burada anılmayan başka alt maddeleri de vardır; göndermeden önce maddenin tamamını güncel yönergelerden okuyun.

Apple'ın App Privacy Details sayfasına göre gizlilik etiketinin amacı, müşterilerin uygulamadan hangi verinin toplandığını ve nasıl kullanıldığını anlamasına yardım etmektir. Veriyi analitik ya da reklam dışında bir nedenle toplasanız bile bildirilmelidir ve üçüncü taraf ortakların (analitik araçları, reklam ağları, SDK'lar) uygulamaya eklenen kodu da kapsamdadır. Yanıtların doğru ve güncel tutulması geliştiricinin sorumluluğundadır. Apple'ın "Submitting" sayfası, gizlilik ayrıntılarının yeni uygulamaları ve güncellemeleri göndermek için gerekli olduğunu, yaş derecelendirme anketinin de gönderimden önce yanıtlanması gerektiğini yazar.

Hesap silme için Apple İnceleme Yardımı'nın 5.1.1(v) sayfası şöyle der: hesap oluşturmayı destekleyen ve App Store'a gönderilen uygulamalar, kişilerin hesabı uygulama içinden silmeyi başlatmasına izin vermelidir. Yalnızca geçici devre dışı bırakma ya da askıya alma yetersizdir; hesap silmeyi gereksiz zorlaştıran uygulamalar incelemeyi geçemez. Apple'ın bu şartı yasal yükümlülüklerin yerine geçmez; aynı sayfa, hesap bilgisinin saklanması ve hesap silmeyle ilgili yasal yükümlülükler için hukuk danışmanına danışılmasını söyler.

Apple ayrıca düzenlemeye tabi alanlarda çalışan uygulamalardan, ilgili hizmetleri sunmaya yetkili olduklarını gösteren belge ister. Bunun örnekleri tıbbi tanı veya tedavi iddiası olan uygulamalar, kripto para borsaları, kredi sunan finans uygulamaları, kumar ve gerçek paralı oyunlar ile başkasının fikri mülkiyetini kullanan uygulamalardır.

## İnceleme ne kadar sürer?

Apple süreyi hedef olarak yazar. App Review sayfası ekibin gün boyu çalıştığını ve gönderimlerin en az %50'sini 24 saatten, %90'ını 48 saatten kısa sürede genellikle incelediğini yazar; İnceleme Yardımı sayfası bunu bir hedef olarak verir ve "çoğu gönderim 48 saat içinde incelenir" der. Bu ifadeler zamana duyarlıdır ve 1 Aralık 2026 erişimine aittir.

Apple gönderim eksikse incelemenin gecikebileceğini ya da gönderimin geçemeyebileceğini de yazar. Bazı incelemelerin neden daha uzun sürdüğüne dair Apple'ın saydığı nedenler şunlardır: sınırlı inceleme geçmişi olan uygulamalar, yetki ya da lisans gibi App Review'ın onaydan önce doğrulaması gereken belgeler, ve düzenlemeye tabi içerik, yeni platform yetenekleri ya da hassas özellikler gibi karmaşık veya yeni konular. Aynı yönerge ihlali nedeniyle tekrar tekrar reddedilen ya da inceleme sürecini manipüle etmeye çalışan bir uygulamanın incelemesi de daha uzun sürer. Güncel durum App Store Connect'te görünür. Bu oranlar Apple'ın tüm gönderimler için hedefidir, tek bir gönderim için taahhüt değildir; ilk gönderiminizde ve tarih kritik bir yayında inceleme ve olası red için pay bırakın; bu bizim önerimizdir.

## Reddedildiyseniz sıradaki adımlar nelerdir?

1. App Store Connect'e gelen red iletisini okuyun. Apple'a göre ileti, ihlal edilen yönergeler dahil red bilgisini içerir. Yeniden göndermeden önce bu iletiye yanıt verip ekran görüntüsü ya da destek belgesi gibi ek dosyalarla Apple'la yazışabilirsiniz.
2. Sürmekte olan bir gönderim için sorunuz varsa App Store Connect üzerinden "Reply to App Review" ile yazın; Apple bunu yardım almanın en iyi yolu olarak niteler. Sorduğunuz özelliği, yönergeyi ya da adımı açıkça belirtin. Bu alan itiraz ya da hızlandırılmış inceleme talebi için kullanılmaz.
3. Yanıt mı vereceğinize yeniden mi göndereceğinize Apple'ın yönlendirmesiyle karar verin. Apple, App Review ek bilgi istediyse ve başka sorun yoksa yeniden göndermek yerine yanıt vermeyi, meta veri ya da sunucu tarafı düzeltmelerinde (örneğin demo kimlik bilgisini etkinleştirmek) düzeltmeden sonra yanıt vermeyi önerir. Yeniden gönderim yeni bir inceleme başlatır. Derlemedeki bir sorunu düzelttiyseniz yeni derleme yüklenip gönderilir. Apple, tespit ettiği her sorun çözülmeden yeniden göndermemenizi ister; çözülmemiş sorunlarla yeniden göndermenin incelemeyi geciktirdiğini ve aynı sonucu doğurduğunu yazar.
4. Sonuca katılmıyorsanız App Review Board'a itiraz edebilirsiniz. Önce App Store Connect'teki red iletisine yanıt verip sorunla ilgili açıklamanızı sunun. Reddedilen ya da kaldırılan uygulama başına yalnız bir itiraz yapılır ve itirazda uygulamanın ilgili yönergeye nasıl uyduğu madde madde açıklanır. Apple, eksiksiz bir itirazın reddin geri alınmasını garanti etmediğini yazar. Sorunları giderip yeniden gönderdiyseniz itiraz edilmez.
5. Kritik bir zamanlama sorununuz varsa hızlandırılmış inceleme isteyebilirsiniz. Apple'a göre yalnız zaten App Review'a gönderilmiş gönderimler hızlandırılabilir, talepler gerçek aciliyet için saklanmalıdır ve karar uygunluk ve talebe göre verilir. Apple bir süre vaat etmiyor.
6. Önceden onaylanmış bir uygulamanın güncellemesi reddedildiyse ve yasal ya da güvenlik kaygısı yoksa, red iletisinin başında "Bug Fix Submissions" ibaresi görebilirsiniz. Bu durumda iletiye yanıt verip mevcut gönderimin onaylanmasını ve sorunları sonraki güncellemede gidereceğinizi bildirebilirsiniz; bu aşamada yeniden göndermezsiniz. Ertelenen sorunlar sonraki güncellemede tekrar ertelenemez.

## Sıkça Sorulan Sorular

### Beta sürümünü App Store'a gönderebilir miyim?

Hayır. Yönerge 2.2'ye göre demolar, betalar ve deneme sürümleri App Store'a ait değildir; bunlar için TestFlight kullanılmalıdır. TestFlight ile beta dağıtımına gönderilen uygulama da herkese açık dağıtım amaçlı olmalı ve yönergelere uymalıdır.

### Demo hesap veremiyorsam ne yapabilirim?

Hukuki veya güvenlik yükümlülükleri nedeniyle demo hesap verilemiyorsa, Apple'ın önceden onayıyla yerleşik bir demo modu sunulabilir. Apple'ın ifadesiyle bu mod uygulamanın tüm özelliklerini göstermelidir.

### Gönderimdeki bir öğe reddedilirse ne olur?

Apple'a göre durum "Unresolved Issues" olur ve gönderimin onaylanması için tüm öğelerin onaylanması gerekir. Onaylı öğelerle devam etmek için reddedilen öğeleri düzenleyip yeniden göndermek ya da kaldırmak gerekir. Reddedilen bir öğe yeniden gönderimden önce yalnız bir kez düzenlenebilir ve kaldırılan öğe aynı gönderime geri eklenemez.

### Uygulamamı yalnız aile ve arkadaşlarıma göstermek istiyorsam App Store şart mı?

Apple bunun için App Store'un en iyi yol olmadığını yazar. Xcode ile uygulamayı cihaza ücretsiz kurmayı ya da Apple Developer Program üyeleri için Ad Hoc dağıtımı düşünebilirsiniz.

### Yönerge numaralarına güvenebilir miyim?

Madde numaraları bu yazıdaki hâliyle, "Last Updated: October 16, 2026" yazan sürümü 1 Aralık 2026'da okuduğumuz duruma aittir. Apple yeni sorular doğuran yeni uygulamaların istediği an yeni kurallara yol açabileceğini söyler; göndermeden önce güncel metni açın.

## Kaynaklar

Erişim tarihi: 1 Aralık 2026. Yardım sayfaları tarih göstermiyor.

- [Apple Developer, App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/) (sayfada: Last Updated: October 16, 2026)
- [Apple Developer, App Review](https://developer.apple.com/distribute/app-review/)
- [Apple Developer, Submitting (App Store)](https://developer.apple.com/app-store/submitting/)
- [Apple Developer, App Privacy Details](https://developer.apple.com/app-store/app-privacy-details/)
- [App Review Help, Provide information for a complete review](https://developer.apple.com/help/app-review/before-submitting-for-review/complete-review)
- [App Review Help, Track a submission's review status](https://developer.apple.com/help/app-review/after-submitting-for-review/review-status)
- [App Review Help, Contact App Review for help with a submission](https://developer.apple.com/help/app-review/after-submitting-for-review/contact-app-review)
- [App Review Help, Appeal to the App Review Board](https://developer.apple.com/help/app-review/after-submitting-for-review/appeal-to-the-app-review-board)
- [App Review Help, Request an expedited review](https://developer.apple.com/help/app-review/after-submitting-for-review/request-expedited-review)
- [App Review Help, Accept Bug Fix Submission offers](https://developer.apple.com/help/app-review/after-submitting-for-review/bug-fix-submissions)
- [App Review Help, 5.1.1(v) Offering account deletion in your app](https://developer.apple.com/help/app-review/guideline-reference/5-1-1-account-deletion)
- [App Store Connect Help, Reply to App Review messages](https://developer.apple.com/help/app-store-connect/manage-submissions-to-app-review/reply-to-app-review-messages)
- [App Store Connect Help, Manage a submission with unresolved issues](https://developer.apple.com/help/app-store-connect/manage-submissions-to-app-review/manage-a-submission-with-unresolved-issues)
