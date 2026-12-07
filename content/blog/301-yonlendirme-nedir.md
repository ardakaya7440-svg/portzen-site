---
title: "301 Yönlendirme Nedir? Kalıcı ve Geçici Yönlendirme Kodları"
seoTitle: "301 Yönlendirme Nedir? Kalıcı ve Geçici Kodlar"
slug: "301-yonlendirme-nedir"
category: "rehber"
description: "301 yönlendirme nedir? Kalıcı ve geçici yönlendirme kodları, PHP, Apache ve nginx örnekleri, meta refresh ve JavaScript yönlendirmesi, Google belgesine göre."
keywords: ["301 yönlendirme nedir", "301 ile 302 farkı", "kalıcı yönlendirme", "apache 301 yönlendirme", "nginx 301 yönlendirme"]
publishedAt: "2026-12-07"
updatedAt: "2026-12-07"
author: "Arda Kaya"
relatedServices: ["web-tasarim", "seo"]
---

# 301 Yönlendirme Nedir? Kalıcı ve Geçici Yönlendirme Kodları

Aynı yönlendirme kuralı, tek bir ek (bayrak) ile kalıcı ya da geçici olabilir. Google'ın [yönlendirme belgesindeki](https://developers.google.com/search/docs/crawling-indexing/301-redirects) Apache örneğinde `[R=301]` ekli kural kalıcı, `[R]` ekli kural geçici yönlendirme olarak etiketlenir. Google'a göre kalıcı yönlendirmeler, yönlendirmenin geri alınmayacağından emin olunduğunda kullanılır ("Use permanent redirects when you're sure that the redirect won't be reverted"). Belgenin sayfa tarihi "Last updated 2026-11-16 UTC"dir; kanonikleştirme belgesinin tarihi "Last updated 2026-07-10 UTC"dir. Erişim tarihi 7 Aralık 2026'dır.

## Yönlendirme nedir?

Google yönlendirmeyi, mevcut bir URL'yi başka bir URL'ye çözme uygulaması olarak tanımlar; bu, ziyaretçilere ve Google Arama'ya bir sayfanın yeni bir konumu olduğunu bildirmenin etkili yoludur. Google belgesi dört kullanım durumu sayar:

- Siteyi yeni bir alan adına taşıdınız ve geçişi mümkün olduğunca sorunsuz yapmak istiyorsunuz ("You've moved your site to a new domain, and you want to make the transition as seamless as possible").
- İnsanlar sitenize birkaç farklı URL ile erişiyor (örneğin ana sayfa birden çok biçimde erişilebiliyor); bu URL'lerden birini tercih edilen (kanonik) hedef seçip diğerlerinden trafiği tercih edilen URL'ye yönlendirmek iyi bir fikirdir.
- İki web sitesini birleştiriyorsunuz ve eski URL'lere verilen bağlantıların doğru sayfalara yönlendirildiğinden emin olmak istiyorsunuz ("You're merging two websites and want to make sure that links to outdated URLs are redirected to the correct pages").
- Bir sayfayı kaldırdınız ve kullanıcıları yeni bir sayfaya göndermek istiyorsunuz ("You removed a page and you want to send users to a new page").

 Google Arama belirli yönlendirme türlerini, hedefin kanonik olması gerektiğine dair bir sinyal olarak kullanır. Canonical etiketi ile yönlendirmenin kanonikleştirmedeki yeri [canonical etiketi rehberinde](/blog/canonical-etiketi-nedir) anlatılıyor; Google'ın kanonikleştirme belgesi yönlendirmeleri bu konudaki yöntemlerin başına koyar ve yöntemlerin birleştirildiğinde daha etkili olabileceğini yazar.

Bir URL'yi yönlendirdiğinizde Google hem yönlendirme kaynağını (eski URL) hem hedefini (yeni URL) izler; diğer URL, kanonik URL'nin alternatif adı olur. Kullanıcının sorgusu eski URL'ye daha çok güvenebileceğini ima ediyorsa alternatif adlar arama sonuçlarında görünebilir.

## Kalıcı yönlendirme ve geçici yönlendirme

