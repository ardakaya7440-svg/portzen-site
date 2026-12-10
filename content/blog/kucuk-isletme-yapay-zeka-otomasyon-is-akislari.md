---
title: "Küçük İşletmede Yapay Zekâ Otomasyonu: 7 Somut İş Akışı ve Nereden Başlanır"
seoTitle: "Küçük İşletme İçin Yapay Zekâ Otomasyonu: 7 İş Akışı"
slug: "kucuk-isletme-yapay-zeka-otomasyon-is-akislari"
category: "otomasyon"
description: "Küçük işletmede yapay zekâ otomasyonu hangi işlerde işe yarar? Mesaj yanıtlama, randevu, lead toplama gibi 7 somut iş akışı, riskleri ve ilk pilotun nasıl seçileceği."
keywords: ["küçük işletme yapay zeka otomasyonu", "ai otomasyon örnekleri", "mesajlaşma otomasyonu", "crm otomasyonu", "iş akışı otomasyonu"]
publishedAt: "2026-12-11"
updatedAt: "2026-12-11"
author: "Arda Kaya"
readingTime: "7 dakika"
relatedServices: ["n8n-otomasyon-altyapisi", "api-entegrasyonu"]
---

# Küçük İşletmede Yapay Zekâ Otomasyonu: 7 Somut İş Akışı ve Nereden Başlanır

**Kısa cevap:** Küçük bir işletmede yapay zekâ otomasyonu, tekrar eden ve kuralı net işleri (mesaj karşılama, randevu hatırlatma, form verisini kayda geçirme, ilk yanıt taslağı) otomatik hale getirmek demektir. En az riskli başlangıç, hatalı çıktının zarar vermediği ve bir insanın onayladığı tek bir iş akışını pilot olarak denemektir.

> **Tanım:** İş akışı otomasyonu, bir olayın (örneğin bir form gönderimi) tetiklediği adımların yazılımla otomatik yürütülmesidir. Yapay zekâ otomasyonu, bu adımlardan bazılarında bir dil modelinin metni anlaması, sınıflandırması veya taslak üretmesi için kullanılmasıdır; kararın ve onayın kimde olduğu ayrıca tasarlanır.

*Bu yazı 11 Aralık 2026'da hazırlandı. Örneklerin tamamı kurgusaldır; gerçek bir müşteri veya ölçülmüş sonuç içermez.*

## Otomasyon ile yapay zekâ otomasyonu aynı şey mi?

Değil. Kuralı net bir iş (örneğin "form gelince tabloya satır ekle, ekibe bildirim gönder") yapay zekâ olmadan, yalnızca bağlantı ve tetikleyiciyle yapılabilir. Yapay zekâ, kuralı net olmayan metin işlerinde (bir mesajın niyetini anlamak, uzun bir metni özetlemek) devreye girer. Sınırları ve uygun işleri [yapay zekâ otomasyonu nedir](/blog/yapay-zeka-otomasyonu-nedir) yazısında anlattık. Önce kuralla çözülebilen kısmı kuralla çözmek, hem daha öngörülebilir hem daha ucuz çalışır.

## 7 somut iş akışı

Aşağıdaki akışlar genel kavramlardır; belirli bir ürüne bağlı değildir.

### 1. Gelen mesajlara ilk karşılama ve yönlendirme
Müşteri mesaj yazdığında sistem, mesajın konusunu (fiyat sorusu, randevu, şikâyet) ayırır, standart bir karşılama gönderir ve konuya göre doğru kişiye yönlendirir. Mesajlaşma kanallarının kuralları için [24 saat penceresi](/blog/whatsapp-24-saat-penceresi) yazısına bakın; kavramsal çerçeve için [mesajlaşma tabanlı yapay zekâ asistanı](/blog/whatsapp-ai-asistani-nedir) yazısı uygundur.

