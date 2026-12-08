---
title: "WhatsApp 24 Saatlik Müşteri Hizmetleri Penceresi Nedir? Pencere Kapanınca Ne Olur?"
seoTitle: "WhatsApp 24 Saat Penceresi Nedir?"
slug: "whatsapp-24-saat-penceresi"
category: "otomasyon"
description: "WhatsApp Business Platform'da 24 saatlik müşteri hizmetleri penceresi ne zaman açılır, sıfırlanır ve kapanır; pencere dışında şablon mesaj neden gerekir."
keywords: ["whatsapp 24 saat penceresi", "whatsapp müşteri hizmetleri penceresi", "whatsapp şablon mesaj ne zaman gerekir", "whatsapp business api serbest mesaj", "free entry point penceresi"]
publishedAt: "2026-12-08"
updatedAt: "2026-12-09"
author: "Arda Kaya"
relatedServices: ["ai-bot", "otomasyon"]
---

# WhatsApp 24 Saatlik Müşteri Hizmetleri Penceresi Nedir? Pencere Kapanınca Ne Olur?

WhatsApp Business Platform'da 24 saatlik müşteri hizmetleri penceresi (customer service window), bir kullanıcı işletmeye mesaj yazdığında ya da onu aradığında başlayan sayaçtır. Meta'nın [hizmet mesajları belgesine](https://developers.facebook.com/docs/whatsapp/cloud-api/guides/send-messages) göre kullanıcı sayaç dolmadan yeniden yazar ya da ararsa sayaç tekrar 24 saate döner. Pencere açıkken işletme kullanıcıya serbest biçimli hizmet mesajları gönderebilir; pencere kapandığında yalnız önceden onaylanmış şablon mesajlar gönderilebilir.

Bu kural, belgelerin anlattığı WhatsApp Business Platform'u, yani Cloud API üzerinden çalışan sistemleri ilgilendirir. Bir chatbot, CRM ya da otomasyon aracı API'ye bağlandığında pencere doğrudan tasarım konusu olur. Aşağıdaki bilgiler 8 Aralık 2026'da okunan Meta belgelerine dayanıyor; belgeler sık güncellendiği için kurulumdan önce tarihlerini yeniden kontrol edin.

## Pencere ne zaman açılır, ne zaman sıfırlanır?

Belgedeki tanım kısadır ve üç durumu kapsar:

| Durum | Ne olur |
|---|---|
| Kullanıcı işletmeye mesaj yazar ya da onu arar | 24 saatlik sayaç başlar |
| Kullanıcı sayaç dolmadan yeniden yazar ya da arar | Sayaç yeniden 24 saate döner |
| Sayaç dolar | Pencere kapanır; yalnız onaylı şablon mesaj gönderilebilir |

Pencereyi açan ve sıfırlayan taraf kullanıcıdır. İşletmenin gönderdiği mesaj sayacı uzatmaz. Bu yüzden "müşteri dün akşam yazdı, sabah dönerim" planı, aradan 24 saatten fazla geçtiyse serbest metinle yürümez.

Belge bir de bilinen sorun notu düşer: nadir durumlarda kullanıcıdan mesaj alınmasına rağmen pencere içinde yanıt verilemeyebilir. Otomasyon kuruyorsanız gönderim hatalarını kaydetmek bu yüzden de gereklidir.

## Pencere içinde hangi mesajlar gönderilebilir?

Pencere açıkken gönderilen serbest biçimli mesajlara Meta hizmet mesajı (service message) der. Belgeye göre bunlar önceden onay gerektirmez; ihtiyaca göre yazılıp gönderilir ve Cloud API'nin parçası olan Messages API ile iletilir.

Belgede listelenen hizmet mesajı türleri arasında şunlar var:

- metin, görsel, ses ve belge mesajları;
- kişi kartı ve konum isteği mesajları;
- en fazla üç hazır yanıt düğmesi içeren etkileşimli mesajlar;
- seçenek listesi sunan etkileşimli liste mesajları;
- uzun bir adresi düğmeye bağlayan çağrı düğmeli (CTA URL) mesajlar;
- randevu alma, ürün gezme ya da geri bildirim toplama gibi işler için WhatsApp Flows mesajları.

Bir müşteri "siparişim nerede?" diye yazdığında, chatbot ya da temsilci pencere açık olduğu sürece bu türlerden herhangi biriyle yanıt verebilir. Yanıtı bir yapay zekâ modelinin ürettiği durumlarda modelin sipariş sistemine nasıl eriştiğini [araç çağırma yazımızda](/blog/tool-calling-fonksiyon-cagirma) anlattık.

## Pencere kapanınca ne yapılır?

Pencere kapandıktan sonra kullanıcıya ulaşmanın yolu şablon mesajdır. Meta'nın [fiyatlandırma belgesine](https://developers.facebook.com/docs/whatsapp/pricing) göre şablon mesajlar her zaman gönderilebilir ve üç kategoriye ayrılır:

1. Pazarlama (marketing): tanıtım amaçlı şablonlar.
2. Yardımcı (utility): işlem ya da bilgilendirme amaçlı şablonlar.
3. Kimlik doğrulama (authentication): kimlik doğrulama amaçlı şablonlar.

Kategoriyi işletme seçer ama son kararı WhatsApp verir. Meta'nın [şablon kategorilendirme belgesine](https://developers.facebook.com/docs/whatsapp/updates-to-pricing/new-template-guidelines) göre 9 Nisan 2025'ten bu yana yardımcı olarak gönderilen bir şablonu WhatsApp pazarlama olarak değerlendirirse şablon pazarlama kategorisinde onaylanır. Aynı belge, hem yardımcı hem pazarlama içeriği taşıyan karışık şablonlara örnek olarak promosyon eklenmiş sipariş güncellemesini verir.

## Şablonun kategorisi neye göre belirlenir?

Pencere dışındaki mesajlarda kategori seçimi önemlidir, çünkü hem onay sürecini hem ücreti belirler. Şablon kategorilendirme belgesi yardımcı şablon için iki koşulu birlikte arar:

1. Mesaj tanıtım amacı taşımamalı; ikna edici ya da promosyon içeren bir dil kullanmamalıdır.
2. Mesaj ya kullanıcıya özgü olmalı ya da kullanıcı tarafından istenmiş olmalıdır (siparişi, hesabı, aldığı hizmet ya da işlemiyle açıkça ilgili) ya da kullanıcı için zorunlu veya kritik olmalıdır; belgenin örneği kullanıcı güvenliğidir.

Belgedeki örneklerden ikisi bu ayrımı netleştirir. Sipariş numarası verilerek gönderilen "siparişiniz onaylandı" ya da "kargonuz yola çıktı" mesajları yardımcı şablon örnekleri arasında yer alır; belge bu mesajların ürün önermemesi, ek satış yapmaması ve teklif içermemesi gerektiğini yazar. İçeriği belirsiz şablonlar ise, örneğin yalnız bir değişkenden ya da "Tebrikler!" gibi tek bir ifadeden oluşanlar, pazarlama sayılır.

Belgeye göre şablon onaylandıktan sonra oluşturma tarihinden itibaren 60 gün içinde kategori için inceleme istenebilir; yardımcı iken pazarlamaya çevrilen şablonlarda bu süre kategorinin değiştiği tarihten başlar.

Pencerenin bir sınırı daha vardır: belgeler hem pencere içinde hem dışında yalnız işletmeden mesaj almayı kabul etmiş (opt-in) kullanıcılara mesaj gönderilebileceğini hatırlatır. Pencere, izin yerine geçmez.

## Pencere ücretlendirmeyi nasıl etkiler?

Meta 1 Temmuz 2025'te konuşma bazlı fiyatlandırmadan mesaj başına fiyatlandırmaya geçti. Fiyatlandırma belgesine göre her mesaj tek bir kategoriye girer ve en fazla bir ücret doğurur; ücret teslim edilen mesaj için alınır ve ülkeye ve kategoriye göre değişir. Rakamlar sık güncellendiği için bu yazıda tutar vermiyoruz; güncel tabloya belgeden bakın.

Pencere ücreti şu üç noktada etkiler:

| Durum | Belgedeki kural |
|---|---|
| Pencere içinde gönderilen yardımcı şablonlar | 1 Temmuz 2025'te ücretsiz hale gelmişti; Meta 1 Ekim 2026'dan itibaren bunları yeniden mesaj başına ücretlendiriyor |
| Hizmet mesajları | 1 Ekim 2026'dan itibaren yeniden ücretli; her işletme telefon numarası için ayda ilk 1.000 hizmet mesajı ücretsiz, ücret 1.001. mesajdan başlar; hak devretmez, her ay sıfırlanır |
| Tıklayınca WhatsApp'a giden reklamdan (CTWA) gelen kullanıcıya pencere içinde yanıt | Yanıt ücretlendirilmez ve en fazla 7 gün açık kalabilen ücretsiz giriş noktası (free entry point) penceresini başlatır; bu sürede pazarlama, yardımcı, kimlik doğrulama ve hizmet mesajları ücretlendirilmez |

Ücretsiz giriş noktası penceresi için belge iki koşul daha yazar: kullanıcının mesajı Android ya da iOS uygulamasından gelmelidir, masaüstü ve web uygulamaları desteklenmez. Ayrıca Meta Business Agent ile üretilen mesajlar bu pencerede de ücretlendirilir.

## Otomasyon kurarken nelere dikkat edilmeli?

Pencereyi hesaba katmayan bir otomasyon iki tür hatayla karşılaşır: pencere kapandıktan sonra serbest metin göndermeye çalışır ya da her yanıtı gereksiz yere şablonla gönderir. Belgelerden çıkardığımız pratik kontroller şunlar:

- Her konuşma için kullanıcının son mesaj zamanını saklayın. Gönderimden önce aradan 24 saat geçip geçmediğine bakın.
- Geçtiyse serbest metin yerine onaylı bir şablon kullanın ve şablonun kategorisinin içeriğe uyduğunu kontrol edin.
- Gelen mesajları API'ye bağlı sisteminize iletmek için webhook kullanılır; n8n ile kurulumunu [webhook düğümü yazımızda](/blog/n8n-webhook-dugumu-kullanimi) anlattık.
- Bot yanıtlarını şirket bilgisine dayandırmak için [chatbot bilgi tabanı yazımıza](/blog/ai-chatbot-bilgi-tabani) bakabilirsiniz.

Sitenizden WhatsApp'a gelen ziyaretçi konuşmayı kendisi başlattığı için pencereyi de kendisi açar. Bu girişin nasıl kurulacağını [WhatsApp butonu yazımızda](/blog/web-sitesine-whatsapp-butonu-ekleme) ele aldık.

## Sıkça Sorulan Sorular

### 24 saatlik pencere ile şablon mesajın farkı nedir?

Pencere, kullanıcının son mesajından sonraki 24 saatlik süredir ve bu sürede onaysız serbest mesaj gönderilebilir. Şablon mesaj ise önceden onaylanmış bir içeriktir ve fiyatlandırma belgesine göre her zaman gönderilebilir.

### Pencereyi işletme kendisi açabilir mi?

Belgedeki tanıma göre pencereyi kullanıcının mesajı ya da araması başlatır ve sıfırlar. İşletme pencere dışındayken bir şablon gönderebilir; kullanıcı buna yanıt verirse yeni bir pencere açılır.

### Aynı numarayı birden fazla hesap kullanıyorsa pencere nasıl sayılır?

Fiyatlandırma belgesine göre ücretsiz giriş noktası penceresi, tıpkı müşteri hizmetleri penceresi gibi işletme ile WhatsApp kullanıcısı çifti için izlenir, tek bir mesajlaşma hesabı için değil. Aynı işletme numarasından gönderen hesaplar aynı pencereyi paylaşır.

## Kaynaklar

Erişim tarihi: 8 Aralık 2026; fiyatlandırma belgesi 9 Aralık 2026'da yeniden kontrol edildi.

- [Meta for Developers, Service messages](https://developers.facebook.com/docs/whatsapp/cloud-api/guides/send-messages) (güncelleme 4 Kasım 2026)
- [Meta for Developers, Pricing on the WhatsApp Business Platform](https://developers.facebook.com/docs/whatsapp/pricing) (güncelleme 2 Aralık 2026)
- [Meta for Developers, Template categorization](https://developers.facebook.com/docs/whatsapp/updates-to-pricing/new-template-guidelines)
