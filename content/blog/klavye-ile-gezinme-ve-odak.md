---
title: "Klavye ile Gezinme ve Odak Göstergesi Nasıl Test Edilir?"
seoTitle: "Klavye ile Gezinme ve Odak Göstergesi Testi"
slug: "klavye-ile-gezinme-ve-odak"
category: "web-tasarim"
description: "Sitenizi yalnızca klavyeyle kullanabiliyor musunuz? WCAG 2.1.1 ve 2.4.7 ölçütlerine, tabindex kurallarına ve MDN bileşen rehberine dayanan üç gruplu test."
keywords: ["klavye ile web sitesi gezinme", "klavye erişilebilirliği testi", "odak göstergesi nedir", "tabindex nasıl kullanılır", "wcag 2.4.7 focus visible"]
publishedAt: "2026-12-07"
updatedAt: "2026-12-07"
author: "Arda Kaya"
relatedServices: ["web-tasarim"]
---

# Klavye ile Gezinme ve Odak Göstergesi Nasıl Test Edilir?

Fareyi bir kenara bırakın ve sayfada Tab tuşuyla ilerleyin. Her adımda odağın hangi öğede olduğunu görebiliyor ve sayfadaki her işlevi klavyeyle çalıştırabiliyorsanız, WCAG'ın bu konudaki iki ölçütünün, 2.1.1 (Keyboard) ve 2.4.7 (Focus Visible), aradığı şeyi sınamış olursunuz.

Ölçüt sayfalarının ikisi de W3C'nin "Understanding" belgeleridir ve sayfalarda "Date: Updated 04 October 2026" yazar. Bileşen rehberi MDN'e aittir ve "This page was last modified on Jun 2, 2025" notunu taşır. Erişim tarihi 7 Aralık 2026'dır; sayfalar sonradan değişebilir.

## Klavye erişilebilirliği ne demektir ve kime yarar?

Klavye erişilebilirliği, sayfadaki her işlevin klavye ya da klavye arayüzüyle çalıştırılabilmesidir. W3C'nin [2.1.1 Klavye anlama belgesi](https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html) hedefi şöyle özetler: "Everything can be done with a keyboard except freehand movements." Ölçüt, fare ile yapılan her işlemin bir klavye karşılığı olmasını ister ve bunu klavye arayüzüne güvenen kişilerle gerekçelendirir: körler, bazı hareket engelli kişiler ve imleci takip etmekte zorlanan az gören kullanıcılar.

"Klavye arayüzü" yalnızca fiziksel klavye değildir. Belge, klavye emülatörleri arasında konuşma girişi yazılımlarını, ağız ile yönlendirilen cihazları, ekran klavyelerini ve tarama yazılımlarını sayar.

Belgeye göre fare girdisi ya da başka girdi yöntemleri sağlamak yasaklanmaz; klavye çalışmasına ek olarak sunulabilir.

### Neden tek tek tuş vuruşlarının zamanlaması önemli?

Ölçüt, tek tek tuş vuruşları için özel zamanlama gerektirmeden çalışmayı şart koşar. Belge bunun örnekleri olarak kısa sürede birden çok tuşa basmayı ya da bir tuşu uzun süre basılı tutmayı gösterir. Tek istisna, işlevin kendisinin kullanıcının hareket yoluna bağlı girdi gerektirmesidir. Belgeye göre serbest el çizimi ya da suluboya bu tür girdidir; düz çizgi çizmek, pencere boyutlandırmak ya da yolu önemli olmayan bir sürüklemeyle nesneyi bir yere götürmek ise yola bağlı girdi sayılmaz. İstisna girdi tekniğiyle değil, altta yatan işlevle ilgilidir: el yazısıyla metin girmek yola bağlı bir teknik kullanır, ama altta yatan işlev olan metin girişi yola bağlı değildir.

## Hangi öğeler odak alır ve sıra nasıl belirlenir?

