---
title: "Bağlam Penceresi Nedir? Yapay Zekâ Modelinin Çalışma Belleği ve Sınırları"
seoTitle: "Bağlam Penceresi (Context Window) Nedir?"
slug: "baglam-penceresi-nedir"
category: "ai"
description: "Bağlam penceresi nedir, neler sayılır, dolunca ne olur? Claude belgelerine göre bağlam sınırları, context rot, özetleme ve not tutmayla uzun konuşmalar."
keywords: ["bağlam penceresi nedir", "context window nedir", "context rot", "llm bağlam sınırı", "yapay zeka ajanı bağlam yönetimi"]
publishedAt: "2026-12-09"
updatedAt: "2026-12-09"
author: "Arda Kaya"
relatedServices: ["yapay-zeka-ajani-hosting", "ai-bot"]
---

# Bağlam Penceresi Nedir? Yapay Zekâ Modelinin Çalışma Belleği ve Sınırları

Bağlam penceresi (context window), bir dil modelinin cevap üretirken başvurabildiği metnin tamamıdır ve üretilen cevabın kendisi de buna dahildir. [Anthropic'in Claude belgesine](https://platform.claude.com/docs/en/build-with-claude/context-windows) göre bağlam penceresi, modelin eğitildiği büyük veri kümesinden farklıdır; modelin bir tür "çalışma belleği"dir. Belge, daha büyük bir bağlam penceresinin modelin daha karmaşık ve uzun istemleri işlemesini sağladığını, ama daha fazla bağlamın kendiliğinden daha iyi olmadığını da ekler.

Bu yazı bir işletme sahibinin ya da yapay zekâ ajanı kuran bir ekibin bilmesi gerekenleri dört soru etrafında topluyor: pencereye ne girer, büyüklüğü nedir, neden "her şeyi koymak" iyi bir fikir değildir ve uzun konuşmalar nasıl yönetilir. Örnekler Claude belgelerinden gelir; ilkeler diğer büyük dil modelleri için de geçerli olabilir, ama ayrıntılar sağlayıcıya göre değişir. Kaynaklar 9 Aralık 2026'da okundu.

## Pencereye ne girer?

Claude belgesine göre istekteki her şey bağlam penceresine sayılır:

- Sistem istemi (system prompt).
- Konuşmadaki her mesaj; araç sonuçları, görseller ve belgeler dahil.
- Araç tanımları.
- Modelin o turda ürettiği çıktı; genişletilmiş düşünme (extended thinking) dahil.

Belgeye göre konuşma ilerledikçe her kullanıcı mesajı ve model cevabı pencerede birikir ve önceki turlar olduğu gibi korunur. Her turun girdisi önceki konuşma geçmişinin tamamı artı yeni kullanıcı mesajıdır; modelin ürettiği cevap da bir sonraki turun girdisinin parçası olur. Belge, her cevabın isteğin ne kadar tükettiğini `usage` alanında bildirdiğini de yazar.

Bunun pratik sonucu şudur: bir müşteri hizmetleri botunda konuşma uzadıkça her yeni mesaj, öncekilerin hepsini yeniden taşır. Bağlamın ölçü birimi tokendır; tokenın ne olduğunu ve maliyetle ilişkisini [token nedir yazımızda](/blog/token-nedir-llm-maliyeti) anlattık.

İstem önbelleği (prompt caching) bu tabloyu değiştirmez. Belgeye göre önbelleğe alınmış istem önekleri yine bağlam penceresinde yer kaplar; önbellek bu tokenlar için ne ödediğinizi değiştirir, sayılıp sayılmadıklarını değil.

## Pencere ne kadar büyük?

Claude belgesine göre 9 Aralık 2026 itibarıyla Claude Opus 5.5, Claude Sonnet 5.5 ve belgede sayılan diğer bazı modellerin bağlam penceresi 1 milyon token, diğer Claude modellerininki 200 bin tokendır. 1 milyon tokenlık bir modele yapılan tek bir istek en fazla 128 bin token çıktı üretebilir. Belge, tek bir istekte en fazla 600 görsel ya da PDF sayfası gönderilebildiğini (200 bin tokenlık modellerde 100) ve çok sayıda görsel ya da büyük belge gönderildiğinde token sınırından önce istek boyutu sınırına ulaşılabileceğini de not eder.

Bu sayılar model sürümleriyle değişir; bir proje planlarken güncel model tablosuna bakmak gerekir.

## Neden "her şeyi koymak" iyi bir fikir değil?

Claude belgesine göre token sayısı arttıkça doğruluk ve hatırlama zayıflar; bu olguya "context rot" (bağlam çürümesi) denir. Anthropic'in [bağlam mühendisliği yazısı](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents) bunu "samanlıkta iğne" türü testlere dayandırır: bağlam penceresindeki token sayısı arttıkça modelin bu bağlamdan bilgiyi doğru hatırlama yeteneği azalır.

Aynı yazı büyük dil modellerinin, sınırlı çalışma belleği olan insanlar gibi, büyük miktarda bağlamı işlerken harcadıkları bir "dikkat bütçesi" olduğunu söyler. Yazıya göre iyi bağlam mühendisliği, istenen sonucun olasılığını en üst düzeye çıkaran, sinyali yüksek en küçük token kümesini bulmaktır.

Bir işletme botu için bunun anlamı somuttur: tüm ürün kataloğunu, tüm sözleşmeleri ve tüm geçmiş yazışmaları her isteğe eklemek hem pencereyi doldurur hem de modelin asıl gerekli bilgiyi bulmasını zorlaştırır. Bu cümle iki kaynağın ilkesini işletme senaryosuna uygulayan bizim yorumumuzdur. Bilgi tabanı tasarımını [AI chatbot bilgi tabanı yazımızda](/blog/ai-chatbot-bilgi-tabani), modelin bilgi uydurmasını [halüsinasyon yazımızda](/blog/chatbot-halusinasyon-nedir) ele aldık.

## Pencere dolunca ne olur?

Claude belgesine göre:

| Durum | Sonuç |
|---|---|
| Girdi tek başına pencereden büyük | API her modelde 400 `invalid_request_error` ("prompt is too long") döndürür |
| Girdi artı `max_tokens` pencereden büyük, Claude 4.5 ve sonrası | İstek kabul edilir; üretim sınıra ulaşırsa `model_context_window_exceeded` nedeniyle durur |
| Aynı durum, daha eski modeller | API doğrulama hatası döndürür |

Belge, sınırların içinde kalmak için mesaj göndermeden önce token sayma API'siyle kullanımın tahmin edilmesini önerir.

## Uzun konuşmalar ve ajanlar nasıl yönetilir?

Anthropic'in bağlam mühendisliği yazısı, uzun süre çalışan ajanlar için üç teknik sayar:

1. Özetleme (compaction): Yazıya göre bağlam penceresi sınırına yaklaşan bir konuşmayı özetleyip yeni bir bağlam penceresini bu özetle başlatmaktır. Yazı bunu uzun vadeli tutarlılık için genellikle ilk başvurulan yöntem olarak tanımlar. Claude belgesine göre API tarafında sunucu taraflı özetleme, Claude 4.6 ve sonraki modellerde beta olarak sunulur ve konuşmanın pencere sınırını aşarak sürmesini sağlar.
2. Yapılandırılmış not tutma: Yazıya göre ajanın bağlam penceresinin dışında kalıcı belleğe düzenli olarak notlar yazması ve bu notların daha sonra pencereye geri çekilmesidir.
3. Alt ajan mimarileri: Yazıya göre tek bir ajanın tüm projenin durumunu taşımaya çalışması yerine, odaklı işleri temiz bağlam pencereleriyle çalışan uzman alt ajanların üstlenmesidir.

Yazı bir de "tam zamanında" (just in time) bağlam yaklaşımını anlatır: tüm veriyi baştan yüklemek yerine ajan dosya yolları, kayıtlı sorgular ya da web bağlantıları gibi hafif tanımlayıcılar tutar ve veriyi gerektiğinde yükler.

Claude belgesi ayrıca bağlam düzenleme (context editing) seçeneklerini sayar: ajan iş akışlarında eski araç sonuçlarını temizlemek ve önceki turlardaki düşünme bloklarını yönetmek. Belgeye göre araç tanımlarının tükettiği bağlamı azaltmak için araç arama aracıyla tanımları ihtiyaç anına ertelemek de mümkündür.

Bu tekniklerin sunucu tarafında nasıl çalıştırıldığını [yapay zekâ ajanları için sunucu altyapısı yazımızda](/blog/yapay-zeka-ajanlari-icin-sunucu-altyapisi) anlattık.

## Sıkça Sorulan Sorular

### Model önceki konuşmayı "hatırlıyor" mu?

Kendiliğinden hatırlamaz. Claude belgesine göre her tur, önceki konuşma geçmişinin tamamını girdi olarak içerir; yani model önceki mesajları, uygulama onları her istekte yeniden gönderdiği için görür. Geçmiş gönderilmezse model onu göremez. Belge, claude.ai gibi sohbet arayüzlerinin bağlam penceresini "ilk giren ilk çıkar" mantığıyla da yönetebileceğini not eder.

### Düşünme (thinking) tokenları da pencereyi doldurur mu?

Claude belgesine göre düşünme etkin olduğunda düşünme tokenları dahil tüm girdi ve çıktı tokenları bağlam penceresi sınırına sayılır. Önceki turlardaki düşünme bloklarının pencerede kalıp kalmadığı ise modele bağlıdır: belgeye göre Opus 4.5 ve sonraki Opus modelleri ile Sonnet 4.6 ve sonraki Sonnet modelleri bu blokları varsayılan olarak korur, daha eski modellerde API bunları otomatik olarak çıkarır.

### Model pencerede ne kadar yer kaldığını biliyor mu?

Claude belgesine göre bu modele bağlıdır. Belgede yalnızca Claude Sonnet 4.5 ve Claude Haiku 4.5 için "bağlam farkındalığı" tanımlanır: bu modellere API her araç çağrısından sonra kalan kapasiteyi bildirir ve model uzun işleri kalan alana göre yönetebilir. Belgeye göre başka hiçbir model bu bilgiyi almaz; bir modele açık bir bütçe vermek için destekleyen modellerde beta durumundaki görev bütçeleri (task budgets) kullanılır.

### Bağlam penceresi büyük modeli seçmek her zaman daha mı iyi?

Belgelerin "daha fazla bağlam kendiliğinden daha iyi değildir" uyarısı burada da geçerlidir. Büyük pencere uzun bir belgeyi tek seferde işlemeye imkân verir, ama context rot nedeniyle pencereyi gereksiz içerikle doldurmak sonucu kötüleştirebilir.

## Kaynaklar

Erişim tarihi: 9 Aralık 2026.

- [Claude Platform Docs, Context windows](https://platform.claude.com/docs/en/build-with-claude/context-windows)
- [Anthropic Engineering, Effective context engineering for AI agents](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents)