### 2. Randevu alma ve hatırlatma
Müşteri uygun saati seçer, sistem takvime yazar ve randevudan önce hatırlatma gönderir. Böylece telefonla geçen zaman ve unutulan randevular azalır. Örnek uygulamalar için [klinik randevu sistemi](/blog/klinik-online-randevu-sistemi-2026) yazısına bakabilirsiniz.

### 3. Form ve talep kaydı
Web formundan gelen talep, müşteri kayıt sistemine eklenir, doğru kişiye atanır ve ekibe bildirim gider. Elle kopyalama ortadan kalkar. Ayrıntı için [CRM otomasyonu rehberi](/blog/crm-otomasyonu-rehberi).

### 4. Müşteri adayı önceliklendirme
Gelen taleplerin hangisinin daha sıcak olduğuna dair bir puan veya etiket üretmek. Son karar insanda kalmalıdır; kavram için [lead scoring yazısı](/blog/lead-scoring-ai-rehberi).

### 5. Sık sorulan sorulara taslak yanıt
Sistem, işletmenin kendi bilgi kaynağından (fiyat politikası, çalışma saatleri, iade kuralları) cevap taslağı hazırlar; çalışan gönderir veya düzenler. Bilgi tabanını hazırlama için [chatbot bilgi tabanı yazısına](/blog/ai-chatbot-bilgi-tabani), yanlış bilgi riski için [halüsinasyon yazısına](/blog/chatbot-halusinasyon-nedir) bakın.

### 6. Toplantı ve görüşme özeti
Görüşme notlarını veya yazışmaları kısa bir özete ve görev listesine çevirmek. İçerik gizli veya kişisel veri içerebileceği için verinin nerede işlendiği önceden belirlenmelidir.

### 7. Rapor ve bildirim
Her sabah dünün talep sayısını, bekleyen işleri ve geciken randevuları tek bir özet mesajla ekibe göndermek. Bu iş çoğu zaman yapay zekâ gerektirmeden, yalnızca veri bağlantısıyla yapılır.

## Hangi işler otomatikleştirilmemeli?

- Hata maliyeti yüksek ve geri alınamaz kararlar (ödeme iadesi, sözleşme, sağlık veya hukuk tavsiyesi) otomatik verilmemeli.
- Kuralı belirsiz, sürekli değişen işler önce netleştirilmeli.
- Kişisel veri açısından hassas işler önce [KVKK çerçevesinde](/blog/web-sitesi-kvkk-aydinlatma-cerez) değerlendirilmeli.
- Müşteriyle empati gerektiren zor görüşmeler (şikâyet, kayıp) insana bırakılmalı.

## Nereden başlamalı?

1. **Yoğun ama basit işi seçin.** Haftada çok tekrar eden ve kuralı net bir iş en iyi adaydır.
2. **Önce el ile yazın.** Adımları kâğıda dökün; otomasyona çevrilecek işi netleştirmeden otomatikleştirmeyin.
3. **İnsan onayını koruyun.** İlk dönemde sistem taslak üretsin, insan göndersin.
4. **Ölçüt belirleyin.** Süre, hata sayısı veya yanıt gecikmesi gibi sizin kayıtlarınızdan ölçülebilen bir ölçüt seçin.
5. **Hata durumunu tasarlayın.** Akış bozulduğunda kim, nasıl haberdar olacak? Teknik tarafı için [hata yönetimi ve bildirim](/blog/n8n-hata-yonetimi-bildirim) yazısına bakın.
6. **Küçük başlayın.** Bir iş akışı, bir kanal, kısa bir deneme süresi.

## Örnek senaryo: küçük bir muayenehane

Aşağıdaki **kurgusal bir örnektir**. Bir muayenehane, gelen randevu mesajlarını telefon ve mesajlaşma uygulamasından elle takvime işliyor olsun. Pilot olarak yalnızca "randevu hatırlatma" akışı kurulur: randevudan bir gün önce sistem hastaya hatırlatma gönderir ve yanıtı takvime işler. Gelen serbest metin yanıtlar (iptal, erteleme) yapay zekâyla sınıflandırılır ama son işlem sekreter tarafından onaylanır. Pilotun başarısı, kaçan randevu sayısının muayenehanenin kendi kayıtlarında izlenmesiyle değerlendirilir. Bu yapı, hatayı sınırlı tutan ve geri alınabilir bir başlangıçtır.