Tab tuşuyla gezinirken varsayılan olarak yalnızca bağlantılar ve form kontrolleri gibi etkileşimli öğeler odak alır; odak sırası da kaynak sırasıdır. Bunu MDN'in [klavye ile gezilebilen JavaScript bileşenleri rehberi](https://developer.mozilla.org/en-US/docs/Web/Accessibility/Guides/Keyboard-navigable_JavaScript_widgets) yazar. Rehber, a, input ve select gibi yerel etkileşimli HTML öğelerinin zaten klavyeyle erişilebilir olduğunu ve bunlardan birini kullanmanın bileşenleri klavyeyle çalıştırmanın en hızlı yolu olduğunu belirtir.

Sorun, JavaScript bileşenlerinde başlar. MDN'e göre web uygulamaları menü, ağaç görünümü, zengin metin alanı ve sekme paneli gibi masaüstü bileşenlerini taklit etmek için sık sık JavaScript kullanır; bu bileşenler genellikle div ve span öğelerinden oluşur ve masaüstü karşılıklarının sunduğu klavye işlevselliğini doğal olarak sunmaz. Çözümün anahtarı `tabindex` global niteliğidir:

| tabindex değeri | MDN'e göre sonucu | Not |
|---|---|---|
| `0` | Öğe klavye ve betikle odaklanabilir olur | HTML'de bulunmayan etkileşimli öğeleri kullanan bileşenlerde özellikle yararlıdır |
| `-1` | Öğe betikle (ve fareyle) odaklanabilir, ama Tab ile gezilmez | Yazar öğeyi ok ya da başka tuşlara yanıt olarak `focus()` ile odaklamalıdır |
| Pozitif sayı | Odak sırasını yeniden tanımlar | MDN pozitif değerlerden kaçınılmasını uyarır; yalnızca olağanüstü durumlarda gündeme gelir |

MDN'in uyarısı açık olduğu için listede pozitif `tabindex` kullanımı bir bulgu olarak aranır.

## Klavye testinde hangi kontroller yapılır?

Testi, tarayıcıda sayfayı açıp fareye dokunmadan Tab ile baştan sona gezerek yapın. Aşağıdaki üç grup, gezerken sırayla bakacağınız şeyleri toplar. Genel yayın öncesi listesindeki klavye ve odak maddeleri [erişilebilir web sitesi kontrol listesinde](/blog/erisilebilir-web-sitesi-kontrol-listesi) zaten var; burada her birinin altına inip nasıl sınanacağını yazıyoruz.

### Grup 1: Her işlev klavyeyle çalışıyor mu?

1. Fareyle yaptığınız her işlemi (menü açmak, sekme değiştirmek, form göndermek, pencere kapatmak) klavyeyle tekrarlayın. Geçti: her işlemin bir klavye karşılığı var. Kaldı: yalnızca fareyle çalışan bir işlem var.
2. Özel bir düğmeye odaklanıp Enter'a basın. W3C belgesine göre odaktaki düğmeler genellikle hem Enter hem Boşluk tuşuyla etkinleştirilir, ancak özel bir düğme yalnızca Enter'a (ya da tamamen özel bir tuşa ya da tuş birleşimine) tepki verse bile ölçütün gereğini karşılar. Geçti: düğme en az bir klavye tuşuyla çalışıyor.
3. Sürükle-bırakla çalışan bir alan varsa nesneyi taşımanın başka bir yolu var mı bakın. Belgenin örneğinde sürükle-bırak kullanan uygulama, nesneleri taşımak için "kes" ve "yapıştır" ya da form kontrollerini de destekler.
4. Kaydırılabilir bir alan ya da gömülü çerçeve (iframe) varsa Tab ile içine girin. W3C bu ölçüt için onaylı iki test kuralı listeler: iç çerçevedeki etkileşimli öğeler sekme sırasının dışında bırakılmamalı ve kaydırılabilir içeriğe sıralı odak gezintisiyle ulaşılabilmelidir. Sayfa bu kuralların WCAG uygunluğu için zorunlu olmadığını, ama tanımlı ve onaylı test yöntemleri olduğunu söyler.
5. Bir işlevin yalnızca MouseKeys gibi bir fare eşdeğeriyle çalıştığı yerleri bulgu sayın. Belgeye göre MouseKeys kullanımı bu ölçütü karşılamaz, çünkü uygulamaya göre klavye eşdeğeri değil fare eşdeğeridir.

