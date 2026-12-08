---
title: "Erişilebilir Form Nasıl Yapılır? Etiket, Zorunlu Alan ve Hata Mesajı"
seoTitle: "Erişilebilir Form: Etiket, Zorunlu Alan, Hata Mesajı"
slug: "form-erisilebilirligi"
category: "web-tasarim"
description: "İletişim formunuzu ekran okuyucu kullanan biri doldurabiliyor mu? W3C WAI'ye göre label, fieldset, zorunlu alan, talimat ve hata bildirimi adım adım."
keywords: ["erişilebilir form", "form erişilebilirliği", "label for id", "placeholder etiket yerine geçer mi", "form hata mesajı erişilebilirlik"]
publishedAt: "2026-12-08"
updatedAt: "2026-12-08"
author: "Arda Kaya"
relatedServices: ["web-tasarim"]
---

# Erişilebilir Form Nasıl Yapılır? Etiket, Zorunlu Alan ve Hata Mesajı

Erişilebilir form, her alanı koda bağlı bir etiketle tanıtılan, zorunlu alanları ve beklenen biçimi önceden söyleyen, hatayı da hangi alanda olduğunu ve nasıl düzeleceğini anlatarak bildiren formdur. W3C'nin Web Erişilebilirliği Girişimi (WAI) [formlar öğreticisinde](https://www.w3.org/WAI/tutorials/forms/) bu işi etiketleme, gruplama, talimat, doğrulama ve bildirim başlıklarıyla anlatır ve aynı ilkelerin form ister tarayıcıda ister sunucuda işlensin geçerli olduğunu söyler.

Öğretici teknik ayrıntıdan önce bir şey daha söyler: kullanıcılar genellikle kısa ve basit formları tercih eder. İşlem için gerekmeyen ya da aşırı bilgi istendiğinde formun yarıda bırakılma olasılığı artar. Yani ilk adım alan eklemek değil, gereksiz alanı çıkarmaktır.

Aşağıdaki adımlar sıradan bir iletişim formu üzerinden gidiyor.

## Neden önemli: formu kimler nasıl kullanır?

WAI'ye göre erişilebilir form engelli kişiler dahil herkes için daha kolay kullanılır. Öğreticinin saydığı gruplar ve kazançları şöyle:

| Kim | Erişilebilir formdan kazancı |
|---|---|
| Bilişsel engeli olan kişiler | Düzen, talimat ve geri bildirim iyileştiği için formu ve nasıl doldurulacağını daha iyi anlar |
| Sesli komutla gezinenler | Etiketleri sesli komutta kullanarak alanı etkinleştirir, odağı doldurulacak alana taşır |
| El becerisi sınırlı kişiler | Etiketi de içeren geniş tıklama alanından yararlanır; bu özellikle radyo düğmesi ve onay kutusu gibi küçük öğelerde önemlidir |
| Ekran okuyucu kullananlar | Alanlar etiketlere, alan gruplarına ve diğer yapı öğelerine bağlı olduğu için alanları daha kolay tanır |

## Adım 1: Her alana bağlı bir etiket verin

Metin kutusu, onay kutusu, radyo düğmesi ve açılır menü dahil her form öğesinin bir etiketi olmalı ve etiket alanın amacını anlatmalıdır. WAI'nin [etiketleme sayfasına](https://www.w3.org/WAI/tutorials/forms/labels/) göre bu çoğu durumda `label` öğesiyle yapılır ve etiketin `for` niteliği alanın `id` değeriyle birebir eşleşmelidir:

```
<label for="firstname">First name:</label>
<input type="text" name="firstname" id="firstname">
```

Bağlantı iki iş görür: tarayıcı etiketi daha geniş bir tıklama alanı olarak sunar ve yardımcı teknoloji alanı okurken doğru etiketi söyler. Alanın kimliğini bilmediğiniz durumlarda (örneğin alanı bir betik üretiyorsa) alan `label` öğesinin içine konarak örtük bağlantı kurulabilir; ancak öğreticiye göre açık bağlantı yardımcı teknolojilerde genellikle daha iyi desteklenir.

