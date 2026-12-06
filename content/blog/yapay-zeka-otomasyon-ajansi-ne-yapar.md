---
title: "Yapay Zekâ Otomasyon Ajansı Ne Yapar? Nasıl Seçilir"
seoTitle: "Yapay Zekâ Otomasyon Ajansı Ne Yapar?"
slug: "yapay-zeka-otomasyon-ajansi-ne-yapar"
category: "otomasyon"
description: "Yapay zekâ otomasyon ajansı iş akışını kurar, hatayı izler, onay noktalarını ve yetkileri tanımlar. Ajans seçerken sorulacak sorular ve durum bazlı yönlendirme."
keywords: ["yapay zeka otomasyon ajansı ne yapar", "ai otomasyon ajansı nedir", "otomasyon ajansı nasıl seçilir", "yapay zeka otomasyon ajansı seçimi"]
publishedAt: "2026-12-01"
updatedAt: "2026-12-01"
author: "Arda Kaya"
relatedServices: ["otomasyon", "ai-bot"]
---

# Yapay Zekâ Otomasyon Ajansı Ne Yapar? Nasıl Seçilir

Bir yapay zekâ otomasyon ajansını değerlendirirken iki şeyi yazılı isteyin: otomasyon hata verdiğinde ne olacağını ve hangi adımların bir insanın onayına bağlı olacağını. Kurulumun sonunda neyin kimde kalacağı ise ayrıca sözleşmeye yazılmalıdır. Yazıdaki örnekler n8n belgelerine dayanıyor; kurulumunuzda başka bir araç kullanılıyorsa aynı soruları o aracın belgesine göre sorun.

## Yapay zekâ otomasyon ajansı ne yapar?

Biz yapay zekâ otomasyon ajansını şöyle tanımlıyoruz: işletmenin tekrarlayan işlerini, yapay zekâ özelliklerinden de yararlanarak bir iş akışına çeviren, bu akışı kuran ve çalışır tutan hizmet sağlayıcıdır. Bu tanım bize aittir; terim için bir kurum tanımına dayanmıyoruz.

Ajansın işi, otomasyon platformlarının sunduğu parçaları sizin sürecinize göre birleştirmektir. n8n'in belgeleri aracı, yapay zekâ özelliklerini iş süreci otomasyonuyla birleştiren, "fair-code" lisanslı bir iş akışı otomasyon aracı olarak tanımlar ve bulutta ya da kendi sunucuda kurulum seçenekleri sunar ([n8n Docs](https://docs.n8n.io/)). Hata yönetimi, bağlantı kimlik bilgilerinin saklanması, çalışmaların izlenmesi ve insan onayı bu tür platformların işlevleri arasındadır; ajans bu parçaların kurulumunu ve işletilmesini üstlenir. Biz işi şu aşamalara ayırıyoruz:

1. Keşif: Hangi işin otomatikleştirileceği, o işin bugün kim tarafından, hangi araçla yapıldığı.
2. Süreç haritası: İşin adımları, her adımdaki veri ve karar noktaları.
3. Pilot: Tek bir süreç için küçük ölçekli kurulum ve gerçek veriyle deneme.
4. İzleme: Çalışmaların kaydı, hata bildirimi ve düzeltme.
5. Devir: Dokümantasyon, hesapların ve iş akışlarının işletmeye teslimi.

Kavramın kendisini ayrıca [yapay zekâ otomasyonu nedir](/blog/yapay-zeka-otomasyonu-nedir) yazısında ele alıyoruz.

## Karar vermeden önce kendinize sorun

Ajans bu yanıtlara göre kapsam çıkaracağı için görüşmeye girmeden aşağıdaki sorulara cevabınız olmalı.

- Otomatikleştirmek istediğiniz iş hangisi ve şu an kim yapıyor?
- Bu işin sahibi şirkette kim; ajansla süreç kararlarını kim verecek?
- Otomasyon yanlış bir şey yaparsa en kötü sonuç ne olur ve geri alınabilir mi?
- Otomasyon hangi müşteri ya da çalışan bilgisini işleyecek?

Üçüncü sorunun cevabı hangi adımlarda insan onayı isteyeceğinizi belirler.

## Hata, onay ve yetki: ajansa ne sorulur?

