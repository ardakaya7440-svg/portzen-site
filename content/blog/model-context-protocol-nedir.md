---
title: "Model Context Protocol (MCP) Nedir? Yapay Zekâyı Araçlara Bağlayan Standart"
seoTitle: "Model Context Protocol (MCP) Nedir, Nasıl Çalışır?"
slug: "model-context-protocol-nedir"
category: "ai"
description: "MCP nedir? Ana bilgisayar, istemci ve sunucu rolleri; araç, kaynak ve istem öğeleri; stdio ve HTTP taşıma katmanı ve resmî belgelerdeki güvenlik uyarıları."
keywords: ["model context protocol nedir", "mcp nedir", "mcp sunucusu nedir", "mcp güvenliği", "yapay zeka araç bağlantısı standardı"]
publishedAt: "2026-12-08"
updatedAt: "2026-12-08"
author: "Arda Kaya"
relatedServices: ["ai-bot", "otomasyon"]
---

# Model Context Protocol (MCP) Nedir? Yapay Zekâyı Araçlara Bağlayan Standart

Model Context Protocol (MCP), yapay zekâ uygulamalarını dış sistemlere bağlamak için geliştirilmiş açık kaynaklı bir standarttır. Projenin [resmî tanıtım sayfasına](https://modelcontextprotocol.io/docs/getting-started/intro) göre MCP sayesinde yapay zekâ uygulamaları veri kaynaklarına (yerel dosyalar, veritabanları gibi), araçlara (arama motorları, hesap makineleri gibi) ve iş akışlarına (özelleşmiş istemler gibi) bağlanabilir, böylece önemli bilgiye erişip görev yapabilir. Sayfa kendisini bir benzetmeyle anlatır: USB-C elektronik cihazları bağlamanın standart bir yolunu nasıl sağlıyorsa, MCP de yapay zekâ uygulamalarını dış sistemlere bağlamanın standart bir yolunu sağlar.

İşletme açısından pratik anlamı şudur: bir veri kaynağı ya da araç için bir kez MCP sunucusu yazıldığında, MCP'yi destekleyen farklı yapay zekâ uygulamaları ona aynı yoldan bağlanabilir. Tanıtım sayfası bunu "bir kez geliştir, her yere entegre et" diye özetler. Aşağıdaki bilgiler 8 Aralık 2026'da okunan belgelere ve en son protokol sürümü olarak gösterilen 2026-07-28 sürümüne dayanıyor.

## MCP hangi sorunu çözüyor?

Yapay zekâ modelinin bir işlem yapabilmesi için ona araç tanımlamak ve aracı çalıştıracak kodu yazmak gerekir; bunun nasıl işlediğini [araç çağırma yazımızda](/blog/tool-calling-fonksiyon-cagirma) anlattık. MCP bu bağlantının iki tarafı arasındaki konuşmayı standartlaştırır: aracı sunan taraf ile aracı kullanan yapay zekâ uygulaması aynı protokolü konuşur.

Resmî sayfa kazancı üç taraf için ayrı ayrı yazar. Geliştiriciler için MCP, bir yapay zekâ uygulaması ya da ajan kurarken veya onlarla entegrasyon yaparken geliştirme süresini ve karmaşıklığı azaltır. Yapay zekâ uygulamaları ya da ajanlar için bir veri kaynağı, araç ve uygulama ekosistemine erişim sağlar. Son kullanıcılar için ise gerektiğinde kullanıcının verisine erişip onun adına işlem yapabilen daha yetenekli uygulamalar anlamına gelir.

Son madde aynı zamanda riskin kaynağıdır; güvenlik bölümünde ona döneceğiz.

## Ana bilgisayar, istemci ve sunucu: roller nasıl ayrılır?

MCP istemci-sunucu mimarisi izler. Projenin [mimari belgesine](https://modelcontextprotocol.io/docs/learn/architecture) göre üç katılımcı vardır:

| Rol | Tanım (belgeden) | Örnek |
|---|---|---|
| MCP ana bilgisayarı (host) | Bir ya da birden çok MCP istemcisini yöneten yapay zekâ uygulaması | Belgedeki örnekte bir kod düzenleyici |
| MCP istemcisi (client) | Bir MCP sunucusuyla bağlantıyı sürdüren ve ana bilgisayarın kullanacağı bağlamı o sunucudan alan bileşen | Ana bilgisayarın her sunucu için oluşturduğu nesne |
| MCP sunucusu (server) | MCP istemcilerine bağlam sağlayan program | Bir dosya sistemi sunucusu ya da bir hata izleme hizmetinin sunucusu |

Ana bilgisayar bağlandığı her sunucu için ayrı bir istemci oluşturur ve her istemci kendi sunucusuyla ayrı bir bağlantı sürdürür. Belgenin örneğinde bir kod düzenleyici bir hata izleme hizmetinin MCP sunucusuna bağlanınca bir istemci nesnesi, ardından yerel dosya sistemi sunucusuna bağlanınca ikinci bir istemci nesnesi oluşturur.

"Sunucu" sözcüğü nerede çalıştığından bağımsızdır. Aynı makinede standart giriş/çıkış (stdio) ile çalışan sunucuya genellikle "yerel", başka bir yerde çalışıp HTTP üzerinden erişilen sunucuya "uzak" MCP sunucusu denir. Belgeye göre stdio kullanan yerel sunucular genellikle tek bir istemciye, Streamable HTTP kullanan uzak sunucular genellikle birçok istemciye hizmet verir.

## Bir MCP sunucusu ne sunar?

Üç temel öğe (primitive) sunar. Mimari belgesi bunları MCP'nin en önemli kavramı olarak tanımlar:

1. Araçlar (tools): Yapay zekâ uygulamalarının işlem yapmak için çağırabildiği çalıştırılabilir fonksiyonlar; örnekleri dosya işlemleri, API çağrıları ve veritabanı sorgularıdır.
2. Kaynaklar (resources): Yapay zekâ uygulamalarına bağlamsal bilgi veren veri kaynakları; örnekleri dosya içerikleri, veritabanı kayıtları ve API yanıtlarıdır.
3. İstemler (prompts): Dil modeliyle etkileşimi yapılandırmaya yardım eden yeniden kullanılabilir şablonlar; örnekleri sistem istemleri ve birkaç örnekli (few-shot) gösterimlerdir.

Belgedeki somut örnek bir veritabanı sunucusudur: veritabanını sorgulamak için araçlar, veritabanı şemasını içeren bir kaynak ve araçlarla nasıl çalışılacağını örnekleyen bir istem sunabilir. Kaynaklar ve istemler modelin bağlamına giren metni artırır; bağlamın kullanım maliyetine nasıl yansıdığını [token nedir yazımızda](/blog/token-nedir-llm-maliyeti) anlattık.

Her öğe türünün keşif için bir listeleme yöntemi (`tools/list` gibi) ve okuma ya da çalıştırma yöntemi (`resources/read`, `prompts/get`, `tools/call`) vardır. İstemci kullanılabilir araçları listeler, bunları modele verir ve modelin çağırdıklarını çalıştırır. Belgeye göre bu tasarım listelerin dinamik olmasına izin verir.

İstemci tarafının da sunduğu öğeler vardır. Bunlardan biri, sunucunun kullanıcıdan ek bilgi ya da bir işlem için onay istemesini sağlayan "elicitation"dır. Belgeye göre istemci özelliklerinden roots ve sampling ile sunucu özelliği olan protokol günlüğü 2026-07-28 sürümüyle kullanımdan kaldırılmış (deprecated) durumdadır; eski rehberlerde bu kavramlarla karşılaşırsanız sürüm farkını hesaba katın.

## Protokol teknik olarak nasıl konuşur?

İki katmanlıdır. Veri katmanı, istemci ile sunucu arasındaki JSON-RPC 2.0 tabanlı protokolü tanımlar: sürüm ve yetenek keşfi, araç, kaynak, istem gibi temel öğeler ve bildirimler. Taşıma katmanı ise verinin hangi kanaldan gideceğini, bağlantının nasıl kurulacağını, iletilerin nasıl çerçeveleneceğini ve yetkilendirmeyi tanımlar.

Belgede iki taşıma yöntemi anlatılır:

| Taşıma | Nasıl çalışır | Tipik kullanım |
|---|---|---|
| Stdio | Aynı makinedeki süreçler arasında standart giriş/çıkış akışları; ağ yükü yok | Yerel sunucu |
| Streamable HTTP | İstemciden sunucuya HTTP POST, akış için isteğe bağlı Server-Sent Events; taşıyıcı belirteç (bearer token), API anahtarı ve özel başlık gibi standart HTTP kimlik doğrulama yöntemleri | Uzak sunucu |

Kimlik doğrulama belirteci almak için MCP OAuth kullanılmasını önerir. Belgeye göre güncel sürümde MCP durumsuz (stateless) bir protokoldür: her istek, protokol sürümünü ve o istekle ilgili yetenekleri kendi meta alanında taşır; sunucular desteklediği sürümleri ve yetenekleri zorunlu `server/discover` isteğiyle bildirir.

## MCP kullanırken hangi güvenlik riskleri var?

MCP bir yapay zekâ uygulamasına sizin adınıza iş yapma yetkisi verdiği için güvenlik, kurulumun ayrılmaz parçasıdır. Projenin [güvenlik en iyi uygulamaları belgesi](https://modelcontextprotocol.io/docs/tutorials/security/security_best_practices) MCP uygulayıcılarına yönelik saldırıları ve önlemleri ayrıntılı anlatır. İşletme tarafını en çok ilgilendiren ikisi şunlardır.

Yerel sunucular kod çalıştırır. Belgeye göre yerel MCP sunucuları, MCP istemcisiyle aynı makinede indirilip çalıştırılan programlardır ve kullanıcının sistemine doğrudan erişimleri olabilir. Uygun yalıtım (sandbox) ve onay mekanizmaları olmadan istemci yapılandırmasına kötü amaçlı bir başlangıç komutu eklenebilir, sunucunun içine zararlı yük konabilir ya da localhost'ta güvensiz biçimde açık bırakılmış bir sunucuya erişilebilir. Belgenin saydığı riskler arasında istemci yetkileriyle keyfi komut çalıştırma, çalışan komutların görülememesi, veri sızdırma ve geri dönüşsüz veri kaybı vardır. Tek tıkla yerel sunucu kurulumu sunan istemciler, komutları çalıştırmadan önce açık bir onay ekranı göstermek zorundadır.

Belirteçler aktarılmamalıdır. Belge "token passthrough" adını verdiği kalıbı, yani MCP sunucusunun istemciden gelen belirteci kendisi için verilip verilmediğini doğrulamadan alıp arka plandaki API'ye iletmesini bir anti-desen olarak tanımlar ve yetkilendirme belirtiminde açıkça yasak olduğunu yazar. Bu durumda sunucunun ya da arka plandaki API'nin hız sınırı, istek doğrulama ve trafik izleme gibi denetimleri atlatılabilir.

Bu iki uyarıdan çıkardığımız pratik kural, yalnız kaynağını bildiğiniz sunucuları kurmak ve her sunucuya işini görecek en dar yetkiyi vermektir. Yazma ya da silme yetkisi veren araçların neden ayrı dikkat istediğini araç çağırma yazımızda ayrıca ele aldık. Yapay zekâ ajanlarını kendi sunucunuzda çalıştırmayı düşünüyorsanız [ajanlar için sunucu altyapısı yazımız](/blog/yapay-zeka-ajanlari-icin-sunucu-altyapisi) bir başlangıç noktası olabilir.

## Sıkça Sorulan Sorular

### MCP ile araç çağırma aynı şey mi?

Değil, ama ilişkilidir. Araç çağırma, modelin bir aracı kullanmaya karar verip parametreleri üretmesidir. MCP ise araçların, kaynakların ve istemlerin yapay zekâ uygulamasına hangi protokolle sunulacağını tanımlar; mimari belgesine göre istemci sunucudaki araçları listeleyip modele verir ve modelin çağırdıklarını `tools/call` ile çalıştırır.

### Hangi uygulamalar MCP'yi destekliyor?

Resmî tanıtım sayfası MCP'nin çok sayıda istemci ve sunucu tarafından desteklenen açık bir protokol olduğunu yazar ve örnek olarak yapay zekâ asistanlarını ve kod düzenleyicileri sayar. Destek listesi değiştiği için kullandığınız uygulamanın kendi belgesine bakmanız gerekir.

### Kendi MCP sunucumu yazabilir miyim?

Evet. Belgeler sunucu ve istemci geliştirmek için ayrı rehberler sunar; mimari belgesi de SDK'ların birçok ayrıntıyı soyutladığını, bu yüzden geliştiricilerin çoğunun en çok veri katmanı bölümünü yararlı bulacağını yazar.

## Kaynaklar

Erişim tarihi: 8 Aralık 2026.

- [Model Context Protocol, What is the Model Context Protocol (MCP)?](https://modelcontextprotocol.io/docs/getting-started/intro)
- [Model Context Protocol, Architecture overview](https://modelcontextprotocol.io/docs/learn/architecture) (sürüm 2026-07-28)
- [Model Context Protocol, Security Best Practices](https://modelcontextprotocol.io/docs/tutorials/security/security_best_practices)
