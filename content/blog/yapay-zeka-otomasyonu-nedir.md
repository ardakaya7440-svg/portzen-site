---
title: "Yapay Zekâ Otomasyonu Nedir? Hangi İşe Uygun, Hangisine Değil"
seoTitle: "Yapay Zekâ Otomasyonu Nedir? Uygun ve Uygun Olmayan İşler"
slug: "yapay-zeka-otomasyonu-nedir"
category: "otomasyon"
description: "Yapay zekâ otomasyonu nedir, kural tabanlı otomasyondan farkı ne, hangi işlerde işe yarar ve hangi adımlarda insan onayı gerekir? Kavramın sınırları."
keywords: ["yapay zeka otomasyonu nedir", "ai otomasyonu nedir işletme", "kural tabanlı otomasyon farkı", "otomasyon hangi işe uygun", "yapay zeka otomasyonu insan onayı"]
publishedAt: "2026-12-01"
updatedAt: "2026-12-01"
author: "Arda Kaya"
relatedServices: ["otomasyon", "ai-bot"]
---

# Yapay Zekâ Otomasyonu Nedir? Hangi İşe Uygun, Hangisine Değil

Yapay zekâ otomasyonu, tekrar eden bir işin adımlarını bir iş akışı aracına devretmek ve kuralla yazılamayan adımları (bir mesajı sınıflandırmak, cevap taslağı yazmak, bir metni özetlemek) büyük dil modeline yaptırmaktır. Bu tanım bizim cümlemizdir; resmî bir tanıma ulaşamadık. Araç tarafından bir örnek: n8n belgeleri n8n'i, yapay zekâ özelliklerini iş süreci otomasyonuyla birleştiren, fair-code lisanslı bir iş akışı otomasyon aracı olarak tanıtır ([n8n belgeleri](https://docs.n8n.io/)).

Otomasyonu bir ajansa yaptırmayı düşünüyorsanız seçim ölçütleri [yapay zekâ otomasyon ajansı ne yapar ve nasıl seçilir](/blog/yapay-zeka-otomasyon-ajansi-ne-yapar) yazısında. Aşağıda işin kendisi, yani kavram ve sınırları var.

## Kural tabanlı otomasyon ile yapay zekâ otomasyonu arasındaki fark nedir?

Kural tabanlı otomasyon, koşulu siz yazdığınız için aynı girdiye aynı çıktıyı verir; yapay zekâ otomasyonu ise bir adımda dil modelinin ürettiği, önceden bire bir kestirilemeyen bir çıktıya dayanır.

"Forma randevu kutusu işaretlenirse takvime kayıt aç" kural tabanlı bir adımdır. "Müşterinin serbest yazdığı mesajın şikâyet mi soru mu olduğuna karar ver" ise kuralla yazması zor olduğu için modele bırakılan bir adımdır. İki örnek de açıklama içindir.

Bu bölümdeki ve sonraki bölümlerdeki yorumlar kaynaklı bir standart değil, bizim değerlendirmemizdir. Buna göre akışın iskeletini kuralla yazmak, modeli ise yalnızca metin anlama ya da üretme adımında çalıştırmak genellikle daha sağlıklıdır: neyin ne zaman olacağı sizde kalır, model kuralla çözemediğiniz yerde devreye girer.

