---
title: "Web Sitesi Bakım Hizmeti Neleri Kapsar? Teklif Kontrol Listesi"
seoTitle: "Bakım Hizmeti Neleri Kapsar? Kontrol Listesi"
slug: "web-sitesi-bakim-hizmeti-kapsami"
category: "web-tasarim"
description: "Web sitesi bakım teklifinde yedek, güncelleme, PHP sürümü, sertifika, hata izleme ve hız kalemlerini WordPress ve resmî belgelere göre nasıl kontrol edersiniz?"
keywords: ["web sitesi bakım hizmeti", "web sitesi bakımı neleri kapsar", "web sitesi yedekleme sıklığı", "wordpress bakım", "web sitesi bakım teklifi"]
publishedAt: "2026-12-01"
updatedAt: "2026-12-01"
author: "Arda Kaya"
relatedServices: ["web-tasarim"]
---

# Web Sitesi Bakım Hizmeti Neleri Kapsar? Teklif Kontrol Listesi

Bakım teklifinde önce yedeğin nerede durduğuna ve geri yüklenip yüklenemediğine bakın; ardından güncellemeden önce yedek alınıp alınmadığına ve sertifika yenilemesini kimin izlediğine. Teklif bunlara yazılı cevap vermiyorsa "bakım" sözcüğü neyi kapsadığını söylemiyor demektir.

Bakım hizmetinin kapsamını tanımlayan resmî bir standart bulamadık. Aynı adı taşıyan iki teklif farklı işleri içerebilir ve fiyat karşılaştırması ancak kalemler aynıysa anlamlıdır. Yedek ve güncelleme kalemleri WordPress belgelerine dayanıyor; başka bir yazılımla çalışan sitelerde bu kalemler farklı olabilir ve o yazılımın kendi belgesine bakmak gerekir. PHP, sertifika, hata ve hız kalemleri ise yazılımdan bağımsız belgelerden geliyor.

## Yedekleme (WordPress): neyin, ne sıklıkla, nerede?

WordPress'in resmî geliştirici belgesine göre [bir WordPress sitesinin yedeği iki parçadan oluşur](https://developer.wordpress.org/advanced-administration/security/backup/): veritabanı ve dosyalar. Dosyaları yedeklemek veritabanını yedeklemek anlamına gelmez. Bu yüzden WordPress sitesinin bakım teklifinde ikisi ayrı ayrı yazılmalıdır. Veritabanı kullanmayan bir siteyi başka bir yazılım çalıştırıyorsa bu ayrım aynen geçerli olmayabilir.

Aynı belge sıklık için bir ölçü verir: içeriği az olan küçük sitelerde haftada bir, yoğun sitelerde günlük yedek. Veritabanının düzenli yedeklenmesini ve WordPress'i yükseltmeden önce yedek alınmasını da önerir. Yedeklerin sunucuda, bulutta ve yerel bilgisayarda olduğu gibi farklı yerlerde tutulması istenir. "Yoğun" sitenin sınırını belge çizmiyor; bu bir öneridir, sabit kural değildir. Haftalık yedeği olan bir sitede son yedekten sonraki değişiklikler yedekte bulunmaz; sıklığı sitenizin değişme hızına göre sorgulayın.

Teklifte şunlara bakın:

1. Veritabanı yedeği ile dosya yedeği ayrı ayrı yazıyor mu?
2. Yedek sıklığı sitenizin değişme hızına uyuyor mu?
3. Yedeklerin bir kopyası sitenin çalıştığı sunucudan ayrı bir yerde mi duruyor?
4. Yedekten geri yükleme hiç denendi mi?

Belgeye göre doğru alınmış bir veritabanı ve dosya yedeğiyle site hızla eski haline döndürülebilir. "Doğru alınmış" şartının sınandığı tek an bir geri yükleme denemesidir; dördüncü madde bu yüzden eklendi.

## Güncellemeler (WordPress)

WordPress sitelerinde güncelleme kalemi çekirdek yazılımı, eklentileri ve temaları kapsar. WordPress'in [güncelleme belgesi](https://wordpress.org/documentation/article/updating-wordpress/) her zaman en son sürüme güncellemeyi söyler ve WordPress'i güncellemeden önce sitenin yedeğinin alınmasını, böylece sorun çıkarsa geri yüklenebilmesini önerir. Belge, kurulacak sürümle eklenti ve temaların uyumlu olup olmadığının önceden kontrol edilmesini de ister.

