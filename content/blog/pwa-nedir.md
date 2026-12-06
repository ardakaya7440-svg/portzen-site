---
title: "PWA (Aşamalı Web Uygulaması) Nedir? Telefona Kurulabilen Web Uygulaması"
seoTitle: "PWA Nedir? Telefona Kurulabilen Web Uygulaması"
slug: "pwa-nedir"
category: "web-tasarim"
description: "PWA (aşamalı web uygulaması) nedir, telefona nasıl kurulur, service worker şart mı? MDN ve web.dev'e göre kurulum ölçütleri ve tarayıcı farkları."
keywords: ["pwa nedir", "aşamalı web uygulaması", "pwa telefona nasıl kurulur", "pwa kurulum ölçütleri", "service worker pwa"]
publishedAt: "2026-12-01"
updatedAt: "2026-12-01"
author: "Arda Kaya"
relatedServices: ["web-tasarim"]
---

# PWA (Aşamalı Web Uygulaması) Nedir? Telefona Kurulabilen Web Uygulaması

Bir PWA, teknoloji olarak hâlâ bir web sitesidir. MDN'ye göre aşamalı web uygulaması, web platformu teknolojileriyle geliştirilen ama platforma özgü bir uygulamaya benzer kullanıcı deneyimi sunan uygulamadır. Platforma özgü uygulamalar gibi görünse de tarayıcı motoru tarafından yönetilip çalıştırılır; MDN'nin örneğiyle Chrome ya da Firefox'taki gibi bir motora ihtiyaç duyar.

Kurulum desteği ve ölçütler zamana duyarlıdır. Bu yazıdaki tarayıcı ve platform bilgileri MDN ve web.dev sayfalarının 1 Aralık 2026 erişimindeki hâline göredir; ilgili bölümlerde sayfa tarihlerini veriyoruz.

## PWA sıradan bir web sitesinden neyle ayrılır?

web.dev'e göre PWA'lar özünde modern web siteleridir ve klasik web sitelerinden temel farklardan biri kurulabilirliktir. MDN'nin tarif ettiği yetenekler şunlardır:

- Kurulduktan sonra cihazda, platforma özgü uygulamaların yanında bir uygulama simgesi alır ve tarayıcıda web sitesi olarak değil bağımsız (standalone) bir uygulama olarak başlatılabilir.
- Tarayıcı arayüzünde çalışmak yerine tüm ekranı kullanabilir.
- Ağ bağlantısı olmadan çalışabilir, içeriği arka planda güncelleyebilir, sunucudan gelen push mesajlarına yanıt verebilir ve işletim sisteminin bildirim sistemiyle bildirim gösterebilir.
- Paylaşım hedefi ya da kaynağı olarak kayıt olabilir ve cihaz özelliklerine (kamera, GPS, ivmeölçer gibi) erişebilir.

MDN PWA'yı, geleneksel web sitelerinin ve platforma özgü uygulamaların en iyi özelliklerini birleştiren bir yaklaşım olarak tanımlar. Web sitesi tarafında tek bir kod tabanı, URL ile paylaşım ve arama motorlarınca dizinlenme sayılır. MDN'ye göre PWA'lar standart web platformu teknolojileriyle geliştirildiği için tek kod tabanından birden fazla işletim sisteminde ve cihaz sınıfında çalışabilir ve doğrudan web üzerinden erişilebilir. web.dev ayrıca PWA'nın özünde bir web sitesi olması nedeniyle sitenin duyarlı tasarım, mobil öncelikli tasarım ve web performansı konusunda sağlam bir temele sahip olmasının önemli olduğunu yazar. Sitenizin mobilde kullanımını sınamak için [dönüşüm kontrol listesindeki](/blog/web-sitesi-musteriye-nasil-donusturulur) mobil kontrollere bakabilirsiniz.

## Bir PWA'da hangi parçalar bulunur?

Her PWA'nın bir web uygulama manifestine sahip olması gerekir. MDN'ye göre manifest, tarayıcının PWA'yı kurması için yeterli bilgiyi içermelidir ve en azından kurulum için gereken uygulama adı ve simge gibi bilgileri sağlar. Manifestin hangi üyelerinin istendiği tarayıcıya göre değişir; Chromium için liste yazının sonundaki ön kontrolde yer alıyor.

### Service worker şart mı?

MDN ile web.dev bu soruda farklı vurgu yapıyor.

