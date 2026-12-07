---
title: "OpenAI Botları Arasındaki Fark: OAI-SearchBot, GPTBot ve ChatGPT-User"
seoTitle: "OAI-SearchBot, GPTBot ve ChatGPT-User Farkı"
slug: "openai-botlari-farki"
category: "karsilastirma"
description: "OpenAI'nin belgelediği OAI-SearchBot, GPTBot ve ChatGPT-User botlarının görevleri, robots.txt ile ilişkisi ve ChatGPT aramasında görünme koşulları."
keywords: ["oai-searchbot gptbot chatgpt-user farkı", "oai-searchbot nedir", "gptbot nedir", "chatgpt-user robots.txt", "openai botları"]
publishedAt: "2026-12-01"
updatedAt: "2026-12-01"
author: "Arda Kaya"
relatedServices: ["seo", "web-tasarim"]
---

# OpenAI Botları Arasındaki Fark: OAI-SearchBot, GPTBot ve ChatGPT-User

OpenAI, ürünleri için web'i ziyaret ederken kullanıcı aracı adlarını amaca göre ayırır. OAI-SearchBot ChatGPT'nin arama özelliklerinde siteleri göstermek için, GPTBot üretken yapay zekâ temel modellerinin eğitiminde kullanılabilecek içeriği taramak için, ChatGPT-User ise ChatGPT'deki belirli kullanıcı eylemleri için kullanılır. Sunucu kayıtlarında bu adları yan yana görünce hepsini "ChatGPT botu" diye tek kalemde düşünmek kolaydır, oysa robots.txt'e yazacağınız satırın sonucu hangi botu hedeflediğinize göre değişir.

Aşağıdaki bilgilerin tamamı OpenAI'nin [bot belgesine](https://developers.openai.com/api/docs/bots) ve [ChatGPT arama yardım sayfasına](https://help.openai.com/en/articles/9237897-chatgpt-search) dayanır (erişim: 1 Aralık 2026; yardım sayfasındaki güncelleme tarihi göreli verildiği için koşulların güncel hâline sayfadan bakın). Belgede dördüncü bir kullanıcı aracı, OAI-AdsBot da tanımlıdır; o yalnız reklam verenleri ilgilendirdiği için sıkça sorulan sorulara bıraktık.

## Botları hangi ölçütlerle karşılaştırıyoruz?

Dört ölçüt yeterlidir: botun ne için çalıştığı, robots.txt ile ilişkisi, engellenirse OpenAI'nin belgelediği sonuç ve sitenin buna hangi koşulla uygun olduğu. OpenAI'nin ifadesiyle botlar ve kullanıcı aracıları ürünler için ya otomatik ya da kullanıcı isteğiyle tetiklenerek çalışır; ayrımın bir kısmı tam olarak buradadır. Belge, hangi botu açıp hangisini kapatacağınıza karar vermez; seçenekleri ve belgelenmiş sonuçlarını anlatır, tercih işletmenizin amacına kalır.

## OAI-SearchBot ne işe yarar?

OAI-SearchBot arama içindir: ChatGPT'nin arama özelliklerinde web sitelerini sonuçlarda göstermek için kullanılır. OpenAI'ye göre bu bottan çıkan, yani onu engelleyen siteler ChatGPT arama yanıtlarında gösterilmez; yine de gezinme bağlantısı olarak görünebilirler. Belge, arama dışlamasını yönetmek ve otomatik taramayı denetlemek için robots.txt'te OAI-SearchBot'un kullanılmasını söyler; arama tarafındaki karar bu botun adı üzerinden verilir.

## GPTBot ne işe yarar?

GPTBot, OpenAI'nin üretken yapay zekâ temel modellerini daha yararlı ve güvenli kılmak için kullanılır; modellerin eğitiminde kullanılabilecek içeriği tarar. Belgeye göre GPTBot'a izin vermemek, sitenin içeriğinin temel modellerin eğitiminde kullanılmaması gerektiğini belirtir. Belge bunu bir tercih bildirimi olarak tanımlar; geçmişte toplanmış verinin silineceğine dair bir söz içermez.

Arama ve eğitim OpenAI'nin belgesinde iki ayrı bot olarak ayrılmıştır. GPTBot ayarının ChatGPT aramasındaki görünürlüğe etkisi belgede anlatılmaz.

## ChatGPT-User ne işe yarar?

ChatGPT-User, ChatGPT ve Özel GPT'lerdeki belirli kullanıcı eylemleri içindir. Bir kullanıcı ChatGPT'ye ya da bir Özel GPT'ye soru sorduğunda model, bir web sayfasını ChatGPT-User kullanıcı aracıyla ziyaret edebilir.

