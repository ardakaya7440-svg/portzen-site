---
title: "llms.txt Nedir? Yapay Zekâ İçin Site Rehberi Dosyası Nasıl Hazırlanır?"
seoTitle: "llms.txt Nedir? Nasıl Hazırlanır?"
slug: "llms-txt-nedir"
category: "ai"
description: "llms.txt, bir sitenin önemli sayfalarını dil modellerine okunabilir biçimde sunmayı amaçlayan, standartlaşmamış bir öneridir. Nedir, nasıl hazırlanır, ne vaat eder ve ne vaat etmez?"
keywords: ["llms.txt nedir", "llms.txt nasıl hazırlanır", "llms.txt örnek", "yapay zeka için robots.txt", "geo teknik dosya"]
publishedAt: "2026-12-11"
updatedAt: "2026-12-11"
author: "Arda Kaya"
readingTime: "6 dakika"
relatedServices: ["web-yazilim"]
---

# llms.txt Nedir? Yapay Zekâ İçin Site Rehberi Dosyası Nasıl Hazırlanır?

**Kısa cevap:** llms.txt, sitenin kök dizininde duran, siteyi kısaca tanıtan ve önemli sayfalara bağlantı veren Markdown biçimli bir dosyadır; dil modellerinin ve ajanların siteyi daha kolay anlaması için önerilmiştir. Resmî bir standart değildir ve herhangi bir yapay zekâ sisteminin onu kullanacağına dair bir garanti yoktur.

> **Tanım:** llms.txt, `/llms.txt` adresinde yayımlanan, bir başlık, kısa özet ve bağlantı listelerinden oluşan düz metin (Markdown) dosyasıdır. robots.txt gibi erişimi kısıtlamak için değil, içeriği özetleyip yönlendirmek için tasarlanmıştır. Bir topluluk önerisidir; standart kuruluşlarının (W3C, IETF) yayımladığı bir belge değildir.

*Bu yazı 11 Aralık 2026'da hazırlandı. Önerinin ayrıntıları ve sistemlerin bu dosyayı kullanıp kullanmadığı zamanla değişebilir; bu nedenle yazıda destek iddiasında bulunulmamıştır.*

## llms.txt hangi sorunu çözmeyi amaçlar?

Bir dil modelinin veya ajanın siteyi anlaması için sayfaların HTML'ini baştan sona okuması gerekir; menüler, betikler ve tekrarlayan bloklar bu işi zorlaştırır. Öneri, site sahibinin "bu site şudur, önemli sayfalarım şunlardır" diyen kısa ve temiz bir özeti, tek bir adreste sunmasıdır. Dosya, bir sitenin içindekiler tablosu gibi düşünülebilir.

## robots.txt, sitemap.xml ve llms.txt arasındaki fark

| Dosya | Amaç | Hedef okuyucu |
|---|---|---|
| robots.txt | Tarayıcılara hangi yolların taranıp taranmayacağını bildirir | Arama ve diğer botlar |
| sitemap.xml | Dizine eklenmesini istediğiniz adresleri listeler | Arama motorları |
| llms.txt | Siteyi ve önemli sayfaları insan ve model için okunabilir biçimde özetler | Dil modelleri ve ajanlar (önerilen kullanım) |

llms.txt, robots.txt'nin yerini almaz ve erişimi engellemez. Botların erişim kuralları için [robots.txt yazısına](/blog/robots-txt-nedir-nasil-yazilir), adres listesi için [site haritası yazısına](/blog/sitemap-xml-nedir-nasil-hazirlanir) bakın.

## Dosyanın yapısı nasıl olur?

Öneriye göre dosya Markdown biçimindedir ve genel olarak şu sırayı izler:

1. Sitenin veya projenin adını taşıyan bir birinci düzey başlık (zorunlu olarak anılan tek öğe).
2. Kısa bir özet (alıntı bloğu).
3. İsteğe bağlı açıklama paragrafları.
4. İkinci düzey başlıklar altında bağlantı listeleri; her madde bir bağlantı ve isteğe bağlı kısa açıklama içerir.

Basit bir örnek (kurgusal bir işletme için):

```
# Örnek Muhasebe Ofisi

> İzmir'de küçük işletmelere muhasebe ve bordro hizmeti veren bir ofis.

## Hizmetler

- [Muhasebe hizmeti](https://ornek.example/hizmetler/muhasebe): Aylık defter tutma kapsamı
- [Bordro hizmeti](https://ornek.example/hizmetler/bordro): Maaş ve SGK bildirimleri

## Rehberler

- [Şirket kuruluşu adımları](https://ornek.example/blog/sirket-kurulusu)

## Kurumsal

- [İletişim](https://ornek.example/iletisim)
```

Dosyadaki bağlantıların çalışır ve güncel olması, dosyanın tek gerçek değeridir; ölü bağlantılar, dosyayı amacından saptırır.

## llms.txt hazırlarken izlenecek adımlar

1. **Önemli sayfaları seçin.** Her sayfayı eklemeyin; hizmetler, fiyat/ücret politikası, iletişim ve en değerli rehberler yeterlidir.
2. **Kısa özet yazın.** İşletmenin ne yaptığını, nerede çalıştığını ve neyi yapmadığını tek paragrafta yazın. Kanıtlanamayan iddiaları dosyaya koymayın.
3. **Bölümlere ayırın.** Hizmetler, rehberler, kurumsal sayfalar gibi bölümler okunabilirliği artırır.
4. **Her bağlantıya kısa açıklama ekleyin.** Başlık yetersizse bir cümlelik açıklama yeterlidir.
5. **Kök dizinde yayınlayın.** `/llms.txt` adresinden düz metin olarak erişilebilir olmalı.
6. **Güncel tutun.** Yeni önemli sayfa eklediğinizde veya sayfa kaldırdığınızda dosyayı da güncelleyin.

