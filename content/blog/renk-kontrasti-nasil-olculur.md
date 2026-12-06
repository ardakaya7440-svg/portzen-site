---
title: "Renk Kontrastı Nasıl Ölçülür? WCAG 2.2 Oranları ve Kontrol Adımları"
seoTitle: "Renk Kontrastı Nasıl Ölçülür?"
slug: "renk-kontrasti-nasil-olculur"
category: "web-tasarim"
description: "Yazı rengi ile zemin arasındaki kontrast WCAG 2.2'ye göre nasıl ölçülür? 4,5:1 ve 3:1 eşikleri, büyük metin tanımı, istisnalar ve kontrol adımları."
keywords: ["renk kontrastı nasıl ölçülür", "renk kontrastı oranı", "wcag kontrast oranı", "4,5:1 kontrast", "metin kontrastı"]
publishedAt: "2026-12-01"
updatedAt: "2026-12-01"
author: "Arda Kaya"
relatedServices: ["web-tasarim"]
---

# Renk Kontrastı Nasıl Ölçülür? WCAG 2.2 Oranları ve Kontrol Adımları

Sayfanızdaki en soluk görünen metni bulun, rengini ve arkasındaki zeminin rengini stil sayfasından okuyun, ikisinin kontrast oranını hesaplayın. WCAG 2.2'nin 1.4.3 Contrast (Minimum) ölçütü (Seviye AA) normal metinde en az 4,5:1, büyük ölçekli metinde en az 3:1 oran ister. Düğme kenarlığı, ikon ve grafik gibi metin dışı öğeler ayrı bir ölçütün, 1.4.11 Non-text Contrast'ın konusudur.

Yayın öncesi bütün erişilebilirlik kontrollerini [erişilebilir web sitesi kontrol listesi](/blog/erisilebilir-web-sitesi-kontrol-listesi) yazısında topladık; kontrast, o listedeki maddelerden biridir ve ölçüm buradaki asıl konudur. Bilgiler W3C'nin WCAG 2.2 metnine, Anlama (Understanding) belgelerine ve Teknikler sayfalarına dayanır; 1 Aralık 2026 itibarıyla okunmuştur.

## Kontrast oranı nedir, hangi eşikler geçerli?

Kontrast oranı, iki rengin bağıl parlaklığının (relative luminance) oranıdır ve WCAG 2.2'ye göre 1:1 ile 21:1 arasında değişir. Formül (L1 + 0,05) / (L2 + 0,05) biçimindedir; L1 renklerden açık olanın, L2 koyu olanın bağıl parlaklığıdır. sRGB için bağıl parlaklık 0,2126 * R + 0,7152 * G + 0,0722 * B ile bulunur; R, G ve B bileşenleri 8 bitlik değerin 255'e bölünmesiyle başlayan bir doğrusallaştırmadan geçer. Bu bir hesaplama tanımıdır, ölçüm araçları onu uygular ve sizin elle hesaplamanız gerekmez.

Eşikler üç ölçütte toplanır:

| Ölçüt | Düzey | Neye uygulanır | Gereken oran |
|---|---|---|---|
| 1.4.3 Contrast (Minimum) | AA | Metin ve metin görselleri | En az 4,5:1; büyük ölçekli metinde en az 3:1 |
| 1.4.6 Contrast (Enhanced) | AAA | Metin ve metin görselleri | En az 7:1; büyük ölçekli metinde en az 4,5:1 |
| 1.4.11 Non-text Contrast | AA | Kullanıcı arayüzü bileşenleri ve anlam için gereken grafikler | Bitişik renk(ler)e karşı en az 3:1 |

AA hedefleyen bir sitede metin için geçerli olan ölçüt 1.4.3'tür.

## Hangi metin büyük ölçekli sayılır?

WCAG'ın tanımına göre büyük ölçekli metin en az 18 punto ya da kalın 14 puntodur; Çince, Japonca ve Korece fontlar için eşdeğer boyut geçerlidir. Anlama belgesi punto ile CSS pikseli arasındaki dönüşümü de verir: 1pt = 1,333px olduğundan 14 punto yaklaşık 18,5 piksele, 18 punto yaklaşık 24 piksele denk gelir.

Büyük metne daha düşük eşik tanınmasının gerekçesi okunabilirliktir. Daha büyük ve çizgileri daha kalın metin düşük kontrastta daha kolay okunur, bu yüzden gereksinim düşüktür ve başlıklarda renk seçiminde daha geniş bir alan bırakır. Belge bir koşul da ekler: çok ince ya da alışılmadık fontlar dışında "18 punto" ve "kalın" ölçüleri yeterli sayılır.

## Ölçüm adım adım nasıl yapılır?

