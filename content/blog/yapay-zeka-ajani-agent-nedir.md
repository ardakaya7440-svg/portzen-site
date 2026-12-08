---
title: "Yapay Zekâ Ajanı (Agent) Nedir? Chatbot ve İş Akışından Farkı"
seoTitle: "Yapay Zekâ Ajanı Nedir? Chatbot'tan Farkı"
slug: "yapay-zeka-ajani-agent-nedir"
category: "ai"
description: "Yapay zekâ ajanı nedir, chatbot'tan ve önceden tanımlı iş akışından farkı ne? Ajan ne zaman gerekir, hangi riskleri taşır; Anthropic ve OWASP kaynaklarıyla."
keywords: ["yapay zeka ajanı nedir", "ai agent nedir", "ajan ile chatbot farkı", "agentic ai nedir", "yapay zeka ajanı riskleri"]
publishedAt: "2026-12-08"
updatedAt: "2026-12-08"
author: "Arda Kaya"
relatedServices: ["ai-bot", "yapay-zeka-ajani-hosting"]
---

# Yapay Zekâ Ajanı (Agent) Nedir? Chatbot ve İş Akışından Farkı

Yapay zekâ ajanı (agent), bir dil modelinin bir görevi nasıl yapacağına kendisi karar verdiği, hangi aracı ne zaman kullanacağını seçtiği ve her adımın sonucuna bakarak bir sonraki adımı belirlediği sistemdir. Anthropic'in Aralık 2024'te yayımladığı [etkili ajanlar oluşturma yazısı](https://www.anthropic.com/engineering/building-effective-agents) ajanları, dil modellerinin kendi süreçlerini ve araç kullanımlarını dinamik olarak yönettiği ve görevi nasıl yapacakları üzerinde kontrolü elinde tuttuğu sistemler olarak tanımlar.

"Ajan" sözcüğü bugün çok farklı ürünler için kullanılıyor; aynı yazı da bazı müşterilerin uzun süre bağımsız çalışan tamamen özerk sistemlere, bazılarının ise önceden tanımlı iş akışlarını izleyen uygulamalara ajan dediğini not eder. Bu yazı ayrımı netleştiriyor ve bir işletmenin ajana ne zaman ihtiyaç duyduğunu tartışıyor. Kaynaklar 8 Aralık 2026'da okundu; Anthropic yazısının başındaki not, yazıda anlatılan araç ekosisteminin Aralık 2024'ten bu yana çok değiştiğini belirtir.

## İş akışı ile ajan arasındaki fark

Anthropic her iki türü "ajan temelli sistemler" (agentic systems) başlığı altında toplar ama aralarına önemli bir çizgi çeker:

| | İş akışı (workflow) | Ajan (agent) |
|---|---|---|
| Adımları kim belirler | Önceden yazılmış kod yolları | Dil modeli, çalışırken |
| Öngörülebilirlik | Yüksek, iyi tanımlı görevlerde tutarlı | Daha düşük, esnek |
| Uygun olduğu durum | Alt görevleri önceden bilinen işler | Adım sayısının öngörülemediği açık uçlu işler |
| Maliyet ve gecikme | Daha düşük | Daha yüksek, hatalar birikebilir |

Basit bir örnekle: gelen e-postayı "iade", "teknik destek" ve "genel soru" olarak sınıflandırıp her birini farklı bir işleme gönderen sistem bir iş akışıdır. Yazı bu kalıba yönlendirme (routing) der ve müşteri hizmetleri sorgularını farklı süreçlere, istemlere ve araçlara yönlendirmeyi örnek verir. Müşterinin sorununu çözmek için hangi kayıtlara bakacağına, hangi aracı çağıracağına ve ne zaman bitireceğine kendisi karar veren sistem ise ajandır.

## Chatbot, iş akışı ve ajan aynı şey mi?

Değil, ama iç içe geçebilirler. Chatbot bir arayüz biçimidir: kullanıcı yazar, sistem yanıt verir. Arkasında tek bir model çağrısı, sabit bir iş akışı ya da bir ajan olabilir.

Anthropic yazısı müşteri desteğini ajanlar için doğal bir kullanım alanı olarak anar, çünkü destek konuşmaları doğal bir sohbet akışı izlerken dış bilgiye ve eylemlere erişim gerektirir. Yazıya göre müşteri verisini, sipariş geçmişini ve bilgi tabanı makalelerini getirmek için araçlar entegre edilebilir; iade yapmak ya da destek kaydını güncellemek gibi eylemler programla yürütülebilir ve başarı kullanıcının tanımladığı çözümlerle net biçimde ölçülebilir. Modelin bir aracı nasıl çağırdığını [araç çağırma yazımızda](/blog/tool-calling-fonksiyon-cagirma) anlattık.

## Bir ajan adım adım nasıl çalışır?

Anthropic'in tarifine göre ajanlar çoğu zaman şaşırtıcı derecede basit bir yapıya sahiptir: bir döngü içinde, ortamdan gelen geri bildirime göre araç kullanan dil modelleri. Akış kabaca şöyledir:

1. Ajan işe kullanıcıdan gelen bir komutla ya da onunla yapılan etkileşimli bir konuşmayla başlar.
2. Görev netleşince planlar ve bağımsız çalışır; gerekirse daha fazla bilgi ya da karar için kullanıcıya döner.
3. Her adımda ortamdan "gerçek durumu" alır, örneğin bir araç çağrısının ya da kod çalıştırmanın sonucunu, ve ilerlemesini buna göre değerlendirir.
4. Kontrol noktalarında ya da bir engelle karşılaştığında insan geri bildirimi için durabilir.
5. Görev tamamlanınca biter; kontrolü korumak için en fazla adım sayısı gibi durdurma koşulları da eklenir.

Anthropic'e göre bu sistemlerin temel yapı taşı, bilgi getirme (retrieval), araçlar ve bellek gibi eklerle güçlendirilmiş bir dil modelidir. Yazıya göre güncel modeller bu yetenekleri etkin biçimde kullanabilir: kendi arama sorgularını üretir, uygun aracı seçer ve hangi bilgiyi saklayacağına karar verir. Yazı, bu eklerin kullanım durumuna göre uyarlanmasını ve model için kolay, iyi belgelenmiş bir arayüz sunmasını önerir.

Ajanın araçlara standart bir yoldan bağlanması için kullanılan protokollerden biri Model Context Protocol'dür; [MCP yazımızda](/blog/model-context-protocol-nedir) ele aldık.

## Ajan ne zaman gerekir, ne zaman gerekmez?

Anthropic yazısının en dikkat çekici önerisi sadeliktir: dil modeliyle uygulama kurarken mümkün olan en basit çözümü bulmak ve karmaşıklığı yalnız gerektiğinde artırmak; bu, hiç ajan kurmamak anlamına da gelebilir. Yazıya göre ajan temelli sistemler genellikle daha iyi görev başarımı için gecikmeden ve maliyetten ödün verir. Birçok uygulama için tek bir model çağrısını bilgi getirme ve bağlam içi örneklerle iyileştirmek çoğu zaman yeterlidir.

Ajanlar ise yazıya göre gereken adım sayısını öngörmenin zor ya da imkânsız olduğu, sabit bir yolun kodlanamadığı açık uçlu problemler için uygundur. Bunun bir bedeli vardır: ajanların özerkliği daha yüksek maliyet ve birikerek büyüyen hatalar anlamına gelir. Anthropic bu yüzden yalıtılmış (sandbox) ortamlarda kapsamlı test ve uygun korkulukların kullanılmasını önerir.

Yazının ajan tasarımı için önerdiği üç ilke de bu çerçevededir: tasarımı basit tutmak, ajanın planlama adımlarını açıkça göstererek şeffaflığı öne almak ve araç belgelerini ve testlerini dikkatle hazırlamak.

## Ajanın riski nedir?

Ajan işlem yapabildiği için yanlış bir karar yalnız yanlış bir yanıt değil, yanlış bir eylem olur. OWASP'ın yapay zekâ uygulamaları risk listesinde bu risk [LLM06:2025 Aşırı Yetki (Excessive Agency)](https://genai.owasp.org/llmrisk/llm062025-excessive-agency/) adıyla yer alır. OWASP'a göre aşırı yetki, modelin beklenmedik, belirsiz ya da manipüle edilmiş çıktılarına yanıt olarak zarar verici eylemlerin yapılmasına izin veren zafiyettir. Tetikleyiciler arasında halüsinasyon ve doğrudan ya da dolaylı istem enjeksiyonu sayılır. Halüsinasyonu [ayrı bir yazıda](/blog/chatbot-halusinasyon-nedir) ele aldık.

OWASP'ın önerdiği önlemlerin çoğu tek bir ilkeye dayanır: en az yetki.

- Ajanın çağırabileceği uzantıları gerekli olan en aza indirmek; örneğin bir sistemin URL içeriği getirmesi gerekmiyorsa bu araç ona sunulmamalı.
- Uzantıların içindeki işlevleri de en aza indirmek; e-postaları özetleyen bir araç yalnız okuma yetkisine sahip olmalı, silme ya da gönderme işlevi içermemeli.
- Ürün önerisi yapan bir ajanın veritabanına yalnız okuma erişimiyle bağlanması gibi, diğer sistemlerdeki izinleri en aza indirmek.
- Yüksek etkili eylemlerden önce bir insanın onayını almak.
- Bir eylemin izinli olup olmadığına modelin karar vermesine güvenmek yerine yetkilendirmeyi arka plandaki sistemlerde uygulamak.

Ajanları kendi sunucunuzda çalıştırmayı düşünüyorsanız yalıtım ve izleme gereksinimlerini [ajan altyapısı yazımızda](/blog/yapay-zeka-ajanlari-icin-sunucu-altyapisi) anlattık.

## Sıkça Sorulan Sorular

### Ajan kurmak için hazır bir çatı (framework) kullanmalı mıyım?

Anthropic yazısı çatıların model çağırma ve araç tanımlama gibi temel işleri kolaylaştırdığını, ancak altta yatan istemleri ve yanıtları gizleyerek hata ayıklamayı zorlaştırabilen ek soyutlama katmanları oluşturduğunu yazar. Öneri, geliştiricilerin işe doğrudan model API'leriyle başlaması ve bir çatı kullanılıyorsa alttaki kodun anlaşılmasıdır.

### Her chatbot'u ajana dönüştürmek mantıklı mı?

Kaynaklar bunu önermez. Anthropic yazısına göre iyi tanımlı görevlerde iş akışları öngörülebilirlik ve tutarlılık sağlar, ajanlar ise esneklik ve modelin karar vermesi gerektiğinde daha iyi seçenektir.

### Ajanın sonsuza kadar çalışmasını nasıl önlerim?

Anthropic yazısı, görevin genellikle tamamlandığında sona erdiğini, ancak kontrolü korumak için en fazla adım sayısı gibi durdurma koşullarının eklenmesinin de yaygın olduğunu belirtir.

## Kaynaklar

Erişim tarihi: 8 Aralık 2026.

- [Anthropic, Building effective agents](https://www.anthropic.com/engineering/building-effective-agents) (19 Aralık 2024)
- [OWASP Gen AI Security Project, LLM06:2025 Excessive Agency](https://genai.owasp.org/llmrisk/llm062025-excessive-agency/)
