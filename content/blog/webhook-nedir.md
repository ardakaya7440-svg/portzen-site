---
title: "Webhook Nedir? Bir Olay Olunca Haber Veren Bağlantı Nasıl Çalışır"
seoTitle: "Webhook Nedir, Nasıl Çalışır?"
slug: "webhook-nedir"
category: "otomasyon"
description: "Webhook nedir, API'yi sürekli sorgulamaktan (polling) farkı ne? Webhook nasıl çalışır, alıcı sunucu nelere dikkat etmeli: hızlı yanıt, tekrar, sıra, doğrulama."
keywords: ["webhook nedir", "webhook nasıl çalışır", "webhook ve api farkı", "webhook polling farkı", "webhook güvenliği"]
publishedAt: "2026-12-08"
updatedAt: "2026-12-08"
author: "Arda Kaya"
relatedServices: ["otomasyon"]
---

# Webhook Nedir? Bir Olay Olunca Haber Veren Bağlantı Nasıl Çalışır

Webhook, bir yazılımda belirli bir olay gerçekleştiğinde o olayla ilgili verinin sizin belirlediğiniz bir adrese otomatik olarak gönderilmesini sağlayan mekanizmadır. GitHub'ın [webhook belgesine](https://docs.github.com/en/webhooks/about-webhooks) göre webhook'lar bir yazılım sistemindeki olaylara abone olmanızı ve bu olaylar gerçekleştiğinde verinin sunucunuza kendiliğinden ulaşmasını sağlar. Ödeme alındığında muhasebe sistemine kayıt düşmek, yeni form doldurulduğunda CRM'e kişi eklemek ya da müşteri WhatsApp'tan yazdığında bot'u tetiklemek bu yapıyla çalışır.

Webhook'u anlamanın en kolay yolu onu alternatifiyle karşılaştırmaktır: aynı bilgiyi almak için karşı sisteme belirli aralıklarla "yeni bir şey var mı?" diye sormak. Bu yazı farkı, webhook'un nasıl çalıştığını ve alıcı tarafın nelere dikkat etmesi gerektiğini GitHub ve Stripe belgelerine dayanarak anlatıyor. Belgeler 8 Aralık 2026'da okundu.

## Webhook ile API sorgulama (polling) arasındaki fark

GitHub belgesine göre webhook'lar veriyi oluştuğu anda almak için kullanılır; alternatifi API'yi aralıklarla çağırarak verinin hazır olup olmadığına bakmaktır (polling). Webhook'ta ilgilendiğiniz olayı yalnız bir kez, webhook'u oluştururken belirtirsiniz.

| | Webhook | API sorgulama (polling) |
|---|---|---|
| Kim başlatır | Olayın gerçekleştiği sistem | Bilgiyi isteyen sistem |
| Ne zaman veri gelir | Olay olur olmaz, neredeyse gerçek zamanlı | Bir sonraki sorguda |
| Kaynak kullanımı | Daha az | Her sorgu bir istek |
| Ölçeklenme | Çok sayıda kaynakta daha iyi | Kaynak arttıkça API sınırlarına yaklaşılır |
| Alıcıdan beklenen | Herkese açık, sürekli çalışan bir adres | Yalnız istek atabilmek |

GitHub belgesi webhook'un avantajlarını şöyle sıralar: API'yi sorgulamaktan daha az emek ve kaynak gerektirir; çok sayıda kaynağı izlemeniz gerekiyorsa her biri için API çağırmak sizi API kullanım sınırına hızla yaklaştırabilir, webhook'ta ise yalnız olay gerçekleştiğinde bilgi alırsınız; ve olay anında tetiklendiği için neredeyse gerçek zamanlı güncelleme sağlar. API sınırına takıldığınızda ne olduğunu [429 hatası yazımızda](/blog/api-rate-limit-429-hatasi) anlattık.

Belge sorgulamanın yerini de açıkça bırakır: bilgiye yalnız bir kez ya da arada bir ihtiyacınız varsa veya küçük bir kaynak kümesinden bilgi alıyor ve büyümeyi planlamıyorsanız, ihtiyaç duyduğunuzda API'yi çağırabilirsiniz.

