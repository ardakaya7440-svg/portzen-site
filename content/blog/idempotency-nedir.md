---
title: "Idempotency Nedir? Aynı İstek İki Kez Gelince Siparişin İki Kez Oluşmasını Önlemek"
seoTitle: "Idempotency Nedir? Idempotency-Key Rehberi"
slug: "idempotency-nedir"
category: "otomasyon"
description: "Bağlantı koptu, istek tekrarlandı, sipariş iki kez mi oluştu? Idempotency kavramı, HTTP yöntemleri, Idempotency-Key başlığı ve webhook tekrarları."
keywords: ["idempotency nedir", "idempotent nedir", "idempotency key", "api tekrar deneme", "webhook çift kayıt"]
publishedAt: "2026-12-09"
updatedAt: "2026-12-09"
author: "Arda Kaya"
relatedServices: ["otomasyon", "web-yazilim"]
---

# Idempotency Nedir? Aynı İstek İki Kez Gelince Siparişin İki Kez Oluşmasını Önlemek

Idempotency, bir işlemi birden fazla kez aynı biçimde yapmanın sonucunun, onu bir kez yapmakla aynı olması özelliğidir. HTTP standardı [RFC 9110](https://www.rfc-editor.org/rfc/rfc9110#section-9.2.2) bunu şöyle tanımlar: bir istek yönteminin aynı istekle birden fazla kez kullanılmasının sunucu üzerindeki amaçlanan etkisi, tek bir isteğin etkisiyle aynıysa o yöntem idempotent sayılır.

Kavram soyut görünür ama sonucu somuttur: ödeme formunda "Öde" düğmesine iki kez basılması, mobil bağlantının cevap gelmeden kopması ya da bir otomasyonun hata alıp isteği yeniden göndermesi, idempotency düşünülmemiş bir sistemde iki sipariş ya da iki tahsilat demektir. Bu yazı kavramı bir senaryo üzerinden anlatıyor. Kaynaklar 9 Aralık 2026'da okundu.

## Senaryo: bağlantı cevaptan önce koptu

Bir e-ticaret sitesinin ödeme sayfası, sipariş oluşturmak için kendi sunucusundaki bir API'ye `POST /siparisler` isteği gönderiyor. Sunucu siparişi oluşturuyor, ama cevap tarayıcıya ulaşmadan bağlantı kopuyor. Tarayıcı açısından durum belirsizdir: sipariş oluştu mu, oluşmadı mı?

RFC 9110 bu belirsizliği adıyla anar. Standarda göre idempotent yöntemler ayrı tutulur, çünkü istemci sunucunun cevabını okuyamadan bir iletişim hatası olursa istek otomatik olarak tekrarlanabilir. Standardın örneğinde istemci bir PUT isteği gönderir ve cevap gelmeden bağlantı kapanır; istemci yeni bir bağlantı kurup isteği tekrarlayabilir, çünkü özgün istek başarılı olmuş olsa bile tekrarın amaçlanan etkisi aynı olacaktır. Cevap farklı olabilir, etki değişmez.

POST için durum farklıdır. RFC 9110'a göre istemci, isteğin gerçekte idempotent olduğunu bilmesini sağlayacak bir yolu ya da özgün isteğin hiç uygulanmadığını anlayacak bir yolu yoksa, idempotent olmayan bir yöntemle yapılan isteği otomatik olarak tekrarlamamalıdır. Senaryomuzdaki ödeme sayfası tam olarak bu durumdadır: tekrar denerse iki sipariş oluşabilir, denemezse sipariş kaybolmuş gibi görünebilir.

## HTTP yöntemleri: hangileri idempotent?

| Yöntem | Güvenli (salt okunur) | Idempotent |
|---|---|---|
| GET, HEAD, OPTIONS, TRACE | Evet | Evet |
| PUT | Hayır | Evet |
| DELETE | Hayır | Evet |
| POST | Hayır | Hayır |
| PATCH | Hayır | Hayır, Idempotency-Key taslağına göre |

Tablonun ilk dört satırı RFC 9110'dandır: standarda göre GET, HEAD, OPTIONS ve TRACE güvenli yöntemlerdir; PUT, DELETE ve güvenli yöntemler idempotenttir. PATCH satırı, aşağıda anlatacağımız IETF taslağının POST ve PATCH'i idempotent olmayan yöntemler olarak anmasına dayanır.

Standart önemli bir sınır da çizer: idempotent olma özelliği yalnızca kullanıcının istediği etki için geçerlidir. Sunucu her isteği ayrı ayrı kaydedebilir, bir sürüm geçmişi tutabilir ya da idempotent bir istek için başka yan etkiler üretebilir. Yani `DELETE /urunler/42` isteğini üç kez göndermek ürünü bir kez siler, ama erişim günlüğünde üç satır oluşabilir.

Bir de güvenli yöntemlerin yanlış kullanımı vardır. RFC 9110'a göre içerik yönetim yazılımlarında `sayfa?do=delete` gibi sorgu parametreleriyle eylem yaptırmak yaygındır; böyle bir kaynak güvenli olmayan bir eylem yapıyorsa, kaynağın sahibi bu eylemi güvenli bir yöntemle (örneğin GET ile) erişildiğinde devre dışı bırakmak zorundadır. Aksi halde bağlantı kontrolü, ön yükleme ya da arama dizini oluşturma için her adrese GET isteği gönderen otomatik süreçler istenmeyen sonuçlar doğurur.

## Çözüm: Idempotency-Key başlığı

POST isteklerini güvenle tekrar edilebilir hale getirmenin yaygın yolu, istemcinin her işlem için benzersiz bir anahtar üretip isteğe eklemesidir. IETF'in HTTPAPI çalışma grubunda bunun için bir taslak standart hazırlanıyor: [The Idempotency-Key HTTP Header Field](https://datatracker.ietf.org/doc/html/draft-ietf-httpapi-idempotency-key-header). Taslağın 9 Aralık 2026'da okuduğumuz sürümü 09'dur ve henüz RFC değildir. Taslağa göre bu başlık, POST ya da PATCH gibi idempotent olmayan HTTP yöntemlerini hataya dayanıklı hale getirmek için kullanılabilir.

```http
POST /siparisler HTTP/1.1
Content-Type: application/json
Idempotency-Key: "8e03978e-40d5-43e8-bc93-6894a57f9324"

{"urun": "seramik-fincan", "adet": 2}
```

Taslağın temel kuralları şunlardır:

- Anahtarı istemci üretir. Anahtar benzersiz olmalı ve farklı içerikli başka bir istekle yeniden kullanılmamalıdır. Taslak UUID ya da benzeri rastgele bir değer önerir.
- Anahtar ilk kez görülüyorsa sunucu isteği normal biçimde işler.
- Özgün istek tamamlandıktan sonra aynı anahtarla tekrar gelirse sunucu, isteğin kullanıcının amacına uygun biçimde tamamlandığını gösteren bir cevap vermelidir.
- Özgün istek hâlâ işlenirken tekrar gelirse sunucu 409 Conflict cevabı vermelidir.
- Aynı anahtar farklı bir istek içeriğiyle gelirse sunucu 422 cevabı vermelidir.
- Anahtar gerektiren bir işlemde başlık eksikse sunucu 400 cevabı vermelidir.

Son iki kural için taslak "parmak izi" kavramını kullanır: sunucu istek içeriğinin bir özetini anahtarla birlikte saklayabilir ve aynı anahtar farklı içerikle geldiğinde bunu anlayabilir. Taslağa göre parmak izi kullanmayan bir sunucu, farklı içerikle yeniden kullanılan anahtarı fark edemez ve isteği tekrar olarak işler.

Anahtarların ömrü de belgelenmelidir. Taslağa göre sunucu anahtarlara süre sınırı koyabilir ve bu süre politikasını belgelerinde yayımlamalıdır.

## Gerçek bir uygulama: Stripe

Ödeme altyapıları bu yöntemi uzun süredir kullanır. [Stripe'ın API belgesine](https://docs.stripe.com/api/idempotent_requests) göre bir nesne oluştururken ya da güncellerken idempotency anahtarı kullanıldığında, bağlantı hatası olursa istek ikinci bir nesne oluşturma ya da güncellemeyi iki kez yapma riski olmadan tekrarlanabilir. Stripe'ın belgesindeki ayrıntılar taslakla büyük ölçüde örtüşür:

- Stripe da V4 UUID ya da çakışmayı önleyecek kadar rastgele bir dize önerir; anahtarlar en fazla 255 karakter olabilir. E-posta adresi gibi kişisel verilerin anahtar olarak kullanılmaması gerekir.
- API v1'de Stripe, uç nokta çalışmaya başladıktan sonra ilk isteğin durum kodunu ve gövdesini saklar; aynı anahtarla gelen tekrarlar, 500 hataları dahil, saklanan cevabı alır.
- Gelen parametreleri özgün istekle karşılaştırır ve farklıysa hata verir.
- Anahtarlar en az 24 saatlik olduktan sonra silinebilir; silinmiş bir anahtar yeniden kullanılırsa yeni bir istek oluşur.
- GET ve DELETE isteklerinde anahtar göndermenin etkisi yoktur, çünkü bu istekler tanım gereği idempotenttir.

## Webhook tarafı: aynı olay iki kez gelebilir

Idempotency yalnızca isteği gönderen taraf için değil, olayları alan taraf için de geçerlidir. [Stripe'ın webhook belgesine](https://docs.stripe.com/webhooks) göre webhook uç noktaları zaman zaman aynı olayı birden fazla kez alabilir. Stripe'ın önerisi, işlenen olay kimliklerini kaydetmek ve kaydedilmiş olayları yeniden işlememektir. Belge ayrıca olayların belirli bir sırayla gelmesine güvenilmemesini ve bir olayın işlenip işlenmediğine zaman damgasına bakarak karar verilmemesini söyler. Webhook'un nasıl çalıştığını [webhook nedir yazımızda](/blog/webhook-nedir), n8n'de nasıl karşılandığını [n8n webhook düğümü yazımızda](/blog/n8n-webhook-dugumu-kullanimi) anlattık.

Otomasyon akışlarında bunun pratik karşılığı, sipariş ya da ödeme olayını işlemeden önce olay kimliğini bir tabloda aramaktır: kimlik varsa akış durur, yoksa önce kimlik kaydedilir, sonra işlem yapılır. Bu sıralama Stripe'ın önerisini bir akış tasarımına çevirme biçimimizdir; kimliği kaydetme ile işlemi yapma arasında hata olursa ne olacağı ayrıca düşünülmelidir.

## Sıkça Sorulan Sorular

### Tekrar denemeyi hangi durumlarda yapmalıyım?

RFC 9110'a göre idempotent yöntemlerle yapılan istekler, cevap okunamadan bir iletişim hatası olduğunda tekrarlanabilir. Idempotent olmayan istekler ise ancak isteğin tekrarının güvenli olduğu biliniyorsa tekrarlanmalıdır; Idempotency-Key bu bilgiyi sağlamanın bir yoludur. Sunucu sizi hız sınırı nedeniyle reddediyorsa tekrar denemenin ayrı kuralları vardır; bunları [429 hatası yazımızda](/blog/api-rate-limit-429-hatasi) anlattık.

### Düğmeyi tıklandıktan sonra devre dışı bırakmak yetmez mi?

Çift tıklamayı azaltır, ama senaryodaki durumu çözmez: bağlantı cevaptan önce koptuğunda tarayıcı isteğin işlenip işlenmediğini bilemez. Sunucu tarafında bir anahtar kontrolü olmadan bu belirsizlik kalır.

### Anahtarı sunucu üretse olmaz mı?

Taslağa ve Stripe'ın belgesine göre anahtarı istemci üretir, çünkü amaç aynı işlemin tekrarlarını tanımaktır. İstemci aynı işlem için aynı anahtarı göndermelidir; her tekrar denemesinde yeni anahtar üretilirse sunucu bunları ayrı istekler olarak işler. Taslağa göre farklı anahtar taşıyan istekler, içerikleri aynı olsa bile ayrı istekler sayılır ve her biri işlenir.

## Kaynaklar

Erişim tarihi: 9 Aralık 2026.

- [RFC 9110, HTTP Semantics, 9.2 Common Method Properties](https://www.rfc-editor.org/rfc/rfc9110#section-9.2.2)
- [IETF, The Idempotency-Key HTTP Header Field (taslak, sürüm 09)](https://datatracker.ietf.org/doc/html/draft-ietf-httpapi-idempotency-key-header)
- [Stripe API Reference, Idempotent requests](https://docs.stripe.com/api/idempotent_requests)
- [Stripe Docs, Webhooks](https://docs.stripe.com/webhooks)