## llms.txt'nin sınırları

- **Standart değildir.** Hangi sistemin dosyayı okuduğuna, kullandığına veya ağırlık verdiğine dair kamuya açık bir garanti yoktur.
- **Sıralamayı veya alıntılanmayı garanti etmez.** Dosyanın varlığı, bir asistanın sizi kaynak göstereceği anlamına gelmez.
- **Gizlilik aracı değildir.** Dosyaya yazdığınız her bağlantı herkese açıktır; gizli tutmak istediğiniz sayfaları buraya koymayın ve erişim kontrolünü sunucuda yapın.
- **İçerik kalitesinin yerini tutmaz.** Sayfalarınız zayıfsa özet dosyası bunu düzeltmez. İçeriğin nasıl yazılacağı için [yapay zekâ asistanları için içerik yazımı](/blog/yapay-zeka-asistanlari-icin-icerik-yazimi) yazısına bakın.

Bu yüzden llms.txt'yi düşük maliyetli, ek bir katman olarak görmek makuldür; asıl iş, bulunabilir ve doğru içeriktir. Tarayıcı kimlikleri ve bot ayrımı için [bot farkı yazısını](/blog/openai-botlari-farki) da inceleyebilirsiniz.

## Örnek senaryo: dosyayı güncel tutmamak

Aşağıdaki **kurgusal bir örnektir**. Bir işletme llms.txt dosyasına hizmet sayfalarını eklemiş, sonra sitenin adres yapısını değiştirmiş olsun. Dosyadaki bağlantıların bir kısmı artık 404 veriyor. Bu durumda dosya, okuyucuya yanlış yönlendirme yapar. Adres değiştirirken yönlendirme ve dosya güncellemesini aynı iş listesinde tutmak gerekir; yönlendirme mantığı için [301 yönlendirme yazısına](/blog/301-yonlendirme-nedir), site taşıma için [site taşıma kontrol listesine](/blog/site-tasima-seo-kontrol-listesi) bakın.

## Dosyayı yayımladıktan sonra kontrol listesi

- Dosya `/llms.txt` adresinden 200 durum koduyla ve düz metin olarak açılıyor mu?
- İçindeki tüm bağlantılar çalışıyor ve doğru sayfaya gidiyor mu?
- Dosyada yer alan bilgiler sitedeki güncel bilgiyle çelişmiyor mu?
- Gizli kalması gereken hiçbir adres dosyada yer almıyor mu?
- Yeni önemli sayfa eklendiğinde dosyanın güncellenmesi bir iş adımı olarak tanımlı mı?

## PORTZEN'in kendi uygulaması

PORTZEN, kendi sitesinde `portzenai.com/llms.txt` adresinde bir llms.txt dosyası yayımlar; dosya hizmet sayfalarını ve rehberleri bölümlere ayırarak listeler. Yeni bir rehber yazısı yayına alındığında dosyanın da güncellendiği bir iş akışı izlenir. Bunun bir sıralama veya alıntı garantisi sağladığını iddia etmiyoruz.

## PORTZEN bu konuda ne yapar?

PORTZEN, müşteri sitelerinde teknik SEO, yapılandırılmış veri, site haritası ve llms.txt gibi dosyaların hazırlanmasını [web yazılım hizmeti](/hizmetler/web-yazilim) kapsamında planlayabilir. Kapsam ihtiyaç görüşmesinden sonra yazılı teklifle belirlenir. Dosyanın faydası konusunda kesin sonuç vaat edilmez. İletişim için [iletişim sayfasını](/iletisim) kullanabilirsiniz.

## Sıkça Sorulan Sorular

### llms.txt olmayan sitem yapay zekâ sistemlerinde görünmez mi?

Hayır, böyle bir kural yoktur. Sistemler siteleri başka yollarla da bulur ve okur; dosyanın yokluğu otomatik olarak dışlanma anlamına gelmez.

### llms.txt dosyasına gizli sayfaları koyabilir miyim?

Hayır. Dosya herkese açıktır. Gizli kalması gereken sayfalar için sunucuda erişim kontrolü kullanın; bağlantıyı dosyada saklamak koruma sağlamaz.

### llms.txt ile robots.txt'yi birlikte kullanmalı mıyım?

İkisi farklı işler yapar. robots.txt erişim kurallarını bildirir, llms.txt özet ve yönlendirme sunar. İkisini birden yayımlamak mümkündür; biri diğerinin yerini tutmaz.

### Dosya ne kadar uzun olmalı?

Kısa tutmak önerilir. Tüm sayfaları listelemek yerine en önemli hizmet ve rehber sayfalarını seçmek, dosyayı hem okunabilir hem bakımı kolay yapar.

### llms.txt yayımlamanın bir riski var mı?

Bilinen büyük bir risk yoktur; ancak yanlış, güncel olmayan veya abartılı bilgi koymak sizin zararınıza olur. Dosyadaki her ifadenin sitedeki gerçek bilgiyle uyumlu olması gerekir.
