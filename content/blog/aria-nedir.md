---
title: "ARIA Nedir? Ne Zaman Kullanılır, Ne Zaman Zarar Verir?"
seoTitle: "ARIA Nedir? Doğru ve Yanlış Kullanım"
slug: "aria-nedir"
category: "web-tasarim"
description: "WAI-ARIA rolleri ve aria-* özellikleri ne işe yarar? W3C kaynaklarına göre ARIA kuralları, sık yapılan hatalar ve önce yerel HTML ilkesi, kod örnekleriyle."
keywords: ["aria nedir", "wai-aria", "aria-label nedir", "aria role kullanımı", "aria-hidden"]
publishedAt: "2026-12-09"
updatedAt: "2026-12-09"
author: "Arda Kaya"
relatedServices: ["web-tasarim", "web-yazilim"]
---

# ARIA Nedir? Ne Zaman Kullanılır, Ne Zaman Zarar Verir?

ARIA (WAI-ARIA, Accessible Rich Internet Applications), web içeriğine ve uygulamalarına ekran okuyucu gibi yardımcı teknolojilerin anlayabileceği roller, durumlar ve özellikler eklemenizi sağlayan W3C standartları ailesidir. [W3C'nin WAI-ARIA genel bakış sayfasına](https://www.w3.org/WAI/standards-guidelines/aria/) göre ARIA özellikle HTML ve JavaScript ile geliştirilen dinamik içerik ve gelişmiş arayüz bileşenlerinde yardımcı olur; ARIA olmadan bazı işlevler, özellikle ekran okuyucu kullananlar ve fare kullanamayanlar için erişilemez kalır.

ARIA güçlü bir araçtır, ama yanlış kullanıldığında erişilebilirliği iyileştirmek yerine bozar. W3C'nin [ARIA Yazım Uygulamaları Kılavuzu (APG)](https://www.w3.org/WAI/ARIA/apg/practices/read-me-first/) bunu tek cümleyle özetler: kötü ARIA'dan hiç ARIA olmaması iyidir. Bu yazı ARIA'nın ne yaptığını, hangi kurallara uyulması gerektiğini ve sık yapılan hataları kod örnekleriyle anlatıyor. Kaynaklar 9 Aralık 2026'da okundu.

## ARIA ne sağlar?

W3C genel bakış sayfasına göre ARIA yazarlara şu anlamları ekleme imkânı verir:

- Bileşenin türünü anlatan roller, örneğin menü, ağaç öğesi, kaydırıcı ve ilerleme çubuğu.
- Sayfanın yapısını anlatan roller, örneğin başlıklar ve bölgeler.
- Bileşenin durumunu anlatan özellikler, örneğin onay kutusu için "işaretli", form denetimleri için "salt okunur".
- Güncellenmesi muhtemel canlı bölgeleri (live region) tanımlayan özellikler.

Sürüm durumu da önemlidir. Aynı sayfaya göre WAI-ARIA 1.2, 6 Haziran 2023'te W3C Önerisi (Recommendation) olarak yayımlandı. WAI-ARIA 1.3 ise taslak halinde geliştiriliyor; önerilen değişiklikler arasında `suggestion`, `comment` ve `mark` rolleri ile `aria-description` özelliği var. Taslaktaki özellikleri canlı sitede kullanmadan önce tarayıcı ve ekran okuyucu desteğini test etmek gerekir.

APG, ARIA'nın etkisini bir benzetmeyle anlatır: ARIA rolleri, durumları ve özellikleri işlevsel olarak yardımcı teknolojiler için bir CSS gibidir. Ekran okuyucu kullananlar için görsel olmayan deneyimi ARIA belirler.

## İlk kural: önce yerel HTML

W3C'nin "Using ARIA" notu ARIA kullanımının kurallarını sıralar. Bu belge Şubat 2026'da "sürdürülmeyen taslak" (Discontinued Draft) olarak yayımlandı; belgenin kendi notuna göre ARIA kuralları tarihsel amaçla ve kolay başvuru için korunuyor, güncel rehberlik için APG gösteriliyor. Aşağıda bu kuralları, güncel W3C Önerisi olan [ARIA in HTML](https://www.w3.org/TR/html-aria/) belgesindeki gerekliliklerle birlikte okuyoruz; iki belgenin aynı yöne baktığı değerlendirmesi bizimdir.

Birinci kural şudur: ihtiyacınız olan anlam ve davranış yerleşik olarak gelen bir HTML öğesi ya da özelliği kullanabiliyorsanız, bir öğeyi başka bir amaçla kullanıp ona ARIA rolü eklemek yerine o yerel öğeyi kullanın.

```html
<!-- Kaçının: -->
<div role="button" onclick="siparisVer()">Sipariş ver</div>

<!-- Tercih edin: -->
<button type="button" onclick="siparisVer()">Sipariş ver</button>
```

APG'nin "rol bir sözdür" ilkesi bu örneği açıklar. `<div role="button">` yazan kişi, bir düğmeden beklenen klavye etkileşimlerini JavaScript ile de eklediğine söz vermiş olur. HTML form öğelerinin aksine ARIA rolleri tarayıcıya klavye davranışı ya da stil eklemez. APG'ye göre bir rolü sözünü yerine getirmeden kullanmak, "Sipariş ver" yazan ama siparişi iptal edip sepeti boşaltan bir düğme yapmaya benzer.

Using ARIA notu yerel öğenin kullanılamayabileceği iki durumu da sayar: özellik HTML'de var ama uygulanmamış ya da erişilebilirlik desteği yoksa, ve görsel tasarım kısıtları öğenin istenen biçimde stillendirilmesine izin vermiyorsa.

## İkinci kural: yerel anlamı değiştirmeyin

Using ARIA notunun ikinci kuralı, gerçekten zorunda değilseniz yerel anlamı değiştirmemektir. Notun örneğinde geliştirici sekme olarak çalışan bir başlık yapmak ister:

```html
<!-- Kaçının: -->
<h2 role="tab">Başlık sekmesi</h2>

<!-- Tercih edin: -->
<div role="tab"><h2>Başlık sekmesi</h2></div>
```

APG bu tür hataları "pelerin" benzetmesiyle anlatır: ARIA'nın bir kısmı pelerin gibidir, öğenin asıl anlamını ya da içeriğini örter. APG'nin örneklerinden biri, bir bağlantıya `role="menuitem"` eklemektir; yardımcı teknoloji kullanıcısı öğeyi artık bağlantı değil menü öğesi olarak algılar. Bir başka örnek `aria-label`'dır: bağlantıya eklenen `aria-label`, yardımcı teknoloji kullanıcısının bağlantının görünen metnini değil yalnızca etiketin içeriğini algılamasına yol açar.

ARIA in HTML belgesi bir adım daha atar: ARIA rolünü ve `aria-*` özelliklerini, öğenin zaten sahip olduğu örtük anlamla aynı değere ayarlamak "önerilmez", çünkü bu gereksizdir ve istenmeyen sonuçlara yol açabilir. Örneğin `<button role="button">` yazmanın bir faydası yoktur.

Aynı belgeye göre bir durum hem yerel HTML özelliğiyle hem de ARIA karşılığıyla verilirse yerel özellik önceliklidir:

```html
<!-- Yapmayın: tarayıcı aria-checked değerini yok sayar -->
<input type="checkbox" checked aria-checked="false">
```

## Üçüncü kural: klavyeyle çalışmalı

Using ARIA notuna göre etkileşimli tüm ARIA denetimleri klavyeyle kullanılabilmelidir. Bir kullanıcının tıklayabildiği, sürükleyebildiği ya da kaydırabildiği bir bileşen varsa, aynı kullanıcının bileşene klavyeyle ulaşabilmesi ve eşdeğer işlemi klavyeyle yapabilmesi gerekir. Notun örneğine göre `role=button` kullanıldığında öğe odak alabilmeli ve kullanıcı eylemi hem Enter (Windows) ya da Return (Mac) hem de Boşluk tuşuyla tetikleyebilmelidir. Klavye ile gezinme ve odak konusunu [ayrı bir yazıda](/blog/klavye-ile-gezinme-ve-odak) ele aldık.

## Dördüncü kural: odaklanabilir öğeyi gizlemeyin

Odaklanabilir bir öğede `role="presentation"` ya da `aria-hidden="true"` kullanmayın. Using ARIA notuna göre bu, bazı kullanıcıların "hiçbir şeye" odaklanmasına yol açar.

```html
<!-- Yapmayın: -->
<button aria-hidden="true">Gönder</button>

<!-- Bu da aynı sorunu yaratır: -->
<div aria-hidden="true">
  <button>Gönder</button>
</div>
```

Not, ikinci örneği özellikle belirtir: görünür bir etkileşimli öğenin üst öğesine `aria-hidden` eklemek, o öğeyi de gizler. Öte yandan bir öğe `display:none` ya da `visibility:hidden` ile gizlenmişse odak alamaz ve erişilebilirlik ağacından da çıkarılır; bu durumda ayrıca `aria-hidden="true"` eklemek gereksizdir.

## ARIA ne zaman gerçekten gerekli?

ARIA in HTML belgesi, ARIA'nın yerel HTML'in yapamadığı şeyleri tamamladığı durumları da gösterir. Belgenin örneğine göre `button` öğesinin "basılı" durumunu bildiren yerel bir HTML özelliği yoktur. Açma kapama düğmelerinde `aria-pressed` bu boşluğu doldurur ve görsel duruma uyan bir sesli arayüz sağlar:

```html
<button type="button" aria-pressed="false">Sessiz</button>
```

APG de bu kullanımı ARIA'nın gücü olarak tanımlar: ARIA'nın bir kısmı pelerin gibi örterken bir kısmı da asıl içeriğe gerekli desteği ekler. Sekmeler, açılır menüler, ağaç görünümleri ve akordeonlar gibi HTML'de yerel karşılığı tam olmayan bileşenler için APG her rolün beklenen davranışını ve klavye etkileşimini tarif eden tasarım kalıpları sunar.

## Test etmeden canlıya almayın

APG'ye göre kılavuzdaki kodu canlıya almadan önce yardımcı teknolojilerle birlikte çalışabilirliği test etmek gereklidir. Kılavuz, tarayıcılar ve yardımcı teknolojilerdeki ARIA 1.2 destek eksiklerini aşmaya yönelik teknikleri bilerek içermez; bu yüzden hedef kitle için önemli olan her tarayıcı ve yardımcı teknoloji birleşimiyle kapsamlı test önerir. APG ayrıca örneklerin hangilerinin mobil tarayıcılar ve dokunmatik arayüzlerle uyumlu olduğunu henüz belirtmediğini ve bazı ARIA özelliklerinin hiçbir mobil tarayıcıda desteklenmediğini yazar.

Otomatik araçlar bu testin bir parçasını yapabilir. Hangi araçların neyi yakaladığını [erişilebilirlik denetim araçları yazımızda](/blog/erisilebilirlik-denetim-araclari) anlattık. ARIA hatalarının çoğu, bir öğenin gerçekte ne olduğuyla ekran okuyucunun ne söylediği arasındaki farktan doğar; bu farkı yakalamanın en doğrudan yolu sayfayı bir ekran okuyucuyla gezmektir. Bu son cümle APG'nin test önerisinden çıkardığımız bir yorumdur.

## Sıkça Sorulan Sorular

### Her görsel ve düğmeye aria-label eklemeli miyim?

Hayır. Görünür metni olan bir düğme ya da bağlantı adını zaten bu metinden alır. APG'nin örneğine göre bağlantıya eklenen `aria-label`, yardımcı teknoloji kullanıcısının görünen metni değil yalnızca etiketi algılamasına yol açar. Görseller için doğru araç `alt` özelliğidir; [alt metin yazımızda](/blog/gorsel-alt-metni-nasil-yazilir) ayrıntısını bulabilirsiniz.

### Görünmeyen bir düğmeyi aria-hidden ile gizleyebilir miyim?

Using ARIA notuna göre etkileşimli bir öğe görülemiyor ve onunla etkileşim kurulamıyorsa, odaklanabilir olmadığı sürece `aria-hidden` uygulanabilir. Notun örneğinde saydamlığı sıfır olan bir düğmeye `tabindex="-1"` ve `aria-hidden="true"` birlikte verilir. Erişilebilirlik ölçütlerinin genel çerçevesini [WCAG nedir yazımızda](/blog/wcag-nedir) anlattık.

### Hazır bir arayüz kütüphanesi kullanıyorum, ARIA'yı düşünmem gerekir mi?

Kütüphane ARIA'yı sizin yerinize ekliyor olabilir, ama APG'nin test önerisi yine geçerlidir: bileşenin hedef kitlenizin kullandığı tarayıcı ve yardımcı teknoloji birleşimleriyle doğru çalıştığını kontrol etmek gerekir.

## Kaynaklar

Erişim tarihi: 9 Aralık 2026.

- [W3C WAI, WAI-ARIA Overview](https://www.w3.org/WAI/standards-guidelines/aria/)
- [W3C WAI, ARIA Authoring Practices Guide, Read Me First](https://www.w3.org/WAI/ARIA/apg/practices/read-me-first/)
- [W3C, Using ARIA (Discontinued Draft, 24 Şubat 2026)](https://www.w3.org/TR/using-aria/)
- [W3C, ARIA in HTML (W3C Önerisi)](https://www.w3.org/TR/html-aria/)