Fark hatanın görünüşünü de değiştirir. Yanlış yazılmış bir kural her seferinde aynı biçimde hata verir ve bulunur. Model adımında ise çıktı yanlış olduğu halde makul görünebilir. Anthropic'in belgesine göre en gelişmiş dil modelleri bile olgusal olarak yanlış ya da bağlamla tutarsız metin üretebilir; belirsizliğe izin vermek, doğrudan alıntıyla temellendirmek ve atıfla doğrulamak riski azaltır ama tümüyle ortadan kaldırmaz ve kritik bilgilerin her zaman doğrulanması gerekir ([Anthropic, Reduce hallucinations](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations)). OpenAI'nin güvenlik belgesi de mümkün olduğunda çıktıların kullanılmadan önce bir insan tarafından gözden geçirilmesini önerir ([OpenAI, Safety best practices](https://developers.openai.com/api/docs/guides/safety-best-practices)).

## Yapay zekâ otomasyonu nasıl çalışır?

Bir olay akışı başlatır, adımlar sırayla çalışır, model gereken adımda devreye girer ve riskli bir adımdan önce akış bir insanın onayını bekler. Aşağıdaki akış kurgusaldır; gerçek bir işletmeye ait değildir.

1. Tetikleyici: İşletmenin e-posta kutusuna yeni bir müşteri mesajı gelir.
2. Hazırlık: Akış mesajın metnini ve gerekli kayıtları toplar.
3. Model adımı: Dil modeli mesajı "soru", "şikâyet", "randevu isteği" gibi bir sınıfa ayırır ve cevap taslağı yazar.
4. İnsan onayı: Taslak müşteriye gitmeden önce yetkili kişi onaylar ya da reddeder.
5. Eylem: Onaylanan cevap gönderilir, kayıt güncellenir.
6. Kayıt: Çalışmanın sonucu ve varsa hata saklanır.

Dördüncü adım araçlarda karşılık bulur: n8n, bir yapay zekâ ajanının belirli bir aracı çalıştırmadan önce insan onayı beklemesine izin verir ([n8n, Human-in-the-loop for AI tool calls](https://docs.n8n.io/advanced-ai/human-in-the-loop-tools/)). Bu onayın kurulumunu sosyal medya örneğiyle [sosyal medyayı yapay zekâ ile otomatikleştirme](/blog/sosyal-medyayi-yapay-zeka-ile-otomatiklestirme) yazısında adım adım anlattık. Altıncı adımın karşılığı n8n'de yürütme kaydıdır ([n8n, Executions](https://docs.n8n.io/workflows/executions/)); hata ve yürütme ayrıntıları ajans yazısında.

Önemli olan, hangi adımın dördüncü adımdaki gibi insanı bekleyeceğine sizin karar vermenizdir.

## Hangi işler yapay zekâ otomasyonuna uygun, hangileri değil?

İşin tekrar edip etmediğine, doğru sonucun bir kurala ya da örneğe bağlanıp bağlanamadığına ve yanlış olursa zararın küçük ve geri alınabilir olup olmadığına bakın. Aşağıdaki tablo bu ölçütlere göre bir sınıflamadır.

| İş türü | Örnek | Değerlendirme |
|---|---|---|
| Sık tekrar eden, kuralı net, hatası ucuz | Gelen mesajı konusuna göre etiketlemek, haftalık raporu derlemek | İlk aday; model çalışsın, sonucu aralıklarla örnekleyin |
| Yargı gerektiren | Bir şikâyette ne cevap verileceği, istisnai bir müşteri talebi | Model taslak hazırlasın, karar insanda kalsın |
| Yüksek etkili, geri alınması zor | Para iadesi, sözleşme, hukuki, finansal ya da sağlıkla ilgili karar | İnsan onayı şart; modele doğrudan eylem yetkisi vermeyin |

Üçüncü satırın dayanağı OWASP'ın önerisidir: OWASP GenAI Security Project, yüksek etkili eylemlerden önce bir insanın onayını şart koşmayı ve modelin çağırabileceği uzantılara verilen yetkileri gereken en aza indirmeyi önerir ([OWASP, LLM06:2025 Excessive Agency](https://genai.owasp.org/llmrisk/llm062025-excessive-agency/)). Hangi eylemin yüksek etkili sayılacağını OWASP belirlemez; bu işletmenin kararıdır. Yetki sınırlama ayrıntıları ajans yazısında geçiyor.

Girdi verisi dağınık ya da eksikse modelden iyi sonuç beklemeyin; önce veriyi düzenleyin.

## Yapay zekâ otomasyonu hakkında hangi beklentiler yanlış yönlendirir?

Modelin her zaman doğru söylediği, otomasyonun bir kez kurulunca bittiği ve otomasyonun insanı devre dışı bıraktığı beklentileri yanlış yönlendirir.

### Model her zaman doğru söyler

Söylemez; yukarıdaki Anthropic belgesi bunu açıkça yazıyor. Fiyat, tarih, sipariş durumu gibi müşteriye gidecek bilgileri modelin hafızasından değil, kendi kaydınızdan çekmeniz bu yüzden önemlidir.

### Kurdum, bitti

n8n belgeleri güvenilir yapay zekâ iş akışları için değerlendirmeler (evaluations) kullanılmasını önerir ([n8n, Advanced AI](https://docs.n8n.io/advanced-ai/)). Kurulum başlangıçtır: çıktıların kalitesini ölçmek, hata kayıtlarını okumak ve akışı gerektiğinde değiştirmek işin devam eden parçasıdır.

### Otomasyon insanı devre dışı bırakır

İyi kurulmuş bir otomasyonda rutin yazma ve sınıflama işi akışa geçer; onay ve istisna kararı insanda kalır. İnsan kaybolmaz, kontrol noktasına kayar. OpenAI ve OWASP belgelerinin insan gözden geçirmesini önermesi bu yaklaşımla uyumludur.

## Başlamadan önce hangi beş soruyu yanıtlamalısınız?

Hangi işi, kim sorumlu olarak, hangi veriyle, hangi onay noktalarıyla ve nasıl ölçerek devredeceğinizi yazılı hale getirin.

1. Hangi işi devrediyorsunuz ve bu iş tekrar ediyor mu?
2. Akışın sahibi kim; hata olursa kimin telefonu çalacak?
3. Hangi adımlar insan onayı bekleyecek, hangi eylemler modele hiç açılmayacak?
4. Veri hangi model sağlayıcısına gidiyor ve o sağlayıcının veri politikası ne diyor? Kişisel veri işleyen işlerde başlamadan önce yetkili kaynaktan doğrulama alın; bu yazı o konuyu kapsamıyor.
5. Çalıştığını nasıl ölçeceksiniz; hangi sıklıkla çıktılardan örnek okuyacaksınız?

Aynı çerçevenin iki ayrı alanda uygulanışı için [yapay zekâ randevu sistemi kime uygun](/blog/yapay-zeka-randevu-sistemi-kime-uygun) yazısına bakabilirsiniz.

## Bu kavrama ne zaman ihtiyacınız yoktur?

İşiniz seyrek tekrar ediyorsa, her seferinde yargı gerektiriyorsa ya da hatası geri alınamıyorsa yapay zekâ otomasyonuna ihtiyacınız yoktur; böyle bir işte önce yazılı bir kuralla ve elle düzgün çalışmak gerekir. Kuralı net bir iş için model gerektirmeyen, yalnızca kuralla çalışan bir iş akışı da yeterli olabilir. Yapay zekâ otomasyonu bu iki durumun üstüne eklenen ve ek denetim isteyen bir katmandır.

## Sıkça Sorulan Sorular

### Verilerim yapay zekâ eğitiminde kullanılır mı?

OpenAI belgesi, 1 Mart 2023 itibarıyla OpenAI API'sine gönderilen verinin, açıkça katılım (opt-in) sağlanmadıkça modelleri eğitmek ya da iyileştirmek için kullanılmadığını söyler; bu yalnızca API için geçerlidir. Kötüye kullanım izleme günlükleri varsayılan olarak oluşturulur ve yasal zorunluluk ya da zararı önleme gibi istisnalar dışında en çok 30 gün tutulur. Sıfır veri saklama (Zero Data Retention) varsayılan bir ayar değildir; OpenAI'nin önceden onayını ve ek şartların kabulünü ister ([OpenAI, Data controls](https://developers.openai.com/api/docs/guides/your-data)). Bilgi 1 Aralık 2026'da okunan sayfaya dayanır ve değişebilir; başka sağlayıcıların politikalarını incelemedik.

### Bir iş akışı birden fazla model sağlayıcısını kullanabilir mi?

n8n belgelerine göre araç, OpenAI, Anthropic ve Google gibi farklı büyük dil modeli sağlayıcılarını bağlayan yapay zekâ iş akışları kurmaya izin verir. Seçimi veri politikası ve işin gerektirdiği kalite gibi ölçütlerle yapmanız genellikle yerinde olur.

### Maliyet hangi kalemlerden oluşur?

Üç kalem düşünün: iş akışı aracının planı, model sağlayıcısının kullanımı ve kurulum ile izleme emeği. Kaynaklı tek ayrıntı birincisine dair: n8n belgesine göre plan kotasına yalnızca üretim yürütmeleri sayılır ([n8n, Executions](https://docs.n8n.io/workflows/executions/)). Diğer iki kalem için doğrulanmış bir rakamımız yok ve bu yazıda tutar vermiyoruz; araç ve sağlayıcı belli olunca satıcının güncel sayfasına bakın.

## Kaynaklar

Erişim tarihi: 1 Aralık 2026.

- [n8n Docs, ana sayfa](https://docs.n8n.io/)
- [n8n Docs, Human-in-the-loop for AI tool calls](https://docs.n8n.io/advanced-ai/human-in-the-loop-tools/)
- [n8n Docs, Executions](https://docs.n8n.io/workflows/executions/)
- [n8n Docs, Advanced AI](https://docs.n8n.io/advanced-ai/)
- [OWASP GenAI Security Project, LLM06:2025 Excessive Agency](https://genai.owasp.org/llmrisk/llm062025-excessive-agency/)
- [OpenAI, Safety best practices](https://developers.openai.com/api/docs/guides/safety-best-practices)
- [OpenAI, Data controls in the OpenAI platform](https://developers.openai.com/api/docs/guides/your-data)
- [Anthropic, Reduce hallucinations](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations)