## Webhook adım adım nasıl çalışır?

GitHub belgesindeki akış ilk üç adımı, aynı sağlayıcının en iyi uygulamalar sayfası da dördüncüsünü anlatır:

1. Webhook'u oluştururken bir adres (URL) belirtir ve abone olmak istediğiniz olayları seçersiniz.
2. Abone olduğunuz olay gerçekleştiğinde kaynak sistem, olayla ilgili veriyi içeren bir HTTP isteğini bu adrese gönderir.
3. Sunucunuz o adreste webhook teslimatlarını dinliyorsa, isteği aldığında bir işlem yapabilir.
4. Sunucunuz başarılı bir yanıt kodu döndürerek teslimatı onaylar.

Belgedeki örnekler bunu somutlaştırır: depoya kod gönderildiğinde dış bir sunucuda sürekli entegrasyon sürecini başlatmak, bir inceleme yapıldığında Slack ya da Discord'a bildirim göndermek, olayları denetim amacıyla gerçekleştikleri anda kaydetmek.

Ödeme dünyasında da durum aynıdır. Stripe'ın [webhook belgesine](https://docs.stripe.com/webhooks) göre webhook olaylarını almak, müşterinin bankasının ödemeyi onaylaması, müşterinin bir ödemeye itiraz etmesi ya da yinelenen bir ödemenin başarılı olması gibi eşzamansız olaylara yanıt vermenizi sağlar. Bu olaylar sizin isteğinizle değil, karşı tarafta kendi zamanlarında gerçekleşir; webhook'un asıl değeri buradadır.

Kod yazmadan webhook almak için otomasyon araçları kullanılabilir; n8n ile nasıl yapıldığını [webhook düğümü yazımızda](/blog/n8n-webhook-dugumu-kullanimi) adım adım anlattık. WhatsApp Business Platform'da gelen müşteri mesajları da sisteminize webhook ile ulaşır; mesajlaşma kurallarını [24 saat penceresi yazımızda](/blog/whatsapp-24-saat-penceresi) ele aldık.

## Alıcı sunucu nelere dikkat etmeli?

Webhook göndermek kolaydır; zor olan, onu güvenilir biçimde almaktır. Belgelerde tekrar eden kurallar şunlardır.

### Hızlı yanıt verin, işi sonra yapın

GitHub belgesine göre sunucunuz teslimatı aldıktan sonra 10 saniye içinde 2XX bir yanıt döndürmelidir; daha uzun sürerse GitHub bağlantıyı keser ve teslimatı başarısız sayar. Stripe da karmaşık bir işleme başlamadan önce hızla başarılı bir durum kodu döndürmeyi ister; belgedeki örneğe göre muhasebe sisteminde faturayı ödendi olarak işaretlemeden önce 200 yanıtı verilmelidir.

İki belge de aynı çözümü önerir: gelen veriyi bir kuyruğa alıp arka planda eşzamansız işlemek. Stripe, olayları eşzamanlı işlemenin ani teslimat artışlarında ölçeklenme sorunlarına yol açabileceğini yazar.

### Aynı olayın iki kez gelmesine hazırlıklı olun

Stripe belgesine göre webhook uç noktaları aynı olayı zaman zaman birden fazla kez alabilir. Önerilen önlem, işlediğiniz olay kimliklerini kaydetmek ve daha önce kaydedilmiş olayları yeniden işlememektir. Bu yapılmazsa aynı ödeme için iki kez fatura kesmek ya da aynı müşteriye iki kez e-posta göndermek gibi hatalar oluşur.

### Sıraya güvenmeyin