## Maliyet ve sürdürülebilirlik

Otomasyonun maliyeti yalnızca kurulum değildir: kullanılan altyapı, yapay zekâ modelinin kullanım bedeli, bakım ve izleme de vardır. Model kullanımının neye göre ücretlendiğini anlamak için [token nedir](/blog/token-nedir-llm-maliyeti) yazısına, akışları kendi sunucunuzda mı yoksa dışarıda mı çalıştırmanız gerektiğine dair karar için [kendi altyapınızda otomasyon yazısına](/blog/n8n-kendi-sunucunda-mi-bulutta-mi) bakabilirsiniz.

## Otomasyonu izleme ve sahiplenme

Kurulan her akışın bir sahibi olmalıdır: akış bozulduğunda kimin haberdar olacağı, kimin düzelteceği ve kimin kapatma yetkisi olduğu yazılı olsun. Akışların ne yaptığını kısa bir belgede tutmak, kişi değişse bile sürekliliği korur. Ayrıca yapay zekâ kullanan adımlarda, modelin ürettiği çıktıların düzenli aralıklarla örneklenip gözden geçirilmesi, sessizce biriken hataları yakalar.

## PORTZEN bu konuda ne yapar?

PORTZEN, işletmelerin mesajlaşma, randevu, müşteri kaydı ve bildirim süreçlerini otomatikleştiren sistemler kurar. İlgili hizmet sayfaları: [WhatsApp AI asistanı](/whatsapp-ai-asistani), [CRM ve iş otomasyonu](/crm-otomasyonu), [iş akışı otomasyonu kurulumu](/n8n-kurulum-hizmeti) ve [API ve sistem entegrasyonları](/hizmetler/api-entegrasyonu). Kapsam, kanal ve bakım koşulları ihtiyaç görüşmesinden sonra yazılı teklifle belirlenir; sonuç garantisi verilmez, pilot önerilir. Görüşme için [iletişim sayfası](/iletisim) kullanılabilir.

## Sıkça Sorulan Sorular

### Otomasyon için yazılım bilgisi gerekir mi?

Basit akışlar için görsel araçlarla az kodla kurulum mümkündür. Yine de veri güvenliği, hata yönetimi ve entegrasyon tarafı teknik bilgi gerektirir; bu nedenle çoğu işletme bu işi uzman desteğiyle kurar.

### Yapay zekâ müşteriye yanlış bilgi verebilir mi?

Evet, dil modelleri yanlış veya uydurma bilgi üretebilir. Bu riski bilgi tabanıyla sınırlamak, kritik konularda insan onayı koymak ve yanıtları izlemekle azaltabilirsiniz.

### Hangi iş akışıyla başlamak daha güvenli?

Hatanın sınırlı olduğu ve geri alınabildiği işler: randevu hatırlatma, form kaydı, bildirim ve iç rapor. Müşteriye doğrudan serbest metin yanıt veren akışlar ikinci aşamaya bırakılabilir.

### Otomasyon çalışanların yerini mi alır?

Bu yazıdaki akışlar, tekrarlayan işleri azaltıp çalışanın zamanını müşteriyle ilgilenmeye ayırmayı hedefler. İşin dağılımı işletmeden işletmeye değişir; nihai karar işletmenindir.

### Otomasyonun işe yaradığını nasıl anlarım?

Başlamadan önce ölçülebilir bir ölçüt (harcanan süre, kaçan randevu sayısı, yanıt gecikmesi) seçin ve pilotun öncesi ile sonrasını kendi kayıtlarınızla karşılaştırın. Başkalarının sonuçlarını kendi beklentiniz yapmayın.