Google'ın tablosu yönlendirme türlerini ikiye ayırır. Kalıcı olanlar şunlardır: HTTP 301 (moved permanently), HTTP 308 (moved permanently), meta refresh (0 seconds), HTTP refresh (0 seconds), JavaScript location ve Crypto redirect. Geçici olanlar: HTTP 302 (found), HTTP 303 (see other), HTTP 307 (temporary redirect), meta refresh (more than 0 seconds) ve HTTP refresh (more than 0 seconds). Google'a göre 301 ve 308 durum kodları, bir sayfanın kalıcı olarak yeni bir konuma taşındığı anlamına gelir.

| Tür | Googlebot ve dizinleme hattı | Arama sonuçlarında |
|---|---|---|
| Kalıcı yönlendirme | Googlebot yönlendirmeyi izler ve dizinleme hattı yönlendirmeyi, hedefin kanonik olması gerektiğine dair bir sinyal olarak kullanır | Yeni yönlendirme hedefi gösterilir |
| Geçici yönlendirme | Googlebot yönlendirmeyi izler ama dizinleme hattı yönlendirmeyi hedefin kanonik olması gerektiğine dair bir sinyal olarak kullanmaz | Kaynak sayfa gösterilir |

Arama sonuçlarında gösterilen bir sayfanın URL'sini değiştirmeniz gerekiyorsa Google, mümkün olduğunda kalıcı sunucu tarafı yönlendirme kullanmanızı önerir. Kullanıcıları yalnızca geçici olarak başka bir sayfaya göndermek istiyorsanız geçici yönlendirme kullanın; bu, Google'ın yönlendirmeden etkilenmemesini sağlar ve eski URL'nin arama sonuçlarında kalmasına yardımcı olabilir. Belgenin örneği: sitenizin sunduğu bir hizmet geçici olarak kullanılamıyorsa, özgün URL'yi arama sonuçlarında zedelemeden kullanıcıları neler olduğunu açıklayan bir sayfaya göndermek için geçici yönlendirme kurabilirsiniz. Google, kalıcı yönlendirmeyi yalnızca geri alınmayacağından emin olunduğunda önerir; eski adrese geri dönme ihtimali varsa Google'ın tarif ettiği tür geçici yönlendirmedir.

## Sunucu tarafı yönlendirme nasıl kurulur?

Google'a göre sunucu tarafı yönlendirme kurmak, sunucu yapılandırma dosyalarına (örneğin Apache'de .htaccess dosyası) erişimi ya da yönlendirme başlıklarının sunucu tarafı betiklerle (örneğin PHP) ayarlanmasını gerektirir. Hem kalıcı hem geçici yönlendirme sunucu tarafında oluşturulabilir. Örnekler Google'ın belgesindendir; örnek adresler example.com ile başlar ve kendi sitenize uyarlanır.

### PHP

Google'a göre PHP ile kalıcı yönlendirme için `header()` işlevi kullanılır ve başlıklar ekrana bir şey gönderilmeden önce ayarlanmalıdır. Kalıcı (301):

```
header('HTTP/1.1 301 Moved Permanently');
header('Location: https://www.example.com/newurl');
exit();
```

Geçici (302):

```
header('HTTP/1.1 302 Found');
header('Location: https://www.example.com/newurl');
exit();
```

İki örnek yalnızca ilk satırda ayrışır: `301 Moved Permanently` kalıcı, `302 Found` geçicidir.

### Apache

Google'a göre Apache'de en basit yönlendirme biçimini kurmak için `mod_alias` kullanılabilir; daha karmaşık yönlendirmeler için `mod_rewrite` kullanılır. `mod_alias` örneğinde kalıcı yönlendirme `Redirect permanent`, geçici yönlendirme `Redirect temp` ile yazılır:

```
# Permanent redirect:
Redirect permanent "/old" "https://example.com/new"

# Temporary redirect:
Redirect temp "/two-old" "https://example.com/two-new"
```

`mod_rewrite` örneğinde ayrım `RewriteRule` satırının sonundaki bayraktadır: `[R=301]` kalıcı, kodsuz `[R]` geçici yönlendirmedir.