Etiketin görünmesi gerekmeyen durumlar da vardır. Arama düğmesinin hemen yanındaki arama kutusu gibi amacın bağlamdan açık olduğu yerde etiket görsel olarak gizlenebilir, ama kodda bulunmaya devam etmelidir. Burada iki tuzak var:

- `display: none` ve `visibility: hidden` ile gizlenen öğeleri ekran okuyucular da gizler. WAI etiketi 1x1 piksellik bir alana sığdıran `visuallyhidden` adlı bir CSS sınıfı örneği verir ve bu kodla etkileşimli öğelerin etkin kaldığını, bu yüzden yalnız etiketleri gizlemeye uygun olduğunu not eder.
- `title` niteliğini etiket yerine kullanmak genellikle daha az güvenilirdir ve önerilmez; bazı ekran okuyucular onu `label` öğesinin yerine geçen bir şey olarak yorumlamaz.

`aria-label` ve `aria-labelledby` ekran okuyucularda iyi desteklenir, ama bilgiyi görerek kullananlara aktarmaz. Bu yüzden yalnız alanın amacı çevredeki içerikten açıkça anlaşılıyorsa kullanılmalıdır.

Öğretici tasarım tarafında da net: bazen görünür alan etiketi kullanmamak önerilir, oysa kullanıcıların çoğu formu anlamak için görünür etiketi tercih eder ya da ona ihtiyaç duyar. Etiketleri alanların üstüne koymak az gören kişiler ve mobil kullanıcılar için yatay kaydırmayı azaltır.

## Adım 2: Yer tutucu metni etiket sanmayın

Yer tutucu (placeholder), boş alanın içinde görünen ve kullanıcı yazmaya başlayınca kaybolan metindir. WAI'nin [talimatlar sayfası](https://www.w3.org/WAI/tutorials/forms/instructions/) yer tutucunun etiketin yerine geçmediğini açıkça yazar: ekran okuyucu gibi yardımcı teknolojiler yer tutucuyu etiket olarak ele almaz. Talimat ya da örnek taşıyan yer tutucu kaybolduğu için, kullanıcının göndermeden önce yanıtlarını kontrol etmesi de zorlaşır.

Renk de sorundur. Öğretici, yazıldığı tarihte tarayıcıların yer tutucuyu genellikle WCAG'nin en düşük karşıtlık şartını karşılamayan bir renkte gösterdiğini söyler ve beyaz arka planda şartı ancak karşılayan şu örneği verir:

```
::placeholder {
  color: #767676;
  opacity: 1;
}
```

Karşıtlığın nasıl ölçüldüğünü [renk kontrastı yazımızda](/blog/renk-kontrasti-nasil-olculur) anlattık.

## Adım 3: Talimatı formdan önce ve etiketin içinde verin

Zorunlu ve isteğe bağlı alanları, izin verilen veri biçimlerini ve varsa süre sınırını kullanıcı formu doldurmaya başlamadan söyleyin. Talimatlar sayfasının bunu neden formun önüne koyduğuna dair açıklaması önemli: ekran okuyucular bir `form` öğesinin içindeki içeriği işlerken çoğu zaman "Form Modu"na geçer ve bu modda genellikle yalnız `input`, `select`, `textarea`, `legend` ve `label` gibi form öğelerini sesli okur. Formun içine sıradan bir paragraf olarak yazılan talimat okunmayabilir; genel talimat bu yüzden `form` öğesinden önce verilir.

Alan düzeyindeki talimat için en sağlam yol, onu etiketin içine yazmaktır:

```
<label for="expire">Expiration date (MM/YYYY):</label>
<input type="text" name="expire" id="expire">
```

Talimatı etiketin dışında tutmak isterseniz `aria-describedby` ile alana bağlayabilirsiniz; bu nitelikle bağlanan bilgi, etiket ve diğer bilgiler okunduktan sonra kullanıcıya sunulur.

## Adım 4: Benzer alanları fieldset ile gruplayın