1. Ölçülecek metinleri listeleyin: gövde metni, başlıklar, bağlantılar, düğme etiketleri, form etiketleri ve yer tutucu (placeholder) metinler. Fare üzerine gelince ya da klavye odağı alınca beliren metinler de listeye girer.
2. Her metin için ön plan ve arka plan renklerini ekran görüntüsünden değil, stil sayfasından ya da işaretlemeden alın. Anlama belgesi, yazı yumuşatma (anti-aliasing) gibi sunum ayrıntılarını yazarın denetleyemediğini söyler; bu yüzden değerlendirme, ekranda görünen metne değil kullanıcı aracısından ya da işaretleme ve stil sayfalarından alınan ön plan ve arka plan renklerine bakar.
3. İki rengin oranını yukarıdaki formülle hesaplayın ya da bu formülü uygulayan bir araca verin. Araç seçimi ayrı bir konudur; W3C'nin ölçütü ve hesabı yukarıdaki gibidir.
4. Sonucu eşikle karşılaştırın ve yuvarlamayın. W3C 3:1 ve 4,5:1 değerlerinin eşik olarak ele alınmasını, hesaplanan değerin yuvarlanmamasını ister: 4,499:1 oranı 4,5:1 eşiğini karşılamaz.
5. Zemin ya da harfler parlaklık bakımından değişiyorsa ya da zemin desenliyse, Teknik G18 harflerin çevresindeki zeminin seçilmesini ya da gölgelendirilmesini anlatır. Düz renkli zeminde ise her harfin zeminle 4,5:1 kontrasta sahip olması yeterlidir.

Anlama belgesi ayrıca ince ya da alışılmadık fontların kullanıcı aracılarında, stil sayfasındaki renkten çok daha soluk görünebildiğini yazar. Böyle bir font kullanıyorsanız ölçütü aşan bir renk çifti ya da daha kalın çizgili bir font seçmeniz önerilir; W3C bu öneriyi normatif saymaz.

## Hangi öğeler kontrol listesine girer?

Kontrol üç gruba ayrılır: metin, metin dışı öğeler ve ölçütten muaf olanlar.

### Metin ve metin görselleri

1.4.3 sayfadaki metne uygulanır; yer tutucu metni ve fare üzerine gelince ya da klavye odağı alınca gösterilen metni de kapsar. Bunlardan biri sitenizde kullanılıyorsa onun da oranını ölçün.

Metin görselleri, yani metnin piksellere dönüştürülüp resim olarak saklanmış hâli de aynı gereksinime tabidir. W3C bunun yanında, görseller ölçeklenmediği ve rengini ya da kontrastını değiştirmek zor olduğu için mümkün olan her yerde metin kullanmayı önerir.

Geçti ölçüsü: oran, normal metinde 4,5:1'e, büyük ölçekli metinde 3:1'e eşit ya da büyük.

### Metin dışı öğeler

1.4.11, kullanıcı arayüzü bileşenlerini ve durumlarını tanımlamak için gereken görsel bilgiyi (düğme ya da form alanı kenarlığı gibi) ve içeriği anlamak için gereken grafik parçalarını bitişik renge karşı 3:1 ile sınırlar. Etkin olmayan bileşenler ile görünümünü kullanıcı aracısının belirlediği ve yazarın değiştirmediği bileşenler kapsam dışıdır. Bu eşik de yuvarlanmaz; 2,999:1 oranı 3:1'i karşılamaz.

Metin için 1.4.3 yetmez: grafik, çizge ve diyagram gibi metin dışı bilgiler 1.4.11 kapsamındadır. 1.4.3 sayfası, metin karakterlerinin simge olarak kullanıldığı durumları da buraya yollar; kapat için büyük bir X ya da sağ ok için ">" karakteri metin dışı içerik sayılır. Çok süslü ya da bozulmuş yazı tipleri de grafik gibi davranır.

Geçti ölçüsü: bileşenin kenarlığı ya da simgesi, yanındaki renge karşı 3:1'e eşit ya da büyük.

### Muaf olanlar

1.4.3 şu durumlara gereksinim getirmez:

- Etkin olmayan bir kullanıcı arayüzü bileşeninin parçası olan metin.
- Salt süs olan, yani bilgi taşımayan metin.
- Kimseye görünmeyen metin.
- Önemli başka görsel içerik taşıyan bir resmin parçası olan metin, örneğin sokak tabelasının tesadüfen göründüğü bir fotoğraf (arızi metin).
- Bir logonun ya da marka adının parçası olan metin (logotip).

Anlama belgesi bir uyarı ekler: logo ya da logotip kullanıcı arayüzü bileşeni gibi işlev görüyorsa, örneğin bir bağlantıysa, yazarların yeterli kontrastlı bir varyant seçmesi teşvik edilir; bu teşvik normatif değildir.

## Bir bulgu çıkarsa ne yapılır?

Her bulgunun karşısında W3C kaynaklarında geçen yol var.

