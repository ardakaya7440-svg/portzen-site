---
title: "Cache-Control Başlığı Nedir? Tarayıcı Önbelleğini Yönetmenin Temelleri"
seoTitle: "Cache-Control Başlığı Nedir? no-cache, no-store, max-age"
slug: "cache-control-basliklari"
category: "web-tasarim"
description: "Cache-Control başlığı tarayıcının yanıtı ne kadar saklayacağını belirtir. no-cache ile no-store farkını ve max-age'i web.dev ve MDN'ye göre anlatıyoruz."
keywords: ["cache-control başlığı nedir", "tarayıcı önbelleği", "no-cache no-store farkı", "max-age nedir", "http cache"]
publishedAt: "2026-12-01"
updatedAt: "2026-12-01"
author: "Arda Kaya"
relatedServices: ["web-tasarim"]
---

# Cache-Control Başlığı Nedir? Tarayıcı Önbelleğini Yönetmenin Temelleri

Cache-Control, web sunucusunun yanıta eklediği ve tarayıcıya ile aradaki önbelleklere o yanıtı nasıl ve ne kadar süre saklayacaklarını söyleyen HTTP başlığıdır. [MDN'ye göre](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Cache-Control) başlık, tarayıcılardaki ve paylaşılan önbelleklerdeki (vekil sunucular, CDN'ler) önbelleğe almayı denetleyen yönergeleri hem isteklerde hem yanıtlarda taşır. web.dev'e göre HTTP önbellek kurulumunda en çok önem taşıyan kısım, web sunucusunun her giden yanıta eklediği başlıklardır.

Kaynakların tarihleri şöyle: web.dev sayfasının altbilgisindeki son güncelleme tarihi 5 Kasım 2018, MDN sayfasının son değişiklik tarihi 17 Eylül 2026. Aşağıdaki bilgiler 1 Aralık 2026 erişimine göredir.

## Tarayıcı önbelleği ne işe yarar?

