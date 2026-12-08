---
title: "WCAG 2.2 ile Gelen Yeni Ölçütler: 9 Başarı Ölçütü ve Kaldırılan 4.1.1"
seoTitle: "WCAG 2.2 Yenilikleri: Yeni Başarı Ölçütleri"
slug: "wcag-2-2-yenilikleri"
category: "web-tasarim"
description: "WCAG 2.2, 2.1'e göre ne getirdi? Odak görünürlüğü, sürükleme, hedef boyutu, tutarlı yardım, tekrar giriş ve erişilebilir kimlik doğrulama ölçütleri."
keywords: ["wcag 2.2 yenilikleri", "wcag 2.2 nedir", "wcag 2.2 yeni başarı ölçütleri", "erişilebilir kimlik doğrulama", "focus not obscured"]
publishedAt: "2026-12-08"
updatedAt: "2026-12-08"
author: "Arda Kaya"
relatedServices: ["web-tasarim", "web-yazilim"]
---

# WCAG 2.2 ile Gelen Yeni Ölçütler: 9 Başarı Ölçütü ve Kaldırılan 4.1.1

WCAG 2.2, Web İçeriği Erişilebilirlik Yönergeleri'nin 5 Ekim 2023'te W3C Önerisi (W3C Recommendation) olarak yayımlanan sürümüdür ve WCAG 2.1'e dokuz yeni başarı ölçütü ekler. W3C'nin [WCAG 2.2 yenilikleri sayfasına](https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/) göre 2.0 ve 2.1'deki başarı ölçütleri 2.2'de de esasen aynıdır; tek istisna, artık geçersiz sayılıp kaldırılan 4.1.1 Ayrıştırma (Parsing) ölçütüdür.

WCAG'in genel yapısını ve A, AA, AAA düzeylerini [WCAG nedir](/blog/wcag-nedir) ve [uygunluk düzeyleri](/blog/wcag-uygunluk-duzeyleri) yazılarımızda anlattık. Bu yazı yalnız 2.2 ile değişenleri ele alıyor. Kaynaklar 8 Aralık 2026'da okundu.

## Dokuz yeni ölçüt bir bakışta

| Ölçüt | Düzey | Kısaca |
|---|---|---|
| 2.4.11 Focus Not Obscured (Minimum) | AA | Klavye odağı alan öğe en azından kısmen görünür olmalı |
| 2.4.12 Focus Not Obscured (Enhanced) | AAA | Odaktaki öğe tamamen görünür olmalı |
| 2.4.13 Focus Appearance | AAA | Odak göstergesi yeterli büyüklükte ve karşıtlıkta olmalı |
| 2.5.7 Dragging Movements | AA | Sürükleyerek yapılan her işin sürüklemesiz bir alternatifi olmalı |
| 2.5.8 Target Size (Minimum) | AA | Tıklama hedefi en az 24x24 CSS pikseli olmalı ya da yeterli boşluğu bulunmalı |
| 3.2.6 Consistent Help | A | Birden çok sayfada tekrar eden yardım aynı yerde olmalı |
| 3.3.7 Redundant Entry | A | Aynı süreçte aynı bilgi ikinci kez istenmemeli |
| 3.3.8 Accessible Authentication (Minimum) | AA | Girişte bulmaca, hatırlama ya da yeniden yazma zorunlu tutulmamalı |
| 3.3.9 Accessible Authentication (Enhanced) | AAA | Nesne tanıma ya da kullanıcının yüklediği görseli tanıma da zorunlu tutulmamalı |

Çoğu sitenin hedeflediği AA düzeyi için yeni yükümlülükler, A düzeyindeki ikisiyle birlikte altı ölçüttür: 2.4.11, 2.5.7, 2.5.8, 3.2.6, 3.3.7 ve 3.3.8.

## Odak artık bir şeyin arkasında kalamaz (2.4.11, 2.4.12, 2.4.13)

Fare kullanamayan kişilerin, klavye odağının hangi öğede olduğunu görmesi gerekir. W3C sayfasındaki örnek kişi, ekranın altına sabitlenmiş büyük bir şerit nedeniyle odakladığı bazı öğeleri göremeyen, konuşma tanıma yazılımı kullanan biridir.