Bu bot web'i otomatik gezmek için kullanılmaz. OpenAI'ye göre eylemler kullanıcı tarafından başlatıldığı için robots.txt kuralları bu ziyaretlerde uygulanmayabilir. Belge ayrıca ChatGPT-User'ın içeriğin Arama'da görünüp görünmeyeceğini belirlemek için kullanılmadığını söyler. Bizce bunun pratik sonucu şudur: kullanıcı kaynaklı ziyaretleri durdurmak için robots.txt'e ChatGPT-User satırı eklemek belgeye dayanmaz.

## Botlar yan yana nasıl görünüyor?

| Bot | Amaç | robots.txt ile ilişkisi | Belgelenen sonuç |
|---|---|---|---|
| OAI-SearchBot | ChatGPT arama özelliklerinde siteleri göstermek | Arama dışlaması ve otomatik tarama için robots.txt'te bu bot kullanılır | Engelleyen site arama yanıtlarında gösterilmez, gezinme bağlantısı olarak görünebilir |
| GPTBot | Temel model eğitiminde kullanılabilecek içeriği taramak | İzin vermemek, içeriğin eğitimde kullanılmaması gerektiğini belirtir | Eğitim yönünde bir tercih bildirir; arama için ayrı bot vardır |
| ChatGPT-User | ChatGPT ve Özel GPT'lerdeki belirli kullanıcı eylemleri | Eylem kullanıcıdan geldiği için kurallar uygulanmayabilir | Arama sonuçlarında yer almayı belirlemek için kullanılmaz |

Aynı site için OAI-SearchBot kararı ChatGPT aramasındaki görünürlüğü, GPTBot kararı eğitim tercihini ilgilendirir. Tabloda OAI-AdsBot yok, çünkü o reklam olarak gönderilen sayfaların güvenliğini doğrulamak için çalışır ve arama ya da eğitim kararıyla ilgisi yoktur.

## ChatGPT aramasında görünmek için site neyi sağlamalı?

ChatGPT, güncel bilgiyle ve ilgili kaynaklara bağlantılarla yanıt vermek için web'de arama yapabilir; sitenizin bu bağlantılardan biri olabilmesi için önce arama botunun içeriğinize ulaşabilmesi gerekir. OpenAI'nin yardım sayfası, bir sitenin ChatGPT aramasına dahil edilmeye uygun olması için iki koşul sayar: OAI-SearchBot'un siteyi taramasına izin verilmesi ve site sunucusunun ya da içerik dağıtım ağının (CDN) OpenAI'nin yayımladığı searchbot IP adreslerinden gelen trafiğe izin vermesi. Bot belgesi de aynı yönde öneri yapar: arama sonuçlarında görünmeyi desteklemek için robots.txt'te OAI-SearchBot'a ve yayımlanmış IP aralıklarından gelen isteklere izin verin.

İkinci koşul sık gözden kaçar. robots.txt'te izin vermiş olsanız bile sunucunuzun önündeki bir güvenlik katmanı bot trafiğini düşürüyorsa bot siteye ulaşamaz. Bu iki koşul ayrı ayrı sınanır: robots.txt dosyası tarayıcıda herkesin okuyabileceği düz bir metindir, IP düzeyindeki bir engel ise ancak sunucu ya da CDN ayarlarında ve erişim kayıtlarında görünür. Altyapıyı bir barındırma sağlayıcısı sizin yerinize yönetiyorsa ikinci koşulu sağlayıcıya sormanız gerekebilir. IP listeleri OpenAI'nin belgesinde bot başına ayrı bağlantıyla yayımlanır ve değişebilir.

OpenAI, ChatGPT'nin arama sonuçlarını kullanıcıların ilgili ve güvenilir bilgi bulmasına yardım etmek amacıyla birden çok etkene göre sıraladığını yazar ve yerleşimin garanti edilmediğini ekler. Etkenler belgede sayılmaz.

## robots.txt'te bir bota ayrı grup yazarsanız genel kurallarınıza ne olur?