MDN (What is a progressive web app? sayfasının son değişiklik tarihi 4 Aralık 2025), bir PWA'nın kurulabilmesi için service worker'a ihtiyaç olmadığını yazar: "Although a PWA does not need a service worker to be installed, service workers are often used with PWAs in order to provide at least a minimal offline experience." Yani MDN kurulabilirlik ile çevrimdışı deneyimi ayırır.

web.dev Learn PWA (sayfanın son güncelleme tarihi 3 Kasım 2021) ise service worker'ların bir PWA'nın temel parçası olduğunu söyler ("Service workers are a fundamental part of a PWA."). Aynı sayfaya göre service worker'lar ağdan bağımsız hızlı yüklemeyi, çevrimdışı erişimi, push bildirimlerini ve diğer yetenekleri mümkün kılar.

İki ifade aynı soruya aynı cevabı vermiyor. Sayfaların tarihleri arasında yaklaşık dört yıl var; farkın bir kısmı bundan kaynaklanıyor olabilir, bu bizim çıkarımımızdır. Çevrimdışı ve push gibi yetenekler istiyorsanız service worker'ın nasıl devreye girdiğine bakmanız gerekir; yalnızca kurulabilir bir site istiyorsanız MDN'nin ifadesi service worker'ı zorunlu kılmaz. Tarayıcının sıradan önbelleği ayrı bir katmandır; onu [Cache-Control başlıkları yazısında](/blog/cache-control-basliklari) ele alıyoruz.

## PWA telefona ve bilgisayara nasıl kurulur?

Tarayıcı, kurulabilirlik ölçütlerini karşıladığını belirlediği web uygulamasını kullanıcıya kurulum için sunar. MDN'ye göre kurulum arayüzü tarayıcıdan tarayıcıya ve platformdan platforma değişir. Aşağıdaki tablo MDN'nin "Making PWAs installable" sayfasındaki ifadelerin özetidir (sayfanın son değişiklik tarihi 6 Ekim 2026).

| Ortam | MDN'nin yazdığı |
|---|---|
| Android, Google Mobile Services (GMS) olan cihazda Chrome | PWA'yı WebAPK olarak kurar |
| Android, Samsung cihazda Samsung Internet | PWA'yı WebAPK olarak kurar |
| Android'de Firefox, Edge, Opera ve GMS olmayan cihazlarda Chrome | Tarayıcı rozetli bir ana ekran kısayolu ekler |
| iOS 16.3 ve öncesi | PWA yalnız Safari ile kurulabilir |
| iOS 16.4 ve sonrası | Safari, Chrome, Edge, Firefox ve Orion'un Paylaş menüsünden kurulabilir |
| Masaüstünde Chromium tarayıcıları | Manifestli PWA'ları tüm desteklenen masaüstü işletim sistemlerinde kurmayı destekler |
| macOS Sonoma (Safari 17) ve sonrasında Safari | Manifest olsun olmasın web uygulamasını Dock'a eklemeyi destekler |
| Firefox (masaüstü) | Manifest kullanarak PWA kurmayı desteklemez |

Manifest olmadan da kurulum mümkün olabilir: MDN'ye göre Chrome (masaüstü ve Android), Safari (masaüstü) ve Edge (masaüstü) kullanıcıların herhangi bir web sitesini uygulama olarak kurmasını da destekler. web.dev de kullanıcıların, ölçütleri karşılamasa bile web uygulamasını kurabildiğini belirtir. Manifestin faydası, tarayıcının siteyi ziyaret sırasında kuruluma aktif olarak yönlendirmesi ve geliştiricinin kurulum davranışını özelleştirebilmesidir.

Kurulamayan bir tarayıcıda PWA normal bir web sitesi gibi kullanılabilir. MDN, PWA'ların desteği olmayabilecek gelişmiş Web API'leri kullandığı için özellik tespiti yapmasını ve kabul edilebilir yedek deneyimler sunmasını söyler.

## PWA mağazada da yayımlanabilir mi?

MDN'ye göre evet: PWA'lar hem mağazalarda hem de web üzerinden açıkça dağıtılabilir. Uygulama kurulabilirlik ön koşullarını karşılıyorsa paketlenip Google Play, Microsoft Store ve Meta Quest Store üzerinden dağıtılabilir; MDN'nin andığı PWABuilder aracı iOS App Store'u da destekler. Böylece aynı uygulama web aramasıyla bulunabilir ve mağazada da dağıtılabilir.

