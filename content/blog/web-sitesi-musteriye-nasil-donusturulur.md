---
title: "Web Siteniz Neden Müşteriye Dönüşmüyor? Kontrol Listesi"
seoTitle: "Site Müşteri Getirmiyor mu? Kontrol Listesi"
slug: "web-sitesi-musteriye-nasil-donusturulur"
category: "web-tasarim"
description: "Siteniz ziyaretçi alıyor ama arama, mesaj ya da teklif gelmiyorsa hangi sırayla bakılır? Beş kontrol grubu ve bulgu-önlem tablosuyla dönüşüm kontrol listesi."
keywords: ["web sitesi müşteriye nasıl dönüştürülür", "site ziyaretçi var müşteri yok", "web sitesi dönüşüm kontrol listesi", "ziyaretçi neden iletişime geçmez"]
publishedAt: "2026-12-01"
updatedAt: "2026-12-01"
author: "Arda Kaya"
relatedServices: ["web-tasarim"]
---

# Web Siteniz Neden Müşteriye Dönüşmüyor? Kontrol Listesi

Siteniz ziyaretçi alıyor ama arama, mesaj ya da teklif gelmiyorsa önce sorunun nerede başladığını ayırın: ziyaretçi gelmiyor mu, yoksa geliyor ama iletişime geçmiyor mu? Bu ayrımı Search Console'daki Performans raporu, Google Analytics'teki anahtar etkinlik sütunu ve sitenizi kendi telefonunuzdan açıp iletişim kurmayı denemeniz gösterir. Liste teknik denetim ve ölçüm ağırlıklıdır; hiçbir maddesi için dönüşüm artışı vaat etmiyoruz.

## Sorun trafikte mi, dönüşümde mi?

Search Console'da siteniz için hiç tıklama ve gösterim yoksa önce görünürlük sorununu çözmeniz gerekir; aşağıdaki gruplara geçmeden bu bölümü bitirin. Performans raporu tıklama, gösterim, tıklama oranı (CTR) ve ortalama konum ölçülerini verir ve sorgu ya da sayfa bazında gruplanabilir ([Search Console Yardım, Performans raporu](https://support.google.com/webmasters/answer/7576553)). Google, [Search Console hesabı açmanın](https://developers.google.com/search/docs/fundamentals/seo-starter-guide) sitenin Arama'daki performansını izlemeye ve iyileştirmeye yardımcı olduğunu söyler.

Gösterimler sıfıra yakınsa Google'ın [teknik gereksinimlerine](https://developers.google.com/search/docs/essentials/technical) bakın. Gösterilmek için Googlebot'un engellenmemiş olması, sayfanın çalışması (HTTP 200 durum kodu dönmesi) ve sayfada dizine eklenebilir içerik bulunması gerekir. Bu üç koşuldan biri eksikse sayfayı iyileştirmenin anlamı yoktur.

