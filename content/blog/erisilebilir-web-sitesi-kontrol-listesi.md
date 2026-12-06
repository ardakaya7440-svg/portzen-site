---
title: "Erişilebilir Web Sitesi Kontrol Listesi: Yayından Önce Bakılacaklar"
seoTitle: "Erişilebilir Web Sitesi Kontrol Listesi"
slug: "erisilebilir-web-sitesi-kontrol-listesi"
category: "web-tasarim"
description: "Siteyi yayına almadan önce erişilebilirlik için hangi kontroller yapılır? W3C WAI Easy Checks ve WCAG 2.2 ölçütlerine dayanan, doldurabileceğiniz liste."
keywords: ["erişilebilir web sitesi kontrol listesi", "web erişilebilirliği kontrol listesi", "wcag 2.2 kontrol listesi", "erişilebilirlik testi", "web sitesi erişilebilirlik"]
publishedAt: "2026-12-01"
updatedAt: "2026-12-01"
author: "Arda Kaya"
relatedServices: ["web-tasarim"]
---

# Erişilebilir Web Sitesi Kontrol Listesi: Yayından Önce Bakılacaklar

Yayına almadan önce sayfada yalnızca klavyeyle gezinip odağın görünür kalıp kalmadığına bakın, sayfayı yüzde 200'e yakınlaştırıp içeriğin bozulup bozulmadığını görün ve her görselin bir metin alternatifi olup olmadığını okuyun. Bunlar W3C WAI'nin ilk gözden geçirme kontrolleri arasındadır; geri kalan kontroller dört grupta aşağıda.

## Bu liste kimin için, neye dayanıyor?

