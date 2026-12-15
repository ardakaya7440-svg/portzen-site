---
title: "Alan Adı, Hosting ve Diğer Hesaplar Kimin Adına Olmalı? Site Sahipliği Rehberi"
seoTitle: "Alan Adı ve Hosting Kimin Adına Olmalı?"
slug: "alan-adi-hosting-hesaplari-kimin-adina-olmali"
category: "web-tasarim"
description: "Alan adı, barındırma hesabı, kaynak kod ve ölçüm hesapları ajansın değil işletmenin adına olmalı. Sahiplik neden önemli, neler istenmeli, ajans değiştirirken hangi sorunlar çıkar? Adım adım kontrol listesi."
keywords: ["alan adı kimin adına olmalı", "web sitesi sahipliği", "ajans alan adı devri", "hosting hesabı sahipliği", "site kaynak kodu teslimi"]
publishedAt: "2026-12-15"
updatedAt: "2026-12-15"
author: "Arda Kaya"
readingTime: "7 dakika"
relatedServices: ["web-tasarim", "web-yazilim"]
---

# Alan Adı, Hosting ve Diğer Hesaplar Kimin Adına Olmalı? Site Sahipliği Rehberi

**Kısa cevap:** Alan adı, barındırma (hosting) hesabı, ölçüm ve arama konsolu hesapları, kaynak kod ve içerik, işletmenin kendi adına ve kendi kontrolünde olmalıdır. Ajans bunları yönetebilir, ama yönetici hesabı veya sahiplik kaydı işletmede kalmalıdır. Aksi halde ajans değiştirmek veya anlaşmazlık yaşamak, sitenize erişimi riske atabilir.

> **Tanım:** Site sahipliği, bir web sitesini oluşturan varlıkların (alan adı, barındırma, kod, içerik, hesaplar) hukuken ve teknik olarak kime ait olduğu ve yönetici erişiminin kimde bulunduğudur.

*Bu yazı 15 Aralık 2026'da hazırlandı. Genel bir çerçevedir; telif ve sözleşme konularında hukuki destek almanız önerilir.*

## Hangi varlıklardan söz ediyoruz?

Bir site tek bir "şey" değildir; birbirine bağlı birkaç varlıktan oluşur. Her biri için kayıtlı sahip ve yönetici erişimi ayrı ayrı sorulmalıdır.

| Varlık | Neden önemli? |
|---|---|
| Alan adı | Sitenizin adresi ve e-posta kimliğiniz; kaybedilirse site ve e-posta erişimi gider |
| Alan adı yönetim hesabı (DNS) | Adresin nereye yönleneceğini belirler |
| Barındırma / sunucu hesabı | Sitenin çalıştığı yer |
| Kaynak kod ve dosyalar | Siteyi başka yerde yeniden kurabilmenin şartı |
| İçerik ve görseller | Metin, fotoğraf ve logoların kullanım hakkı |
| Arama konsolu ve ölçüm hesapları | Sitenin geçmiş verisi ve arama durumu |
| Yönetim paneli hesapları | İçeriği değiştirebilme yetkisi |

## Neden işletmenin adına olmalı?

Çünkü bu varlıklar işletmenizin kimliğidir. Alan adı ajansın adına kayıtlıysa, ilişki bittiğinde adresi geri almak için ajansın iş birliğine muhtaç kalırsınız. Hesaplar ajansın e-postasına bağlıysa, parola sıfırlama gibi basit işlemler bile onun elindedir. Bu bir kötü niyet varsayımı değil, riskin yapısal olduğu bir durumdur: iş birliği iyi giderken sorun çıkmaz, ama olağandışı bir durumda (ajansın kapanması, ilişkinin bozulması) sahip olmayan taraf zor durumda kalır.

## Alan adı kimin adına kayıtlı, nasıl anlarım?

Alan adı kayıt bilgisi, kayıt kuruluşunun yönetim paneli ve ilgili sorgu hizmetleri üzerinden görülebilir; ancak kişisel veri nedeniyle bazı alanlar gizlenmiş olabilir. En güvenilir yol, kayıt kuruluşundaki hesaba kimin giriş yaptığını ve hesabın hangi e-postaya bağlı olduğunu kontrol etmektir. Alan adı, barındırma ve sertifika arasındaki ilişkiyi [alan adı, barındırma ve SSL temelleri](/blog/web-sitesi-altyapisi-domain-hosting-ssl) yazısında bulabilirsiniz.

## Çalışma başlamadan önce isteyeceğiniz maddeler