### Grup 2: Odak göstergesi görünüyor mu?

2.4.7 ölçütünün amacı, kullanıcının hangi öğenin klavye odağına sahip olduğunu bilmesidir. Belgenin dediği gibi, "Without a focus indicator, sighted keyboard users cannot operate the page." Ölçüt metni, klavyeyle işletilebilen her kullanıcı arayüzünde odak göstergesinin görünür olduğu bir çalışma modu bulunmasını ister. W3C'nin bu ölçüt için listelediği tek test kuralının başlığı kontrolün özünü verir: sıralı odak sırasındaki öğenin görünür odağı vardır.

1. Tab ile sayfadaki her etkileşimli öğeye gelin ve her birinde odağın görünür olup olmadığına bakın. Geçti: her durakta görebiliyorsunuz. Kaldı: odak bir öğeye geldiğinde ekranda hiçbir şey değişmiyor.
2. Göstergenin kalıcı olup olmadığını kontrol edin. Belgeye göre gösterge süreyle sınırlı olmamalıdır; klavye odağı gösterildiğinde görünür kalmalıdır.
3. Stil sayfanızda odak çerçevesini kaldıran bir kural arayın. MDN, odaklanan öğelerde odak halkası bulunmasını ister ("Ensure that focused elements have a focus ring.") ve CSS `outline` özelliğinin koşulsuz olarak `none` yapılmamasını söyler; gereksiz halkaların görünmesini önlemek istiyorsanız `:focus-visible` sözde sınıfını kullanın.
4. Göstergenin biçimine dikkat edin. 2.4.7 biçimi belirtmez. W3C'ye göre gösterge genellikle kenarlık ya da çerçeve gibi metin dışı içerikle sağlandığı için 1.4.11 Metin Dışı Kontrast ölçütüne de tabidir; 3:1 ölçümünün genel yöntemi [renk kontrastı yazısında](/blog/renk-kontrasti-nasil-olculur) anlatılıyor (o yazı odak göstergesine özgü kontrastı kapsamıyor).
5. Metin alanlarına bakın. Belgenin örneklerine göre metin alanı odak aldığında alanda dikey çubuk görünür ya da tüm metin vurgulanır; arayüz kontrolü odak aldığında çevresinde görünür bir kenarlık belirir.

Tarayıcının kendi göstergesini ne zaman gösterdiği ayrı bir konudur: W3C'ye göre "çalışma modu" ifadesi, odak göstergesini her zaman göstermeyen ya da yalnızca klavye kullanıldığında gösteren kullanıcı aracılarını da kapsar ve yazarlar odağın görünür olduğu en az bir çalışma modu sağlamaktan sorumludur.

### Grup 3: Özel bileşenler klavyeyle doğru davranıyor mu?

Bu grup, sitenizde menü, sekme, ağaç görünümü gibi JavaScript bileşenleri (MDN'e göre genellikle div ve span'dan kurulurlar) varsa geçerlidir.

1. Bileşeni önce yerel HTML öğesiyle değiştirmenin mümkün olup olmadığına bakın. Mümkünse çözüm budur.
2. Değilse bileşenin Tab ile odağa girip girmediğini kontrol edin. MDN'e göre bir div ya da span'a 0 değerli tabindex eklemek onu klavyeyle erişilebilir yapar.
3. Gruplanmış bileşenlerde (menü, sekme listesi, tablo ızgarası, ağaç) Tab'ın bileşene bir kez girdiğini ve içindeki seçenekler arasında ok tuşlarıyla gezildiğini doğrulayın. MDN'in kuralı: üst öğe sekme sırasında olmalı (`tabindex="0"`), her alt seçenek sekme sırasından çıkarılmalıdır (`tabindex="-1"`). Rehberin menü örneği:

```
<ul id="mb1" tabindex="0">
  <li id="mb1_menu1" tabindex="-1">
    Font
    <ul id="fontMenu" title="Font" tabindex="-1">
      <li id="sans-serif" tabindex="-1">Sans-serif</li>
      <li id="serif" tabindex="-1">Serif</li>
      <li id="monospace" tabindex="-1">Monospace</li>
      <li id="fantasy" tabindex="-1">Fantasy</li>
    </ul>
  </li>
  <li id="mb1_menu2" tabindex="-1">
    Style
    <ul id="styleMenu" title="Style" tabindex="-1">
      <li id="italic" tabindex="-1">Italics</li>
      <li id="bold" tabindex="-1">Bold</li>
      <li id="underline" tabindex="-1">Underlined</li>
    </ul>
  </li>
  <li id="mb1_menu3" tabindex="-1">
    Justification
    <ul id="justificationMenu" title="Justification" tabindex="-1">
      <li id="left" tabindex="-1">Left</li>
      <li id="center" tabindex="-1">Centered</li>
      <li id="right" tabindex="-1">Right</li>
      <li id="justify" tabindex="-1">Justify</li>
    </ul>
  </li>
</ul>
```

4. Ok tuşlarına yanıtı deneyin. MDN, odak kapsayıcı ul öğesine geldiğinde JavaScript geliştiricisinin odağı programla yönetmesi ve ok tuşlarına yanıt vermesi gerektiğini yazar. Bir yöntem, odağı tuş olaylarına yanıt olarak programla taşımak ve tabindex'i odaktaki öğeyi yansıtacak biçimde güncellemektir. Bir diğeri kapsayıcıya tek bir olay işleyicisi bağlayıp "sanal" odağı izlemek için `aria-activedescendant` kullanmaktır; bu özellik, sanal odağa o anda sahip olan alt öğenin kimliğini belirtir. Grup içindeki devre dışı öğeler (menüdeki devre dışı bir seçenek gibi) ok tuşlarıyla gezilebilir kalmalıdır.
5. Bileşenden Tab ile çıkıp geri dönün. MDN'e göre kullanıcı bileşenden ayrılıp geri döndüğünde odak, odaklanmış olan belirli öğeye (ağaç öğesi ya da ızgara hücresi gibi) dönmelidir. Odaktaki öğenin tabindex'ini "0" yapmak bunu sağlar.
6. Fareyle çalışan her işleyicinin klavye karşılığı olduğuna bakın. MDN, fare olaylarına bağlı işleyicilerin klavye olaylarına da bağlanmasını ve kullanıcı deneyiminin girdi aygıtından bağımsız tutarlı olması için klavye ve fare işleyicilerinin uygun yerlerde kodu paylaşmasını önerir:

```
span.onkeydown = handleKeyDown;
```

Sayfa, tuş olaylarının davranışı konusunda bir uyarı da içerir: onkeydown'ın tekrarlanıp tekrarlanmayacağı tarayıcıya ve işletim sistemine göre değişebilir. Kodda odak verirken de `element.focus()` kullanın; MDN odak vermek için focus olayı gönderilmemesini ("Use element.focus() instead.") ve DOM odak olaylarının yalnızca bilgilendirici olduğunu söyler. Tüm odak değişimlerinin tuş ve fare olaylarıyla geleceğini de varsaymayın: ekran okuyucular gibi yardımcı teknolojiler odağı herhangi bir odaklanabilir öğeye verebilir.

## Bu liste neyi kapsamaz?