### Hata olursa ne olacak?

Otomasyonlar hata verebilir; bu yüzden hata planı, görüşmede sorulacak ilk konudur. n8n'de her iş akışı için ayarlarda bir hata iş akışı (error workflow) tanımlanabilir; bu iş akışı yürütme başarısız olduğunda çalışır ve Error Trigger ile başlamalıdır. Stop And Error düğümü, bir iş akışını belirli koşullarda bilerek başarısız kılıp hata iş akışını tetiklemeyi sağlar ([n8n Docs, Error handling](https://docs.n8n.io/flow-logic/error-handling/)). Ajans kimin, hangi kanaldan, ne kadar sürede haberdar edileceğini ve hata sırasında işlenmekte olan kayıtların nasıl düzeltileceğini anlatabilmeli.

### Hangi adımda insan onay verecek?

OWASP'ın büyük dil modeli riskleri listesindeki "Aşırı Özerklik" (Excessive Agency) maddesi, modelin beklenmeyen, belirsiz ya da manipüle edilmiş çıktısına karşılık zarar verici eylemlerin yapılabilmesine yol açan zafiyeti tanımlar; kökleri aşırı işlevsellik, aşırı yetki ve aşırı özerkliktir. OWASP'ın önerdiği önlemler arasında, yapay zekâ ajanının çağırabileceği uzantıları ve bu uzantılara verilen yetkileri gereken en aza indirmek ve yüksek etkili eylemlerden önce bir insanın onayını şart koşmak yer alır ([OWASP GenAI Security Project, LLM06:2025 Excessive Agency](https://genai.owasp.org/llmrisk/llm062025-excessive-agency/)). Bizce geri dönüşsüz ya da müşteriyi doğrudan etkileyen adımlar bu yüksek etkili gruba girer.

n8n'de bir yapay zekâ ajanının belirli bir aracı çalıştırmadan önce insan onayı beklemesi sağlanabilir; onay Slack, n8n Chat, Telegram, Gmail ya da WhatsApp Business Cloud gibi kanallardan alınabilir ve araç çağrısı onaylanana ya da reddedilene kadar iş akışı durur ([n8n Docs, Human-in-the-loop for AI tool calls](https://docs.n8n.io/advanced-ai/human-in-the-loop-tools/)). Pratikte bu, ajanın müşteriye e-posta göndermeden önce onay isteyip istemeyeceğini ajansla konuşmak demektir. Hangi adımlarda onay şart olacağı iş riskinize göre belirlenir.

### Ajansa hangi yetkiyi veriyorsunuz?

OWASP yetkinin en aza indirilmesi ilkesini yapay zekâ uzantılarının yetkileri için önerir. Aynı ilkeyi ajansın hesaplarına da uygulamak bizim önerimizdir: her uygulamada ayrı, kısıtlı bir kullanıcı. Bağlantı bilgilerinin nerede durduğunu da sorun. n8n belgesine göre kimlik bilgileri veritabanına kaydedilmeden önce şifrelenir; şifreleme anahtarı ilk açılışta rastgele üretilir ve varsayılan olarak `~/.n8n` klasörüne kaydedilir ya da `N8N_ENCRYPTION_KEY` ortam değişkeniyle verilebilir ([n8n Docs, Set a custom encryption key](https://docs.n8n.io/hosting/configuration/configuration-examples/encryption-key/)). Kendi sunucuda çalışan n8n'de anahtarın yedeğinin kimde olduğunu ajansa sorun. Ajan altyapısının teknik tarafını [yapay zekâ ajanları için sunucu altyapısı yazımızda](/blog/yapay-zeka-ajanlari-icin-sunucu-altyapisi) bulabilirsiniz.

## Verileriniz nereye gidiyor?

Otomasyonunuz bir yapay zekâ sağlayıcısına veri gönderiyorsa sağlayıcının koşullarını ajansın anlatımından değil sağlayıcının belgesinden okuyun. OpenAI'nin belgesine göre OpenAI API'sine gönderilen veri, açıkça katılım sağlanmadıkça modelleri eğitmek ya da iyileştirmek için kullanılmaz (1 Mart 2023 itibarıyla). Kötüye kullanım izleme günlükleri varsayılan olarak tüm API özellikleri için oluşturulur ve en fazla 30 gün saklanır; yasal zorunluluk ya da zararı önleme gibi istisnalar vardır ([OpenAI Platform Docs, Data controls in the OpenAI platform](https://developers.openai.com/api/docs/guides/your-data), erişim: 1 Aralık 2026). Politika ürün ve plana göre değişebilir.

Bu bilgi yalnızca OpenAI API'si için doğrulandı; ChatGPT gibi OpenAI'nin diğer ürünlerini ve diğer sağlayıcıların veri politikalarını incelemedik. Ajansın hangi ürünü ve hangi planı kullandığını sorun; her biri için koşulu ayrıca okuyun.

Kişisel veri mevzuatı bu yazının kapsamında değildir; müşteri ya da çalışan bilgisi işleyecek bir otomasyon için yetkili kaynaktan doğrulama alın.

## Kurulum kimde kalacak?

Sözleşmede iş akışlarının, kimlik bilgilerinin ve verinin kimde kalacağı yazılı olmalıdır. Kullanılan yazılımın lisansı bunun parçasıdır. n8n'in Sustainable Use License 1.0 lisansı, yazılımın yalnızca kendi iç işletme amaçları ya da ticari olmayan veya kişisel kullanım için kullanılmasına veya değiştirilmesine izin verir; yazılımı başkalarına dağıtmak ya da sağlamak ise yalnızca ücretsiz ve ticari olmayan amaçla mümkündür ([n8n GitHub deposu, LICENSE.md](https://github.com/n8n-io/n8n/blob/master/LICENSE.md)). Bir ajansın sizin adınıza kurup işletmesi durumunda bu lisansın ne anlama geldiğini yorumlamıyoruz; bu hukuki bir konudur. Lisans düzenini ajansa yazılı sorun ve gerekirse hukuki destek alın.

Bulut ya da kendi sunucu seçimi de kimin neyi işlettiğini belirler. n8n her iki kurulumu da belgeler; hangisinin sizin için uygun olduğunu [n8n'i kendi sunucuda mı bulutta mı çalıştırma yazımızda](/blog/n8n-kendi-sunucunda-mi-bulutta-mi) ele aldık. Ajansa test ve canlı ortamı nasıl ayırdığını da sorun.

## Durumunuza göre ilk soru ve kırmızı bayraklar

| Durumunuz | Ajansa ilk sorunuz |
|---|---|
| Müşteriye otomatik mesaj ya da e-posta gidecek | Hangi mesajlar onaysız gidebilir, hangileri insan onayı bekler? |
| Ödeme, silme ya da kayıt değiştirme gibi geri alması zor bir eylem var | Bu adımda insan onayı şart mı ve ajanın yetkisi hangi sınırlarda? |
| Otomasyon müşteri bilgisi işleyecek | Bu bilgi hangi sağlayıcıya gidiyor ve sağlayıcının veri koşulu nedir? |
| İç bir süreçte küçük bir pilot düşünüyorsunuz | Pilotun başarı ölçüsü ve hata bildirimi nasıl tanımlanacak? |
| Birden fazla araç birbirine bağlanacak | Her araca verilen yetki ayrı ayrı ve en dar kapsamda mı? |

Hata planı sorusuna "sorun çıkmaz" yanıtı veren bir ajansla ilerlemeyin. Kimlik bilgilerinin yalnızca ajansın hesabında durmasını isteyen ya da iş akışlarını sözleşme bitince size teslim etmeyi kabul etmeyen bir teklif de kırmızı bayraktır. Kazanç ya da zaman tasarrufu rakamı veren bir sunumda hesabın hangi veriden çıktığını sorun. Bir aracın ya da modelin "en iyi" olduğu iddiası da kanıt gerektirir.

## Sıkça Sorulan Sorular

### Ajans olmadan kendim kurabilir miyim?

Teknik olarak evet; n8n'in belgeleri bulutta ve kendi sunucuda kurulum seçeneklerini anlatır. n8n'in Sustainable Use License 1.0 metni, yazılımı kendi iç işletme amaçlarınız için kullanmanıza ve değiştirmenize izin verir; lisans metninin tamamını okuyun, kendi durumunuz için yorum gerekiyorsa hukuki destek alın. Kurulumu ve bakımı yapacak zamanınız ve teknik bilginiz yoksa ajans bu yükü üstlenir; hata, onay ve yetki soruları kendi kurulumunuz için de aynen geçerlidir.

### Otomasyonun çalışıp çalışmadığını nereden görürüm?

n8n'de bir yürütme (execution), bir iş akışının tek bir çalışmasıdır; tek bir iş akışı ya da tüm iş akışları için yürütme listelerini görebilir ve filtreleyebilirsiniz. Üretimde iş akışları otomatik çalışır ve yalnızca üretim yürütmeleri plan kotasına sayılır ([n8n Docs, Executions](https://docs.n8n.io/workflows/executions/)). Ajansa yürütme listesine ve hata bildirimlerine sizin de erişip erişemeyeceğinizi sorun.

### Sıfır veri saklama (Zero Data Retention) her kullanıcıya açık mı?

OpenAI'de Zero Data Retention, müşteri içeriğini kötüye kullanım izleme günlüklerinin dışında tutar. Varsayılan değildir; OpenAI'nin önceden onayını ve ek şartların kabulünü gerektirir. Ajansın bu seçeneği sizin adınıza istediğini söylüyorsa hangi şartları kabul ettiğini sorun.

### Test ortamı ile canlı ortamı ayırmak gerekir mi?

n8n'in Git tabanlı ortamlar özelliği, iş akışlarını Git dalları arkasında birden çok ortama bağlamayı sağlar. Özelliğin hangi planlarda bulunduğu değişebilir, kullanım koşulunu belgeden kontrol edin ([n8n Docs, Source control and environments](https://docs.n8n.io/source-control-environments/)). Müşteriye mesaj gönderen bir akışı canlıya almadan önce ayrı bir ortamda denemek bizim önerimizdir; ajansın bunu nasıl yaptığını sorun.

### Projede benden ne beklenir?

Süreç sahibi olarak karar vermeniz, ajansın örnek veri ve gerçek vakalarla çalışabilmesi için, yukarıda anlatılan şekilde ayrı ve en dar kapsamlı erişim sağlamanız ve pilot sonuçlarını değerlendirmeniz beklenir. Sizden hangi saatlerde, hangi karar için yanıt beklendiğini ajanstan baştan yazılı isteyin.

## Görüşmeden önce hazırlayacağınız not

Görüşmeye gitmeden önce tek sayfalık bir not hazırlayın: otomatikleştirmek istediğiniz işi, bu işte yanlış gidebilecek en kötü durumu ve o adımda kimin onay vereceğini yazın. Ajansın yanıtlarını bu nota göre karşılaştırın; yanıtı notunuzla örtüşmeyen ya da hata ve yetki sorularında belirsiz kalan teklifi öne almayın.

## Kaynaklar

- n8n Docs, [n8n Documentation](https://docs.n8n.io/) (erişim: 1 Aralık 2026)
- n8n Docs, [Error handling](https://docs.n8n.io/flow-logic/error-handling/) (erişim: 1 Aralık 2026)
- n8n Docs, [Human-in-the-loop for AI tool calls](https://docs.n8n.io/advanced-ai/human-in-the-loop-tools/) (erişim: 1 Aralık 2026)
- n8n Docs, [Set a custom encryption key](https://docs.n8n.io/hosting/configuration/configuration-examples/encryption-key/) (erişim: 1 Aralık 2026)
- n8n Docs, [Executions](https://docs.n8n.io/workflows/executions/) ve [Source control and environments](https://docs.n8n.io/source-control-environments/) (erişim: 1 Aralık 2026)
- n8n GitHub deposu, [LICENSE.md](https://github.com/n8n-io/n8n/blob/master/LICENSE.md) (erişim: 1 Aralık 2026)
- OWASP GenAI Security Project, [LLM06:2025 Excessive Agency](https://genai.owasp.org/llmrisk/llm062025-excessive-agency/) (erişim: 1 Aralık 2026)
- OpenAI Platform Docs, [Data controls in the OpenAI platform](https://developers.openai.com/api/docs/guides/your-data) (erişim: 1 Aralık 2026)
