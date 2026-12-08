---
title: "WhatsApp Business API Nedir, Nasıl Kurulur? Tam Rehber"
slug: "whatsapp-business-api-kurulum"
category: "ai"
description: "WhatsApp Business API kurulumu için tam rehber. Meta onayı, partner seçimi (Twilio/360dialog/Wati), maliyet ve KOBİ için pratik adımlar."
keywords: ["whatsapp business api kurulum", "whatsapp business api nedir", "whatsapp business api fiyat", "whatsapp resmi api", "meta business api", "whatsapp business platform"]
publishedAt: "2026-06-21"
updatedAt: "2026-12-09"
author: "Arda Kaya"
readingTime: "12 dakika"
relatedServices: ["ai-bot"]
ogImage: "/blog/og/whatsapp-business-api-kurulum.png"
---

# WhatsApp Business API Nedir, Nasıl Kurulur? Tam Rehber

**WhatsApp Business API**, Meta'nın işletmelere sunduğu profesyonel kullanım katmanı. Telefonunuza indirdiğiniz WhatsApp Business uygulamasından farklı — bu, sunucu üzerinden çalışan, chatbot ve AI asistanlarına bağlanan, günde binlerce mesaj gönderebilen bir altyapı. KOBİ'den kurumsal markaya kadar her ölçekli işletme için kritik hâle geldi çünkü tek başına "uygulama" artık yetersiz: gelen mesajları otomatik karşılayan, randevu açan, sipariş alan sistemler için **API zorunlu**.

## WhatsApp Business App vs Business API — Fark Nedir?

İki üründü farklı amaçlara hizmet ediyor:

| Özellik | WhatsApp Business App | WhatsApp Business API |
|---|---|---|
| **Kim için?** | Tek kişi, küçük dükkân | İşletme, ekip, otomasyon |
| **Cihaz** | Telefon | Sunucu / bulut |
| **Eşzamanlı kullanıcı** | 1 telefon | Sınırsız |
| **Mesaj limiti** | Düşük | Yüksek (tier sistemli) |
| **Chatbot bağlantısı** | ❌ | ✅ |
| **Yeşil tik (resmi onay)** | ❌ | ✅ (başvuru ile) |
| **Fiyat** | Ücretsiz | Mesaj başı + platform ücreti |

Tek satırla özet: **3+ kişilik bir ekipseniz, otomasyon istiyorsanız, mesaj hacminiz günde 50+'ye çıkıyorsa Business App yetmez.** API'ye geçmek şart.

## API Nasıl Çalışır? Mimari Özet

WhatsApp Business API tek başına kullanılamıyor — **bir partner üzerinden** erişiyorsunuz. Meta'nın resmi olarak onayladığı **Business Solution Provider (BSP)** şirketleri var. Akış şöyle:

1. Müşteri WhatsApp'tan mesaj gönderiyor
2. BSP'nin sunucusu mesajı alıyor
3. Sizin chatbot/CRM/sistem'iniz BSP'ye webhook ile bağlı, mesajı alıyor
4. AI veya kural-bazlı yanıt üretiyorsunuz
5. BSP üzerinden müşteriye yanıt gönderiyorsunuz

Bu yapı sayesinde **anlık mesaj akışı + yüksek hacim + bot entegrasyonu** mümkün oluyor.

## Türkiye'de Hangi BSP'leri Seçeceksiniz?

Türk pazarında pratikte 3-4 ana seçenek var:

### 1. Twilio
- Avantaj: Global lider, doküman çok iyi, geliştirici dostu
- Dezavantaj: Fiyatlar dövizle, Türkçe destek yok

### 2. 360dialog
- Avantaj: Avrupa merkezli, EUR fiyat, GDPR uyumlu
- Dezavantaj: Türkçe destek kısıtlı, Türk ödeme entegrasyonu yok

### 3. Wati
- Avantaj: KOBİ dostu, hazır chatbot builder, hızlı kurulum
- Dezavantaj: Aylık platform ücreti var, Meta mesaj ücreti ayrıca eklenir

### 4. Yerel partner (Türk şirket)
- Türk ödeme entegrasyonu (Iyzico, PayTR), TL fiyat
- Türkçe destek
- Dezavantaj: bazıları henüz Meta resmi BSP değil — kontrol edin

