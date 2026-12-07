---
title: "Site Taşırken SEO Kaybı Nasıl Önlenir? Kontrol Listesi"
seoTitle: "Site Taşıma SEO Kontrol Listesi"
slug: "site-tasima-seo-kontrol-listesi"
category: "rehber"
description: "Alan adı, HTTPS ya da URL yolu değişirken arama görünürlüğünü korumak için Google belgelerine göre hazırlık, yönlendirme ve izleme kontrol listesi."
keywords: ["site taşıma seo", "site taşırken seo kaybı nasıl önlenir", "alan adı değiştirme seo", "site taşıma kontrol listesi", "hosting değiştirme seo", "http https taşıma"]
publishedAt: "2026-12-07"
updatedAt: "2026-12-07"
author: "Arda Kaya"
relatedServices: ["web-tasarim", "seo"]
---

# Site Taşırken SEO Kaybı Nasıl Önlenir? Kontrol Listesi

Google'ın site taşıma belgesi, taşımalarda sık görülen bir hatayı tek cümleyle yazar: "We frequently see people redirecting to the wrong (non-existent) URLs on the new site." Yani eski adresler, yeni sitede var olmayan adreslere yönlendiriliyor. Bu yüzden listenin ilk işi, eski adreslerle yeni adresleri eşleyen bir tablo çıkarmak ve yönlendirmeyi canlıya almadan her hedefin gerçekten açıldığını denemektir.

Aşağıdaki kontroller Google Search Central'ın [site taşıma belgesine](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes) (sayfa tarihi 20 Ağustos 2026) ve [barındırma değişikliği rehberine](https://developers.google.com/search/docs/crawling-indexing/site-move-no-url-changes) (sayfa tarihi 10 Aralık 2025) dayanır. İki sayfayı da 7 Aralık 2026'da okuduk; belgeler değişebilir.

## Taşımanız hangi türden?

Google iki ayrı belge sunar: adresler değişiyorsa site taşıma belgesi, adresler aynı kalıp altyapı değişiyorsa barındırma rehberi. Site taşıma belgesi örnek olarak HTTP'den HTTPS'e geçişi, alan adı değişikliklerini (alan adlarını ya da ana bilgisayar adlarını birleştirmek dahil) ve URL yolu değişikliklerini sayar. Barındırma değişikliği ise barındırma sağlayıcısını değiştirmek ya da bir içerik dağıtım ağına (CDN) geçmektir; rehber yalnızca kullanıcının gördüğü URL'yi etkilemeyen taşımalar içindir.

Taşıma URL bazında gerçekleşir. Search Console'un Adres Değişikliği aracı da her türde gerekmez:

| Taşıma | Adres Değişikliği aracı |
|---|---|
| Bir alan adından ya da alt alan adından diğerine (example.com'dan example.net'e, a.example.com'dan b.example.com'a) | Gerekir |
| HTTP'den HTTPS'e | Gerekmez |
| Aynı alan adında www ile www olmayan arasında | Gerekmez |
| Aynı alan adı içinde yol taşıma | Gerekmez |

Google değişiklikleri aynı anda değil sırayla planlamanızı önerir. Belgenin örneğinde yeni alan adına taşıma, CMS değiştirme ve yeni düzen birlikte yapılmaz; önce yeni alan adına geçilir, sonra site düzeni değiştirilir. Bu yüzden bir taşıma projesinde tek seferde birden çok değişiklik planlıyorsanız listeyi her değişiklik için ayrı çalıştırın.

## Hazırlık: yeni site ve adres eşlemesi hazır mı?

Hazırlık kontrolleri canlıya geçişten önce yapılır.

1. Yeni siteyi hazırlayıp iyice test edin. Belge, CMS'i kurmanızı (tercihen eski sitenin kullandığı CMS) ve içeriği eski siteden aktarmanızı ister.
2. HTTPS'e taşıyorsanız sunucuda gerekli TLS sertifikalarını alıp yapılandırın.
3. Barındırdığınız görselleri ve indirmeleri (PDF belgeleri gibi) aktarın. Video, görsel, JavaScript ve CSS dosyalarının URL'leri de taşıma planında olmalı; belgeye göre bu URL'ler diğer tüm içerik gibi taşınır.
4. Eski URL'lerden yeni biçimlerine bir eşleme hazırlayın. Belge bunu önemli sayar. En basit taşımalarda eski URL listesi gerekmeyebilir; alan adı değişiyorsa joker karakterli bir sunucu tarafı yönlendirme kullanılabilir.
5. Yeni sitede olmayacak içeriği belirleyin. Silinen ya da birleştirilen içeriğin eski URL'leri yeni sitede 404 ya da 410 hata kodu döndürmelidir.
6. Her yeni URL'ye kendine işaret eden bir `rel="canonical"` etiketi koyun; canonical'ın nasıl çalıştığı [canonical etiketi rehberinde](/blog/canonical-etiketi-nedir) anlatılıyor.
7. Sitede çok dilli ya da çok uluslu sayfalar hreflang ile işaretliyse işaretleri yeni URL'lere göre güncelleyin.
8. Yeni sitedeki iç bağlantıları eski URL'lerden yeni URL'lere çevirin. İç bağlantıların genel mantığı [iç bağlantı rehberinde](/blog/ic-baglanti-nedir) var.
9. Geliştirme sırasında engel kullandıysanız listeleyin. Belge, bazı site sahiplerinin geliştirme sırasında tüm taramayı engellediğini, noindex kuralı kullananların da taşıma başladığında kaldırılacak URL'lerin listesini hazırlaması gerektiğini yazar. Barındırma rehberi ayrıca test ortamının IP kısıtlı erişimle kurulabileceğini söyler.