Gösterim var ama tıklama azsa arama sonucundaki görünüm sorun olabilir. Google, snippet'in sayfa içeriğinden otomatik oluşturulduğunu, meta açıklamanın bazen sayfayı daha doğru tanımladığı için kullanıldığını ve sorguya göre farklı snippet'ler gösterilebildiğini belirtir ([Google Search Central, Arama sonuçlarında snippet'leri kontrol etme](https://developers.google.com/search/docs/appearance/snippet)). Bizce, sayfanın başlığı ve ilk paragrafı arama sonucunda verilen vaadi karşılamıyorsa ziyaretçinin sayfadan ayrılma olasılığı artar.

## Grup 1: Ziyaretçi ne iş yaptığınızı anlıyor mu?

Ana sayfanın ilk ekranı üç soruyu yanıtlamalıdır: ne iş yapıyorsunuz, nerede ya da kime hizmet veriyorsunuz, ziyaretçi bir sonraki adımda ne yapabilir. Bunu sınamak için işinizle ilgisi olmayan üç kişiye ana sayfayı kısa süre gösterin ve ne iş yaptığınızı kendi cümleleriyle söylemelerini isteyin. Test süresi için bir eşik vermiyoruz; ölçüt, yanıtın zorlanmadan verilip verilmediğidir.

Hizmet sayfalarınıza ana sayfadan gerçek bağlantılar verin. Google, önem verdiğiniz her sayfaya sitenizde en az bir başka sayfadan bağlantı verilmesini önerir ve bağlantı metninin açıklayıcı olmasını ister ([Google Search Central, Google için bağlantı en iyi uygulamaları](https://developers.google.com/search/docs/crawling-indexing/links-crawlable)). Menüde "Hizmetler" yazıp altında dört sayfa varsa her biri ana sayfadan da bir cümleyle anlatılıp bağlanabilir.

## Grup 2: İletişim yolu açık mı?

İletişim yolu, sayfanın hangi noktasında olursanız olun tek dokunuşla ulaşılabilir olmalıdır. Telefonunuzdan siteyi açıp şunları deneyin:

- Telefon numarasına dokunmak aramayı başlatıyor mu?
- WhatsApp düğmesi doğru sohbeti açıyor mu?
- Form mobilde klavyeyle doldurulabiliyor mu?
- Gönder düğmesine parmakla rahat basılabiliyor mu?
- Gönderimden sonra ziyaretçiye ne olduğu söyleniyor mu?

WhatsApp için biçim belgelidir. WhatsApp, "tıkla ve sohbet et" bağlantısında `https://wa.me/<numara>` biçimini kullanmanızı, numarada sıfır, parantez ve tire bulunmamasını ve hazır bir mesaj için `?text=` parametresinin URL kodlu bir metinle eklenmesini söyler ([WhatsApp Yardım Merkezi, Tıkla ve sohbet et özelliği nasıl kullanılır](https://faq.whatsapp.com/5913398998672934)). Düğmenin bağlantısını bu biçimle karşılaştırmak iki dakikanızı alır.

Dokunma hedefinin boyutu ölçülebilir bir konudur. W3C'nin WCAG 2.2 AA düzeyi ölçütü 2.5.8, işaretçiyle etkinleştirilen hedeflerin en az 24x24 CSS pikseli olmasını ister; yeterli aralık gibi istisnalar da tanımlanmıştır ([W3C, Target Size (Minimum) açıklaması](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html)). Düğmeleriniz bunun altındaysa mobilde yanlış yere basılması olasıdır.

Google, taranabilir bağlantılar için `href` özniteliği olan `<a>` öğesini önerir ve "buraya tıklayın" gibi genel bağlantı metinlerinden kaçınılmasını ister; iletişim düğmelerinizi de bu biçimde kurmanızı öneririz. Form alanı sayısına, düğme rengine ve konumuna sitenizin kendi verisi karar verir (Grup 5).

## Grup 3: Ziyaretçi size güvenebilir mi?

Ziyaretçinin iletişim öncesinde kim olduğunuzu ve nerede bulunduğunuzu görmek istemesi olasıdır. Bizce sitede unvanınız, adresiniz, telefon ve çalışma saatleriniz bulunmalı ve bunlar Google İşletme Profili'ndekilerle tutarlı olmalıdır. Google'a göre eksiksiz ve doğru işletme bilgisi bulunan işletmelerin yerel arama sonuçlarında görünme olasılığı daha yüksektir ve daha iyi yerel sıralama için ödeme yapmanın ya da bunu talep etmenin bir yolu yoktur ([Google İşletme Profili Yardım, Google'da yerel sıralamanızı iyileştirme ipuçları](https://support.google.com/business/answer/7091)). Yerel aramanın nasıl çalıştığı için [yerel aramada görünmenin temellerine](/blog/local-seo-nedir-yerel-arama) bakabilirsiniz.

Yorum ve referans gösteriyorsanız yalnızca gerçek olanları gösterin.

## Grup 4: Sayfa hızlı ve mobilde sorunsuz açılıyor mu?

Hızı PageSpeed Insights'ta ölçün ve Core Web Vitals değerlerini Google'ın eşikleriyle karşılaştırın. Google'ın belgesine göre iyi eşikler şöyledir: en büyük içerikli boyama (LCP) ilk 2,5 saniye içinde olmalı, etkileşim yanıtı (INP) 200 milisaniyeden kısa olmalı, görsel kararlılık (CLS) 0,1'den düşük olmalı ([Google Search Central, Core Web Vitals](https://developers.google.com/search/docs/appearance/core-web-vitals), erişim: 1 Aralık 2026). PageSpeed Insights'a göre değerlendirme, üç metriğin de 75. yüzdelik değerinin "iyi" çıkmasıyla geçilir ([Google for Developers, PageSpeed Insights hakkında](https://developers.google.com/speed/docs/insights/v5/about)). Bu eşikler değişebilir; erişim tarihini not edin.

Mobil sürüm ayrıca önemlidir, çünkü Google dizinleme ve sıralama için sitenin mobil sürümünü kullanır ve mobil sürümün masaüstüyle aynı içeriği taşımasını önerir ([Google Search Central, Mobil öncelikli dizinleme en iyi uygulamaları](https://developers.google.com/search/docs/crawling-indexing/mobile/mobile-sites-mobile-first-indexing)). Masaüstünde gördüğünüz hizmet listesi telefon menüsünde kısaltılmışsa ziyaretçi menüden o sayfalara ulaşamaz ve Google mobil sürümü esas aldığı için bu sayfaları değerlendirmeyebilir. Hız ölçümünün bakım teklifinde nasıl yer alması gerektiği için [web sitesi bakım teklifi kontrol listesine](/blog/web-sitesi-bakim-hizmeti-kapsami) bakın.

## Grup 5: Neyi ölçüyorsunuz?

Ölçüm yoksa yukarıdaki gruplardan hangisinin işe yaradığını bilemezsiniz. Kurulum şu sırayla yapılır:

1. Sitenizi Search Console'a ekleyin ve doğrulayın.
2. İşinize gerçekten değer katan eylemleri yazın: form gönderimi ve WhatsApp tıklaması gibi. Telefon tıklaması gelişmiş ölçümün listesinde yok; onu ölçmek ek kurulum ister.
3. Google Analytics 4'te bu eylemlerin her birini anahtar etkinlik (key event) olarak işaretleyin. Google, anahtar etkinliği işletmenin başarısı için özellikle önemli bir eylemi ölçen etkinlik olarak tanımlar; Açılış sayfaları ve Kullanıcı edinme gibi raporlarda "Anahtar etkinlikler" sütunu görünür ([Analytics Yardım, Anahtar etkinlikler hakkında](https://support.google.com/analytics/answer/9267568)).
4. Gelişmiş ölçümün neyi topladığını kontrol edin. GA4 form etkileşimleri için `form_start` ve `form_submit`, giden tıklamalar için `click`, dosya indirmeleri için `file_download` etkinliklerini toplar ([Analytics Yardım, Gelişmiş ölçüm etkinlikleri](https://support.google.com/analytics/answer/9216061)). WhatsApp bağlantısı sitenizden başka bir alan adına gittiği için giden tıklama sayılabilir; bunu kendi raporunuzda doğrulayın.
5. Formunuzu bir kez kendiniz gönderin ve etkinliğin Analytics'te göründüğünü doğrulayın.

Reklam veriyorsanız aynı eylemleri reklam hesabına bağlamak ayrı bir iştir; bunun için [Google Ads dönüşüm takibi rehberine](/blog/google-ads-donusum-takibi) bakın. Etkinlik adları ve rapor yerleri Google tarafından değiştirilebildiği için bu bölümü erişim tarihiyle (1 Aralık 2026) okuyun.

## Sıkça Sorulan Sorular

### Core Web Vitals değerlerini geçmek sıralamayı garanti eder mi?

Hayır. Google iyi Core Web Vitals değerlerini Arama'daki başarı için önerir ve bunun diğer sayfa deneyimi unsurlarıyla birlikte çekirdek sıralama sistemlerinin ödüllendirmeye çalıştığı şeylerle örtüştüğünü söyler. Belge bir sıralama garantisi vermiyor.

### Sayfa metinlerini yapay zekâyla yazdırabilir miyim?

Google'ın "kişi odaklı içerik" rehberi, öncelikle insanlar için üretilen içeriği ister. Okurların bekleyebileceği yerlerde doğru yazar bilgisi (byline) eklemeyi güçlü biçimde önerir ve içeriğin nasıl üretildiğinin, otomasyon ya da yapay zekâ kullanımı dahil, açıklanmasını sorgular. Denetimsiz toplu yapay zekâ metnini "çok az çaba ya da hiç çaba yok" ölçeğinde ele alır ([Google Search Central, Yardımcı, güvenilir, kişi odaklı içerik oluşturma](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)). Bizce yapay zekâ yazıyı hazırlasa bile özgün bilgi, deneyim ve bir insan denetimi sayfaya sizin eklemeniz gereken şeylerdir.

### Hizmet sayfalarım yapay zekâ özetlerinde yer alsın diye nasıl kurulmalı?

Google'a göre AI Overviews ve AI Mode'da yer almak için ek bir gereksinim ya da özel bir optimizasyon yoktur; yeni dosya, işaretleme ya da özel bir schema.org verisi eklemeniz gerekmez. Sayfanın dizinde ve snippet ile gösterilmeye uygun olması gerekir. Google, önemli içeriğin metin biçiminde bulunmasını ve sitenizde bağlantılarla kolay bulunmasını önerir ([Google Search Central, Yapay zekâ özellikleri ve web siteniz](https://developers.google.com/search/docs/appearance/ai-features)). Bizce bunun karşılığı, hizmetinizi ve iletişim bilgilerinizi yalnızca görselin içinde değil sayfa metninde de yazmaktır. Google'ın AI özelliklerinden gelen trafik Search Console'da genel arama trafiğinin içinde, Performans raporunda "Web" arama türü altında görünür.

### PageSpeed Insights'ta mobil ve masaüstü sonuçları neden ayrı?

PageSpeed Insights mobil ve masaüstü için ayrı rapor verir. Gerçek kullanıcı verisini Chrome UX Report'tan (önceki 28 günlük dönem), laboratuvar verisini Lighthouse'tan alır. İki ekran türü için ayrı ölçüm yapıldığından, birini düzeltmek diğerinin sonucunu otomatik olarak değiştirmez.

## Bulgu ve önlem tablosu, listenin sınırları

Trafik yoksa Grup 1-5 yeterli olmaz; önce görünürlük çalışması gerekir. Çerez bildirimi ve kişisel veri metinleri bu listenin dışındadır; bu konular hukuki doğrulama ister. Site içeriğinin ikna gücü, fiyat ve teklif yapısı da ayrı bir değerlendirme konusudur. Bulgular bir proje gerektiriyorsa [web tasarım sayfamıza](/web-tasarim) bakabilirsiniz.

Kontrolde bulduklarınızı aşağıdaki gibi sıralayabilirsiniz. "Ne zaman" sütunu bizim öncelik önerimizdir: bugün düzelebilecekler, bu hafta yapılabilecekler ve bir proje gerektirenler.

| Bulgu | Önlem | Ne zaman |
|---|---|---|
| Search Console'da hiç gösterim yok | Googlebot engeli, HTTP 200 ve dizine eklenebilir içerik kontrolü | Bugün |
| Gösterim var, tıklama az | Sayfa başlığını ve ilk paragrafı sorguyla karşılaştırıp düzeltme | Bu hafta |
| WhatsApp bağlantısı belgelenen biçimde değil | `wa.me/<numara>` biçimine çevirme | Bugün |
| Düğmeler mobilde küçük | Hedef boyutunu 24x24 CSS pikseli ya da yeterli aralıkla düzeltme | Bugün |
| Anahtar etkinlik tanımlı değil | GA4'te form ve WhatsApp eylemlerini anahtar etkinlik olarak işaretleme | Bugün |
| Hizmet sayfasına ana sayfadan bağlantı yok | Ana sayfaya açıklayıcı metinli bağlantı ekleme | Bu hafta |
| İşletme bilgisi siteyle profilde uyuşmuyor | Adres, telefon ve saatleri eşitleme | Bu hafta |
| Mobilde içerik masaüstünden eksik | Mobil sürümü masaüstüyle aynı içeriğe getirme | Proje |
| Core Web Vitals eşikleri aşılmıyor | Görsel, betik ve yerleşim iyileştirmesi | Proje |

## Kaynaklar

- Google Search Central, [SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide) (erişim: 1 Aralık 2026)
- Search Console Yardım, [Performance report (Search results)](https://support.google.com/webmasters/answer/7576553) (erişim: 1 Aralık 2026)
- Google Search Central, [Technical requirements](https://developers.google.com/search/docs/essentials/technical) (erişim: 1 Aralık 2026)
- Google Search Central, [Control your snippets in search results](https://developers.google.com/search/docs/appearance/snippet) (erişim: 1 Aralık 2026)
- Google Search Central, [Link best practices for Google](https://developers.google.com/search/docs/crawling-indexing/links-crawlable) (erişim: 1 Aralık 2026)
- Google Search Central, [Core Web Vitals](https://developers.google.com/search/docs/appearance/core-web-vitals) (erişim: 1 Aralık 2026)
- Google Search Central, [Mobile-first indexing best practices](https://developers.google.com/search/docs/crawling-indexing/mobile/mobile-sites-mobile-first-indexing) (erişim: 1 Aralık 2026)
- Google Search Central, [Creating helpful, reliable, people-first content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) (erişim: 1 Aralık 2026)
- Google Search Central, [AI features and your website](https://developers.google.com/search/docs/appearance/ai-features) (erişim: 1 Aralık 2026)
- Google for Developers, [About PageSpeed Insights](https://developers.google.com/speed/docs/insights/v5/about) (erişim: 1 Aralık 2026)
- Analytics Yardım, [About key events](https://support.google.com/analytics/answer/9267568) ve [Enhanced measurement events](https://support.google.com/analytics/answer/9216061) (erişim: 1 Aralık 2026)
- Google İşletme Profili Yardım, [Tips to improve your local ranking on Google](https://support.google.com/business/answer/7091) (erişim: 1 Aralık 2026)
- W3C, [Understanding SC 2.5.8 Target Size (Minimum)](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) (erişim: 1 Aralık 2026)
- WhatsApp Yardım Merkezi, [Tıkla ve sohbet et özelliği nasıl kullanılır](https://faq.whatsapp.com/5913398998672934) (erişim: 1 Aralık 2026)
