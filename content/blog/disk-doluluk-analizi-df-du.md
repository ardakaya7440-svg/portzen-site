---
title: "Linux'ta Disk Doluluğu Nasıl Bulunur? df ve du Rehberi"
seoTitle: "Linux Disk Doluluğu Nasıl Bulunur? df ve du"
slug: "disk-doluluk-analizi-df-du"
category: "altyapi"
description: "Linux'ta hangi klasör yer kaplıyor? df ile dolu dosya sistemini, du ile büyük dizinleri bulun; inode, -x ve --max-depth seçenekleriyle salt okunur analiz."
keywords: ["linux disk doluluk nasıl bulunur", "df komutu", "du komutu", "du max-depth", "df -i inode"]
publishedAt: "2026-12-01"
updatedAt: "2026-12-01"
author: "Arda Kaya"
relatedServices: ["sunucu-bakim-guvenlik"]
---

# Linux'ta Disk Doluluğu Nasıl Bulunur? df ve du Rehberi

İlk komut `df -h`: bağlı dosya sistemlerinde kullanılan ve kullanılabilir alanı okunabilir birimlerle gösterir. Hangi klasörün yer kapladığını ise ikinci adımda `du` ile ararsınız. GNU Coreutils kılavuzu df'yi dosya sistemlerinde kullanılan ve kullanılabilir alanı raporlayan, du'yu ise bir dosya kümesini temsil etmek için gereken alanı raporlayan komut olarak tanımlar ([df](https://www.gnu.org/software/coreutils/manual/html_node/df-invocation.html), [du](https://www.gnu.org/software/coreutils/manual/html_node/du-invocation.html); erişim: 1 Aralık 2026).

Aşağıdaki komutların hepsi yalnız okur; hiçbiri dosya silmez, taşımaz ya da değiştirmez. Seçenekler Coreutils kılavuzunun güncel sayfalarına ve Ubuntu 24.04 (coreutils 9.4) man sayfalarına göredir. Daha eski bir dağıtımda `du --inodes` ya da `df --output` gibi yeni seçenekler bulunmayabilir; kılavuz sürüm uyumunu belirtmez, o yüzden komut hata verirse kendi sisteminizin man sayfasına bakın.

## Kontrol 1: Hangi dosya sistemi dolu?

Soru dosya sistemi düzeyindeyse cevap df'dedir. Argümansız çalıştırılırsa df, şu anda bağlı (mounted) tüm dosya sistemlerini her türden raporlar; bir dosya argümanı verirseniz o dosyayı içeren dosya sistemini raporlar.

```bash
df -h
df -h /
```

Varsayılan birim 1024 baytlık bloktur (Ubuntu man sayfasına göre POSIXLY_CORRECT ortam değişkeni ayarlıysa 512 baytlık bloklar kullanılır). `-h` boyuta M, G gibi bir harf ekler ve 1024'ün kuvvetlerini kullanır; M burada 1.048.576 baytlık mebibayttır. Tam sayı olmayan miktarlar bir üst birime yuvarlanır, bu yüzden küçük farklar görülebilir.

Çıktıyı daraltmak için üç yol vardır:

- `-l` yalnız yerel dosya sistemlerini listeler.
- `-T` dosya sistemi türünü de yazdırır; `-t` ve `-x` türe göre süzer.
- `--total` tüm argümanlar işlendikten sonra genel toplam satırı ekler. Genel toplam satırında kaynak sütununa "total" yazılır.

Sütunları kendiniz seçmek isterseniz `--output` kullanılır. Kılavuz on iki alan adı sayar: source, fstype, itotal, iused, iavail, ipcent, size, used, avail, pcent, file ve target. Belgedeki örnek bağlama noktasını blok ve inode yüzdesiyle birlikte listeler:

```bash
df --out=target --output=pcent,ipcent
```

İki sınırı bilmek yanlış okumayı önler. df, bağlı olmayan (unmounted) dosya sistemlerinin kullanımını belirlemeye çalışmaz; kılavuz bunun çoğu sistemde taşınabilir olmayan, dosya sistemi yapısına dair derin bilgi gerektirdiğini söyler. Ayrıca argüman bağlı bir dosya sistemi içeren özel bir dosyaysa df, aygıt düğümünü içeren dosya sistemini değil o dosya sisteminin alanını gösterir.

Dolu satırı ve onun bağlama noktasını (target) not ettiyseniz bu kontrol tamamdır. Bir sonraki adım yalnız o dosya sisteminin içine bakar.

## Kontrol 2: O dosya sisteminde hangi dizin büyük?

du, argümansız çalıştırılırsa geçerli dizindeki ve altındaki dosyaların gerektirdiği alanı raporlar. Boyutlar df gibi normalde 1024 baytlık birimlerle yazdırılır ve `-h` aynı şekilde okunabilir çıktı verir.

Her dizin için ayrı satır görmek istiyorsanız kapsamı iki seçenekle belirlersiniz:

- `-s` (`--summarize`) her argüman için yalnız bir toplam gösterir.
- `-d` (`--max-depth`) kökten en fazla verilen düzey aşağıdaki her dizinin toplamını gösterir. Kök düzey 0'dır ve `--max-depth=0`, `-s` ile eşdeğerdir.

Dolu dosya sistemini bulduktan sonra en işe yarar birleşim `-x` ile bunların birlikte kullanımıdır. `-x` (`--one-file-system`), işlenen argümanla aynı dosya sisteminde bulunmayan dizinleri atlar. Başka bir diskin bağlandığı bir dizin, aradığınız dosya sisteminin toplamına karışmaz.

```bash
du -h -x --max-depth=1 DIZIN
```

Burada DIZIN gerçek bir dizin adı değil yer tutucudur: komutu çalıştırmadan önce onu df'de dolu görünen dosya sistemindeki bir dizinin yoluyla değiştirin, yoksa du böyle bir dizin bulamaz ve hata verir. Geniş bir dizinde çalıştırmadan önce kapsamı `-x` ve `--max-depth` ile daraltmanız yönetilebilir bir çıktı almanızı sağlar. Bu bir yazar uyarısıdır, kılavuz cümlesi değildir: du dizinleri özyinelemeli dolaştığından kökten ya da çok geniş bir dizinden başlatılan bir tarama uzun sürebilir ve üretim sunucusunda disk yükü oluşturabilir; önce dar bir dizinle başlayıp gerekirse genişletin.

Çıktı uzunsa üç seçenek yardımcı olur:

- `-a` (`--all`) yalnız dizinler için değil tüm dosyalar için sayım gösterir.
- `-c` (`--total`) tüm argümanlar işlendikten sonra genel toplam yazdırır.
- `-t` (`--threshold`) girdileri boyuta göre eler. Boyut pozitifse yalnız o boyuta eşit ya da büyük olanlar, negatifse eşit ya da küçük olanlar yazdırılır. Kılavuzun örneği 200 megabayt ve üzerindeki dizinleri bulur:

```bash
du --threshold=200MB
```

Yolsuz çalıştırılan komut geçerli dizinden başlar; bu yüzden komutu hangi dizinde çalıştırdığınıza dikkat edin.

Toplamı en büyük dizini bulduysanız bir düzey aşağı inip aynı komutu o dizin için tekrarlarsınız. Bulgu tek bir dosya ya da dosya grubuna ulaştığında analiz biter.

## Kontrol 3: Boş alan var ama sorun sürüyor

Disk "dolu" görünmüyor ama yeni dosya oluşturulamıyorsa blok kullanımının yanında inode kullanımına da bakın. Kılavuz inode'u, bir dosyanın sahibi, izinleri, zaman damgaları ve dosya sistemindeki konumu gibi bilgileri içeren dizin düğümü olarak tanımlar. `df -i` (`--inodes`) blok kullanımı yerine inode kullanımını listeler.

```bash
df -i
```

Yukarıdaki `--output` örneğindeki ipcent sütunu da aynı bilgiyi yüzde olarak verir. Kılavuz bu belirtiyi inode tükenmesine bağlamaz; yalnız seçenekleri belgeler. Bu nedenle "inode kullanımı da kontrol edilmeli" cümlesi bir öneridir, kesin bir teşhis değildir. Inode tükenmesinin sunucu çökmelerindeki yerini [sunucuların neden çöktüğünü anlatan yazı](/blog/sunucular-neden-coker) ayrıca ele alıyor.

Hangi dizinin çok sayıda dosya içerdiğini bulmak için du'nun `--inodes` seçeneği vardır; kılavuza göre çok sayıda dosya içeren ve bu yüzden inode alanını en çok tüketen dizinleri bulmak için yararlıdır. Belgedeki örnek bu komutu kök dizinle (`/`) verir ve kök dosya sisteminde altında 20000'den fazla inode kullanılan dizinleri listeler. Kökten başlayan bir tarama tüm dosya sistemini dolaşır, bu yüzden aynı komutu önce dar bir dizinle deneyin; DIZIN yer tutucusu yukarıdaki gibi sizin dizin yolunuzdur:

```bash
du --inodes -x --threshold=20000 DIZIN
```

Örnekteki `-x`, dizinlerin başka dosya sistemlerine geçmeden taranmasını sağlar.

## df ile du neden farklı sayılar verebilir?

Aynı diskte df'nin ve du'nun toplamları birbirini tutmayabilir. Coreutils kılavuzu bu farkı tek bir yerde açıklamaz, fark için bir neden listesi belgelerde yok. Elimizdeki belgeli bilgi şudur: df dosya sistemi düzeyinde kullanılan ve kullanılabilir alanı, du ise bir dosya ya da dizin ağacının gerektirdiği alanı raporlar. İkisinin sorduğu soru farklı olduğundan sonuçların birebir örtüşmesini beklemek zorunda değilsiniz; bu bizim çıkarımımızdır.

du'ya özgü bir fark belgelidir: du varsayılan olarak dosya sistemi kullanımını, yani diskte kaplanan alanı raporlar; `-A` (`--apparent-size`) ise görünür boyutu verir. Ayrıntısı aşağıdaki sorular bölümündedir.

## Kontrol 4: Silmeye karar vermeden önce

Temizleme komutu burada yer almaz. Bir şeyi silmeden önce sorulması gerekenler analiz çıktısından gelir:

1. Dolu olan dosya sistemi gerçekten df'de dolu görünen mi, yoksa `-x` olmadan taradığınız için başka bir diskin boyutunu mu sayıyorsunuz?
2. Büyük görünen dizin gerçekten diskte yer kaplıyor mu, yoksa yalnız görünür boyutu mu büyük?
3. Aynı dosyaya birden çok sabit bağ varsa du yalnız birini saydığı için dizin toplamları beklediğinizden küçük görünebilir.
4. Dizinin içeriği hangi servise ait? Bir veritabanına, bir uygulamanın verisine ya da yedeğe aitse neyin silinebileceğine servisin sahibiyle karar verin.

Docker kullanan sunucularda temizlik komutlarının neyi sildiğini ve hangi riskleri taşıdığını [Docker yazısındaki prune bölümü](/blog/docker-nedir-isletmeler-icin) anlatıyor. Sunucuyu baştan kurarken disk ve yedek düzenini de planlamak için [Linux sunucu kurulumu rehberine](/blog/linux-sunucu-kurulumu-rehberi) bakabilirsiniz.

## Bulgu ve bir sonraki okuma adımı

| Bulgu | Bir sonraki okuma |
|---|---|
| `df -h` çıktısında bir dosya sistemi dolu | `du -h -x --max-depth=1 DIZIN` ile aynı dosya sisteminde dizin dizin bakın |
| Boş alan görünüyor ama dosya oluşturulamıyor | `df -i` ve `du --inodes -x --threshold=20000 DIZIN` (önce dar bir dizinle) |
| Çıktı çok uzun | `du --threshold=200MB` ile büyük girdilere indirin |
| Tek tek dosya boyutları gerekli | `du -a` ile dosyaları da listeleyin |
| du toplamı beklentinizden farklı | `du --apparent-size` ile karşılaştırın |

Çıktıyı not alıp bir sonraki kontrole geçin; bulgu bir dizine inene kadar hiçbir şeyi değiştirmeyin.

## Sıkça Sorulan Sorular

### -h ile --si arasındaki fark nedir?

`-h` boyuta bir harf ekler ve 1024'ün kuvvetlerini kullanır, bu yüzden M mebibayt demektir. `--si` ise 1000'in kuvvetlerini kullanır. Hem df hem du için geçerlidir. İki komutun çıktısını karşılaştıracaksanız ikisinde de aynı seçeneği kullanın.

### Görünür boyut ile disk kullanımı neden farklı olabilir?

du varsayılan olarak dosya sistemi kullanımını raporlar; `--apparent-size` ise görünür boyutu raporlar. Kılavuzun örneği, görünür boyutu 2 GiB olan seyrek (sparse) bir dosyadır: çoğu modern dosya sisteminde neredeyse hiç alan kullanmaz. Ubuntu man sayfasına göre görünür boyut genellikle daha küçüktür ama seyrek dosya boşlukları, iç parçalanma ve dolaylı bloklar nedeniyle daha büyük de olabilir. Görünür boyut yalnız düzenli dosyalar ve sembolik bağlar için anlamlıdır.

### du aynı dosyaya giden birden çok sabit bağı nasıl sayar?

İki ya da daha fazla sabit bağ (hard link) aynı dosyayı gösteriyorsa du bağlardan yalnız birini sayar. Argümanların sırası hangi bağın sayılacağını etkiler. `-l` (`--count-links`) bağlar tekrar görünse bile tüm dosyaların boyutunu sayar.

### df çıktısında /proc gibi satırlar neden görünmüyor?

df varsayılan olarak sahte (dummy), yinelenen ya da erişilemeyen dosya sistemlerini listelemez. Sahte dosya sistemleri genellikle /proc gibi, ilişkili depolaması olmayan özel amaçlı sistemlerdir. `-a` (`--all`) bunları da listeye ekler.

## Kaynaklar

- GNU Coreutils Manual, df: https://www.gnu.org/software/coreutils/manual/html_node/df-invocation.html (erişim: 1 Aralık 2026)
- GNU Coreutils Manual, du: https://www.gnu.org/software/coreutils/manual/html_node/du-invocation.html (erişim: 1 Aralık 2026)
- Ubuntu 24.04 man sayfası, du(1): https://manpages.ubuntu.com/manpages/noble/man1/du.1.html (erişim: 1 Aralık 2026)
- Ubuntu 24.04 man sayfası, df(1): https://manpages.ubuntu.com/manpages/noble/man1/df.1.html (erişim: 1 Aralık 2026)