## Yönlendirmeler ve engeller: taşıma günü neye bakılır?

Google'a göre taşımaya, sunucuyu eski URL'lerden yenilerine yönlendirecek biçimde yapılandırarak başlanır. Belge eşlemede belirtildiği gibi sunucu tarafı kalıcı yönlendirmeler önerir; Google'ın [yönlendirme belgesi](https://developers.google.com/search/docs/crawling-indexing/301-redirects) de arama sonuçlarındaki bir URL değişecekse mümkün olduğunda kalıcı sunucu tarafı yönlendirme kullanılmasını önerir. Googlebot birçok yönlendirme türünü destekler ama mümkünse 301 ve 308 gibi HTTP kalıcı yönlendirmeleri önerilir. Kuralların ayrıntısı [301 yönlendirme rehberinde](/blog/301-yonlendirme-nedir) var; burada yalnızca kontrol noktaları yer alıyor.

1. Kuralın yeri belli mi? Belgeye göre Apache kullanan sunucularda kurallar `.htaccess` dosyalarında ya da CMS'in yönlendirme işlevlerinde olabilir. Hiçbir sunucu tarafı kurulum mümkün değilse istemci tarafı yönlendirme son çaredir.
2. Zincir var mı? Googlebot çok adımlı bir zincirde en çok 10 atlamayı izleyebilir, ama belge doğrudan son hedefe yönlendirmeyi tavsiye eder. Bu mümkün değilse zincir kısa tutulmalı, ideal olarak en fazla 3 ve 5'ten az olmalıdır. Zincir kullanıcıya gecikme ekler ve her kullanıcı aracısı ya da tarayıcı uzun zincirleri desteklemez.
3. Hedefler ilgili mi? Çok sayıda eski URL'yi yeni sitenin ana sayfası gibi tek bir ilgisiz hedefe yönlendirmek kullanıcıyı şaşırtabilir ve yumuşak 404 hatası sayılabilir. Birden çok sayfanın içeriğini tek sayfada birleştirdiyseniz eski URL'leri o sayfaya yönlendirebilirsiniz.
4. Yönlendirmeler denendi mi? Belge tek tek URL'ler için URL Denetleme Aracı'nı, çok sayıda URL için komut satırı araçlarını ya da betikleri önerir.
5. Yalnızca taşıma için konan engeller kalktı mı? Belge, taşıma için gereken noindex ya da robots.txt engellerinin kaldırılmasını hatırlatır. Yeni sitede robots.txt'in, taramadan engellemek istediğiniz bölümleri doğru yansıtması gerekir; robots.txt dosyanız yoksa sorun olmaz ama dosya olmadığında doğru bir 404 durum kodu dönmelidir. Dosyanın yazımı için [robots.txt rehberine](/blog/robots-txt-nedir-nasil-yazilir), noindex için [noindex rehberine](/blog/noindex-etiketi-nasil-eklenir) bakabilirsiniz.

## Search Console ve site haritası

Belge, Search Console'un taşıma sırasında özellikle yardımcı olacağını söyler ("Search Console is your friend, especially during a site move."). Kontroller:

