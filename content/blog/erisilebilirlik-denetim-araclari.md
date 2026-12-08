---
title: "Erişilebilirlik Denetim Araçları Neyi Yakalar, Neyi Kaçırır? Araç Seçimi ve İnsan Değerlendirmesi"
seoTitle: "Erişilebilirlik Test Araçları Neyi Kaçırır?"
slug: "erisilebilirlik-denetim-araclari"
category: "web-tasarim"
description: "Erişilebilirlik test araçları ne yapabilir, ne yapamaz? W3C'ye göre araç türleri, seçim ölçütleri, otomatik testin sınırları ve insan değerlendirmesinin yeri."
keywords: ["erişilebilirlik test aracı", "web erişilebilirlik denetimi", "wcag test aracı", "otomatik erişilebilirlik testi", "wcag-em nedir"]
publishedAt: "2026-12-08"
updatedAt: "2026-12-09"
author: "Arda Kaya"
relatedServices: ["web-tasarim", "web-yazilim"]
---

# Erişilebilirlik Denetim Araçları Neyi Yakalar, Neyi Kaçırır? Araç Seçimi ve İnsan Değerlendirmesi

Erişilebilirlik denetim araçları, web içeriğinin erişilebilirlik yönergelerini karşılayıp karşılamadığını belirlemeye yardım eden yazılımlar ya da çevrim içi hizmetlerdir. W3C'nin [araç seçimi rehberine](https://www.w3.org/WAI/test-evaluate/tools/selecting/) göre bu araçlar olası sorunları hızla tespit etmeye yardım eder ve tasarım ile geliştirme sürecinin tüm aşamalarında kullanılabilir. Aynı rehber sınırı da açıkça çizer: araçlar erişilebilirliğin tüm yönlerini otomatik olarak kontrol edemez, insan yargısı gerekir; araçlar erişilebilirliği belirleyemez, yalnız buna yardım edebilir.

Bu yazı, araçların hangi işte güçlü olduğunu, nerede yetersiz kaldığını ve bir araç seçerken nelere bakılacağını W3C kaynaklarına göre anlatıyor. WCAG'in ne olduğunu [WCAG nedir yazımızda](/blog/wcag-nedir) anlattık. Kaynaklar 8 Aralık 2026'da okundu.

## Araçlar ne işe yarar?

W3C'nin [değerlendirme kaynakları sayfasına](https://www.w3.org/WAI/test-evaluate/) göre erişilebilirlik bir web sitesi ya da uygulama geliştirilirken veya yeniden tasarlanırken erken ve süreç boyunca değerlendirilmelidir; böylece sorunlar, çözmesi daha kolayken erkenden fark edilir. Araçlar bu işi hızlandırır. Araç seçimi rehberine göre araçlar tam otomatik kontroller yapabilir ve elle incelemeye yardım edebilir.

Rehber, araçların sonuçları sunma biçimini üç gruba ayırır:

| Sunum biçimi | Ne yapar | Ne zaman işe yarar |
|---|---|---|
| Rapor üretme | Otomatik ve elle kontrol edilen ölçütlerin sonuçlarını bir raporda toplar; bazen bir erişilebilirlik puanı içerir | Uygunluğu belgelemek |
| Sayfa içinde gösterme | Sonuçları geçici simgeler ve işaretlerle sayfanın üzerinde gösterir | Sorunu bağlamında görmek, önem sırasını anlamak |
| Sayfanın sunumunu değiştirme | Sayfayı yalnız metin ya da renksiz gösterir | Otomatik testin sınırlarını telafi etmek, tasarım sorunlarını görmek |

Karşıtlık ölçümü araçların en net yardım ettiği işlerden biridir. W3C'nin [renk karşıtlığı kolay kontrolüne](https://www.w3.org/WAI/test-evaluate/easy-checks/color-contrast/) göre karşıtlık iki rengin birbirine göre bağıl parlaklığıdır ve bunu ölçen araçlar hesabı yapıp renklerin gerekli oranı karşılayıp karşılamadığını söyler. Karşıtlığın nasıl ölçüldüğünü [ayrı bir yazıda](/blog/renk-kontrasti-nasil-olculur) anlattık.