```
RewriteEngine on
# redirect the service page to a new page with a permanent redirect
RewriteRule   "^/service$"  "/about/service"  [R=301]

# redirect the service page to a new page with a temporary redirect
RewriteRule   "^/service$"  "/about/service"  [R]
```

Kod eklemeden `[R]` yazmak geçici yönlendirme kurar; kalıcı olması istenen bir kuralda `=301` unutulursa kural, Google'ın tablosundaki geçici yönlendirme davranışını izler.

### nginx

Google'a göre NGINX'te de Apache'de olduğu gibi yönlendirme oluşturmak için birden çok seçenek vardır; daha karmaşık yönlendirmeler için `rewrite` kuralı kullanılır. Google'ın `return` örneğinde `return 301` kalıcı, `return 302` geçici yönlendirmedir:

```
location = /service {
# for a permanent redirect
return 301 $scheme://example.com/about/service

# for a temporary redirect
return 302 $scheme://example.com/about/service
}
```

`rewrite` örneğinde son sözcük belirleyicidir: `permanent` kalıcı, `redirect` geçici yönlendirme demektir:

```
location = /service {
# for a permanent redirect
rewrite service?name=$1 ^service/offline/([a-z]+)/?$ permanent;

# for a temporary redirect
rewrite service?name=$1 ^service/offline/([a-z]+)/?$ redirect;
}
```