Bir tarayıcı robots.txt'te yalnızca kendisiyle en iyi eşleşen tek gruba uyar. Google'ın [robots.txt rehberindeki](https://developers.google.com/search/docs/crawling-indexing/robots/create-robots-txt) ifadeyle, bir kullanıcı aracı yalnız bir kural kümesiyle eşleşir ve bu, eşleşen ilk ve en özgül gruptur.

Bu tarifin sonucu OpenAI botları için de önemlidir. Dosyanızda `User-agent: *` altında kapattığınız yollar varsa (sepet ya da filtre sayfaları gibi) ve OAI-SearchBot ya da GPTBot için ayrı bir grup eklerseniz, bu bot yalnız kendi grubundaki kuralları izler; `*` altındaki kurallar onun için geçerli olmaz. robots.txt'in bir erişim koruması olmadığı [robots.txt mi noindex mi](/blog/robots-txt-ile-noindex-farki) yazısında anlatılıyor. Kapalı kalmasını istediğiniz yolları bota özel gruba da yazmazsanız, o bot için açılmış olurlar. Bu eşleştirme Google'ın tarifidir; OpenAI'nin bot belgesi aynı davranışı ayrıca yazmaz, bu yüzden ayrı grup eklemeden önce bu etkiyi hesaba katmak güvenli yoldur.

Bir bot adını yanlış grupta yazmanın bedeli de yukarıda anlatıldı: OAI-SearchBot'un engellenmesi, belgelenen sonuca göre sitenin ChatGPT arama yanıtlarında gösterilmemesi demektir. Sözdizimi için [robots.txt nedir ve nasıl yazılır](/blog/robots-txt-nedir-nasil-yazilir) yazısına bakın.

## Amacınıza göre hangi bot hakkında karar vereceksiniz?

OpenAI belgesine göre dört durum ayırt edilebilir.

- ChatGPT arama sonuçlarında görünmek istiyorsanız: robots.txt'te OAI-SearchBot'a izin vermek ve sunucu ya da CDN tarafında OpenAI'nin yayımlanmış searchbot IP adreslerinden gelen trafiği engellememek gerekir.
- İçeriğinizin temel model eğitiminde kullanılmamasını belirtmek istiyorsanız: karar GPTBot üzerinden verilir. İzin vermemek bu tercihi bildirir.
- Kullanıcıların ChatGPT içinden tetiklediği ziyaretleri robots.txt ile sınırlamayı düşünüyorsanız: belge bu kuralların uygulanmayabileceğini söylediği için bu yolun sonucu kesin değildir.
- OAI-SearchBot'a ve GPTBot'a birlikte izin veriyorsanız: OpenAI, yinelenen taramayı önlemek için tek bir taramanın sonuçlarını iki kullanım için de kullanabileceğini yazar.

OpenAI dışı botlar için ayrı belgeler var. Google'ın eğitim ve üretken yapay zekâ denetimi için [Google-Extended nedir](/blog/google-extended-nedir) yazısına, Perplexity ve Bing tarafı için [Perplexity ve Bing/Copilot'ta kaynak olmak](/blog/perplexity-ve-bing-copilot-kaynak-olmak) yazısına bakabilirsiniz.

Sonraki somut adım, kendi alan adınızın robots.txt dosyasını tarayıcıda açıp bu üç adın geçip geçmediğine ve `User-agent: *` altında kapalı yol bulunup bulunmadığına bakmaktır.

## Sıkça Sorulan Sorular

### OAI-AdsBot nedir, sitem için geçerli mi?

OAI-AdsBot, ChatGPT'de reklam olarak gönderilen sayfaların güvenliğini doğrulamak için kullanılır. OpenAI'ye göre yalnız reklam olarak gönderilen sayfaları ziyaret eder ve topladığı veri üretken yapay zekâ temel modellerini eğitmek için kullanılmaz. ChatGPT'de reklam vermiyorsanız sayfalarınız bu bot için gönderilmiş değildir.

### Sunucu kayıtlarında bu botları nasıl ayırt ederim?

OpenAI belgesi her bot için bir kullanıcı aracı dizesi örneği verir ve dizelerdeki sürüm numarasının değişebileceğini belirtir; bu yüzden numarayı bu yazıya kopyalamadık, belgedeki güncel dizeye bakın. Her botun ayrıca yayımlanmış bir IP adresi listesi vardır. Kullanıcı aracı adını ve listeyi birlikte kontrol etmek, tek başına addan daha sağlamdır; bu bizim çıkarımımızdır, belge bu karşılaştırmayı açıkça önermez. robots.txt dosyası getirilirken OpenAI kullanıcı aracı dizesine ek bir "robots.txt" işareti koyabilir; bu, o isteği diğerlerinden ayırmanızı kolaylaştırır.

### GPTBot'u engellemek beni ChatGPT aramasından çıkarır mı?

Belgeye göre GPTBot eğitim, OAI-SearchBot arama içindir ve GPTBot'a izin vermemek içeriğin eğitimde kullanılmaması gerektiğini belirtir. Arama için ayrı bir bot bulunur.

### ChatGPT'de ilk sırada çıkmak için ne yapmalıyım?

OpenAI'nin yazdığı tek şey, sonuçların ilgili ve güvenilir bilgi bulmaya yardım eden birden çok etkene göre sıralandığı ve yerleşimin garanti edilmediğidir. Belgede etkenler sayılmadığı için bir sıra vaadi taşıyan her yöntem kaynaksızdır. Elinizde olan şey erişim koşuludur: botun siteyi tarayabilmesi.

## Kaynaklar

Erişim tarihi: 1 Aralık 2026. Belgelerin güncel hâline bakın.

- [OpenAI, Overview of OpenAI crawlers](https://developers.openai.com/api/docs/bots)
- [OpenAI Yardım, ChatGPT search](https://help.openai.com/en/articles/9237897-chatgpt-search)
- [Google Search Central, Create and submit a robots.txt file](https://developers.google.com/search/docs/crawling-indexing/robots/create-robots-txt)