PORTZEN'de BSP seçimi projeye göre yapılır; örneğin **360dialog gibi Meta'nın resmi BSP'lerinden biri + özel backend** kombinasyonunda hem Meta'nın resmi WhatsApp Business API'si kullanılır hem de Türk uygulamalarla (Logo, Mikro, Iyzico) entegrasyon kurulabilir. Click-to-WhatsApp reklamlarıyla bu altyapıyı doğrudan besleyen bir [Meta reklam ajansı](/meta-reklam-ajansi) iş birliği, API'nin günlük mesaj hacmini ölçeklendirmek için en hızlı yol. Detaylı karşılaştırma için [WhatsApp AI Asistanı nedir?](/blog/whatsapp-ai-asistani-nedir) yazımıza bakabilirsiniz.

## Kurulum Adımları — Adım Adım

### Adım 1: Meta Business Manager Hesabı

[business.facebook.com](https://business.facebook.com) üzerinden ücretsiz açıyorsunuz. Şirket adı, ülke, kategori bilgileri istiyor. **5 dakika**.

### Adım 2: WhatsApp Business Account Oluşturma

Business Manager içinde sol menüden "WhatsApp Accounts" → "Add" yaparak yeni hesap oluşturuyorsunuz. Burada işletme bilgileri (logo, açıklama, kategori) doldurulur.

### Adım 3: Telefon Numarası Doğrulama

**Önemli:** Bu numara sadece API için kullanılacak — kişisel telefonunuzun ayrı olması lazım. Yeni bir SIM veya VoIP numarası alın (Webex, Toky vs).

Doğrulama: SMS veya sesli arama ile 6 haneli kod gelir, sisteme girersiniz. **5 dakika**.

### Adım 4: BSP Seçimi ve Bağlantı

Seçtiğiniz BSP'ye (Twilio, 360dialog, Wati) kayıt olup Meta Business Manager'a bağlıyorsunuz. BSP size **API anahtarı** verir. Bu anahtar ile sisteminizi (chatbot, CRM) bağlayacaksınız.

### Adım 5: Mesaj Şablonu (Template) Onayı

WhatsApp politikası: bot ilk mesajı **şablon mesaj** olarak göndermek zorunda (kullanıcı önceden onay verdiyse). Meta her şablonu manuel onaylıyor — **24-48 saat sürer**.

Örnek şablon: *"Merhaba {{1}}, randevunuz {{2}} tarihine başarıyla oluşturulmuştur. İptal için yanıtlayın."*

### Adım 6: İlk Test Mesajı

Tüm kurulum tamamlandığında BSP panelinden ya da kendi sisteminizden test mesajı gönderebilirsiniz. Başarılı geliyorsa **canlıya almaya hazırsınız**.

Toplam süre büyük ölçüde Meta'nın doğrulama ve şablon onaylarına bağlıdır. Süreci ilk kez yürüten biri için daha uzun sürebilir çünkü Meta onayları gecikebilir, şablon redleri olur, doğrulama hatalarıyla karşılaşırsınız.

## Mesaj Fiyatlandırması — Ne Kadar Tutar?

WhatsApp Business API'nın iki maliyeti var:

### 1. Meta'nın mesaj başı ücreti

Bu bölüm 9 Aralık 2026'da Meta'nın [resmî fiyatlandırma belgesine](https://developers.facebook.com/docs/whatsapp/pricing) göre güncellendi. Önceki sürümdeki tahmini dolar ve TL tutarları kaynaksız olduğu ve 1 Ekim 2026 değişikliğini yansıtmadığı için kaldırıldı.

- Meta 1 Temmuz 2025'ten beri mesaj başına ücretlendirir. Ücret yalnızca işletmeden kullanıcıya teslim edilen mesajlar için alınır; kullanıcıdan gelen mesajlar ücretsizdir.
- Ücret, mesaj kategorisine (pazarlama, yardımcı, kimlik doğrulama, hizmet) ve alıcının telefon numarasındaki ülke koduna göre değişir. Türkiye dahil güncel tutarlar Meta'nın aynı sayfadaki tablolarında yayımlanır.
- 1 Ekim 2026'dan itibaren hizmet mesajları ve pencere içinde gönderilen yardımcı mesajlar yeniden ücretlidir. Her işletme telefon numarası için ayda ilk 1.000 hizmet mesajı ücretsizdir.
- Doğrudan Meta üzerinden ödemede Türk lirası etkin para birimleri arasında değildir; para birimi mesajlaşma hesabı oluşturulurken seçilir ve sonradan değiştirilemez.

### 2. BSP platform ücreti

Her BSP, Meta'nın mesaj ücretine kendi platform ücretini ekler. Tutar ve fatura para birimi sağlayıcıya ve pakete göre değiştiği için teklif alırken Meta ücreti ile sağlayıcı ücretini ayrı satırlarda göstermelerini isteyin.

Bu **sadece Meta + BSP** maliyeti. Üstüne chatbot platformu, AI asistanı, kurulum ve bakım eklenir. Pencere kurallarını [WhatsApp 24 saat penceresi yazımızda](/blog/whatsapp-24-saat-penceresi) ayrıntılı anlattık.

## 24 Saat Kuralı + Şablon Mesaj Zorunluluğu

WhatsApp'ın en önemli politikası: **müşteri size son 24 saat içinde mesaj attıysa serbest yanıt verebilirsiniz; 24 saat geçtiyse sadece onaylı şablon mesaj gönderebilirsiniz.**

Bu sebeple kampanya ya da bilgilendirme mesajları için **şablon onayı şart**. AI bot kurarken bu sınırlamayı baştan tasarlamak gerek — yoksa müşteri mesajına 25. saatte robot yanıt veremiyor.

## Sık Yapılan Hatalar

**Hata 1: Mevcut WhatsApp numaranızı API'ye geçirmek.**  
Geçiş yaparsanız o numaradan **artık telefonla giriş yapamazsınız**. Sıfırdan ayrı bir numara alın.

**Hata 2: Şablon mesajı reddedilmesinin nedenini anlamamak.**  
Meta'nın şablon politikası katı: promosyon içerikli ama "Service" kategorisinde göndermeye çalıştığınız mesajlar reddedilir. Doğru kategoride başvurun.

**Hata 3: BSP'siz API erişimi sanmak.**  
WhatsApp API'ye **mutlaka bir BSP üzerinden** erişiliyor. Meta direkt erişim vermiyor.

**Hata 4: Yeşil tik için başvurmayı atlamak.**  
İşletme adınız doğrulanırsa Meta sizin profilinize "verified" tik veriyor (Twitter/Instagram gibi). Bu tek başına güven artırır.

## API mi, Yoksa Business App mi?

**Business App yeterli, eğer:**
- Günde 50'den az mesaj alıyorsanız
- 1-2 kişilik ekipseniz
- Chatbot ihtiyacınız yok

**API'ye geçin, eğer:**
- Günde 100+ mesaj alıyorsanız
- 3+ kişilik ekip varsa
- AI chatbot, otomatik yanıt, CRM bağlantısı istiyorsanız
- Yeşil tik (resmi onay) önemliyse

## PORTZEN ile WhatsApp Business API: Tam Kurulum

PORTZEN olarak işletmeler için **WhatsApp Business API kurulumunu sıfırdan** üstleniyoruz. Meta onayı, BSP seçimi, şablon hazırlama, bilgi tabanı eğitimi, chatbot bağlantısı — hepsi tek kalemde. Detaylı paketler için [WhatsApp AI Asistanı](/whatsapp-ai-asistani) sayfamıza göz atabilir, [ManyChat alternatifi](/manychat-alternatifi) yazımızda Türk pazarı için bu yaklaşımı neden önerdiğimizi okuyabilirsiniz.

Teslim süresi kapsama göre teklifte yazılı olarak belirtilir; Meta onay süreleri Meta'nın kendi sürecine bağlıdır. AI müşteri asistanı paketleri tek seferlik kurulum + aylık ücretle çalışır: {{fiyatlar:ai-musteri-asistani}} (KDV hariç; Meta mesaj ücretleri ve BSP platform ücreti hariç).

**Ücretsiz keşif görüşmesi:** [portzenai.com/iletisim](https://portzenai.com/iletisim) — kısa bir ön görüşmede işletmeniz için uygun WhatsApp Business API yapısını birlikte netleştirelim.