İlişkili alanları gruplamak formu herkes için anlaşılır kılar ve kullanıcının tüm formu bir anda kavramaya çalışmak yerine küçük gruplara odaklanmasını sağlar. WAI'nin [gruplama sayfasına](https://www.w3.org/WAI/tutorials/forms/grouping/) göre `fieldset` ilişkili alanları kapsar, `legend` de grubu tanıtan başlık işlevi görür. Radyo düğmesi grupları her zaman `fieldset` ile gruplanmalıdır.

İletişim formunda bu, "Size nasıl dönelim?" sorusunun altındaki "Telefon", "E-posta", "WhatsApp" seçenekleri gibi bir radyo grubunda karşınıza çıkar. Gruplama, aynı etiketleri taşıyan alanları ayırmaya da yarar: öğreticinin örneğinde teslimat ve fatura adresinin "Ad", "Sokak", "Şehir" etiketleri aynıdır ve hangi gruba ait oldukları `fieldset` ile anlaşılır.

Bir uyarı: ayara göre bazı ekran okuyucular `legend`'ı her alanla birlikte, bazıları bir kez, nadiren de hiç okumaz. Öğretici bu yüzden `legend`'ı olabildiğince kısa, etiketleri de `legend` okunmadığında bile tek başına anlaşılır yazmayı önerir.

## Adım 5: Zorunlu alanı hem metinle hem kodla işaretleyin

Zorunlu alan etiketle açıkça belirtilmelidir. WAI'nin [doğrulama sayfasındaki](https://www.w3.org/WAI/tutorials/forms/validation/) örnek ikisini birlikte kullanır:

```
<label for="name">Name (required):</label>
<input type="text" name="name" id="name" required aria-required="true">
```

`required` niteliği alanın zorunlu olduğunu programla bildirir; güncel tarayıcıların çoğu boş bırakılan zorunlu alanı kendi iletişim kutusuyla kullanıcıya söyler. Etiketteki "(required)" ifadesi, yardımcı teknoloji kullanmayan ya da bu niteliği desteklemeyen eski tarayıcıdaki kullanıcı içindir. `aria-required` ise doğrulama yapmaz, yalnız alanın zorunlu olduğunu yardımcı teknolojiye duyurur; öğreticiye göre tarayıcıların çoğu `required` varken bunu kendiliğinden true yapar, örnekte yedek olarak eklenmiştir.

Doğrulamada iki ilke daha var. Birincisi esneklik: telefon numaraları farklı ayırıcılar ve basamak gruplarıyla yazılır; form birden çok yazımı yorumlayabilirse kullanımı kolaylaşır. İkincisi güvenlik: istemci tarafı doğrulama kolayca atlatılabilir ya da veri sunucuya ulaşmadan değiştirilebilir, bu yüzden veri sunucuda da doğrulanmalıdır.

## Adım 6: Hatayı bulunabilir ve düzeltilebilir biçimde bildirin

Bildirim kısa ve açık olmalı; hata iletisi kolay anlaşılmalı ve nasıl düzeleceğini basitçe söylemelidir. WAI'nin [kullanıcı bildirimleri sayfasına](https://www.w3.org/WAI/tutorials/forms/notifications/) göre hatalar formun üstünde, kolay tanınan bir başlık altında listelenebilir. Listedeki her hata:

1. İlgili alanın etiketine atıf yapmalı,
2. Hatayı herkesin anlayacağı biçimde kısaca anlatmalı,
3. Nasıl düzeltileceğini ve varsa biçim şartını hatırlatmalı,
4. İlgili alana sayfa içi bağlantı vermelidir.

Sayfa yenilenmeden (örneğin AJAX ile) hata gösteriliyorsa liste sayfanın üstündeki belirgin bir kaba eklenmeli ve bu kabın `role` niteliği `alert` olmalıdır; böylece yardımcı teknoloji kullanıcısı değişikliği fark eder. Alan ile hata iletisi `aria-describedby` ile de bağlanabilir.