Tek bir geçerli güncelleme sırası yoktur; bazı eklentilerin WordPress'ten önce, bazılarının sonra güncellenmesi gerekir. Güncellemeden sonra siteyi açıp her şeyin çalıştığına bakmak belgedeki adımlardandır. Belgede örnek olarak geçmese de iletişim formunu ve telefon bağlantısını denemek işe yarar.

Teklifte sorulacaklar: Eklenti ve tema güncellemeleri kapsamda mı, yoksa yalnız çekirdek yazılım mı? WordPress yükseltmesinden önce yedek alınacağı yazıyor mu? Güncellemeden sonra hangi sayfaların açılıp denendiği belli mi? Sorun çıkarsa kime haber veriliyor?

## PHP sürümü hâlâ destekleniyor mu?

Sitenizin çalıştığı PHP sürümü destek süresi dolmamış bir dalda olmalıdır ve bunu izlemek bakımın parçasıdır. PHP projesinin [desteklenen sürümler sayfasına](https://www.php.net/supported-versions.php) göre her sürüm dalı ilk kararlı sürümden itibaren iki yıl tam, ardından iki yıl yalnız kritik güvenlik düzeltmeleriyle desteklenir ve dört yılın sonunda ömrünü doldurur.

Aynı sayfa, ömrünü doldurmuş sürümün kullanıcılarının yamasız güvenlik açıklarına maruz kalabileceğini ve mümkün olan en kısa sürede yükseltmeleri gerektiğini yazar. Güncel dallar tarihleriyle o sayfada durur ve zamanla değişir; bu yüzden burada sürüm tablosu yok. Teklif sahibinden sitenizdeki sürümü ve destek durumunu o sayfaya bakarak yazmasını isteyin. PHP'yi güncel tutmak bir bakım gerekçesidir; saldırıya uğramamayı garanti etmez. Güvenlik testi ve saldırı sonrası müdahale bu yazının dışında.

## Sertifika yenilemesini kim izliyor?

Sertifika kalemi, yenilemenin otomatik kurulup kurulmadığını ve kimin izlediğini yazmalıdır. Sertifikaların geçerlilik süresi sınırlıdır; yenileme bu yüzden tekrarlanan bir iştir ve elle yapılan tekrarlı bir iş çoğu durumda unutulma riskini artırır.

## Sunucu hatası ve kırık sayfalar izleniyor mu?

Hata izleme kalemi, sitenin sürekli hata dönmesini fark edecek birini tarif etmelidir, çünkü Google bu durumu sonuca bağlar. Google Search Central'ın [HTTP durum kodları belgesine](https://developers.google.com/search/docs/crawling-indexing/http-network-errors) göre bir site sürekli 5xx sunucu hatası döndürürse Google tarama hızını düşürür ve dizinleme hattı kalıcı olarak sunucu hatası dönen URL'leri dizinden çıkarır. Sunucu yeniden 2xx dönmeye başlayınca tarama hızı kademeli artar. Belge süre eşiği vermez.

Dizinden çıkan sayfa, Google'a göre AI Overviews ve AI Mode'da destekleyici bağlantı olmanın ön koşulunu, yani [dizinde olmayı](https://developers.google.com/search/docs/appearance/ai-features) da kaybeder; bu iki belgeden çıkardığımız sonuçtur.

Sunucunun neden yanıt veremez hâle geldiğine dair teknik nedenler [sunucular neden çöker yazısında](/blog/sunucular-neden-coker) var. Teklifte siteyi kimin hangi araçla izlediğini, hata fark edilince kime haber gittiğini ve müdahale süresine dair yazılı bir taahhüt olup olmadığını sorun. Bizim önerimiz: müdahale süresini teklif sahibi yazmalı, yazılmamışsa bunu eksik sayın.

## Hız ölçümü bakımın içinde mi?

Hız kalemi, Google'ın tanımladığı ölçülerin düzenli izleneceğini yazmalıdır. Google Search Central'ın [Core Web Vitals belgesi](https://developers.google.com/search/docs/appearance/core-web-vitals) yükleme performansını (LCP), etkileşim yanıtını (INP) ve görsel kararlılığı (CLS) ölçer. İyi sayılan eşikler LCP için ilk 2,5 saniye, INP için 200 milisaniyeden az ve CLS için 0,1'den azdır; Google bu eşikleri değiştirebilir.

"Hız optimizasyonu" ifadesi teklifte tek başına bir şey söylemez; hangi ölçünün, ne sıklıkla izleneceğini ve eşik aşılınca ne olacağını sorun. Google, Search Console hesabı açmanın sitenin Google Arama'daki performansını izlemeye ve iyileştirmeye yardımcı olduğunu söyler. Hesabı sizin adınıza açık tutmak, sağlayıcı değişse bile verinizi genellikle sizde bırakır.

## Bakımın dışında kalanlar

Bakım siteyi teknik olarak sağlıklı tutar. Ziyaretçiyi müşteriye çeviren sayfa düzeni, metin ve iletişim yolları ayrı iştir; onun kontrol listesi [web sitesi müşteriye nasıl dönüştürülür yazısında](/blog/web-sitesi-musteriye-nasil-donusturulur) var. Reklam veriyor ama müşteri gelmiyorsa, bu bakım sorusu değil bir tanı sorusudur; sırası [reklam var müşteri yok tanı rehberinde](/blog/reklam-var-musteri-yok-tani).

## Sıkça Sorulan Sorular

### WordPress'te güncellemeler kendiliğinden mi yapılır?

WordPress'in belgesine göre 3.7 ve sonrasında küçük ve güvenlik güncellemeleri çoğu sitede arka planda otomatik uygulanır. Büyük özellik sürümleri için "Şimdi Güncelle"ye tıklamak gerekir. Bu davranış sürüme ve barındırmaya bağlıdır; hangi güncellemenin otomatik, hangisinin elle yapıldığını teklifte ayrı yazdırın.

### WordPress güncellenirken site kapanır mı?

WordPress güncelleme sırasında siteyi kısa süreliğine bakım moduna alır ve ziyaretçiler o sırada bir bakım mesajı görebilir. Güncelleme bittikten sonra site bakım modunda takılı kalmışsa belge .maintenance dosyasına bakılmasını söyler. Güncellemenin hangi saatte yapılacağını önceden sormak bu yüzden yerindedir.

### Kırık bir sayfa Google'daki durumumu etkiler mi?

Google 404 ve 410 dahil 4xx hatalarını, 429 hariç, aynı biçimde ele alır. Daha önce dizinde olan bir URL dizinden kaldırılır ve tarama zamanla azalır; yeni karşılaşılan 404 sayfaları ise işlenmez. İçerik hata sayfası gibi görünüyorsa Search Console bunu "soft 404" olarak gösterebilir. Silinen ya da taşınan sayfaların kontrolü de çoğu durumda bakım kapsamına girer.

## Teklifi istemeden önce doldurulacak tablo

Tabloyu bakım sağlayıcısına gönderip sağ sütunu yazılı doldurmasını isteyin.

| Kalem | İlgili belgenin söylediği (yedek ve güncelleme: WordPress) | Teklifte yazılı olması gereken |
|---|---|---|
| Yedek | WordPress'te veritabanı ve dosya ayrı parçalar; küçük sitede haftalık, yoğun sitede günlük | Hangi parçalar, hangi sıklık, kopyalar nerede |
| Güncelleme | WordPress'te önce yedek, uyumluluk kontrolü, sonra siteyi açıp denetleme | Neler güncelleniyor, sonrasında neler deneniyor |
| PHP sürümü | Dört yıllık destek penceresi, ömrünü dolduran dal yamasız kalır | Kullanılan sürüm ve destek durumu, kim izliyor |
| Sertifika | Let's Encrypt'e göre 90 gün geçerlilik, 60 günde yenileme önerisi | Yenileme otomatik mi, kim kontrol ediyor |
| Hata izleme | Sürekli 5xx dizinden çıkarmaya yol açar | İzleme aracı, bildirim yolu, müdahale taahhüdü |
| Hız | LCP, INP ve CLS için iyi eşikler | Hangi ölçü, hangi sıklıkta, eşik aşılınca ne olur |

Boş kalan her satırı teklifin kapsamı dışında sayın ve o işi kimin yapacağı netleşmeden anlaşmaya geçmeyin.

## Kaynaklar

Erişim tarihi: 1 Aralık 2026.

- [WordPress Developer Resources, WordPress Backups](https://developer.wordpress.org/advanced-administration/security/backup/)
- [WordPress Documentation, Updating WordPress](https://wordpress.org/documentation/article/updating-wordpress/)
- [PHP, Supported Versions](https://www.php.net/supported-versions.php)
- [Let's Encrypt, FAQ](https://letsencrypt.org/docs/faq/)
- [Google Search Central, HTTP status codes, network and DNS errors](https://developers.google.com/search/docs/crawling-indexing/http-network-errors)
- [Google Search Central, Core Web Vitals](https://developers.google.com/search/docs/appearance/core-web-vitals)
- [Google Search Central, AI features and your website](https://developers.google.com/search/docs/appearance/ai-features)
- [Google Search Central, SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)