## Araçlar neyi kaçırır?

W3C rehberleri burada üç uyarı yapar.

Birincisi, bazı kontroller otomatikleştirilemez. Araç seçimi rehberine göre bazı erişilebilirlik kontrolleri otomatik yapılamaz ve elle müdahale gerektirir; bazı araçlar otomatikleştirilemeyen kontrollerde kullanıcıyı yönlendirir.

İkincisi, araçlar yanlış sonuç verebilir. Rehbere göre değerlendirme araçları bazen yanlış ya da yanıltıcı sonuçlar üretebilir ve araçların söylediklerine, web sitesi kullanıcılarının gerçek deneyimini ele almaktan fazla güvenilmemelidir.

Üçüncüsü, araç tek başına uygunluğa karar veremez. Değerlendirme kaynakları sayfasına göre hiçbir araç tek başına bir sitenin erişilebilirlik standartlarını karşılayıp karşılamadığını belirleyemez; bunun için bilgili bir insanın değerlendirmesi gerekir.

Görsel alt metni bu sınırı iyi gösteren bir örnektir. W3C'nin görseller öğreticisine göre metin alternatifi, görselin kullanımına, bağlamına ve içeriğine göre yazar tarafından belirlenmelidir. Bir araç alt özniteliğinin hiç olmadığını yakalayabilir, ama yazılan metnin o bağlamda doğru olup olmadığına karar vermek bağlamı bilmeyi gerektirir. Bu çıkarım bizimdir; alt metnin nasıl yazılacağını [alt metin yazımızda](/blog/gorsel-alt-metni-nasil-yazilir) ele aldık. Kolay Kontroller listesinde yer alan görünür klavye odağı gibi konuları elle nasıl deneyeceğinizi [klavye yazımızda](/blog/klavye-ile-gezinme-ve-odak) anlattık.

## Üç yaygın araç: axe, WAVE ve Lighthouse

Bu yazıda kullanılan W3C kaynakları belirli bir aracı önermez. Aşağıdaki üç araç, kendi resmî belgelerinde yazılanlara göre özetlenmiştir; bu seçim bir öneri değil, yalnızca örnektir.

| Araç | Ne yapar | Belgede yazan sınır |
|---|---|---|
| axe-core (Deque) | Açık kaynaklı test motoru; WCAG 2.0, 2.1 ve 2.2'nin A, AA ve AAA düzeyleri için kurallar içerir, birim ve entegrasyon testlerine eklenebilir | Belgeye göre WCAG sorunlarının ortalama yüzde 57'sini otomatik bulur; emin olamadığı öğeleri "incomplete" olarak döndürür ve bunlar elle incelenmelidir |
| WAVE (WebAIM) | Sayfanın üzerine simgeler ve göstergeler ekler; web sitesinden, Chrome, Firefox ve Edge eklentilerinden kullanılabilir | Belgeye göre hata bulunmaması sayfanın erişilebilir ya da uyumlu olduğu anlamına gelmez; WAVE bir sayfanın testi "geçtiğini" söylemez |
| Lighthouse (Chrome) | Erişilebilirlik puanını tüm erişilebilirlik denetimlerinin ağırlıklı ortalaması olarak hesaplar; ağırlıklar axe'in kullanıcı etkisi değerlendirmelerine dayanır | Belgeye göre her denetim ya geçer ya kalır, kısmen geçmek puan getirmez; elle yapılan denetimler puana katılmaz |