Liste 2.1.1 ve 2.4.7 ölçütlerini ve MDN'in bileşen rehberini kapsar. WCAG'ın uygunluk düzeyleri ve bir sitenin uygunluk iddiası için gerekenler [uygunluk düzeyleri yazısında](/blog/wcag-uygunluk-duzeyleri), standardın genel yapısı [WCAG yazısında](/blog/wcag-nedir) anlatılıyor. Burada anlatılan testi geçmek, sitenin WCAG'a uygun olduğunu göstermez. Bileşenlerin ekran okuyuculara hangi rolle ve adla bildirildiği (ARIA) ve WAI-ARIA Authoring Practices'teki bileşen kalıpları bu listenin dışındadır; bu kaynaklara bakılmadı.

## Bulgu tablosu

Testten çıkan her bulgu için aşağıdaki gibi bir satır tutun; sayfa adresini ve öğeyi not etmek düzeltmeyi hızlandırır.

| Bulgu | Hangi ölçüt/kural | Önlem |
|---|---|---|
| Yalnızca fareyle çalışan işlem | 2.1.1 | Klavye karşılığı ekleyin ya da yerel öğeye geçin |
| Odak gelince hiçbir şey değişmiyor | 2.4.7 | Görünür gösterge ekleyin; `outline` koşulsuz kaldırılmamalı |
| Div/span düğme Tab'la gelmiyor | MDN (tabindex) | Yerel `button` öğesine geçin ya da `tabindex="0"` ve klavye işleyicisi ekleyin |
| Menü içindeki her seçenek Tab durağı | MDN (gruplama) | Üst öğe `0`, alt öğeler `-1`; ok tuşları için işleyici yazın |
| Pozitif `tabindex` kullanılmış | MDN (uyarı) | Kaldırıp kaynak sırasını düzeltin |
| Bileşenden dönünce odak başa atlıyor | MDN (odak dönüşü) | Odaktaki öğenin `tabindex`'ini `0` yapın |

## Sıkça Sorulan Sorular

### Gönder düğmesi klavyeyle odak almıyorsa form ölçütü başarısız mı olur?

Her zaman değil. W3C belgesinin örneğinde gönder düğmesi odak almıyor ve yalnızca işaretçiyle etkinleştirilebiliyor; yine de kullanıcılar arama kutusunda Enter'a basarak aramayı gönderebildiği için form bu ölçütü geçer. Belge genel olarak, fare ya da dokunmatik ekranla etkinleştirilebilen her görünür kontrolün klavyeyle odaklanabilir ve çalıştırılabilir olmasını şart koşmadığını söyler.

### Odak göstergesinden yalnızca klavye kullanıcıları mı yarar görür?

Hayır. W3C belgesine göre dikkat, kısa süreli bellek ya da yürütücü işlev sınırlılığı olan kişiler odağın nerede olduğunu keşfedebildikleri için yarar görür. Fare ya da işaretçi kullanıcıları da odağı klavyeyle vermemiş olsalar bile görünür bir göstergeden yararlanabilir; bu normatif olarak zorunlu değildir.

### 2.4.7 ile 2.4.13 arasındaki fark nedir?

W3C belgesine göre 2.4.7 odak göstergesinin biçimini belirtmez. AAA düzeyindeki 2.4.13 Odak Görünümü ise tutarlı ve görünür bir gösterge oluşturma konusunda rehberlik sağlar ve göstergenin boyutu ve şekli gibi konularla ilgilenir. Belge, WCAG 2.2'de yeni olarak klavye odak göstergelerinin farklı biçimler alabildiğini de söyler.

## Kaynaklar

Erişim tarihi: 7 Aralık 2026.

- [W3C WAI, WCAG 2.2 Understanding SC 2.1.1 Keyboard](https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html) ("Date: Updated 04 October 2026")
- [W3C WAI, WCAG 2.2 Understanding SC 2.4.7 Focus Visible](https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html) ("Date: Updated 04 October 2026")
- [MDN, Keyboard-navigable JavaScript widgets](https://developer.mozilla.org/en-US/docs/Web/Accessibility/Guides/Keyboard-navigable_JavaScript_widgets) ("This page was last modified on Jun 2, 2025")
