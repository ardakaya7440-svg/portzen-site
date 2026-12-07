---
title: "WCAG Nedir? 13 Yönerge, Dört İlke ve Sürümler"
seoTitle: "WCAG Nedir? 13 Yönerge, Dört İlke ve Sürümler"
slug: "wcag-nedir"
category: "rehber"
description: "WCAG nedir? W3C'nin 13 yönergesi ve dört ilkesi İngilizce adlarıyla, başarı ölçütü, WCAG 2.0, 2.1 ve 2.2 sürümleri ile ISO/IEC 40500 bilgisi."
keywords: ["wcag nedir", "wcag 2.2 yönergeleri", "wcag 13 yönerge", "web içeriği erişilebilirlik yönergeleri", "wcag sürümleri"]
publishedAt: "2026-12-07"
updatedAt: "2026-12-07"
author: "Arda Kaya"
relatedServices: ["web-tasarim", "web-yazilim"]
---

# WCAG Nedir? 13 Yönerge, Dört İlke ve Sürümler

WCAG 2.2'nin 13 yönergesi dört ilke altında toplanır: algılanabilir (Perceivable), işletilebilir (Operable), anlaşılabilir (Understandable) ve sağlam (Robust). W3C'nin [WCAG Genel Bakış sayfasına](https://www.w3.org/WAI/standards-guidelines/wcag/) göre WCAG (Web Content Accessibility Guidelines, Web İçeriği Erişilebilirlik Yönergeleri) web içeriğini engelli insanlar için daha erişilebilir yapmanın nasıl yapılacağını açıklayan belgelerdir. Sayfa, WCAG 2.0, WCAG 2.1 ve WCAG 2.2'nin hepsinin mevcut standartlar olduğunu yazar. Kaynaklar: Genel Bakış sayfası ("Updated: 17 September 2026"), [WCAG 2 At a Glance](https://www.w3.org/WAI/standards-guidelines/wcag/glance/) ("Updated: 29 November 2023"), [WCAG 2.2 metni](https://www.w3.org/TR/WCAG22/) ("W3C Recommendation 12 December 2024") ve [WCAG SSS sayfası](https://www.w3.org/WAI/standards-guidelines/wcag/faq/) ("Updated: 13 October 2026"). Erişim tarihi 7 Aralık 2026'dır.

## WCAG neyi tarif eder, kimin içindir?

W3C, WCAG'ın teknik bir standart isteyenler için olduğunu ve erişilebilirliğe giriş olmadığını yazar ("WCAG is for those who want a technical standard. It is not an introduction to accessibility"). WCAG 2, W3C süreci içinde dünyanın çeşitli yerlerinden bireylerin ve kuruluşların katkısıyla geliştirilir; teknik belgeleri, W3C Web Erişilebilirlik Girişimi'nin (WAI) parçası olan Erişilebilirlik Yönergeleri Çalışma Grubu (AG WG) hazırlar. WCAG, Authoring Tool Accessibility Guidelines (ATAG) ve User Agent Accessibility Guidelines (UAAG) dahil bir erişilebilirlik yönergeleri serisinin parçasıdır.

Hedef kitle listesi şöyledir: WCAG birincil olarak web içeriği geliştiricileri (sayfa yazarları, site tasarımcıları vb.), web yazım aracı geliştiricileri, web erişilebilirlik değerlendirme aracı geliştiricileri ve mobil erişilebilirlik dahil web erişilebilirliği için bir standarda ihtiyaç duyan ya da isteyen diğer kişiler içindir. Politika yapıcılar, yöneticiler ve araştırmacılar dahil başkalarının ihtiyaçları için W3C'nin farklı WAI kaynakları vardır.

W3C'ye göre web "içeriği" genellikle bir web sayfasındaki ya da web uygulamasındaki bilgiyi ifade eder: metin, resim ve ses gibi doğal bilgiler ile yapıyı, sunumu vb. tanımlayan kod ya da işaretleme. WCAG, dinamik içeriğe, multimedyaya, mobil web'e ve yapay zekâ web arayüzlerine uygulanır.

## Dört ilke ve 13 yönerge

W3C'nin yönerge düzeyindeki özet sayfası (At a Glance) yönergelerin WCAG 2.1 ve WCAG 2.2'de aynı olduğunu söyler. Tablolar WCAG 2.2 metnindeki yönerge adlarını ve ifadelerini İngilizce aslıyla ve Türkçe karşılığıyla verir; Türkçe karşılıklar bu yazıya aittir.

### İlke 1: Perceivable (algılanabilir)

"Information and user interface components must be presentable to users in ways they can perceive." Bilgi ve kullanıcı arayüzü bileşenleri, kullanıcılara algılayabilecekleri biçimlerde sunulabilir olmalıdır.

| Yönerge | W3C'nin ifadesi | Türkçesi |
|---|---|---|
| 1.1 Text Alternatives | Provide text alternatives for any non-text content so that it can be changed into other forms people need, such as large print, braille, speech, symbols or simpler language. | Metin dışı her içerik için, iri baskı, Braille, konuşma, semboller ya da daha sade dil gibi insanların ihtiyaç duyduğu biçimlere dönüştürülebilmesi için metin alternatifleri sağlayın. |
| 1.2 Time-based Media | Provide alternatives for time-based media. | Zamana bağlı ortam için alternatifler sağlayın. |
| 1.3 Adaptable | Create content that can be presented in different ways (for example simpler layout) without losing information or structure. | Bilgi ya da yapı kaybetmeden farklı biçimlerde (örneğin daha sade bir düzenle) sunulabilen içerik oluşturun. |
| 1.4 Distinguishable | Make it easier for users to see and hear content including separating foreground from background. | Ön planı arka plandan ayırmak da dahil, kullanıcıların içeriği görmesini ve duymasını kolaylaştırın. |

### İlke 2: Operable (işletilebilir)

"User interface components and navigation must be operable." Kullanıcı arayüzü bileşenleri ve gezinme işletilebilir olmalıdır.

| Yönerge | W3C'nin ifadesi | Türkçesi |
|---|---|---|
| 2.1 Keyboard Accessible | Make all functionality available from a keyboard. | Tüm işlevleri klavyeden kullanılabilir yapın. |
| 2.2 Enough Time | Provide users enough time to read and use content. | Kullanıcılara içeriği okumak ve kullanmak için yeterli süre tanıyın. |
| 2.3 Seizures and Physical Reactions | Do not design content in a way that is known to cause seizures or physical reactions. | İçeriği, nöbetlere ya da fiziksel tepkilere yol açtığı bilinen bir biçimde tasarlamayın. |
| 2.4 Navigable | Provide ways to help users navigate, find content, and determine where they are. | Kullanıcıların gezinmesine, içerik bulmasına ve nerede olduklarını anlamasına yardım eden yollar sağlayın. |
| 2.5 Input Modalities | Make it easier for users to operate functionality through various inputs beyond keyboard. | Kullanıcıların işlevleri klavyenin ötesindeki çeşitli girdilerle çalıştırmasını kolaylaştırın. |

### İlke 3: Understandable (anlaşılabilir)

"Information and the operation of the user interface must be understandable." Bilgi ve kullanıcı arayüzünün işleyişi anlaşılabilir olmalıdır.

| Yönerge | W3C'nin ifadesi | Türkçesi |
|---|---|---|
| 3.1 Readable | Make text content readable and understandable. | Metin içeriğini okunabilir ve anlaşılır yapın. |
| 3.2 Predictable | Make web pages appear and operate in predictable ways. | Web sayfalarının öngörülebilir biçimlerde görünmesini ve çalışmasını sağlayın. |
| 3.3 Input Assistance | Help users avoid and correct mistakes. | Kullanıcıların hatalardan kaçınmasına ve hataları düzeltmesine yardım edin. |

### İlke 4: Robust (sağlam)

"Content must be robust enough that it can be interpreted by a wide variety of user agents, including assistive technologies." İçerik, yardımcı teknolojiler dahil çok çeşitli kullanıcı aracıları tarafından yorumlanabilecek kadar sağlam olmalıdır.

| Yönerge | W3C'nin ifadesi | Türkçesi |
|---|---|---|
| 4.1 Compatible | Maximize compatibility with current and future user agents, including assistive technologies. | Yardımcı teknolojiler dahil, mevcut ve gelecekteki kullanıcı aracılarıyla uyumluluğu en üst düzeye çıkarın. |

## İlke, yönerge ve başarı ölçütü nasıl ayrılır?

W3C'ye göre her yönergenin test edilebilir başarı ölçütleri (success criteria) vardır ve bu ölçütler üç düzeydedir: A, AA ve AAA. Düzeylerin koşulları ve uygunluk iddiasının kapsamı için [WCAG uygunluk düzeyleri yazısına](/blog/wcag-uygunluk-duzeyleri) bakın. İçeriğin WCAG'ı karşılaması için başarı ölçütlerini karşılaması gerekir; W3C SSS sayfasına göre WCAG 2 uygunluğunu belirleme temeli başarı ölçütleridir, teknikler değildir. Yönergelerin ifadeleri yukarıdaki gibi genel hedeflerdir; test edilebilir olan, onların altındaki ölçütlerdir. Ölçütlerden birkaçının nasıl kontrol edildiği [erişilebilir web sitesi kontrol listesinde](/blog/erisilebilir-web-sitesi-kontrol-listesi), kontrast ölçütünün ayrıntısı [renk kontrastı yazısında](/blog/renk-kontrasti-nasil-olculur), sayfa dili ölçütü ise [html lang niteliği yazısında](/blog/html-lang-niteligi-nedir) anlatılıyor.

At a Glance sayfası WCAG 2.1 ve 2.2'nin yeniden ifade edilmiş (paraphrased) bir özetidir; normatif teknik belirtimler www.w3.org/TR/WCAG22 ve www.w3.org/TR/WCAG21 adreslerindedir.

## Sürümler: 2.0, 2.1 ve 2.2

W3C'ye göre WCAG 2.0 11 Aralık 2008'de yayımlanmış ve 12 yönerge içerir. WCAG 2.1, 5 Haziran 2018'de yayımlanmış, güncellemeleri 21 Eylül 2023, 12 Aralık 2024 ve 6 Mayıs 2025'te yayımlanmıştır; 1 yönerge ve 17 başarı ölçütü ekler. WCAG 2.2, 5 Ekim 2023'te yayımlanmış ve 12 Aralık 2024'te bir güncelleme yayımlanmıştır; 9 başarı ölçütü ekler.

Sürümler arasındaki ilişki şöyle anlatılır: WCAG 2.2, WCAG 2.1'i, WCAG 2.1 de WCAG 2.0'ı kullanımdan kaldırmaz ya da yerini almaz. WCAG 2 gereksinimleri (başarı ölçütleri) sonraki sürümlerde aynıdır; örneğin WCAG 2.1'deki başarı ölçütleri WCAG 2.2'de değiştirilmemiştir, sonraki sürümler yeni başarı ölçütleri ekler. Tüm sürümleri karşılamak isteyen WCAG 2.2 kaynaklarını kullanabilir ve önceki sürümlere bakmasına gerek yoktur. W3C ayrıca WCAG'ın en güncel sürümünün kullanılmasını teşvik eder ve WCAG 2.2'yi karşılayan içeriğin WCAG 2.1 ve 2.0'ı da karşıladığını yazar.

## ISO/IEC 40500

W3C'ye göre WCAG 2.2 onaylı bir Uluslararası Standardizasyon Örgütü (ISO) standardıdır: ISO/IEC 40500:2025, ISO'dan ücretsiz edinilebilir. Aynı sayfa ISO/IEC 40500:2025'in WCAG 2.2'nin Ekim 2023 sürümüyle aynı olduğunu söyler ve Aralık 2024 sürümünün 2026 sonuna kadar ISO/IEC 40500:2026 olarak yayımlanmasını beklediğini yazar. Bu beklentinin 7 Aralık 2026'daki durumu ISO sayfasından kontrol edilmedi.

## Sıkça Sorulan Sorular

### WCAG 2.0 kaç yönergeye sahip, 2.2'den farkı ne?

W3C, WCAG 2.0'ın 12 yönergeye sahip olduğunu yazar. At a Glance sayfasının WCAG 2.0 için iki farkı vardır: 2.3 yönergesinde "or physical reactions" ifadesi bulunmaz ve "Make it easier to use inputs other than keyboard" yönergesi yoktur.

### 4.1.1 Parsing ölçütüne ne oldu?

W3C'ye göre WCAG 2.2'deki ana değişiklik, bir başarı ölçütünün (4.1.1 Parsing) artık geçersiz (obsolete) olmasıdır. SSS sayfasına göre bu ölçüt, HTML ya da XML kullanan her içerik için her zaman karşılanmış sayılmalıdır; bugünkü teknolojiyle 4.1.1'i karşılamayan erişilebilirlik sorunları başka ölçütlerde (örneğin 1.3.1 Info and Relationships ya da 4.1.2 Name, Role, Value) başarısız olur ve bu yüzden 4.1.1 erişilebilirlik için artık gerekli değildir.

### WCAG 2.3 ya da WCAG 3 gelecek mi?

SSS sayfasına göre WCAG 3'ün tamamlanmasına yıllar vardır ve Erişilebilirlik Yönergeleri Çalışma Grubu WCAG 2'nin bir sürümünü daha, yani WCAG 2.3'ü yapmayı planlamamaktadır. Genel Bakış sayfası WCAG 3'ü farklı bir sayfanın tanıttığını söyler.

### WCAG'ı anlamak ve uygulamak için hangi kaynaklar var?

W3C, WCAG'ı anlamaya ve uygulamaya yardım eden kaynakları sayar: Quick Reference (How to Meet WCAG 2 / Checklist), Understanding WCAG 2, Techniques for WCAG 2, Test Rules for WCAG 2 ve Supplemental Guidance. WCAG 2'yi belirli olarak öğrenmek için SSS sayfası WCAG Overview sayfasıyla başlanmasını önerir. Genel Bakış sayfası, dünyadaki yasaların WCAG'ı nasıl kullandığını öğrenmek için ayrı bir W3C sayfasına (Web Accessibility Laws & Policies) yönlendirir; bu yazı hukuki konuya girmiyor.

## Kaynaklar

- [W3C WAI, WCAG 2 Overview](https://www.w3.org/WAI/standards-guidelines/wcag/) (erişim: 07.12.2026; sayfa son güncelleme 17 Eylül 2026)
- [W3C WAI, WCAG 2 at a Glance](https://www.w3.org/WAI/standards-guidelines/wcag/glance/) (erişim: 07.12.2026; sayfa son güncelleme 29 Kasım 2023)
- [W3C, Web Content Accessibility Guidelines (WCAG) 2.2](https://www.w3.org/TR/WCAG22/) (erişim: 07.12.2026; W3C Recommendation 12 Aralık 2024)
- [W3C WAI, WCAG SSS](https://www.w3.org/WAI/standards-guidelines/wcag/faq/) (erişim: 07.12.2026; sayfa son güncelleme 13 Ekim 2026)