Tarayıcının HTTP Önbelleği, [web.dev'in ifadesiyle](https://web.dev/articles/http-cache) gereksiz ağ isteklerini önlemede ilk savunma hattıdır. En güçlü ya da en esnek yaklaşım olmasa da etkilidir, tüm tarayıcılarda desteklenir ve fazla iş gerektirmez. Karşılığında önbelleğe alınmış yanıtların ömrü üzerinde sınırlı denetiminiz vardır.

Bir yanıtın önbellekten gelmesi, ağ gecikmesini ve aktarımın veri maliyetini ortadan kaldırır. Ziyaretçi açısından bu, aynı dosyanın her sayfada yeniden indirilmemesi demektir.

## Önbellek bir yanıta nasıl karar verir?

Önbelleğin kararı kabaca şu sırayla ilerler:

1. Tarayıcının yaptığı tüm HTTP istekleri önce tarayıcı önbelleğine yönlendirilir.
2. Önbellekte taze bir yanıt varsa istek ağa çıkmadan oradan karşılanır. RFC 9111'e göre tazelik, kaynak sunucunun `Expires` başlığıyla ya da `max-age` yönergesiyle gelecekte açık bir sona erme zamanı vermesiyle belirlenir.
3. Yanıtın süresi dolmuşsa tarayıcı, dosyanın değişip değişmediğini sunucuya sorabilir. Bunun için iki başlık vardır: `ETag` (genellikle dosya içeriğinin özetinden oluşan, içeriğe dayalı belirteç) ve `Last-Modified` (aynı işi zamana dayalı yapar).
4. Dosya değişmediyse sunucu tüm dosyayı yeniden göndermek yerine `304 Not Modified` yanıtı verebilir. web.dev'e göre bu yanıt çok az veri taşıdığı için genellikle dosyanın tamamını göndermekten çok daha hızlıdır.

## Hangi yönerge ne yapar?

Yönergeler `Cache-Control` değerinin içinde yazılır. MDN, yönergelerin büyük/küçük harfe duyarsız olduğunu ama küçük harfin önerildiğini, birden fazla yönergenin virgülle ayrıldığını yazar.

| Yönerge | Ne söylüyor | Kaynak |
|---|---|---|
| `max-age=N` | Yanıt, oluşturulmasından N saniye sonrasına kadar taze kalır | MDN |
| `no-cache` | Önbellek yanıtı saklayabilir ama her yeniden kullanımdan önce kaynak sunucuyla doğrulaması gerekir | MDN |
| `no-store` | Hiçbir tür önbellek (özel ya da paylaşılan) yanıtı saklamamalıdır | MDN |
| `private` | Yanıt yalnız özel önbellekte (örneğin tarayıcının yerel önbelleğinde) saklanabilir | MDN |
| `public` | Yanıtı herhangi bir önbellek saklayabilir | web.dev |
| `must-revalidate` | Yanıt bayatladığında, yeniden kullanılmadan önce kaynak sunucuyla doğrulanmalıdır; genellikle `max-age` ile birlikte kullanılır | MDN |
| `stale-while-revalidate` | Önbellek, bayat bir yanıtı arka planda yeniden doğrularken kullanmaya devam edebilir | MDN |
| `immutable` | Yanıt taze olduğu sürece güncellenmeyecektir | MDN, RFC 8246 |

MDN'nin birden fazla yönergeyi bir arada gösterdiği örnek biçim şöyledir. Bu satır yalnızca yazım biçimini gösterir ve sürümlü, herkese aynı yanıtı veren statik dosyalar için düşünülmelidir. MDN'ye göre Authorization başlıklı isteklerin yanıtları paylaşılan önbellekte saklanmamalıdır; ancak `public` yönergesi bu tür yanıtların saklanmasına yol açar ("Responses for requests with Authorization header fields must not be stored in a shared cache; however, the public directive will cause such responses to be stored in a shared cache"). Oturum açan kullanıcıya özel sayfalarda `public` kullanmayın:

```
Cache-Control: public, max-age=604800, immutable
```

## Sürümlü ve sürümsüz dosyalar için ne önerilir?

web.dev, URL'si dosya adındaki sürümle ya da parmak izi ile değişen dosyalar ile adresi hep aynı kalan dosyalar için ayrı yaklaşım önerir.

### Dosya adında sürüm ya da parmak izi varsa

Bu tür "sürümlü" URL'ler web.dev'e göre iyi bir uygulamadır, çünkü önbelleğe alınmış yanıtları geçersiz kılmayı kolaylaştırır. Tipik olarak dosyanın parmak izi ya da sürüm numarası dosya adına gömülür. İçeriği hiç değişmeyecek bu adresler için web.dev şu başlığı ekleme önerisini verir:

```
Cache-Control: max-age=31536000
```

Bu başlık yalnız herkese aynı içeriği veren sürümlü statik dosyalar içindir; oturum açan kullanıcıya özel yanıtlara uygulamayın. Bu değer bir yıldır (31.536.000 saniye) ve web.dev'in ifadesiyle desteklenen en yüksek değerdir. Dosyanın içeriği değiştiğinde adres de değiştirilir, böylece kullanıcılar yeni yanıtı indirir. Bu değer, web.dev'in kendi sayfasındaki beyana dayanır ve sayfanın tarihi yukarıda verildi; tarayıcı davranışı zamanla değişebilir.

### Adresi hep aynı kalan dosyalarda (örneğin HTML sayfaları)

web.dev, sürümlenmemiş URL'lerde HTTP önbelleğinin ağdan tümüyle kaçınmaya yetmediğini kabul eder. İsteklerin hızlı ve verimli olması için dört seçenek sayar: yanıt her kullanımdan önce sunucuyla doğrulanacaksa `no-cache`, hiçbir sürümü saklanmayacaksa `no-store`, yalnız tarayıcı saklayacaksa `private`, herhangi bir önbellek saklayabilecekse `public`. Doğrulamanın verimli olması için de `ETag` ya da `Last-Modified` ayarlanması önerilir. Yeniden doğrulanması gereken kaynaklar için web.dev'in örneği:

```
Cache-Control: no-cache
```

Hiç önbelleğe alınmaması gereken kaynaklar için örnek ise şudur:

```
Cache-Control: no-store
```

## Kişiye özel içerikte önbellek neden dikkat ister?

Yanlış önbellekleme, kişiye özel içeriğin başka kullanıcılara sunulmasına yol açabilir; MDN bunu açıkça yazar. MDN'ye göre paylaşılan önbellek (vekil sunucu, CDN) tek bir yanıtı saklayıp birden çok kullanıcıyla yeniden kullanır. Bu yüzden geliştiricilerin kişiselleştirilmiş içeriği paylaşılan önbellekte saklatmaktan kaçınması gerekir. MDN `private` yönergesini kullanıcıya özelleştirilmiş içerik için, özellikle oturum açıldıktan sonra alınan yanıtlar ve çerezlerle yönetilen oturumlar için ekleyin der. Uyarısı şöyledir: "If you forget to add private to a response with personalized content, then that response can be stored in a shared cache and end up being reused for multiple users, which can cause personal information to leak."

RFC 9111 §5.2.2.7'ye göre niteliksiz `private` yönergesi, paylaşılan bir önbelleğin yanıtı saklamaması gerektiğini belirtir; yanıt tek bir kullanıcı içindir ("a shared cache MUST NOT store the response"). RFC aynı yerde bir sınırı da yazar: "This usage of the word "private" only controls where the response can be stored; it cannot ensure the privacy of the message content." Yani `private` yanıtın nerede saklanabileceğini denetler, içeriğin gizliliğini sağlamaz. web.dev'e göre başlığı hiç yazmamak da önbelleği kapatmaz; tarayıcılar içerik türüne göre ne yapacaklarını tahmin eder. Oturum açan kullanıcıya özel yanıtlarda başlığı açıkça yazmak bu yüzden gereklidir. `private` yalnız paylaşılan önbellekleri dışarıda bırakır; yanıtın tarayıcıda da saklanmaması gerekiyorsa MDN'nin tanımına göre hiçbir önbelleğin saklamaması anlamına gelen `no-store` kullanılır.

## Hangi yanlış anlamalar yaygın?

MDN'nin vurguladığı ilk nokta `no-cache` adıyla ilgilidir: "Note that no-cache does not mean "don't cache"." Bu yönerge yanıtın saklanmasına izin verir, yalnızca her yeniden kullanımdan önce doğrulamayı ister. Amacınız "saklama" ise MDN'nin işaret ettiği yönerge `no-store`'dur. MDN ayrıca `no-cache` yönergesinin geri/ileri gezintilerinde yeniden doğrulamayı garanti etmediğini yazar ("The no-cache directive does not guarantee revalidation for history navigations"); `must-revalidate` için de aynı not geçerlidir.

İkinci nokta başlığın hiç yazılmamasıdır. web.dev şöyle yazar: "Leaving out the Cache-Control response header does not disable HTTP caching!" Önbellek açık kalır ve tarayıcı davranışı tahmine bırakılmış olur.

## Kendi sitenizde sıradaki adım

Sunucuya özgü ayar adımları burada yok, çünkü başlığın nasıl yazılacağı kullandığınız sunucuya ya da barındırma hizmetine göre değişir. Hızın Google sıralamasındaki yeri ayrı bir sorudur ve [sayfa deneyimi yazısında](/blog/sayfa-deneyimi-siralama-faktoru-mu) Google'ın ifadeleriyle ele alınıyor. Önce elinizdeki bilgiyle şunları yapın:

1. Sitenizin dosyalarını ikiye ayırın: adında sürüm ya da parmak izi bulunanlar ve adresi hep aynı kalanlar.
2. Her bir grupta sunucunun şu an hangi `Cache-Control` değerini gönderdiğini not edin ve yukarıdaki web.dev örnekleriyle karşılaştırın.
3. Oturum açan kullanıcıya özel sayfalarınız varsa bu yanıtların `public` ya da `private`'sız uzun bir `max-age` taşımadığını, `private` ya da `no-store` gönderdiğini kontrol edin.
4. Hız kalemini bir bakım sağlayıcısına devrettiyseniz teklifte bu başlıkların kimde olduğunu [bakım kapsamı yazısındaki hız ve hata izleme kalemleriyle](/blog/web-sitesi-bakim-hizmeti-kapsami) birlikte sorun.

Service worker ile önbellekleme ve CDN kuralları ayrı konulardır. Service worker'ın ne olduğuna [PWA yazısında](/blog/pwa-nedir) kısaca değiniyoruz.

## Sıkça Sorulan Sorular

### ETag ile Last-Modified arasında hangisini ayarlamalıyım?

web.dev ikisinden birini ayarlamanızı önerir ve ETag'ı daha doğru olduğu için tavsiye eder. Last-Modified, aynı doğrulama işini zamana dayalı bir yöntemle yapar.

### max-age süresi ne zamandan itibaren sayılır?

MDN'ye göre süre, yanıtın tarayıcıya ulaşmasından değil, kaynak sunucuda üretilmesinden itibaren geçen zamandır.

### Yönergeleri büyük harfle yazabilir miyim?

MDN yönergelerin büyük/küçük harfe duyarsız olduğunu söyler. Ancak bazı uygulamalar büyük harfli yönergeleri tanımadığı için küçük harf yazmayı önerir.

### immutable yönergesi ne zaman eklenir?

MDN'ye göre sürümlü ya da hash içeren adreslerle uzun bir `max-age` birlikte kullanıldığında, kullanıcı sayfayı yenilese bile gereksiz koşullu isteklerden kaçınmak için eklenebilir. RFC 8246, bu yönergenin istemcinin taze bir önbellek kaynağının değişmediğinden emin olmak için hiç yeniden doğrulama yapmasına gerek bırakmadığını belirtir.

## Kaynaklar

Erişim tarihi: 1 Aralık 2026.

- [web.dev, Prevent unnecessary network requests with the HTTP Cache](https://web.dev/articles/http-cache)
- [MDN, Cache-Control header](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Cache-Control)
- [IETF, RFC 9111 HTTP Caching](https://www.rfc-editor.org/rfc/rfc9111.html)
- [IETF, RFC 8246 HTTP Immutable Responses](https://www.rfc-editor.org/rfc/rfc8246.html)
