---
title: "Araç Çağırma (Tool Calling) Nedir? Yapay Zekâ Sistemlerle Nasıl Konuşur"
seoTitle: "Araç Çağırma (Tool Calling) Nedir? Nasıl Çalışır"
slug: "tool-calling-fonksiyon-cagirma"
category: "ai"
description: "Araç çağırma (tool calling) nedir? Modelin sipariş sorgulama gibi işi nasıl istediğini, çağrıyı kimin çalıştırdığını ve neyi yönetebileceğinizi anlatıyoruz."
keywords: ["tool calling fonksiyon çağırma nedir", "araç çağırma nedir", "function calling nedir", "yapay zeka sipariş sorgulama", "llm araç kullanımı"]
publishedAt: "2026-12-01"
updatedAt: "2026-12-01"
author: "Arda Kaya"
relatedServices: ["ai-bot"]
---

# Araç Çağırma (Tool Calling) Nedir? Yapay Zekâ Sistemlerle Nasıl Konuşur

Müşteri sohbet kutusuna sipariş numarasını yazdığında model, çoğu kurulumda sipariş sisteminizi kendisi sorgulamaz. Sorgulanmasını isteyen yapılandırılmış bir çağrı üretir; çağrıyı sizin uygulamanız çalıştırır ve sonucu modele geri verir. Bu mekanizmaya araç çağırma denir.