1. Alan adı işletmenin adına ve işletmenin yönetici e-postasıyla kaydedilsin veya mevcutsa oradan devredilmesin.
2. Barındırma hesabı ya işletme adına açılsın ya da ajansın hesabında olacaksa taşıma koşulları yazılsın.
3. Kaynak kod ve dosyaların teslim biçimi sözleşmede yer alsın.
4. İçerik, görsel ve logo kullanım hakları net olsun; stok görseller ve lisanslı yazı tipleri için lisansın devredilebilir olup olmadığı sorulsun.
5. Ölçüm ve arama konsolu hesaplarında işletmenin e-postası yönetici (sahip) olsun, ajans yetkili kullanıcı olarak eklensin.
6. Tüm yönetici hesaplarında ikinci adım doğrulama işletmenin kontrolünde olsun.

Bu maddeleri teklif aşamasında sormak için [teklif karşılaştırma](/blog/web-sitesi-teklifleri-nasil-karsilastirilir) yazısındaki sahiplik maddesine bakabilirsiniz.

## Ajans değiştirirken hangi sorunlar çıkar?

- Alan adı veya hesap devri için gerekli kodların ya da onayların gecikmesi.
- Kaynak kodun eksik teslim edilmesi nedeniyle siteyi yeniden kurmanın zorlaşması.
- Lisanslı bir bileşenin (tema, eklenti, yazı tipi) yeni sahibe geçmemesi.
- Eski ölçüm verisinin kaybolması.
- Taşıma sırasında adres yapısının değişmesi ve arama görünürlüğünün zarar görmesi; bunun için [site taşıma kontrol listesi](/blog/site-tasima-seo-kontrol-listesi) kullanılabilir.

## Örnek senaryo: erişim sorunu

Aşağıdaki **kurgusal bir örnektir**. Bir işletme, alan adını yıllar önce siteyi kuran kişinin hesabında bırakmış olsun. Kişiyle iletişim kopunca alan adının yenileme zamanı gelir ve kimse bildirimi görmez. Alan adının süresi dolarsa site ve alan adına bağlı e-postalar erişilemez olabilir. Önlem basittir: sahiplik kaydını işletmeye geçirmek, yenileme bildirimlerini işletmenin e-postasına yönlendirmek ve takvimde hatırlatıcı tutmak.

## Alan adı sahipliği nasıl düzeltilir?

Mevcut durumda alan adı işletme adına değilse, kayıt kuruluşunun sunduğu devir veya hesap değişikliği prosedürü izlenir. Süreç kuruluşa göre değişir ve genellikle yetkili kişinin onayını gerektirir. En sağlıklısı bunu iyi ilişki varken yapmaktır. Gerekirse yazılı bir devir mutabakatı hazırlayın.

## PORTZEN bu konuda ne yapar?

PORTZEN, [web tasarım](/web-tasarim) ve [web yazılım](/hizmetler/web-yazilim) projelerinde varlıkların sahipliği ve teslim koşullarını yazılı teklifte netleştirmeyi önerir. Kapsam proje bazında belirlenir. Mevcut sitenizin hesap durumunu öğrenmek için [iletişim sayfasını](/iletisim) kullanabilirsiniz.

## Sıkça Sorulan Sorular

### Alan adını ajans adına almak kolaylık sağlamaz mı?

Başlangıçta pratik görünebilir, ama devir gerektiğinde ek iş ve risk doğurur. Ajans yönetebilir; ancak kayıt sahibi işletme olmalıdır.

### Hosting hesabı ajansta kalabilir mi?

Olabilir; bu durumda taşıma koşulları, kaynak kod ve yedek teslimi, hizmet bitiminde erişim süresi sözleşmede yazılı olmalıdır.

### Kaynak kodun sahibi kimdir?

Telif ve kullanım hakkı sözleşmeye bağlıdır. Teslimden sonra siteyi serbestçe kullanıp değiştirebileceğinizi, bileşen lisanslarının neleri kapsadığını açıkça yazdırın. Hukuki ayrıntı için uzman görüşü alın.

### Alan adı süresi dolarsa ne olur?

Süre dolduktan sonra site ve e-postalar çalışmayabilir; alan adı kayıt kuruluşunun kurallarına göre bir süre sonra başkasına açılabilir. Yenilemeyi otomatik yapmak ve bildirimi işletmenin e-postasına bağlamak iyi pratiktir.

### Ölçüm hesabını ajans açtıysa ne yapmalıyım?

İşletmenizin e-postasını yönetici olarak ekletin ve ajansın erişimini gerekirse sınırlandırın. Böylece geçmiş veri sizde kalır.