Sayfa yeniden yüklendiğinde sonucu `title` ve ana başlıkta söylemek de bir yoldur. Öğreticinin örneği hatada `<title>3 Errors – Billing Address</title>`, başarıda "Thank you for submitting your order." biçimindedir; sayfa başlığındaki bildirimi ekran okuyucu kullanıcısı sayfa yüklenir yüklenmez alır. Gönderilen veride hata varsa odağı hatalı ilk alana taşımak da öğreticinin önerileri arasında.

Alan yanındaki bildirimlerde genellikle ileti ile görsel işaret birlikte kullanılır: doğru giriş için onay işareti ve yeşil kenarlık, hata için hata simgesi ve kırmızı kenarlık. Hatayı yalnız kırmızı kenarlıkla göstermek yetmez; iletinin metin olarak da bulunması ve düzeltme yolunu söylemesi gerekir. Bu son cümle öğreticideki "Error messages should also provide guidance on how to correct mistakes" ilkesinden çıkardığımız sonuçtur.

## Göndermeden önce son kontrol

Geri alınamayan işlemlerde (verinin kalıcı silinmesi gibi) mümkünse kullanıcıdan onay isteyin; geri alınabilen işlemlerde geri alma imkânı verin. Doğrulama sayfasının örneklerinden biri, satın alma tamamlanmadan önce sipariş, teslimat adresi ve fatura bilgisinin özetini onaya sunan bir alışveriş sitesidir. Süre sınırı konusunda öğretici, formların mümkünse süre sınırına bağlı olmamasını, güvenlik gibi nedenlerle sınır gerekiyorsa kullanıcının sınırı kapatabilmesini ya da uzatabilmesini ister.

Formunuzu kendiniz denemek için klavyeyle baştan sona doldurmayı deneyin; odak sırası ve görünürlüğü için [klavye ile gezinme yazımıza](/blog/klavye-ile-gezinme-ve-odak) bakabilirsiniz. Görsel düğmeler (`input type="image"`) kullanıyorsanız etiketleri `alt` niteliğinde durur; nasıl yazılacağı [görsel alt metni yazımızda](/blog/gorsel-alt-metni-nasil-yazilir). Sitenin geri kalanı için [erişilebilir web sitesi kontrol listemiz](/blog/erisilebilir-web-sitesi-kontrol-listesi) kullanılabilir.

## Sıkça Sorulan Sorular

### Etiketi alanın üstüne mi yanına mı koymalıyım?

WAI'ye göre soldan sağa yazılan dillerde etiketler genellikle radyo düğmesi ve onay kutusunun sağına, diğer alanların soluna ya da hemen üstüne konur. Üste koymak yatay kaydırmayı azaltır; amaç etiket ile alan arasında yakın ve belirgin bir görsel ilişki kurmaktır.

### Mobilde hangi alan türlerini kullanmalıyım?

HTML5 alan türleri (`email`, `url`, `number`, `date`, `time` gibi) kullanıldığında mobil cihaz uygun sanal klavyeyi açar: sayı alanı sayısal klavye, tarih alanı yerel tarih seçici gösterir. Posta kodu gibi bazı ülkelerde harf de içerebilen alanlarda `number` türü sorun çıkarabilir.

### Hata listesini mi, alan yanındaki iletiyi mi kullanmalıyım?

WAI ikisini birlikte önerir: gönderimden sonra genel bildirim (başlık, sayfa başlığı ya da hata listesi) ve alanın yanında ya da yakınında özel ileti. Birkaç teknik birleştirilebilir.

## Kaynaklar

Erişim tarihi: 8 Aralık 2026.

- [W3C WAI, Forms Tutorial](https://www.w3.org/WAI/tutorials/forms/)
- [W3C WAI, Labeling Controls](https://www.w3.org/WAI/tutorials/forms/labels/)
- [W3C WAI, Form Instructions](https://www.w3.org/WAI/tutorials/forms/instructions/)
- [W3C WAI, Grouping Controls](https://www.w3.org/WAI/tutorials/forms/grouping/)
- [W3C WAI, Validating Input](https://www.w3.org/WAI/tutorials/forms/validation/)
- [W3C WAI, User Notifications](https://www.w3.org/WAI/tutorials/forms/notifications/)
