---
title: "Web Sitesi Güvenliği: Yayından Sonra Alınması Gereken 8 Temel Önlem"
seoTitle: "Web Sitesi Güvenliği: 8 Temel Önlem"
slug: "web-sitesi-guvenligi-temel-onlemler"
category: "altyapi"
description: "Web sitesi yayına çıktıktan sonra güvenlik nasıl sürdürülür? HTTPS, güncelleme, yedek, yetkilendirme, form koruması ve izleme dahil 8 temel önlemi sade bir dille anlatıyoruz."
keywords: ["web sitesi güvenliği", "web sitesi bakımı", "site güvenliği önlemleri", "https neden önemli", "web sitesi yedekleme"]
publishedAt: "2026-12-11"
updatedAt: "2026-12-11"
author: "Arda Kaya"
readingTime: "7 dakika"
relatedServices: ["sunucu-bakim-guvenlik", "web-yazilim"]
---

# Web Sitesi Güvenliği: Yayından Sonra Alınması Gereken 8 Temel Önlem

**Kısa cevap:** Web sitesi güvenliği tek seferlik bir kurulum değil, sürekli bir bakım işidir. Temel önlemler HTTPS, yazılım güncellemeleri, güçlü ve ayrı yetkilendirme, düzenli ve denenmiş yedek, form ve girdi koruması, gereksiz erişimlerin kapatılması, izleme ve bir olay planıdır. Bunlar sitenin yazıldığı teknolojiden bağımsız uygulanır.

> **Tanım:** Web sitesi güvenliği, sitenin ve ziyaretçi verisinin yetkisiz erişime, kötüye kullanıma ve veri kaybına karşı korunmasına yönelik teknik ve düzenleyici önlemlerin toplamıdır.

*Bu yazı 11 Aralık 2026'da hazırlandı. Genel bir çerçeve sunar; her sitenin riski farklıdır ve güvenlik denetimi yerine geçmez.*

## Neden yayından sonra da güvenlik gerekir?

Bir site yayına çıktığı gün güvenli olabilir; ama zamanla kullandığı yazılımlarda yeni açıklar bulunur, parolalar eskir, eski hesaplar unutulur. Güvenlik "bir kez yapıldı" diye kapanmaz. Bu yüzden bakım sözleşmesinde güvenlik güncellemesinin ve yedeğin kapsamının yazılı olması önemlidir; ayrıntı için [bakım hizmeti kapsamı yazısına](/blog/web-sitesi-bakim-hizmeti-kapsami) bakın.

## 1. HTTPS ve sertifika yenilemesi

Ziyaretçi ile site arasındaki trafiğin şifrelenmesi, günümüzde temel beklentidir. Sertifikanın süresi dolduğunda tarayıcılar uyarı gösterir ve ziyaretçi sitenizi terk edebilir. Yenilemenin otomatik olması ve izlenmesi gerekir; teknik ayrıntı için [sertifikaların otomatik yenilenmesi](/blog/lets-encrypt-otomatik-yenileme) yazısına bakabilirsiniz. Alan adı, barındırma ve sertifikanın nasıl ilişkili olduğu için [alan adı, barındırma ve SSL temelleri](/blog/web-sitesi-altyapisi-domain-hosting-ssl) yazısı uygundur.

## 2. Yazılım ve bağımlılık güncellemeleri

Site, sunucu işletim sistemi, veri tabanı, içerik yönetim sistemi ve kullanılan kütüphaneler zamanla güvenlik yamaları alır. Yamayı geciktirmek, bilinen bir açığı açık bırakmak demektir. Güncellemeleri düzenli yapmak, ama önce test ortamında denemek en güvenli yoldur.

## 3. Güçlü, ayrı ve en az yetkili hesaplar

- Her kişinin kendi hesabı olsun; ortak parola kullanmayın.
- Yönetici yetkisini yalnızca gerçekten ihtiyacı olanlara verin.
- Mümkün olan her yerde ikinci adım doğrulamayı açın.
- Çalışan veya ajans ilişkisi bittiğinde erişimleri hemen kapatın.

## 4. Yedek: alınan, saklanan ve denenen

Yedek, yalnızca alındığında değil, geri yüklenebildiği kanıtlandığında değer taşır. Üç soruya yanıt arayın: Yedek ne sıklıkla alınıyor, sunucudan ayrı bir yerde mi saklanıyor ve geri yükleme en az bir kez denendi mi?

## 5. Form ve girdi koruması

Formlar, dışarıdan veri alan yerlerdir. Sunucu tarafında doğrulama, istek sınırlama ve istenmeyen gönderimlere karşı koruma gerekir. İstek sınırı hataları için [API 429 hatası yazısı](/blog/api-rate-limit-429-hatasi) ilginizi çekebilir. Formdan toplanan kişisel veri konusunda ise [web sitesi için KVKK yazısına](/blog/web-sitesi-kvkk-aydinlatma-cerez) göz atın.

## 6. Gereksiz erişimleri ve hizmetleri kapatmak

Kullanılmayan yönetim sayfaları, eski test siteleri, açık bırakılmış portlar ve unutulmuş alt alan adları, saldırı yüzeyini büyütür. Hangi hizmetin hangi adresten erişilebilir olduğunun bir listesi bulunmalı ve listede olmayan her şey sorgulanmalıdır.

## 7. İzleme ve kayıtlar