Stripe olayların oluşturuldukları sırayla teslim edileceğini garanti etmez ve uç noktanızın olayları belirli bir sırada almaya bağımlı olmamasını ister. Belgedeki örnekte bir abonelik oluşturmak abonelik oluşturuldu, fatura oluşturuldu, fatura ödendi ve (bir tahsilat varsa) tahsilat oluşturuldu olaylarını üretebilir; bunların size bu sırayla ulaşacağı garanti değildir. Belge, olayların zaman damgalarının saniye çözünürlüğünde tutulduğunu ve farklı olayların aynı zaman damgasını paylaşabileceğini, bu yüzden oluşturulma zamanının sırayı ya da bir olayın daha önce işlenip işlenmediğini belirlemek için kullanılmaması gerektiğini de ekler.

### Kaçırılan teslimatları telafi edin

Stripe canlı modda teslim edemediği olayları üç güne kadar, giderek artan aralıklarla yeniden dener. GitHub ise sunucunuz çökerse, yeniden ayağa kalktığında kaçırılan webhook'ları yeniden teslim ettirmenizi önerir. Her sağlayıcının tekrar politikası farklıdır; kullandığınız sistemin belgesine bakın.

### Güvenlik ve ağ ayarlarını unutmayın

GitHub belgesi, webhook teslimatlarının kullandığı IP adreslerini sunucunuzda bir izin listesine eklemenin sahte istekleri engelleyebileceğini, ancak GitHub'ın IP adreslerini zaman zaman değiştirdiği için listenin düzenli güncellenmesi gerektiğini yazar. Ayrıca yakalanmış bir teslimatın kötü niyetli biri tarafından yeniden gönderilmesine (replay saldırısı) karşı, her teslimatta benzersiz olan teslimat kimliği başlığının kontrol edilmesini önerir. Stripe belgesine göre Rails ya da Django gibi her POST isteğinde CSRF belirteci arayan bir çatı kullanıyorsanız, webhook yolunu bu korumadan muaf tutmanız gerekebilir; aksi hâlde geçerli teslimatlar da reddedilir.

### İsteğin gerçekten kaynaktan geldiğini doğrulayın

Webhook adresi herkese açık olduğu için herkes oraya istek atabilir. GitHub, kimlik bilgisi gibi hassas bilgileri adresin içine koymamayı, bunun yerine teslimatların GitHub'dan geldiğini ve değiştirilmediğini doğrulamak için bir webhook gizli anahtarı (secret) kullanmayı önerir; sunucunun HTTPS kullanmasını da ister. Stripe imza doğrulamasını isteğin ham gövdesi ve imza başlığı üzerinden yapar ve kullandığınız çatının ham gövdeyi değiştirmemesi gerektiğini, aksi hâlde doğrulamanın başarısız olacağını yazar.

## Sıkça Sorulan Sorular

### Webhook bir API mi?

Webhook, API'nin ters yönde çalışan bir kullanımı gibi düşünülebilir: siz karşı sisteme istek atmazsınız, karşı sistem olay olduğunda size bir HTTP isteği gönderir. GitHub belgesi webhook'u API'yi aralıklarla çağırmanın alternatifi olarak tanımlar.

### Webhook almak için sunucu gerekir mi?

Evet, olayların gönderileceği ve internetten erişilebilen bir adres gerekir. Bu adres kendi sunucunuzda, bir bulut fonksiyonunda ya da n8n gibi bir otomasyon aracında olabilir.

### Bir webhook'a her olayı göndermek mantıklı mı?

Hayır. GitHub belgesi yalnız ihtiyaç duyduğunuz olaylara abone olmayı önerir; bu, sunucunuzun yapması gereken işi azaltır. Belgeye göre uygulamanız ayrıca gelen verinin olay türünü ve eylemini işlemeden önce kontrol etmelidir, çünkü yeni olay türleri ve eylemleri eklenebilir.

## Kaynaklar

Erişim tarihi: 8 Aralık 2026.

- [GitHub Docs, About webhooks](https://docs.github.com/en/webhooks/about-webhooks)
- [GitHub Docs, Best practices for using webhooks](https://docs.github.com/en/webhooks/using-webhooks/best-practices-for-using-webhooks)
- [Stripe Docs, Receive Stripe events in your webhook endpoint](https://docs.stripe.com/webhooks)