İki ayrıntı, yukarıdaki genel uyarıları somutlaştırır. [axe-core'un belgesi](https://github.com/dequelabs/axe-core) aracın yanlış pozitif vermediğini (hatalar hariç) iddia eder, ama bu, otomatik olarak bulunamayan sorunların da yakalandığı anlamına gelmez. [WAVE'in yardım sayfası](https://wave.webaim.org/help) ise aracın bir alt metnin eşdeğer ve uygun olup olmadığını söyleyemediğini, bu yüzden metni değerlendirilsin diye gösterdiğini yazar. Aynı sayfaya göre tarayıcı eklentileri parola korumalı ve betikle oluşturulan içeriği de değerlendirebilir, çünkü değerlendirme tarayıcının içinde yapılır.

[Lighthouse belgesi](https://developer.chrome.com/docs/lighthouse/accessibility/scoring) puanın nasıl hesaplandığını açıklar: örneğin bir sayfadaki bazı düğmelerin erişilebilir adı varken diğerlerinin yoksa sayfa, ilgili denetimden sıfır alır. Bu yüzden yüksek bir Lighthouse puanı, puana katılmayan elle yapılan denetimlerin de yapıldığı anlamına gelmez; bu bizim çıkarımımızdır.

## Araç seçerken nelere bakılır?

Araç seçimi rehberi, W3C'nin araç listesinde filtre olarak da kullanılan özellikleri sayar. Bir işletme için öne çıkanlar şunlardır:

- Test türü: Otomatik test mi yapacaksınız, yoksa araç elle teste ya da kullanıcı deneyimi simülasyonuna mı yardım edecek?
- Ürün türü: Bazı araçlar web sitelerinde, bazıları belgelerde, masaüstü ya da mobil uygulamalarda uzmanlaşır.
- Çalışma biçimi: Araçlar yazım araçları ve tarayıcılar için eklenti, komut satırı aracı, masaüstü ya da mobil uygulama veya çevrim içi hizmet olabilir.
- Kapsam: Bazı araçlar tek sayfayı, bazıları birbiriyle ilişkili sayfa gruplarını kontrol eder; bazıları parola korumalı içeriğe de erişebilir.
- Standart: Rehbere göre WCAG uluslararası olarak web erişilebilirliğinin standardı kabul edilir ve araçların çoğu tarafından desteklenir.
- Teknoloji: Araçların çoğu HTML içeriğini kontrol eder; bazıları EPUB, WAI-ARIA, CSS, SVG ve PDF gibi teknolojileri de denetler.
- Lisans: Açık kaynak, ticari ya da kurumsal lisanslı araçlar vardır; bazıları ücretli, bazıları ücretsizdir.
- Aracın kendi erişilebilirliği: Rehbere göre engelli kişilerin de kullanabilmesi için araçların erişilebilir olması önemlidir; bazı üreticiler bunu bir erişilebilirlik beyanıyla açıklar.

İki araç aynı sayfa için farklı sonuç verebilir; bu yüzden aracın kuralları nasıl uyguladığı da önemlidir. Araç seçimi rehberine göre üreticiler araçlarının Erişilebilirlik Uygunluk Testi (ACT) kurallarını destekleyip desteklemediğini ve nasıl desteklediğini açıklayabilir; kuralların uygulanmasına dair bir rapor varsa W3C'nin araç listesindeki ayrıntılar bölümü o rapora bağlantı verir. Değerlendirme kaynakları sayfasına göre ACT kuralları WCAG ve WAI-ARIA gibi standartlara uygunluğun nasıl test edileceğini tanımlar; esas olarak test aracı ve metodoloji geliştiricileri tarafından kullanılır, ancak denetçiler de sınır durumları tutarlı biçimde değerlendirmek için bazı kuralları yararlı bulabilir.

Rehber ekip yapısını da hesaba katmayı önerir. Web tasarımcıları tasarımlarının erişilebilirliğini analiz eden, geliştiriciler kodlarını değerlendiren araçları tercih eder; bir kuruluş tüm siteyi izlemek için tam otomatik bir araca, başka biri ise yalnız ara sıra yapılan nokta kontrollerine ihtiyaç duyabilir. Geliştirme ekipleri araçları birleştirerek projenin tüm aşamalarında farklı ekip üyelerinin ihtiyaçlarını karşılayabilir. Rehber ayrıca aracın ekibin becerisine uygun seçilmesini önerir, çünkü bazı araçlar daha fazla erişilebilirlik ya da kod bilgisi gerektirir.

## Araçtan sonra: uygunluk değerlendirmesi

Bir sitenin WCAG'e ne ölçüde uyduğunu belgelemek için W3C bir yöntem sunar: WCAG Değerlendirme Metodolojisi (WCAG-EM). W3C'nin [WCAG-EM tanıtım sayfasına](https://www.w3.org/WAI/test-evaluate/conformance/wcag-em/) göre uygunluk değerlendirmesi genellikle bir ürünü yayımlamadan önceki son kontrolde, siteyi düzenli izlemek için ve erişilebilirlik çalışmasına başlarken giderilecek sorunların listesini çıkarmak için yapılır. Metodolojinin adımları kapsamı belirlemek, siteyi keşfetmek, temsili bir sayfa örneklemi seçmek, örneklemi değerlendirmek ve bulguları raporlamaktır.

Aynı sayfaya göre etkili bir uygunluk değerlendirmesi, engelli kişilerin web'i nasıl kullandığına dair uzmanlık gerektirir; değerlendirme araçları ise süreci daha verimli kılar. WCAG-EM değerlendirme sırasında engelli gerçek kullanıcıların sürece katılmasını da önerir. W3C'nin açık kaynaklı WCAG-EM Rapor Aracı denetimi sizin yerinize yapmaz; metodolojinin adımlarını izlemenize ve sonuçlardan bir rapor oluşturmanıza yardım eder. WCAG 2.2 ile eklenen ölçütleri [ayrı bir yazıda](/blog/wcag-2-2-yenilikleri) ele aldık.

## Sıkça Sorulan Sorular

### Otomatik bir araçtan geçen site erişilebilir sayılır mı?

Hayır. W3C'nin değerlendirme kaynaklarına göre hiçbir araç tek başına bir sitenin erişilebilirlik standartlarını karşılayıp karşılamadığını belirleyemez ve bilgili bir insanın değerlendirmesi gerekir.

### Erişilebilirlik bilgim yoksa nereden başlamalıyım?

W3C'nin değerlendirme sayfası, erişilebilirlik hakkında hiçbir şey bilmeseniz ve güçlü bir aracınız olmasa bile bazı yönleri kontrol edebileceğinizi yazar ve bunun için "Kolay Kontroller" (Easy Checks) adlı adım adım bir ilk inceleme rehberi sunar. Rehberin konuları arasında görsel alt metni, sayfa başlığı, başlıklar, renk karşıtlığı, görünür klavye odağı, yakınlaştırma ve form etiketleri vardır.

### W3C belirli bir aracı öneriyor mu?

Bu yazıda kullanılan W3C kaynakları tek bir aracı önermez. W3C, filtrelenebilir bir araç listesi yayımlar; değerlendirme sayfasına göre liste 100'den fazla araç hakkında bilgi içerir.

## Kaynaklar

Erişim tarihi: 8 Aralık 2026; axe, WAVE ve Lighthouse kaynakları 9 Aralık 2026.

- [W3C WAI, Selecting Web Accessibility Evaluation Tools](https://www.w3.org/WAI/test-evaluate/tools/selecting/)
- [W3C WAI, Evaluating Web Accessibility Overview](https://www.w3.org/WAI/test-evaluate/)
- [W3C WAI, WCAG-EM Overview](https://www.w3.org/WAI/test-evaluate/conformance/wcag-em/)
- [W3C WAI, Easy Checks: Color Contrast](https://www.w3.org/WAI/test-evaluate/easy-checks/color-contrast/) (sayfa taslak olarak işaretli)
- [W3C WAI, Images Tutorial](https://www.w3.org/WAI/tutorials/images/)
- [Deque, axe-core (GitHub)](https://github.com/dequelabs/axe-core)
- [WebAIM, WAVE Help](https://wave.webaim.org/help)
- [Chrome for Developers, Lighthouse accessibility score](https://developer.chrome.com/docs/lighthouse/accessibility/scoring)
