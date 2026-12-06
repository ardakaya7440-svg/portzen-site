---
title: "Web Sitesine WhatsApp Butonu Ekleme: Doğru Yerleşim ve Ölçüm"
seoTitle: "Web Sitesine WhatsApp Butonu Nasıl Eklenir?"
slug: "web-sitesine-whatsapp-butonu-ekleme"
category: "rehber"
description: "Web sitesine WhatsApp butonu nasıl eklenir? wa.me bağlantısını, düğme boyutunu, sayfa kaymasını ve GA4 ile GTM'de tıklama ölçümünü belgelere göre anlatıyoruz."
keywords: ["web sitesine whatsapp butonu nasıl eklenir", "whatsapp butonu ekleme", "wa.me bağlantısı", "whatsapp tıklama ölçümü ga4", "whatsapp düğmesi yerleşimi"]
publishedAt: "2026-12-01"
updatedAt: "2026-12-01"
author: "Arda Kaya"
relatedServices: ["ai-bot", "web-tasarim"]
---

# Web Sitesine WhatsApp Butonu Ekleme: Doğru Yerleşim ve Ölçüm

Web sitenize WhatsApp butonu eklemek, bir bağlantıya wa.me adresini vermekle başlar. Düğmenin boyutu ve sayfa üzerindeki yerleşim kayması Google ve W3C belgelerinde ölçütü olan konulardır; konum, renk ve metin gibi seçimler için ise belge yoktur ve karar sizin ölçümünüze kalır. Tıklamaları saymak da ayrı bir kurulumdur.

## Düğme hangi adrese gider?

Düğme, adresi https://wa.me/ ile başlayan sıradan bir bağlantıdır. WhatsApp Yardım Merkezi'nin "tıkla ve sohbet et" sayfası, adresin wa.me'den sonra uluslararası biçimde tam telefon numarasını taşımasını, numarada sıfır, parantez ve tire bulunmamasını söyler ([WhatsApp Yardım Merkezi, Tıkla ve sohbet et](https://faq.whatsapp.com/5913398998672934)). Bu sayfa tarayıcıda dinamik yüklendiği için anlatımı 1 Aralık 2026'da okuduğumuz hâliyle özetliyoruz, birebir alıntı vermiyoruz; adresin güncel biçimini sayfadan teyit edin.

Aşağıdaki örnekte numara uydurmadır; kendi numaranızla değiştirmeniz gerekir. Numarayı ülke koduyla ve baştaki 0 olmadan, uluslararası biçimde yazın; örnekteki 90 ile başlayan bölüm yalnızca yer tutucudur, kendi ülke kodunuzu resmî bir ülke kodu listesinden doğrulayın.

```html
<!-- ÖRNEK: 905000000000 gerçek bir numara değildir -->
<a href="https://wa.me/905000000000" class="wa-dugme">WhatsApp ile yazın</a>
```

Önceden doldurulmuş mesaj istiyorsanız aynı sayfaya göre adresin sonuna `?text=` parametresiyle URL kodlu bir metin eklenir. Boşluğun `%20`, virgülün `%2C` olarak kodlanması genel URL kodlama kuralıdır; WhatsApp sayfası bunu anlatmaz, yalnız `%20` içeren bir örnek gösterir.

```html
<!-- ÖRNEK: metin ve numara temsilidir -->
<a href="https://wa.me/905000000000?text=Merhaba%2C%20web%20sitenizden%20yaziyorum">
  WhatsApp ile yazın
</a>
```

Hazır metne sayfanın ya da hizmetin adını koyarsanız ilk mesajda konuşmanın hangi sayfadan başladığını görürsünüz; bu, belgede geçmeyen bir uygulama önerisidir. Metni kısa tutun, çünkü ziyaretçi onu gönderilmeden önce düzenleyebilir.

Aynı sayfa, numarasız ve yalnız mesaj içeren bir bağlantıdan da söz eder; bu bağlantıda tıklayan kişi, mesajı kime göndereceğini kişi listesinden seçer. Sitenizdeki düğme kendi hattınıza gitmesi gereken bir bağlantı olduğu için numarayı bağlantıya yazmanız gerekir. Düğme, WhatsApp'ın belgelediği bu yöntemle çalışan sıradan bir bağlantıdır; bir eklenti ya da hazır ürün anlatmıyoruz.