Mağazaların kabul koşulları ve ücretleri bu yazının kaynaklarında yok. 

## Hangi işletmeye uygun?

Bu bölüm yazar değerlendirmesidir.

MDN'nin saydığı avantajlar sizin için öncelikliyse PWA'yı değerlendirmeye değer: tek kod tabanı, URL ile paylaşım ve dizinlenme, mağaza kaydı gerektirmeden dağıtım. Yukarıdaki tablo kurulum desteğinin tarayıcıya ve platforma göre değiştiğini gösterdiği için müşterilerinizin hangi cihaz ve tarayıcıları kullandığına bakmadan karar vermek zordur.

## Sitenizin kurulabilirliğini nasıl ön kontrol edersiniz?

Mevcut sitenizi MDN ve web.dev'in ölçütleriyle karşılaştırabilirsiniz. Ölçütler tarayıcı sürümlerine göre değişebilir; liste 1 Aralık 2026 erişimindeki sayfalara dayanır.

1. Siteyi HTTPS ile sunun. MDN, kurulabilir bir PWA için https protokolünü (yerel geliştirmede localhost ya da 127.0.0.1) şart koşar ve bu ölçütü "güvenli bağlam" tanımından daha katı olarak niteler. HTTPS'in Google'ın sayfa deneyimi sorularındaki yeri için [sayfa deneyimi yazısına](/blog/sayfa-deneyimi-siralama-faktoru-mu) bakabilirsiniz.
2. Manifesti hazırlayın. MDN'ye göre Chromium tabanlı tarayıcılar (Chrome, Samsung Internet, Edge) manifestte `name` veya `short_name`, 192 ve 512 piksellik simgeleri içeren `icons`, `start_url`, `display` ve/veya `display_override` üyelerini ister; `prefer_related_applications` ise `false` olmalı ya da bulunmamalıdır.
3. PWA birden fazla sayfadan oluşuyorsa her sayfadan manifeste `<link>` öğesiyle bağlanın.
4. Chrome'un kendi kurulum tanıtımını (`beforeinstallprompt` olayı) gösterebilmesi için web.dev ek ölçütler sayar: uygulama zaten kurulu olmamalı, kullanıcı sayfaya en az bir kez tıklamış ya da dokunmuş olmalı ve sayfayı en az 30 saniye görüntülemiş olmalı, `display` değeri `fullscreen`, `standalone`, `minimal-ui` ya da `window-controls-overlay` olmalıdır. web.dev sayfasının son güncelleme tarihi 19 Eylül 2024'tür, bu yüzden Chrome'un güncel davranışını ayrıca denemek gerekir.
5. Hedef tarayıcılarda ve cihazlarda kurulumu gerçekten deneyin; MDN kurulum arayüzünün tarayıcıya ve platforma göre değiştiğini söylüyor.

## Sıkça Sorulan Sorular

### PWA tek sayfa uygulaması (SPA) olmak zorunda mı?

Hayır. MDN, PWA'ların tek sayfa uygulaması olmak zorunda olmadığını, tek sayfa uygulamalarının da PWA olmak zorunda olmadığını yazar.

### Sayfama kendi "Kur" düğmemi koyabilir miyim?

MDN'ye göre kurulum istemi tarayıcıya özeldir, ama PWA kendi sayfa içi düğmesini `beforeinstallprompt` olayıyla sunabilir. Olay, tarayıcı PWA'yı kurulabilir olarak belirler belirlemez global Window nesnesinde tetiklenir ve olayın `prompt()` yöntemi kurulum istemini gösterir. MDN, bu yöntemin iOS'ta desteklenmediğini de yazar ("This is not supported on iOS."); yani iOS'ta bu düğme çalışmaz.

### PWA arama sonuçlarında bulunur mu?

MDN web sitelerinin arama motorlarınca dizinlendiğini ve PWA'ların doğrudan web üzerinden erişilebildiğini yazar.

## Kaynaklar

Erişim tarihi: 1 Aralık 2026.

- [MDN, What is a progressive web app?](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/What_is_a_progressive_web_app)
- [MDN, Making PWAs installable](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Making_PWAs_installable)
- [web.dev, What does it take to be installable?](https://web.dev/articles/install-criteria)
- [web.dev Learn PWA, Welcome](https://web.dev/learn/pwa/welcome)