Terim sağlayıcıya göre değişir. Anthropic belgesi "tool use"u (fonksiyon çağırma olarak da anılır), Claude'un sizin tanımladığınız ya da Anthropic'in sağladığı fonksiyonları çağırmasını sağlayan özellik olarak tanımlar ([Anthropic, Tool use](https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview)). OpenAI ve Google ise doğrudan "function calling" der. Google'ın tanımı kısadır: fonksiyon çağırma, modelleri dış araç ve API'lere bağlar ([Gemini API, Function calling](https://ai.google.dev/gemini-api/docs/function-calling.md.txt)). Belgelere 1 Aralık 2026'da bakıldı; parametre adları API sürümüne bağlıdır.

## Bir sipariş sorgusu adım adım nasıl ilerler?

Gemini belgesi akışı dört adımda anlatır. Sipariş sorgulama örneği bizim kurgumuzdur, adımlar belgedendir.

1. Fonksiyon bildirimini tanımlarsınız: adı, parametreleri ve amacı. Örnek: siparis_sorgula adlı, sipariş numarası alan bir fonksiyon.
2. Kullanıcının istemini fonksiyon bildirimleriyle birlikte modele gönderirsiniz.
3. Fonksiyon kodunu kendi uygulamanızda çalıştırırsınız. Gemini belgesine göre model fonksiyonu kendisi çalıştırmaz; ad ve argümanları çıkarmak, kodu çalıştırmak sizin sorumluluğunuzdur.
4. Sonucu modele geri gönderirsiniz ve model kullanıcıya uygun bir yanıt yazar.

Belge, bu sürecin birden çok turda tekrarlanabileceğini de söyler. Yani model sipariş durumunu aldıktan sonra bir başka fonksiyonu da isteyebilir.

## Model işlemi kendisi mi yapar?

Çoğunlukla hayır. Anthropic'te istemci araçları için Claude `tool_use` durdurma nedeniyle ve bir ya da birden fazla tool_use bloğuyla yanıt verir; kodunuz işlemi çalıştırır ve sonucu tool_result olarak geri gönderir. OpenAI da modelin bir fonksiyonu çağırdığında onu sizin çalıştırıp sonucu döndürmeniz gerektiğini yazar. Her çağrının bir kimliği (id), adı ve JSON olarak kodlanmış argümanları vardır; sonucu geri gönderirken bu kimlik kullanılır ([OpenAI, Function calling](https://platform.openai.com/docs/guides/function-calling)).

Bazı sağlayıcılar kendi sunucularında çalışan araçlar da sunar. Anthropic'in sunucu araçları buna örnektir: web_search, web_fetch, code_execution ve tool_search Anthropic'in altyapısında çalışır ve sonuçları siz çalıştırmayı yönetmeden görürsünüz; Anthropic araçları esas olarak kodun nerede çalıştığına göre ayırır. OpenAI belgesi de platformun web araması yapan, kod çalıştıran ya da bir MCP sunucusunun işlevlerine erişen yerleşik araçlar sağladığını söyler.

OpenAI'nin bir ayrıntısı uygulama kodunuzu doğrudan ilgilendirir: model yanıtı sıfır, bir ya da birden fazla çağrı içerebilir, bu yüzden birden fazla çağrı geldiğini varsaymak en iyi uygulamadır.

## Modelin araç çağırıp çağırmayacağını nasıl yönetirsiniz?

Her iki sağlayıcıda da `tool_choice` ayarı vardır. Anthropic'te varsayılan değer "auto"dur: Claude her turda araç çağırıp çağırmayacağına kendisi karar verir ve sabit bilgi, yaratıcı görev ve sohbet turlarında doğrudan yanıtlar. Araç çağrısını zorunlu kılmak için belge, istemle ikna etmeye çalışmak yerine tool_choice ayarını önerir. OpenAI'nin değerleri şöyledir:

| Değer | Etkisi (OpenAI belgesine göre) |
|---|---|
| auto (varsayılan) | Sıfır, bir ya da birden fazla fonksiyon çağırır |
| required | Bir ya da daha fazla fonksiyon çağırır |
| Belirli bir fonksiyon | Tam olarak bir fonksiyon çağrılır |
| allowed_tools | Çağrılabilecek araçları bir alt kümeyle sınırlar |
| "none" | Araç çağrısını kapatır, hiç fonksiyon verilmemiş gibi davranır |

OpenAI'de paralel çağrıları parallel_tool_calls: false ile kapatabilirsiniz; böylece sıfır ya da bir araç çağrılır.

## Model yanlış ya da eksik parametre gönderirse ne olur?

Araç çağırma, modelin doğru parametreyi bulacağı anlamına gelmez. Anthropic belgesine göre zorunlu bir parametre eksikse Claude Opus eksikliği fark edip sormaya çok daha yatkındır; Claude Sonnet ise sorabilir ama makul bir değer de tahmin edebilir. Belge bu davranışın özellikle belirsiz istemlerde ve daha az yetenekli modellerde garanti edilmediğini söyler. Bu model ailesine özgü bir gözlemdir, genel kural olarak okunmamalı.

Elinizdeki araçlar şunlardır:

- Şema uyumu. Anthropic'te özel araç tanımlarına `strict: true` eklemek, araç çağrılarının şemanızla tam uyumlu olmasını sağlar. OpenAI da strict modun fonksiyon çağrılarının şemaya en iyi çaba yerine güvenilir biçimde uymasını sağladığını yazar ve her zaman açık tutmayı önerir. Bu yalnız çağrının biçimini garanti eder; sipariş numarasının doğru sipariş numarası olduğunu garanti etmez.
- Açık tanım. OpenAI işlevi ve her parametreyi açık anlatmayı, sistem isteminde fonksiyonun ne zaman (ve ne zaman değil) kullanılacağını yazmayı önerir. Gemini belgesi de açık açıklamaları, boşluk ya da özel karakter içermeyen adları ve integer, string, enum gibi güçlü tipleri sayar.
- Bildiğiniz değeri modele doldurtmamak. OpenAI, zaten bildiğiniz argümanları modele doldurtmak yerine kodla geçirmeyi, her zaman art arda çağrılan fonksiyonları birleştirmeyi önerir.
- Çalıştırmadan önce doğrulama. Gemini belgesi fonksiyon çağrılarını çalıştırmadan önce doğrulamayı, sağlam hata yönetimini ve dış API'ler için uygun kimlik doğrulamayı sayar. Bizim çıkarımımız şu: sipariş numarasını kendi veritabanınızda aramadan önce biçimini ve kullanıcının o siparişe erişim hakkını kendi kodunuzda denetleyin.

## Kaç araç tanımlamalısınız?

Sağlayıcılar küçük bir küme önerir, ama sayılar yumuşak önerilerdir ve sağlayıcıya özgüdür. OpenAI, bir turun başında erişilebilir fonksiyon sayısını 20'den az tutmayı hedeflemeyi "yumuşak bir öneri" olarak söyler. Gemini belgesi aktif araç kümesini en fazla 10-20 tutmayı önerir. Bunları genel bir eşik olarak okumayın.

Araç tanımlarının bir de maliyeti vardır: OpenAI'ye göre tanımlar girdi token'ı olarak faturalanır. Ayrıntısı [token ve maliyet yazısında](/blog/token-nedir-llm-maliyeti) anlatılıyor.

## Yazma ya da silme yetkisi veren araç neden ayrı dikkat ister?

Okuma yapan bir araçla (sipariş durumunu görmek) kayıt değiştiren ya da silen bir araç aynı risk düzeyinde değildir. Kurgusal bir örnek: modele sipariş iptal eden bir fonksiyon verdiniz ve model belirsiz bir mesajdan yanlış sipariş numarasıyla iptal çağrısı üretti. Bu örnekte iki ayrı kontrol gerekir. Doğrulama, sizin kodunuzun yaptığı denetimdir: numara biçimi ve kullanıcının o siparişe erişim hakkı. Onay ise bir insanın kararıdır: siparişin sahibi olan kullanıcı ya da yetkili bir çalışan iptali, araç çalışmadan önce onaylar. İkisi birbirinin yerine geçmez. OWASP'a göre bu tür zararlı eylemler yalnız modelin yanılmasından değil, kötü niyetli bir kullanıcının yönlendirmesiyle (prompt injection) manipüle edilmiş çıktılardan da doğabilir.

OWASP bu riski LLM06:2025 "Aşırı Özerklik" (Excessive Agency) maddesinde toplar; kökleri aşırı işlevsellik, aşırı yetki ve aşırı özerkliktir. Maddenin genel çerçevesi ve ajans seçerken sorulacak yetki soruları [yapay zekâ otomasyon ajansı yazısında](/blog/yapay-zeka-otomasyon-ajansi-ne-yapar) anlatılıyor. Araç çağırma tarafında OWASP şunları sayar:

1. Modele açtığınız araç sayısını ve her aracın işlevselliğini en aza indirin. Yalnız okuma gereken yerde yazma ya da silme yapabilen bir araç vermeyin.
2. Açık uçlu araçlardan kaçının. OWASP örnek olarak kabuk komutu çalıştıran ya da herhangi bir URL getiren araçları verir.
3. Araçları kullanıcının bağlamında çalıştırın; yani çağrı o kullanıcının sahip olduğu yetkiyle sınırlansın.
4. Yüksek etkili eylemlerden önce bir insanın onayını isteyin (OWASP'ın "Require user approval" önlemi). OWASP'ın örneği, kullanıcıdan hiçbir onay almadan belge silen bir araçtır.
5. Tam aracılık (complete mediation) uygulayın: bir eylemin izinli olup olmadığına LLM'in değil, aşağı akış sistemin karar vermesini sağlayın.
6. Araç etkinliğini günlüğe alıp izleyin ve hız sınırı uygulayın. OWASP'a göre bu ikisi riski önlemez, yalnız verebileceği zararı sınırlar.

Bu liste OWASP'ın 2025 sürümüdür. OWASP'ın 2026 listesinde aynı risk LLM03:2026 Excessive Agency adıyla yer alır; LLM06 numarası 2026 listesinde Unbounded Consumption'a aittir. Kaynaklar: [OWASP, LLM06:2025](https://genai.owasp.org/llmrisk/llm062025-excessive-agency/), [OWASP, LLM03:2026](https://genai.owasp.org/llm2026/llm032026-excessive-agency/).

## Başlamadan önce araç envanterinizi çıkarın

Bir sonraki somut adım, modele açacağınız her araç için tek satırlık bir not yazmaktır: aracın adı, okuyor mu yazıyor mu, hangi kullanıcının yetkisiyle çalışıyor, çağrıdan önce hangi doğrulamadan geçiyor. Yazma yapan satırlar için insan onayı gerekip gerekmediğini işaretleyin. Kavramın genel çerçevesi için [yapay zekâ otomasyonu nedir](/blog/yapay-zeka-otomasyonu-nedir) yazısına bakabilirsiniz.

## Sıkça Sorulan Sorular

### Fonksiyon çağırma ile araç kullanımı aynı şey mi?

Anthropic belgesi araç kullanımını "fonksiyon çağırma olarak da anılır" diye tanımlar. OpenAI ve Gemini belgeleri doğrudan "function calling" terimini kullanır. Parametre ve alan adları ise her sağlayıcıda farklıdır.

### Araç çağırma modelin yanıtlarını doğru yapar mı?

Hayır. Strict mod çağrının şemaya uymasını sağlar; model yine de eksik bir parametre için makul görünen bir değer tahmin edebilir. Gemini belgesi çalıştırmadan önce doğrulamayı en iyi uygulama olarak sayar; bu, doğruluk riskini azaltır, garanti etmez.

### Gemini'de fonksiyon çağırmanın kullanım alanları nelerdir?

Google belgesi üç ana kullanımı sayar: eylem almak (randevu planlamak, fatura oluşturmak, e-posta göndermek, akıllı ev cihazını kontrol etmek), bilgiyi artırmak (veritabanı, API ve bilgi tabanlarından bilgi almak) ve yetenekleri genişletmek (hesap makinesi kullanmak, grafik oluşturmak).

### Araç çağırma güvenli midir?

OWASP riski aşırı işlevsellik, izin ve özerkliğe bağlar; önlemler araçların kapsamını ve izinlerini daraltmaya ve yüksek etkili eylemlerden önce insan onayı istemeye dayanır.

## Kaynaklar

- Claude Platform Docs, [Tool use with Claude](https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview) (erişim: 1 Aralık 2026)
- OpenAI API Docs, [Function calling](https://platform.openai.com/docs/guides/function-calling) (erişim: 1 Aralık 2026)
- Google AI for Developers, [Function calling with the Gemini API](https://ai.google.dev/gemini-api/docs/function-calling.md.txt) (erişim: 1 Aralık 2026)
- OWASP Gen AI Security Project, [LLM06:2025 Excessive Agency](https://genai.owasp.org/llmrisk/llm062025-excessive-agency/) (erişim: 1 Aralık 2026)
- OWASP Gen AI Security Project, [LLM03:2026 Excessive Agency](https://genai.owasp.org/llm2026/llm032026-excessive-agency/) (erişim: 7 Aralık 2026)
