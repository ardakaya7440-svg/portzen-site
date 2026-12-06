---
title: "Nginx Reverse Proxy (Ters Vekil) Nedir? Temel Yapılandırma"
seoTitle: "Nginx Reverse Proxy Nedir? proxy_pass ve Başlıklar"
slug: "nginx-reverse-proxy-nedir"
category: "altyapi"
description: "Nginx ters vekil nedir, proxy_pass nasıl çalışır? Birden çok uygulamayı tek sunucuda yayınlarken host, location, başlık, WebSocket ve reload konuları."
keywords: ["nginx reverse proxy nedir", "nginx ters vekil", "nginx proxy_pass", "nginx proxy_set_header", "nginx websocket proxy"]
publishedAt: "2026-12-01"
updatedAt: "2026-12-01"
author: "Arda Kaya"
relatedServices: ["sunucu-kurulumu"]
---

# Nginx Reverse Proxy (Ters Vekil) Nedir? Temel Yapılandırma

Ters vekil (reverse proxy), istekleri alıp vekillediği sunuculara ileten, onlardan yanıtı alıp istemciye geri gönderen sunucudur. nginx'in başlangıç kılavuzu vekil sunucuyu tam olarak böyle tanımlar ([nginx.org, Beginner's Guide](https://nginx.org/en/docs/beginners_guide.html), erişim: 1 Aralık 2026). "Reverse proxy" ifadesi NGINX yönetim kılavuzundaki bölüm başlığıdır; belgelerde "ters" sözcüğünün ayrıca bir tanımı yoktur, anlatılan davranış yukarıdaki tanımdır.

## Ters vekil ne işe yarar?

Ters vekil yalnızca isteği olduğu gibi aktarmaz. nginx modül belgesine göre istemci isteğindeki Host ve Connection alanları vekillenen sunucuya olduğu gibi aktarılmaz; vekilleme için HTTP/1.0 ya da 1.1 etkinse bu alanlar yeniden tanımlanır ([nginx.org, ngx_http_proxy_module](https://nginx.org/en/docs/http/ngx_http_proxy_module.html)).

Bir isteği vekillediğinde NGINX üç şey yapar:

1. İsteği belirtilen vekil sunucuya gönderir.
2. Yanıtı alır.
3. Yanıtı istemciye geri gönderir.

Başlangıç kılavuzundaki örnekte vekil sunucu ile vekillenen sunucu, tek bir nginx örneğinde tanımlanır. Yani vekil ile arkasındaki uygulama için ayrı makineler gerekmez; uygulama aynı makinede başka bir portu dinleyebilir.

## proxy_pass ile isteği iletmek

HTTP vekil sunucusuna istek iletmek için proxy_pass yönergesi bir location bloğunun içinde yazılır. Adres bir alan adı ya da IP olabilir ve port içerebilir. NGINX belgesindeki iki örnek şöyledir:

```nginx
location /some/path/ {
    proxy_pass http://www.example.com/link/;
}

location ~ \.php {
    proxy_pass http://127.0.0.1:8000;
}
```

Başlangıç kılavuzu aynı fikri küçük bir yapılandırmayla gösterir. Vekil görevindeki sunucu 8080 portundaki ikinci sunucuya istek iletir, görseller için ise yerel bir dizine bakar:

```nginx
server {
    location / {
        proxy_pass http://localhost:8080;
    }

    location /images/ {
        root /data;
    }
}
```

Kılavuz, vekillenen sunucunun ayrı bir server bloğunda 8080 portunda dinlediğini ve istekleri yerel dizine eşlediğini anlatır:

```nginx
server {
    listen 8080;
    root /data/up1;

    location / {
    }
}
```

Buradaki adresler, portlar ve dizinler belgedeki yer tutuculardır. Kendi uygulamanızın adresini ve portunu yazarken `example.com` gibi örnek adları kendi değerlerinizle değiştirirsiniz. Bir yazar uyarısı olarak (belge cümlesi değildir): son örnekteki `listen 8080;` satırı, adres belirtilmediği için nginx'in her ağ arayüzünde dinlemesi anlamına gelir; kopyaladığınız örnekte arka uç portu dışarıdan da erişilebilir olabilir ve vekili atlatır. Gerçek bir uygulamayı yalnız vekilin erişeceği biçimde dinletmeyi ayrıca düşünün; [Linux sunucu kurulumu rehberi](/blog/linux-sunucu-kurulumu-rehberi) servisleri `127.0.0.1` adresine bağlamayı anlatır. HTTPS (TLS) bu yazının kapsamı dışındadır; örnekler yalnız HTTP yönlendirmesini gösterir.

## Hangi location isteği karşılar?

Bir istek birden çok location'a uyabilir. Belgeye göre nginx önce önek (prefix) tanımlayan location'lara bakar ve en uzun önekli olanı aklında tutar. Sonra düzenli ifadeleri kontrol eder. Bir düzenli ifade eşleşirse onu seçer, eşleşmezse daha önce aklında tuttuğu location'a döner. Bu sıra, yukarıdaki örnekte `/images/` isteklerinin neden `/` yerine ikinci location'a gittiğini açıklar: ikisi de önektir ve `/images/` daha uzundur.

## Başlıklar vekillenen uygulamaya nasıl gider?

NGINX, vekillenen isteklerde Host ve Connection başlıklarını varsayılan olarak yeniden tanımlar ve değeri boş olan başlıkları çıkarır. Belgeye göre Host, `$proxy_host` değişkeninin değerine, Connection ise `close` değerine ayarlanır. Bu değerler erişim tarihindeki belgeye aittir ve nginx sürümüne bağlıdır; kendi sürümünüzün belgesinden doğrulayın. Bunları değiştirmek ya da başka başlıklar eklemek için proxy_set_header yönergesi kullanılır. Belgedeki örnek:

```nginx
location /some/path/ {
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_pass http://localhost:8000;
}
```

Bir başlığın vekillenen sunucuya hiç iletilmemesini istiyorsanız değerini boş dize yaparsınız. İki ayrıntı sık gözden kaçar. Birincisi, proxy_set_header yönergeleri bir önceki yapılandırma düzeyinden yalnız geçerli düzeyde hiç proxy_set_header tanımlı değilse miras alınır; bir location'a tek bir proxy_set_header eklemek üst düzeydekileri devre dışı bırakır ([nginx.org, ngx_http_proxy_module](https://nginx.org/en/docs/http/ngx_http_proxy_module.html)). İkincisi, istemci isteğinde Host başlığı yoksa `$http_host` hiçbir şey iletmez; modül belgesi bu yüzden sunucu adına eşit olan `$host` değişkenini önerir. İstemcinin gönderdiği öteki başlıklar da varsayılan olarak vekillenen sunucuya iletilir (proxy_pass_request_headers varsayılanı on'dur); `X-Forwarded-For` istemcinin de gönderebildiği bir başlıktır ve belgedeki `$proxy_add_x_forwarded_for` değişkeni bu başlığa `$remote_addr` değerini ekler. Uygulamanız istemci adresini bu başlıktan okuyorsa, IP'ye dayalı bir kısıtlamayı ona güvenerek kurmadan önce vekilin bu başlığı nasıl ayarladığını denetleyin.

## Aynı sunucuda birden çok uygulama nasıl ayrılır?

Birden çok alan adı için nginx, isteğin Host başlığına bakarak hangi server bloğunun işleyeceğine karar verir. Belgeye göre nginx yalnız bu başlığı sınar; değer hiçbir sunucu adıyla eşleşmezse ya da istekte başlık yoksa istek o port için varsayılan sunucuya gider. Varsayılan sunucu, server_name'in değil listen portunun özelliğidir ([nginx.org, How nginx processes a request](https://nginx.org/en/docs/http/request_processing.html)). Pratik sonuç şudur: her uygulama için ayrı bir alan adı ya da alt alan adı kullanıyorsanız, ayırma işini server blokları yapar.

Aynı alan adı altında yol önekleriyle ayırmak istiyorsanız bu kez location seçimi önem kazanır. Belgede tam bu senaryonun hazır bir örneği yok; yukarıdaki üç ilke (Host ile sunucu seçimi, en uzun önek kuralı, proxy_pass'teki URI kuralı) birlikte okunur. Uyarlanmış bir yol önekli yapılandırma bu yüzden verilmedi; yazdığınız her yapılandırmayı canlıya almadan önce deneme ortamında sınayın.

## WebSocket ve zaman aşımı

WebSocket kullanan bir uygulamayı vekilliyorsanız Upgrade başlığı bir hop-by-hop başlıktır ve istemciden vekillenen sunucuya kendiliğinden iletilmez; bu başlıkların açıkça iletilmesi gerekir. Belgenin örneğinden uyarlanmış satırlar şunlardır; sayfa ilk satırı yorum olarak gösterir (`# proxy_http_version 1.1; # before version 1.29.7`), biz etkin yazdık ([nginx.org, WebSocket proxying](https://nginx.org/en/docs/http/websocket.html)):

```nginx
proxy_http_version 1.1; # before version 1.29.7
proxy_set_header Upgrade $http_upgrade;
proxy_set_header Connection "upgrade";
```

Sayfadaki örnek, `proxy_http_version 1.1;` satırını "before version 1.29.7" yorumuyla işaretler. Aşağıdaki sürüm bölümündeki eşikle birlikte okununca bizim çıkarımımız şudur: 1.29.7 öncesinde vekil bağlantıları varsayılan olarak HTTP/1.0 kullandığından bu satır olmadan WebSocket örneği çalışmaz; 1.29.7 ve sonrasında varsayılan zaten 1.1'dir.

Aynı sayfa bir zaman aşımına da değinir: vekillenen sunucu belirli bir sürede veri göndermezse bağlantı kapatılır, süre proxy_read_timeout ile artırılabilir. Erişim tarihindeki belgelerde bu süre 60 saniyedir; varsayılan değer belge sürümüne bağlı olduğundan kendi sürümünüzün sayfasından doğrulayın. proxy_read_timeout yalnız art arda iki okuma işlemi arasındaki süreyi ölçer, yanıtın tamamının iletim süresini değil. Uzun süre sessiz kalan bir bağlantı sorunu varsa bakılacak ilk yer burasıdır.

## HTTP sürümü varsayılanı sürüme göre değişir

proxy_http_version yönergesinde belge açık bir sürüm eşiği verir: 1.29.7'den itibaren varsayılan 1.1'dir, öncesinde 1.0 kullanılıyordu. Belge, keepalive bağlantıları ve NTLM kimlik doğrulaması için 1.1 ya da 2'yi önerir. Eski bir nginx çalıştırıyorsanız bu değeri, özellikle WebSocket yapılandırmasında, açıkça yazdığınızdan emin olun.

## Yapılandırmayı uygulamak: reload ve üretimde dikkat

Yapılandırma dosyasındaki değişiklikler, nginx'e yeniden yükleme komutu gönderilene ya da nginx yeniden başlatılana kadar uygulanmaz. Yeniden yükleme komutu `nginx -s reload` biçimindedir. Ana süreç sinyali alınca yeni yapılandırmanın sözdizimini denetler ve uygulamayı dener; başarılıysa yeni işçi süreçleri başlatır, başarısızsa değişiklikleri geri alıp eski yapılandırmayla çalışmaya devam eder.

Canlı trafik alan bir üretim sunucusunda yapılandırmayı doğrudan uygulamayın. Önce çalışan yapılandırmanın bir yedeğini alın, değişikliği bir deneme ortamında sınayın, sonra uygulayın. Belgenin anlattığı eski yapılandırmaya dönüş reload içindir; değişikliği uygulamadan önce `nginx -t` ile sınayın: nginx sözdizimini denetler ve yapılandırmada anılan dosyaları açmayı dener. İki denetim de sözdizimi geçerli olup yanlış yere istek yönlendiren bir yapılandırmayı yakalamaz.

## Hangi durumda ters vekile ihtiyacınız olmayabilir?

Belgenin saydığı üç kullanım (yük dağıtma, farklı sitelerin içeriğini gösterme, HTTP dışı protokollerle iletme) sizin durumunuza uymuyorsa ters vekile ihtiyaç duymayabilirsiniz. Bir uygulamayı doğrudan yayınlamak yeterliyse araya bir katman eklemek yapılandırma ve bakım yükü demektir. Sunucu kurulumunun öteki adımları için [Linux sunucu kurulumu rehberine](/blog/linux-sunucu-kurulumu-rehberi) bakabilirsiniz. Ters vekilin pratikteki bir örneği olarak [n8n webhook düğümü yazısında](/blog/n8n-webhook-dugumu-kullanimi) IP izin listesi ve ters vekil ilişkisi geçer. Panelle yönetilen bir ters vekil kurgusunu merak ediyorsanız [Coolify yazısı](/blog/coolify-nedir-vercel-alternatifi) bu konuya kısaca değiniyor.

## Sıkça Sorulan Sorular

### proxy_pass adresinin sonuna eklenen yol ne yapar?

Adresle birlikte bir URI belirtilirse, bu URI isteğin location parametresiyle eşleşen kısmının yerine geçer. Belgedeki örnekte `/some/path/page.html` isteği `http://www.example.com/link/page.html` olarak vekillenir. Adres URI olmadan verilirse ya da değiştirilecek kısım belirlenemezse tam istek URI'si (belki değiştirilmiş olarak) iletilir.

### Vekillenen yanıtlar tamponlanır mı?

Varsayılan olarak evet. NGINX belgesine göre yanıt iç tamponlarda saklanır ve tamamı alınana kadar istemciye gönderilmez; bu, yavaş istemcilerde performansı iyileştirir. Tamponlamayı proxy_buffering yönergesi açıp kapatır ve varsayılanı on'dur. Belge bunun dışında genel bir hız kazancı ya da yüzde vermez.

### Yalnız HTTP uygulamaları mı vekillenebilir?

proxy_pass HTTP sunuculara içindir. Diğer protokoller için ayrı yönergeler vardır: fastcgi_pass FastCGI, uwsgi_pass uwsgi, scgi_pass SCGI ve memcached_pass memcached sunucusuna istek iletir. Belge bu durumlarda adres belirtme kurallarının farklı olabileceğini söyler.

### proxy_pass bir sunucu grubuna yönlendirilebilir mi?

Evet. Bu durumda istekler gruptaki sunucular arasında belirtilen yönteme göre dağıtılır. Grup ngx_http_upstream_module ile tanımlanır; belgedeki örnekte `upstream backend { ... }` bloğu ve `proxy_pass http://backend` kullanılır. Yük dengeleme yöntemleri bu yazının konusu değildir.

## Kaynaklar

- nginx.org, Beginner's Guide: https://nginx.org/en/docs/beginners_guide.html (erişim: 1 Aralık 2026)
- nginx.org, Module ngx_http_proxy_module: https://nginx.org/en/docs/http/ngx_http_proxy_module.html (erişim: 1 Aralık 2026)
- nginx.org, Command-line parameters: https://nginx.org/en/docs/switches.html (erişim: 7 Aralık 2026)
- nginx.org, How nginx processes a request: https://nginx.org/en/docs/http/request_processing.html (erişim: 1 Aralık 2026)
- nginx.org, WebSocket proxying: https://nginx.org/en/docs/http/websocket.html (erişim: 1 Aralık 2026)
- nginx.org, Module ngx_http_upstream_module: https://nginx.org/en/docs/http/ngx_http_upstream_module.html (erişim: 1 Aralık 2026)