2.4.11'e göre bir arayüz bileşeni klavye odağı aldığında, sayfa yazarının oluşturduğu içerik tarafından tamamen gizlenmemelidir. Örnekteki sabit alt şerit gibi, sayfaya sabitlenen çerez bildirimleri ve sohbet pencereleri de bu açıdan kontrol edilmelidir. Ölçütün notuna göre kullanıcının açtığı içerik odaktaki öğeyi örtebilir; kullanıcı klavye odağını ilerletmeden odaktaki öğeyi görünür kılabiliyorsa öğe gizlenmiş sayılmaz. AAA düzeyindeki 2.4.12 ise öğenin hiçbir parçasının gizlenmemesini ister.

2.4.13 odak göstergesinin kendisini ölçer. Odak göstergesi görünür olduğunda, göstergenin bir alanı odaklanmamış bileşenin 2 CSS piksel kalınlığındaki çevresi kadar büyük olmalı ve aynı piksellerin odaklı ve odaksız hâlleri arasında en az 3:1 karşıtlık oranı bulunmalıdır. Klavyeyle gezinmenin temellerini [ayrı bir yazıda](/blog/klavye-ile-gezinme-ve-odak) anlattık.

## Sürükleme ve hedef boyutu (2.5.7, 2.5.8)

2.5.7'ye göre sürükleme hareketiyle çalışan tüm işlevler, sürükleme zorunlu değilse ya da işlev tarayıcı tarafından belirlenip yazar tarafından değiştirilmemişse, sürüklemeden tek bir işaretçiyle de yapılabilmelidir. W3C sayfasındaki örnekte el titremesi olan emekli bir kullanıcı listedeki öğeleri sürükleyemez; öğeye tıkladığında çıkan yukarı ve aşağı oklarla sırayı değiştirebildiğinde sorun çözülür. Sürükle bırak ile sıralanan listeler, kaydırıcılar ve harita arayüzleri bu ölçütle kontrol edilmelidir.

2.5.8'e göre işaretçi girdileri için hedef en az 24 x 24 CSS pikseli olmalıdır. Ölçüt beş istisna tanır:

1. Boşluk: Daha küçük hedeflerin her birinin sınır kutusunun ortasına 24 CSS piksel çapında bir daire yerleştirildiğinde daireler başka bir hedefle ya da başka bir küçük hedefin dairesiyle kesişmiyorsa.
2. Eşdeğer: Aynı işlev aynı sayfadaki, ölçütü karşılayan başka bir kontrolle yapılabiliyorsa.
3. Satır içi: Hedef bir cümlenin içindeyse ya da boyutu hedef olmayan metnin satır yüksekliğiyle sınırlıysa.
4. Tarayıcı kontrolü: Hedefin boyutu tarayıcı tarafından belirleniyor ve yazar tarafından değiştirilmiyorsa.
5. Zorunlu: Hedefin belirli bir sunumu, iletilen bilgi için zorunluysa ya da yasal olarak gerekliyse.

Örnek kişi, düğmeler birbirine çok yakın olduğu için "Gönder" yerine "İptal"e basan ve forma baştan başlamak zorunda kalan bir kullanıcıdır.

## Yardım ve tekrar giriş (3.2.6, 3.3.7)

3.2.6'ya göre bir sayfa insan iletişim bilgisi, insan iletişim mekanizması, kendi kendine yardım seçeneği ya da tamamen otomatik bir iletişim mekanizması gibi yardım araçlarından birini içeriyorsa ve bu araçlar bir sayfa kümesinde birden çok sayfada tekrar ediyorsa, kullanıcı bir değişiklik başlatmadıkça diğer sayfa içeriğine göre aynı göreli sırada yer almalıdır. W3C sayfasındaki örnek kişi, randevu uygulamasındaki sohbet seçeneğini bazı yerlerde görüp sonra bulamayan, bilişsel engelli bir market çalışanıdır. Bir chatbot düğmesini bazı sayfalarda sağ altta, bazılarında menünün içinde göstermek bu ölçütle çatışır.