Sitenin ulaşılabilir olup olmadığını, hata oranını ve disk, bellek gibi kaynakları izlemek sorunu müşteriden önce fark etmenizi sağlar. Kayıt dosyalarının diski doldurmaması için [log yönetimi yazısına](/blog/logrotate-disk-dolmasi) bakabilirsiniz. Sunucu çökmelerinin yaygın nedenleri [sunucular neden çöker](/blog/sunucular-neden-coker) yazısında anlatılıyor.

## 8. Bir olay planı

Site ele geçirilirse veya veri sızarsa kimin kimi arayacağı, siteyi nasıl kapatıp temiz yedekten açacağınız ve kişisel veri ihlali durumunda yapılacaklar önceden yazılmış olmalıdır. Plan tek sayfa bile olsa, panik anında zaman kazandırır.

## Örnek senaryo: unutulan eski test sitesi

Aşağıdaki **kurgusal bir örnektir**. Bir işletme yeni siteyi yayınladıktan sonra eski siteyi silmeyi unutmuş olsun. Eski site güncellenmediği için bilinen açıklar taşıyor ve aynı sunucuda çalışıyor. Yeni site özenle korunsa bile, saldırgan eski siteden içeri girip aynı sunucudaki kaynaklara ulaşabilir. Çözüm basittir: kullanılmayan her şeyin envanterini çıkarıp kapatmak, ve taşıma işlerinde eski sistemin ne zaman kapatılacağını plana yazmak. Taşıma sırasında arama görünürlüğünü korumak için [site taşıma kontrol listesine](/blog/site-tasima-seo-kontrol-listesi) bakabilirsiniz.

## Yapay zekâyla üretilen kod ve güvenlik

Yapay zekâ araçlarıyla hızlı kurulan siteler de aynı önlemleri gerektirir. Üretilen kodun yetkilendirme, girdi doğrulama ve gizli bilgi yönetimi açısından gözden geçirilmesi gerekir. Bu konuyu ayrıca [yapay zekâyla yapılan sitelerin güvenlik kontrolü](/blog/yapay-zeka-ile-yapilan-web-siteleri-guvenlik-kontrolu) yazısında ele aldık.

## Kendi sitenizde hızlı bir kontrol turu

Teknik bilginiz sınırlı olsa bile aşağıdaki soruların yanıtlarını bilmek, riskin nerede olduğunu gösterir:

- Sitenin yönetici hesaplarının listesini ve bu hesapların kimlerde olduğunu biliyor musunuz?
- Son yedeğin tarihi nedir ve o yedekten geri yükleme denendi mi?
- Sertifikanın bitiş tarihini hatırlatan bir izleme veya bildirim var mı?
- Sitenin kullandığı yazılımların son güncelleme tarihini biliyor musunuz?
- Site sahibi olarak alan adı hesabınıza ikinci adım doğrulamayla giriş yapılıyor mu?
- Ajansla veya eski çalışanla çalışma ilişkisi bittiyse, onların erişimleri kapatıldı mı?

Yanıtı "bilmiyorum" olan her soru, bakım sorumlusuyla konuşulacak bir konudur. Bu turu üç ayda bir tekrarlamak, sorunları büyümeden yakalamanın en ucuz yoludur.

## PORTZEN bu konuda ne yapar?

PORTZEN, yayındaki siteler ve sunucular için [sunucu bakım ve güvenlik](/hizmetler/sunucu-bakim-guvenlik) hizmeti sunar; yeni web sitesi ve uygulama geliştirme tarafı [web yazılım](/hizmetler/web-yazilim) hizmetindedir. Bakımın kapsamı (güncelleme, yedek, izleme) ihtiyaç görüşmesinden sonra yazılı teklifte belirtilir. Sitenizin durumu hakkında soru için [iletişim sayfasını](/iletisim) kullanabilirsiniz.

## Sıkça Sorulan Sorular

### HTTPS kullanmak sitemi tamamen güvenli yapar mı?

Hayır. HTTPS yalnızca trafiğin şifrelenmesini sağlar; yazılım açıkları, zayıf parolalar ve hatalı yetkilendirme gibi sorunları çözmez. Önlemlerin bir arada uygulanması gerekir.

### Yedeği ne sıklıkla almalıyım?

Sıklık, verinin ne kadar hızlı değiştiğine bağlıdır. Sürekli sipariş veya form alan bir site için günlük veya daha sık yedek mantıklı olabilir; nadiren değişen bir tanıtım sitesi için daha seyrek yeterli olabilir. Önemli olan geri yükleme denemesidir.

### Küçük bir site hedef olur mu?

Saldırıların önemli bir kısmı otomatik taramalarla yapılır ve site büyüklüğüne bakmaz. Bu yüzden küçük sitelerde de temel önlemler gereklidir. Bu bir genel değerlendirmedir; kesin oranlar vermiyoruz.

### Sitem ele geçirildiyse ilk ne yapmalıyım?

Siteyi geçici olarak yayından almak, tüm parolaları değiştirmek, temiz bir yedeğe dönmek ve kişisel veri etkilenmişse yasal yükümlülükler için uzman desteği almak makul ilk adımlardır.

### Güvenlik güncellemelerini kim yapmalı?

Kapsam sözleşmede yazılı olmalıdır. Ajans, iç ekip veya ayrı bir bakım sağlayıcısı üstlenebilir; önemli olan sorumlunun belli olması ve sürecin düzenli işlemesidir.