Bir uyarı (Google'ın cümlesi değil, yazar gözlemi): Google'ın nginx örneği kalıcı ve geçici seçeneği aynı `location` bloğunda alt alta gösterir ve `return` satırlarının sonunda noktalı virgül yoktur; nginx yönergeleri noktalı virgülle biter. Örneği olduğu gibi kopyalamayın: iki seçenekten birini seçin ve `return` satırını `;` ile bitirin. `rewrite` örneğindeki argüman sırasının nginx'in `rewrite` sözdizimiyle uyuşup uyuşmadığını da sunucunuzun belgesinden doğrulayın. nginx'in genel yapılandırma mantığı [nginx reverse proxy yazısında](/blog/nginx-reverse-proxy-nedir) anlatılıyor.

### Diğer sunucular ve platformlar

Diğer tüm web sunucuları için Google, sunucu yöneticinize ya da barındırıcınıza danışmanızı ya da arama motorunda rehber aramanızı önerir (örnek arama: "LiteSpeed redirects"). Blogger ya da Shopify gibi bir platform kullanıyorsanız platformun zaten yerleşik yönlendirme çözümleri olabilir.

Yönlendirme kurallarını canlıya almadan önce deneme ortamında sınayın: eski adresi tarayıcıda açıp hedefe gittiğini ve bir döngüye girmediğini görün (bizim önerimiz; Google'ın sayfasında yoktur). Yapılandırma değişikliğini canlı sunucuda nasıl uygulayacağınız için [nginx yazısındaki yeniden yükleme bölümüne](/blog/nginx-reverse-proxy-nedir) bakın.

## Meta refresh yönlendirmesi

Platformunuzda sunucu tarafı yönlendirme mümkün değilse Google'a göre meta refresh yönlendirmeleri uygun bir alternatif olabilir. İki türü vardır: anlık meta refresh sayfa tarayıcıda yüklenir yüklenmez, gecikmeli meta refresh ise site sahibinin belirlediği keyfi bir saniye sayısından sonra tetiklenir. Meta refresh yönlendirmesi HTML'deki `head` öğesine ya da sunucu tarafı kodla HTTP başlığına yerleştirilir. Anlık örnek (0 saniye):

```
<!doctype html>
<html>
<head>
<meta http-equiv="refresh" content="0; url=https://example.com/newlocation">
<title>Example title</title>
<!--...-->
```

Aynı yönlendirmenin HTTP başlığı eşdeğeri:

```
HTTP/1.1 200 OK
Refresh: 0; url=https://www.example.com/newlocation
...
```

Gecikmeli örnek (5 saniye):

```
<!doctype html>
<html>
<head>
<meta http-equiv="refresh" content="5; url=https://example.com/newlocation">
<title>Example title</title>
<!--...-->
```

Google'ın tablosuna göre 0 saniyelik meta refresh ve HTTP refresh kalıcı, 0 saniyeden uzun olanlar geçici yönlendirmedir.

## JavaScript yönlendirmesi

Google Arama, bir URL'nin taranması tamamlandıktan sonra JavaScript'i Web Rendering Service ile yorumlar ve çalıştırır. Belge JavaScript yönlendirmelerinin yalnızca sunucu tarafı ya da meta refresh yönlendirmesi yapılamıyorsa kullanılmasını ister. Gerekçesi şudur: Google, Googlebot'un taradığı her URL'yi işlemeye çalışsa da işleme çeşitli nedenlerle başarısız olabilir; bu yüzden bir JavaScript yönlendirmesi koyarsanız içeriğin işlenmesi başarısız olursa Google onu hiç görmeyebilir ("Google might never see it if rendering of the content failed").

JavaScript yönlendirmesi için HTML `head` içindeki bir betik bloğunda `location` özelliği yönlendirme hedefi URL'sine ayarlanır. Google'ın örneği:

```
<!doctype html>
<html>
<head>
<script>
  window.location.href = "https://www.example.com/newlocation";
</script>
<title>Example title</title>
<!--...-->
```

## Kripto yönlendirme

Google, başka yönlendirme yöntemlerinin hiçbirini uygulayamıyorsanız yine de kullanıcılara sayfanın ya da içeriğin taşındığını bildirmek için çaba göstermenizi ister. Arama motorlarına içeriğin taşındığını bildirmek için başka seçeneğiniz yoksa dışında kripto yönlendirmelere güvenilmemesini söyler ("Don't rely on crypto redirects for letting search engines know that your content has moved unless you have no other choice").

## İlgili yazılar

Adresleri değiştirmeden önce okunur adres kurallarına [SEO uyumlu URL yapısı yazısından](/blog/seo-uyumlu-url-yapisi) bakabilirsiniz; o yazı mevcut adreslerin değiştirilmesinin ve yönlendirmenin kendi kaynağının konusu olmadığını söylüyor. Yeni adresin site haritasına konması için [site haritası rehberine](/blog/sitemap-xml-nedir-nasil-hazirlanir) bakın.

## Sıkça Sorulan Sorular

### Eski URL taşımadan sonra arama sonuçlarında neden görünmeye devam ediyor?

Google'a göre yeni bir alan adına taşındıysanız, yeni URL'ler dizinlenmiş olsa bile Google'ın arada bir eski URL'leri sonuçlarda göstermeye devam etmesi çok olasıdır. Bu normaldir ve kullanıcılar yeni alan adına alıştıkça alternatif adlar siz bir şey yapmadan silinir.

### IIS ya da web.config için örnek var mı?

Google'ın sayfası yalnızca Apache, nginx ve PHP örnekleri verir; IIS ya da web.config örneği yoktur. Diğer sunucular için sunucu yöneticinize ya da barındırıcınıza danışmanızı söyler.

### Yönlendirme sıralama değeri aktarır mı?

Google'ın yönlendirme sayfasında yönlendirmenin PageRank ya da sıralama değeri aktardığına dair bir ifade yoktur. Sayfa yalnızca hangi türün arama sonuçlarında hangi sayfayı gösterdiğini ve dizinleme hattının yönlendirmeyi kanonik sinyali olarak kullanıp kullanmadığını anlatır.

### 301 ve 302 yanıtlarının önbellekte ne kadar kalacağı yazıyor mu?

Hayır; Google'ın sayfasında 301 ya da 302 yanıtlarının önbelleğe alınma süresine dair bir ifade yoktur.

## Kaynaklar

- [Google Search Central, Redirects and Google Search](https://developers.google.com/search/docs/crawling-indexing/301-redirects) (erişim: 07.12.2026; sayfa son güncelleme 16 Kasım 2026)
- [Google Search Central, How to specify a canonical URL with rel="canonical" and other methods](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls) (erişim: 07.12.2026; sayfa son güncelleme 10 Temmuz 2026)