1. Hem eski hem yeni sitenin tüm varyantlarını doğrulayın. Belgenin örneği: www.example.com ve example.com, HTTPS kullanıyorsanız hem HTTPS hem HTTP varyantları.
2. Her özelliğin verisini ayrı ayrı doğrulayın. Doğrulamayı HTML dosyası yöntemiyle yaptıysanız doğrulama dosyasını yeni sitenin kopyasına da koymayı unutmayın.
3. Eski site için Search Console'da yaptığınız ayarları gözden geçirin ve yeni sitenin ayarlarını buna göre güncelleyin. Site taşıma belgesi tarama hızı ayarının hem eski hem yeni site için "Googlebot belirlesin" olmasını da sayar; Google'ın güncel [tarama hızı belgesi](https://developers.google.com/crawling/docs/crawlers-fetchers/reduce-crawl-rate) ise Search Console'da böyle bir ayardan söz etmiyor, bu yüzden hesabınızda yoksa bu adımı atlayabilirsiniz.
4. Tüm site haritalarını yeni URL'lerle güncelleyin ve yeni site haritasını Search Console'a gönderin. Belgeye göre bu noktada eski site haritası kaldırılabilir, çünkü Google bundan sonra yenisini kullanır. Site haritasının hazırlanışı [site haritası rehberinde](/blog/sitemap-xml-nedir-nasil-hazirlanir) anlatılıyor.
5. Eski URL'leri içeren site haritası için Search Console yönlendirme uyarısı gösterebilir. Belge bunun normal olduğunu ve yok sayılabileceğini yazar.

Belge ayrıca site haritası göndermenin keşif sürecini hızlandırabileceğini ve Site Haritaları raporunun gönderilen URL'lerden kaçının dizinlendiğini göstereceğini belirtir.

## Yalnız barındırma ya da CDN değişiyorsa ne yapılır?

Rehber adreslerin değişmediği taşımalar içindir; adımlar altyapı geçişine odaklanır. Sıralaması şöyledir:

1. Site yayına girmeden önce tüm özellikleri deneyebileceğiniz bir test ortamı kurun, örneğin IP kısıtlı erişimle. Test sitesinin yanlışlıkla dizinlenmesini önlemek için sayfaların HTML'ine ya da HTTP başlıklarına noindex robot kuralı ekleyin.
2. Googlebot'un yeni altyapıya erişimini Search Console'daki URL Denetleme Aracı ile kontrol edin. Güvenlik duvarı ya da hizmet engelleme (DoS) koruması, Googlebot'un DNS'e ya da barındırma sağlayıcısının sunucularına erişimini engellememelidir.
3. DNS kayıtlarının TTL değerini düşürün. Rehber, yeni ayarların internet servis sağlayıcılarına daha hızlı yayılması için TTL'yi taşımadan en az bir hafta önce, örneğin birkaç saat gibi muhafazakâr bir değere indirmeyi düşünmenizi söyler. TTL'nin ne olduğu [DNS rehberinde](/blog/dns-nedir-nasil-calisir) açıklanıyor.
4. Hazır olduğunuzda yeni site kopyasından geçici tarama ve dizinleme engellerini kaldırın.
5. Alan adının DNS ayarlarını yeni altyapıya işaret edecek biçimde değiştirin. Rehber bu adımı, trafiği yeni altyapıya göndermeyi başlatan asıl taşıma adımı olarak tanımlar.
6. Eski sunucularda günlüğe yazılan trafiğin düştüğünü, yenilerinde arttığını izleyin. Eski sağlayıcının günlüklerinde trafik sıfıra indiğinde eski altyapıyı kapatabilirsiniz; rehbere göre bunun koşulu, Googlebot dahil tüm kullanıcıların içeriği yeni altyapıdan doğru aldığından emin olmaktır.

Rehber, altyapı değişince Googlebot'un tarama hızında lansmandan hemen sonra geçici bir düşüş, sonraki birkaç günde de istikrarlı bir artış görmenin normal olduğunu yazar; artış taşımadan önceki hızların üzerine çıkabilir.

## Taşımadan sonra neye bakılır?

Google'a göre ideal durumda eski sitenin trafiği düşerken yeni sitenin trafiği artar ("Ideally the traffic on the old site will go down, while on the new site the traffic goes up."). Bunu görmek için şunlara bakılır:

1. Hem eski hem yeni sitenin web analitiği. Belge ikisinin de kullanımının izlenmesini ister.
2. Sunucu erişim ve hata günlükleri. Belge özellikle Googlebot taramasına, beklenmedik HTTP hata kodları döndüren URL'lere ve normal kullanıcı trafiğine bakmayı söyler. Search Console da, Google'ın [durum kodları belgesine](https://developers.google.com/search/docs/crawling-indexing/http-network-errors) göre, 4xx ile 5xx aralığındaki durum kodları ve başarısız yönlendirmeler için hata mesajı üretir.
3. Sunucu kapasitesi. Belgeye göre taşımadan sonra Google yeni siteyi geçici olarak normalden yoğun tarar; yeni sitenin bu trafiği kaldıracak kapasitede olması gerekir.

Taramanın hızı sabit değildir. Belgeye göre Googlebot'un ne kadar hızlı taradığı sitenin boyutuna ve mümkün olan tarama hızına bağlıdır; taşınan URL'leri keşfetme ve işleme hızı da büyük ölçüde URL sayısına ve sunucu hızına göre değişir.

## Sıralamalar oynar mı, ne zaman oturur?

Google, taşıma sırasında sıralamada geçici dalgalanmalar beklemenizi söyler; siteye yapılan her önemli değişiklikte Google siteyi yeniden tarayıp dizinlerken dalgalanma yaşanabilir. Belgenin genel kuralı şöyle: küçük ya da orta büyüklükteki bir sitede çoğu sayfanın taşınması birkaç hafta sürebilir, büyük siteler daha uzun sürer. Orta büyüklükteki sitelerde Google'ın eski URL'ler yerine yenilerini göstermeye başlaması da birkaç hafta ya da daha uzun sürebilir. Belge dalgalanmanın normal olduğunu ve sitenin sıralamalarının zamanla oturacağını yazar; kesin bir süre vermez.

Belge bağlantı değeri konusunda da bir not düşer: 301 ve diğer kalıcı yönlendirmeler PageRank kaybına yol açmaz. Bu cümle, belgenin 20 Ağustos 2026 sürümüne aittir.

## Öncelik sırası: hangisi bekleyemez?

Bizce taşıma gününden önce çözülmesi gerekenler, belgenin özellikle işaret ettiği iki hatadır: yanlış ya da var olmayan hedeflere yönlendirme ve yalnızca taşıma için konmuş engellerin (noindex, robots.txt) unutulması. Eski site haritasının kaldırılması, reddedilen bağlantılar dosyası ve ayar gözden geçirmesi taşımadan sonraki günlere bırakılabilir; bu sıralama bizim çıkarımımızdır, belge öncelik sırası vermez.

Bu liste belirli bir CMS'in ya da barındırma panelinin ayarlarını, Adres Değişikliği aracının ekran adımlarını ve sitenize özgü yönlendirme kurallarını anlatmaz.

## Listeye nereden başlanır?

İlk somut iş, eski sitedeki tüm URL'lerin dökümünü almak ve yanına yeni karşılığını yazmaktır. Eşleme tablosu hazır olduğunda yönlendirme, canonical, site haritası ve iç bağlantı kontrollerinin hepsi aynı tabloya bakarak yapılır.

## Sıkça Sorulan Sorular

### Siteyi bölümler halinde mi taşımalıyım, hepsini birden mi?

Belge küçük ve orta ölçekli siteler için tüm URL'leri aynı anda taşımayı önerir; büyük siteler bir bölümü bir seferde taşımayı seçebilir. Site büyükse ve teknik olarak mümkünse, trafik ve dizinleme üzerindeki etkileri sınamak için önce yalnızca bir parçasının taşınması da önerilir.

### Taşıma ne zaman tamamlanmış sayılır?

Belgeye göre taşımanın tamamlanmış sayılması için Googlebot'un eski ve yeni sitedeki her URL'yi en az bir kez ziyaret etmesi gerekir.

### Eski sitede reddedilen bağlantılar (disavow) dosyası yüklediysem ne olur?

Belge, eski sitede böyle bir dosya yüklediyseniz bunu yeni sitenin Search Console hesabıyla yeniden yüklemenizi önerir.

### Yönlendirmeleri ne kadar süre açık tutmalıyım?

Belge yönlendirmeleri mümkün olduğunca uzun, genellikle en az 1 yıl tutmanızı söyler. Bu süre, Google'ın tüm sinyalleri yeni URL'lere aktarmasına izin verir. Kullanıcı açısından belge, yönlendirmeleri süresiz tutmayı da düşünmenizi önerir.

### Taşımayı düşük trafikli bir zamana denk getirmek gerekir mi?

Belge, mümkünse taşımayı daha düşük trafiğe denk getirmenizi önerir.

## Kaynaklar

- Google Search Central, [Site moves with URL changes](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes) (sayfa tarihi 2026-08-20, erişim 2026-12-07)
- Google Search Central, [Changing your hosting](https://developers.google.com/search/docs/crawling-indexing/site-move-no-url-changes) (sayfa tarihi 2025-12-10, erişim 2026-12-07)
- Google Search Central, [Yönlendirmeler ve Google Arama](https://developers.google.com/search/docs/crawling-indexing/301-redirects) (sayfa tarihi 2026-11-16, erişim 2026-12-07)
- Google Search Central, [Reduce the Google crawl rate](https://developers.google.com/crawling/docs/crawlers-fetchers/reduce-crawl-rate) (sayfa tarihi 2026-10-06, erişim 2026-12-07)
- Google Search Central, [HTTP durum kodları ve ağ hataları](https://developers.google.com/search/docs/crawling-indexing/http-network-errors) (sayfa tarihi 2026-02-04, erişim 2026-12-07)