## Düğme ne kadar büyük olmalı?

web.dev, doğru ayarlanmış bir mobil görünüm alanı (viewport) olan sitede dokunma hedefi için en az yaklaşık 48 cihazdan bağımsız piksel önerir ([web.dev, Erişilebilir dokunma hedefleri](https://web.dev/articles/accessible-tap-targets)). Aynı sayfaya göre simge 24 piksel olsa bile dolgu (padding) ekleyerek hedefi 48 piksele çıkarabilirsiniz. W3C'nin WCAG 2.2 Başarı Ölçütü 2.5.8 (Target Size, Minimum) ise işaretçi girdisi için hedefin en az 24x24 CSS piksel olmasını ister; beş istisnası ve küçük hedefler için bir aralık kuralı vardır ([W3C, Target Size (Minimum)](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html)). İki sayı farklı ölçütlerden gelir: biri asgari sınırdır, öbürü önerilen rahat boyut.

Bunu CSS'e çevirmenin tek bir yolu yoktur; aşağıdaki yalnız bir örnektir.

```css
.wa-dugme {
  display: inline-flex;
  align-items: center;
  min-width: 48px;
  min-height: 48px;
  padding: 12px 16px;
}
```

Sitenizin genel dönüşüm ve iletişim kontrolleri için [web sitenizi müşteriye dönüştürme kontrol listesine](/blog/web-sitesi-musteriye-nasil-donusturulur) bakabilirsiniz; orada iletişim düğmeleri ayrı bir kontrol grubudur.

## Düğme sayfayı kaydırır mı?

Sayfa yüklenirken beklenmedik yerleşim kayması olabilir ve web.dev bunun kullanıcı deneyimini birçok yoldan bozabileceğini yazar: metin aniden kayınca okuma yerini kaybetmekten yanlış bağlantıya ya da düğmeye tıklamaya kadar ([web.dev, Cumulative Layout Shift](https://web.dev/articles/cls)). Belge yüzen bir WhatsApp düğmesinden söz etmez; aşağıdaki, belgenin ilkesini düğmeye uygulayan bizim çıkarımımızdır.

Düğme sayfa akışında yer kaplıyorsa ve sonradan, bir betikle ekleniyorsa altındaki içeriği aşağı itebilir. Yerini baştan ayırın ya da düğmeyi doğrudan HTML'e yazın. Ekranın köşesine sabitlenen bir düğme ise akıştan çıkarıldığı için normalde sayfayı itmez:

```css
.wa-yuzen {
  position: fixed;
  right: 16px;
  bottom: 16px;
}
```

Sabit düğmenin başka sabit öğelerin üstüne binmediğini telefonda kendiniz kontrol edin.

## Konum, renk ve metni nasıl seçersiniz?

Bu soruya belgeye dayanan bir cevap yok. Düğmenin en iyi konumunun, renginin ya da metninin tıklamayı veya dönüşümü nasıl etkilediğine dair resmî bir belge bulamadık; bu yüzden boyut ve kayma gibi ölçülebilen ölçütlerle yetiniyoruz. Konum ve metin kararını kendi sitenizin verisine bırakın: tek bir yerleşimle yeterli veri toplayın, sonra bir şeyi değiştirip aynı ölçümle karşılaştırın. İki şeyi aynı anda değiştirirseniz hangisinin işe yaradığını anlayamazsınız.

## Tıklama, konuşma demek midir?

Hayır. Tıklama, kişinin yazma niyetini gösterir; mesajı göndermezse konuşma başlamaz. Bu fark, sayıları okurken önemlidir: sitenizin ölçümü yalnız tıklamayı görür, gönderilen mesajı WhatsApp tarafındaki sohbet kayıtlarınızdan okursunuz. Belge bu ayrımı açıkça yazmıyor; bizce tıklamayı konuşma gibi okumak yanıltır.

Google Analytics'in önerilen olaylarından `generate_lead`, belgeye göre bir potansiyel müşterinin (örneğin bir form aracılığıyla) oluştuğunu ölçer ([Google Analytics, Önerilen olaylar](https://developers.google.com/analytics/devguides/collection/ga4/reference/events)). Belge tıklamayı potansiyel müşteri saymaz; tıklamayı o olaya bağlamak yerine ayrı bir olay tanımlamak raporunuzu dürüst tutar.

## Tıklamaları nasıl ölçersiniz?

Ölçüm iki aşamada kurulur: önce Google Analytics 4'ün zaten topladığına bakın, gerekiyorsa Google Tag Manager (GTM) ile ayrı bir olay ekleyin. Arayüz adları ve ayar yerleri Google tarafından değiştirilebilir; erişim tarihi 1 Aralık 2026.

1. Geliştirilmiş ölçümü kontrol edin. GA4'ün "Outbound clicks" olayı, kullanıcı geçerli alan adından başka bir web sitesine götüren bir bağlantıya tıkladığında tetiklenir ve varsayılan olarak mevcut alan adından çıkan tüm bağlantıları kapsar; çapraz alan ölçümü için yapılandırılmış alan adları hariçtir. Geliştirilmiş ölçüm için kod değişikliği gerekmez ([Analytics Yardım, Geliştirilmiş ölçüm](https://support.google.com/analytics/answer/9216061)). Belge wa.me'den söz etmez; wa.me başka bir alan adı olduğu için tıklamanın bu olayla kaydedilmesi mümkündür, kendi raporunuzda deneyerek doğrulayın.
2. Ayrı bir sayı istiyorsanız ya da olay raporda görünmüyorsa GTM'de bir tıklama tetikleyicisi kurun. GTM'de "All Elements" sayfadaki her öğeye tıklamayı, "Just Links" yalnız `<a>` öğesi kullanan HTML bağlantılarına tıklamayı izler ([Tag Manager Yardım, Tıklama tetikleyicileri](https://support.google.com/tagmanager/answer/7679320)). Düğmeniz yukarıdaki gibi bir `<a href>` bağlantısıysa "Just Links" uygulanabilir görünüyor; sınayarak doğrulayın.
3. Tetikleyiciyi sınırlayın. Aynı belge, "Just Links" için tüm etiketler ateşlenene ya da zaman aşımına kadar beklemeyi sağlayan "Wait for Tags" ve yalnız tıklama geçerli sayılıyorsa etiketleri ateşleyen "Check Validation" seçeneklerini tanımlar; "Check Validation" seçilmezse etiketler her bağlantı tıklamasında ateşlenir. Google, performans için tıklamanın beklendiği sayfalara bir koşul (genellikle bir URL deseni) koymayı önerir. Tıklanan bağlantının adresine de bir koşul ekleyip yalnız wa.me bağlantılarını yakalamak mantıklıdır; GTM'in yerleşik tıklama değişkenlerinden bağlantı adresini seçersiniz.
4. Tetikleyiciye bir GA4 olayı bağlayın. Analytics, özel olayı (custom event) önerilen ve otomatik toplanan olaylar dışında, işiniz için önemli bir etkileşim hakkında bilgi toplamak için tanımladığınız olay olarak anlatır ([Analytics Yardım, Özel olaylar](https://support.google.com/analytics/answer/12229021)). Olayı anlaşılır adlandırın; `whatsapp_tikla` gibi bir ad örnektir, kendi adlandırmanıza uyarlayın.
5. İsterseniz olayı anahtar olay (key event) yapın. Google, anahtar olayı işinizin başarısı için özellikle önemli bir eylemi ölçen olay olarak tanımlar ve toplanan her olayın anahtar olay olabileceğini yazar ([Analytics Yardım, Anahtar olaylar](https://support.google.com/analytics/answer/9267568)). Tıklamayı anahtar olay yapmadan önce yukarıdaki farkı hatırlayın.
6. Sınayın. Siteyi bir telefondan açıp düğmeye kendiniz dokunun, sonra Analytics'te olayın göründüğünü kontrol edin.

## Yayına almadan önce bir temel sayı alın

Düğmeyi yayına almadan önce WhatsApp hattınızda o hafta kaç yeni sohbet başladığını bir kenara not edin. Bir süre sonra tıklama sayısı ile yeni sohbet sayısını yan yana koyabilirsiniz; ikisi arasındaki fark, düğmenin gerçekten sohbete dönüşüp dönüşmediğini gösterir. Reklam veriyorsanız bu sayılar reklam tarafıyla da karışır; reklamdan gelen WhatsApp sohbetlerinin kurulumu [WhatsApp'a mesaj gönder reklamı yazısında](/blog/whatsapp-reklam-mesaj-kampanyasi), ölçüm kurulduktan sonra dönüşümün nerede kaybolduğunu aramak için [reklam var müşteri yok yazısında](/blog/reklam-var-musteri-yok-tani) anlatılıyor.

## Sıkça Sorulan Sorular

### WhatsApp Business uygulamasının ücretsiz giriş noktaları nelerdir?

WhatsApp Business'ın ürün sayfasına göre ücretsiz giriş noktaları arasında QR kodlar, kısa bağlantılar, Facebook Sayfası ve Instagram profilindeki eylem düğmeleri ile Facebook ve Instagram Shops bulunur ([WhatsApp Business, Uygulama özellikleri](https://business.whatsapp.com/products/business-app-features)). Sayfa bunları "arasında" diyerek sayar; sayılanlar içinde web sitesi düğmesi yoktur.

### Düğmedeki numaranın WhatsApp hesabı yoksa ne olur?

WhatsApp'ın yardım sayfasına göre sohbetin başlaması için sohbet edilmek istenen kişinin telefon numarasını bilmeniz ve o kişinin etkin bir WhatsApp hesabı olması gerekir. Sitenizdeki düğmede sohbet edilen taraf sizin hattınızdır; bu yüzden bağlantıdaki numaranın etkin bir WhatsApp hesabına ait olduğundan emin olun.

### Ziyaretçi yazınca karşılama mesajı otomatik gider mi?

WhatsApp Business uygulamasında bu iki özellik vardır: işletmeyle konuşma başlatan yeni müşterilere otomatik karşılama mesajı göndermek ve mesai saatleri dışında gelen mesajlara otomatik yanıt vermek. Karşılama mesajı konuşmayı başlatan müşteriye gider; bu yüzden ziyaretçi bağlantıyı açıp ilk mesajı gönderene kadar bir şey olmaz.

### API kullanıyorsam 24 saatlik pencere tıklamayla mı başlar?

Meta'nın WhatsApp Business Platform (Cloud API) belgesine göre bir WhatsApp kullanıcısı işletmeye mesaj attığında ya da onu aradığında 24 saatlik bir müşteri hizmetleri penceresi başlar; kullanıcı pencere dolmadan tekrar mesaj atar ya da ararsa süre 24 saate sıfırlanır ve pencere içinde ön onay gerektirmeyen hizmet mesajları gönderilebilir ([Meta for Developers, Service messages](https://developers.facebook.com/docs/whatsapp/cloud-api/guides/send-messages)). Pencereyi başlatan şey kullanıcının mesajı ya da aramasıdır; belgenin anlattığı sıraya bakılırsa yalnız tıklamayla pencere başlamaz.

## Kaynaklar

Erişim tarihi: 1 Aralık 2026. WhatsApp Yardım Merkezi sayfası dinamik yüklendiği için bu yazıdaki anlatımı birebir alıntı olarak değil özet olarak okuyun.

- [WhatsApp Yardım Merkezi, Tıkla ve sohbet et](https://faq.whatsapp.com/5913398998672934)
- [WhatsApp Business, Uygulama özellikleri](https://business.whatsapp.com/products/business-app-features)
- [Meta for Developers, WhatsApp Cloud API mesaj gönderme](https://developers.facebook.com/docs/whatsapp/cloud-api/guides/send-messages)
- [Google Analytics Yardım, Geliştirilmiş ölçüm](https://support.google.com/analytics/answer/9216061)
- [Google Tag Manager Yardım, Tıklama tetikleyicileri](https://support.google.com/tagmanager/answer/7679320)
- [Google Analytics Yardım, Özel olaylar](https://support.google.com/analytics/answer/12229021)
- [Google Analytics Yardım, Anahtar olaylar](https://support.google.com/analytics/answer/9267568)
- [Google Analytics, Önerilen olaylar](https://developers.google.com/analytics/devguides/collection/ga4/reference/events)
- [web.dev, Erişilebilir dokunma hedefleri](https://web.dev/articles/accessible-tap-targets)
- [W3C, Target Size (Minimum)](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html)
- [web.dev, Cumulative Layout Shift](https://web.dev/articles/cls)