3.3.7'ye göre aynı süreçte kullanıcının daha önce girdiği ya da kullanıcıya verilmiş olup yeniden girilmesi gereken bilgi ya otomatik doldurulmalı ya da kullanıcının seçmesi için sunulmalıdır. İstisnalar, bilginin yeniden girilmesinin zorunlu olması, içeriğin güvenliği için gerekmesi ya da daha önce girilen bilginin artık geçerli olmamasıdır. Çok adımlı ödeme formunda teslimat adresini fatura adresi için yeniden yazdırmak yerine "teslimat adresiyle aynı" seçeneği sunmak tipik bir uygulamadır. Form tasarımının diğer kurallarını [form erişilebilirliği yazımızda](/blog/form-erisilebilirligi) anlattık.

## Erişilebilir kimlik doğrulama (3.3.8, 3.3.9)

3.3.8'e göre kimlik doğrulama sürecinin hiçbir adımında bilişsel işlev testi, örneğin bir parolayı hatırlamak ya da bir bulmaca çözmek, zorunlu tutulmamalıdır. Bunun istisnaları şunlardır: bilişsel teste dayanmayan başka bir kimlik doğrulama yöntemi sunulması, kullanıcının testi tamamlamasına yardım eden bir mekanizma bulunması, testin nesne tanımaktan ya da kullanıcının siteye kendi sağladığı metin dışı içeriği tanımaktan ibaret olması.

Ölçütün notları yardımcı mekanizmalara iki örnek verir: hafıza yükünü azaltmak için parola yöneticileriyle parola girişinin desteklenmesi ve yeniden yazma yükünü azaltmak için kopyalayıp yapıştırmaya izin verilmesi. Parola alanında yapıştırmayı engellemek, notlardaki bu ikinci yardımı ortadan kaldırır. W3C sayfasındaki örnek kişi, e-posta adresini yazıp gelen bağlantıya tıklayarak giriş yapabildiğinde sorunu yaşamaz.

AAA düzeyindeki 3.3.9 nesne tanıma ve kullanıcının sağladığı içeriği tanıma istisnalarını da kaldırır. Örnek kişi, "kedi resimlerini seçin" diyen bir doğrulama testinde hangilerinin kedi olduğunu ayırt edemeyen bir kullanıcıdır.

## 4.1.1 neden kaldırıldı?

W3C'nin [WCAG 2 SSS sayfasına](https://www.w3.org/WAI/standards-guidelines/wcag/faq/) göre Ayrıştırma ölçütü, tarayıcıların ve yardımcı teknolojilerin işaretlemeyi doğru ayrıştırabilmesi için WCAG 2.0'a eklenmişti. O zamandan bu yana HTML gibi belirtimler ve tarayıcılar ayrıştırma hatalarını ele alma biçimlerini geliştirdi. Bugünün teknolojisiyle 4.1.1'den kalacak erişilebilirlik sorunları başka ölçütlerden, örneğin 1.3.1 Bilgi ve İlişkiler ya da 4.1.2 Ad, Rol, Değer ölçütlerinden kalır. WCAG 2.1 ve 2.0'a da bu ölçütün HTML ya da XML kullanan içerik için her zaman karşılanmış sayılması gerektiğini söyleyen bir not eklendi.

## Sıkça Sorulan Sorular

### WCAG 2.2'ye uyan bir site WCAG 2.1'e de uyar mı?

SSS sayfasına göre WCAG 2'nin sonraki sürümleri yeni başarı ölçütleri ekler, mevcut olanları değiştirmez; tek istisna 4.1.1'dir. Bu yüzden 2.2'ye uyan içerik 2.1'in ölçütlerini de karşılar.

### WCAG 2.3 gelecek mi?

SSS sayfasına göre çalışma grubu WCAG 2'nin yeni bir sürümünü, yani 2.3'ü planlamıyor ve WCAG 3 üzerinde çalışıyor. Aynı sayfa WCAG 3'ün tamamlanmasının yıllar alacağını yazar.

### WCAG 2.2 yayımlandıktan sonra değişti mi?

SSS sayfasına göre 12 Aralık 2024'te WCAG 2.2'ye bazı tanımların değiştirildiği ve küçük biçim ve yazım düzeltmelerinin yapıldığı bir güncelleme yayımlandı. Her W3C Önerisi benzersiz bir adrese sahiptir ve o adresteki standart değişmez.

## Kaynaklar

Erişim tarihi: 8 Aralık 2026.

- [W3C WAI, What's New in WCAG 2.2](https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/)
- [W3C WAI, WCAG 2 FAQ](https://www.w3.org/WAI/standards-guidelines/wcag/faq/)