| Bulgu | Kaynaktaki karşılığı |
|---|---|
| Normal metin 4,5:1'in altında | Oran 4,5:1'e ulaşana dek renk çiftini değiştirmek (G18) |
| Başlık 4,5:1'in altında | Büyük ölçekli metin tanımına uyuyorsa Teknik G145 ile 3:1 yeterli; uymuyorsa 4,5:1 gerekir |
| İnce font soluk görünüyor | Daha kalın çizgili bir font ya da ölçütü aşan bir renk çifti (normatif olmayan öneri) |
| Desenli ya da değişken zemin | G18: harflerin çevresindeki zemini seçin ya da gölgelendirin |
| Resim içinde metin | W3C mümkün olduğunda metin kullanılmasını önerir |
| Düğme kenarlığı ya da ikon 3:1'in altında | 1.4.11 kapsamındadır; bitişik renge karşı 3:1 gerekir |
| Logo bağlantı olarak çalışıyor | Yeterli kontrastlı bir varyant seçilmesi teşvik edilir |

## Kontrast kontrolünün sınırı nerede?

Kontrast, erişilebilirliğin yalnızca bir yönüdür; bu kontrolü geçmek tek başına bir uygunluk sonucu vermez.

Renk paleti önerisi, "güvenli" renk çiftleri ve hesaplanmış örnek oranlar kaynak sayfalarda bulunmadığı için burada yer almaz. Koyu mod, odak göstergesi kontrastı ve algısal kontrast üzerine geliştirilen yeni hesap yöntemleri de kapsam dışıdır. Kontrastın arama sonuçlarındaki sıralamaya etkisine dair resmî bir belge bulunmadığından o konuda bir şey söylenmiyor.

Tema ya da eklenti güncellemelerinde renkler değişebilir. Bakım kapsamında bu tür kontrollerin yeniden yapılıp yapılmadığını sormak için [web sitesi bakım hizmeti kapsamı](/blog/web-sitesi-bakim-hizmeti-kapsami) yazısındaki teklif listesine bakabilirsiniz. Sayfa dilinin tanımlanması gibi şablonda tek seferde çözülen komşu bir kontrol için [html lang niteliği yazısı](/blog/html-lang-niteligi-nedir) var.

## Sıkça Sorulan Sorular

### Renk körlüğü olan biri için ton farkı kontrastın yerine geçer mi?

Oran ton farkına göre değil açık-koyu farkına, yani bağıl parlaklığa göre hesaplanır ve W3C kontrastın renk tonu önemli bir etken olmayacak biçimde hesaplandığını yazar. Gerekçe olarak renk görme eksikliği olanlar için ton ve doygunluğun okunabilirliğe etkisinin en az düzeyde olduğunu söyler. Ölçütün amacı, orta düzeyde az gören ya da kontrast algısı bozuk kişilerin metni kontrastı artıran yardımcı teknoloji olmadan okuyabilmesidir.

### Kurumsal kimlik renklerim yetersiz kontrastlıysa muaf sayılır mıyım?

Hayır. Anlama belgesi logoların ve logotiplerin muaf olduğunu, ama logo dışında kurumsal kimlik ya da marka yönergeleri nedeniyle kontrastı yetersiz kalan metnin gereksinimden muaf olmadığını açıkça yazar.

### AAA düzeyindeki 7:1 oranına ulaşmak zorunda mıyım?

AA hedefleyen bir site için gereksinim 1.4.3'tür; 1.4.6 isteğe bağlıdır. Seviye AAA'daki bu ölçüt metin için en az 7:1, büyük ölçekli metin için en az 4,5:1 ister.

### G18 ve G145 gibi teknikleri uygulamak şart mı?

Hayır. W3C teknikleri WCAG'ı karşılamanın örnek yolları olarak tanımlar ve WCAG'ı karşılamak için gerekli olmadıklarını yazar; içerik belgelenmiş hiçbir tekniği kullanmasa bile normatif gereksinimleri karşılayabilir. Anlama belgeleri de bilgilendiricidir. G145, 1.4.3 için yeterli teknik olarak listelenir ve büyük metin için 3:1'i uygular.

## Kaynaklar

- [W3C, Web Content Accessibility Guidelines (WCAG) 2.2](https://www.w3.org/TR/WCAG22/) (erişim: 01.12.2026)
- [W3C WAI, Understanding SC 1.4.3 Contrast (Minimum)](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) (erişim: 01.12.2026)
- [W3C WAI, Understanding SC 1.4.11 Non-text Contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html) (erişim: 01.12.2026)
- [W3C WAI, Technique G18](https://www.w3.org/WAI/WCAG22/Techniques/general/G18) (erişim: 01.12.2026)
- [W3C WAI, Technique G145](https://www.w3.org/WAI/WCAG22/Techniques/general/G145) (erişim: 01.12.2026)