Liste, siteyi yeni yayına alan ve WCAG'ı bilmeyen kişi için hazırlandı; dayanağı W3C WAI'nin ilk gözden geçirme kaynağı olan [Easy Checks](https://www.w3.org/WAI/test-evaluate/preliminary/) ile WCAG 2.2'nin başarı ölçütleridir. WCAG 2.2, 12 Aralık 2024 tarihli bir W3C Tavsiyesi'dir ([WCAG 2.2 metni](https://www.w3.org/TR/WCAG22/)).

Easy Checks sayfası, kaynağın yeni sürümünün taslağının https://www.w3.org/WAI/test-evaluate/easy-checks/ adresinde yayımlandığını belirtiyor. Taslak olduğu için içeriği değişebilir; listeyi kullanmadan önce o adrese de bakın. Her kontrolün yanında WCAG ölçüt numarası, W3C'deki İngilizce adı ve düzeyi var; ölçütün ayrıntısı için WCAG 2.2 metnindeki ilgili bölüme gidin.

## İçerik ve sayfa yapısı doğru mu?

1. Görseller (SC 1.1.1 Non-text Content, Düzey A): kullanıcıya sunulan metin dışı içeriğin eşdeğer amaca hizmet eden bir metin alternatifi var mı? Ölçütte listelenen istisnalar vardır. Geçti: bilgi taşıyan her görselin alternatifi, görseli göremeyen biri için aynı amaca hizmet ediyor.
2. Sayfa başlığı (SC 2.4.2 Page Titled, Düzey A): her sayfanın konuyu ya da amacı anlatan bir başlığı (title) var mı? Geçti: tarayıcı sekmesindeki başlıktan sayfanın ne olduğu anlaşılıyor.
3. Başlık yapısı (Easy Checks): belge anahattı H1 ile başlıyor ve anlamlı bir hiyerarşi izliyor mu? Easy Checks bunu zorunlu görmez, güçlü biçimde önerir. Görsel olarak başlık gibi görünen satırların anahatta listelenip listelenmediğine de bakılır.
4. Sayfa dili (SC 3.1.1 Language of Page, Düzey A): her sayfanın varsayılan insan dili programatik olarak belirlenebiliyor mu? Türkçe bir sitede sayfanın dili Türkçe olarak tanımlı olmalıdır.

## Renk, boyut ve yakınlaştırma sorunsuz mu?

5. Metin kontrastı (SC 1.4.3 Contrast (Minimum), Düzey AA): metin ile arka plan arasındaki kontrast oranı en az 4,5:1 mi? Büyük ölçekli metin için en az 3:1 yeterlidir. Etkin olmayan bileşenler, salt süs ve logo gibi istisnalar vardır.
6. Metni yeniden boyutlandırma (SC 1.4.4 Resize Text, Düzey AA): metin, yardımcı teknoloji olmadan yüzde 200'e kadar içerik ya da işlev kaybı olmadan büyütülebiliyor mu? Altyazılar ve metin görselleri bu ölçütün dışındadır. Geçti: yüzde 200'de hiçbir menü, düğme ya da metin kesilmiyor.
7. Hedef boyutu (SC 2.5.8 Target Size (Minimum), Düzey AA, WCAG 2.2'de yeni): işaretçi girdileri için hedef boyutu en az 24x24 CSS pikseli mi? Aralık, eşdeğer kontrol, satır içi, kullanıcı aracısı denetimi ve zorunlu sunum gibi istisnalar vardır.

## Klavyeyle her şey yapılabiliyor mu?

Fareyle işlem yapamayan kullanıcı için sayfayı Tab, Shift+Tab, Enter ve boşluk tuşlarıyla gezmek yeter.

8. Klavyeyle işlem (SC 2.1.1 Keyboard, Düzey A): içeriğin tüm işlevleri tuş vuruşları için özel zamanlama gerektirmeden bir klavye arayüzüyle çalıştırılabiliyor mu? İşlev, kullanıcının hareket yoluna bağlı girdi gerektiriyorsa bu kuralın istisnası vardır.
9. Odak göstergesi (SC 2.4.7 Focus Visible, Düzey AA): klavyeyle çalıştırılabilen her kullanıcı arayüzünün, klavye odağının görünür olduğu bir çalışma modu var mı? Geçti: Tab'a bastığınızda odağın nerede olduğunu her adımda görüyorsunuz.
10. Bloğu atlama (SC 2.4.1 Bypass Blocks, Düzey A): birden çok sayfada tekrarlanan içerik bloklarını (menü gibi) atlamak için bir mekanizma var mı? Easy Checks bunu "içeriğe atla" bağlantısı olarak sorar.

## Formlar ve medya hazır mı?

11. Form etiketleri (SC 3.3.2 Labels or Instructions, Düzey A): içerik kullanıcıdan girdi istediğinde etiket ya da yönerge sağlanıyor mu? Easy Checks zorunlu alanların da belirtilip belirtilmediğine bakar.
12. Hata iletisi (SC 3.3.1 Error Identification, Düzey A): girdi hatası otomatik algılanıyorsa hatalı öğe belirtiliyor ve hata kullanıcıya metin olarak açıklanıyor mu? Hatanın ne olduğu yazıyla söylenmelidir.
13. Altyazı (SC 1.2.2 Captions (Prerecorded), Düzey A): eşzamanlı medyadaki önceden kaydedilmiş ses içeriğinin altyazısı var mı? Medya metne alternatif olarak açıkça etiketlenmişse bu ölçütün istisnası vardır. Easy Checks ayrıca metin dökümü ve sesli betimlemeye bakar.

## Hangi bulgu önce düzeltilir?

Önceliklendirmeyi Easy Checks yapmaz; aşağıdaki sıra bizim önerimizdir. Kullanıcının bir işlemi tamamlamasını engelleyen bulgular önce gelir: gönderilemeyen bir form, klavyeyle açılamayan bir menü ya da odağı görünmeyen bir düğme. Sonra okunamayan metin (kontrast, yakınlaştırma) gelir. Sayfa başlığı, başlık yapısı ve dil tanımı gibi düzeltmeler genelde şablonda tek seferde yapılabildiği için hızlı kazanımlardır, ama bir işlemi engellemiyorlarsa ikinci sırada kalabilirler.

## Bu liste neyi kapsamaz?

Easy Checks sayfası kendi sınırını açıkça yazar: bu kontroller yalnızca birkaç erişilebilirlik sorununu kapsar, hızlı ve kolay olacak şekilde tasarlanmıştır, kesin değildir. Sayfa bu kontrolleri geçmiş görünse bile önemli engeller taşıyabilir ("A web page could seem to pass these checks, yet still have significant accessibility barriers"). Bu liste bir uygunluk testi sayılmaz; geçmek WCAG'a uygun olduğunuz anlamına gelmez.

Listede ekran okuyucuyla deneme adımları, ARIA kullanımı ve WCAG 2.2'nin diğer yeni ölçütleri yok. Mevzuat bu yazının konusu değildir. Sitenizin gelecekteki bir değişikliği de bu kontrolleri yeniden yapmayı gerektirir; bir tema ya da eklenti güncellemesinden sonra listeyi tekrar çalıştırın.

## Bulgu kayıt tablosu

Her satıra geçti, kaldı ya da bakılmadı yazın; kalanlar için sayfa adresini not edin.

| Kontrol | Ölçüt | Sonuç | Not ve sayfa adresi |
|---|---|---|---|
| Görsel metin alternatifi | 1.1.1 (A) | | |
| Sayfa başlığı | 2.4.2 (A) | | |
| Başlık yapısı | Easy Checks | | |
| Sayfa dili | 3.1.1 (A) | | |
| Metin kontrastı | 1.4.3 (AA) | | |
| Yüzde 200 yeniden boyutlandırma | 1.4.4 (AA) | | |
| Hedef boyutu | 2.5.8 (AA) | | |
| Klavyeyle işlem | 2.1.1 (A) | | |
| Odak göstergesi | 2.4.7 (AA) | | |
| Bloğu atlama | 2.4.1 (A) | | |
| Form etiketi | 3.3.2 (A) | | |
| Hata iletisi | 3.3.1 (A) | | |
| Altyazı | 1.2.2 (A) | | |

Tabloyu doldurduktan sonra "kaldı" satırlarını siteyi yapan kişiyle sayfa adresiyle birlikte paylaşın. Siteyi bir ajansa ya da yazılımcıya yaptırdıysanız bu tablo teslim kontrolü olarak da işe yarar. Teslim sonrası bakım kapsamını [web sitesi bakım teklifi listesinde](/blog/web-sitesi-bakim-hizmeti-kapsami), yayın öncesi dönüşüm kontrollerini [web sitenizin müşteriye dönüşmemesi kontrol listesinde](/blog/web-sitesi-musteriye-nasil-donusturulur) bulabilirsiniz. Sitenize WhatsApp düğmesi eklediyseniz düğmenin boyutunu bu listedeki hedef boyutu kontrolüyle birlikte [WhatsApp düğmesi yazısına](/blog/web-sitesine-whatsapp-butonu-ekleme) göre denetleyin.

## Sıkça Sorulan Sorular

### Teknik bilgim yoksa bu kontrolleri kendim yapabilir miyim?

Evet, bir kısmını yapabilirsiniz. W3C WAI Easy Checks sayfası, erişilebilirliğin en temel düzeyde ele alınıp alınmadığı hakkında fikir edinmek için basit adımlar sunar. Sayfaya göre erişilebilirliğe yeni olan ve teknik bilgisi olmayan biri bile bazı yönlerini kendisi kontrol edebilir.

### Yüzde 200 yakınlaştırmaya nasıl ulaşırım?

Easy Checks'e göre klavyeyle genellikle 4-6 tuş vuruşuyla yüzde 200'e ulaşılır: Windows'ta Ctrl ve artı, Mac'te komut ve artı tuşlarına basılır. Sonra içeriğin ve işlevlerin korunup korunmadığına bakılır.

### 24x24 piksel kuralı her düğme için geçerli mi?

Hayır, ölçütte istisnalar var: aralık, eşdeğer kontrol, satır içi bağlantı, kullanıcı aracısı denetimi ve zorunlu sunum. Küçük bir düğme bu istisnalardan birine giriyorsa ölçüt yine karşılanabilir; hangi durumun hangi istisnaya girdiği ölçütün kendi açıklamasında anlatılır.

## Kaynaklar

- [W3C WAI, Easy Checks: A First Review of Web Accessibility](https://www.w3.org/WAI/test-evaluate/preliminary/) (erişim: 01.12.2026)
- [W3C, Web Content Accessibility Guidelines (WCAG) 2.2](https://www.w3.org/TR/WCAG22/), 12 Aralık 2024 tarihli W3C Tavsiyesi (erişim: 01.12.2026)
