import Link from "next/link";
import { Lock } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";

type Lang = "en" | "tr";

const CONTACT_EMAIL = "destek@portzenai.com"; // sitede zaten kullanılan iletişim adresi (app/iletisim)

type Section = { h: string; body: React.ReactNode };

function sections(lang: Lang): Section[] {
  const mail = (
    <a href={`mailto:${CONTACT_EMAIL}`} className="underline font-bold">{CONTACT_EMAIL}</a>
  );
  if (lang === "tr") {
    return [
      { h: "1. Kısaca", body: <p>KiloPlay çevrimdışı çalışan bir mantık oyunları uygulamasıdır. Hesap, üyelik veya kayıt yoktur. Adınızı, e-postanızı, konumunuzu, rehberinizi, fotoğraflarınızı veya ödeme bilgilerinizi istemeyiz ve toplamayız. Oyun verileriniz yalnızca cihazınızda kalır.</p> },
      { h: "2. Cihazınızda saklanan veriler", body: <p>Şunlar yalnızca cihazınızın uygulama deposunda tutulur ve bize gönderilmez: yarım kalan oyunlar, istatistikler (kazanılan tur, hamle ve süre kayıtları), günlük seri, ayarlar (tema, dil, süre göstergesi vb.). Uygulama yedeklemeye kapalıdır; uygulamayı kaldırırsanız bu veriler silinir. Ayarlar &gt; Yerel veri bölümünden istatistikleri veya tüm yerel veriyi kendiniz silebilirsiniz.</p> },
      { h: "3. Sürümler", body: (
        <ul className="space-y-2">
          <li>• <strong>Reklamsız sürüm:</strong> İnternet izni istemez, ağ bağlantısı kurmaz, hiçbir veri toplamaz veya paylaşmaz.</li>
          <li>• <strong>Reklamlı sürüm:</strong> Google AdMob ile reklam gösterir. Bunun için internet erişimi ve reklam kimliği izni kullanılır (aşağıda).</li>
        </ul>
      ) },
      { h: "4. Reklamlı sürüm: reklam hizmetleri", body: (
        <>
          <p className="mb-3">Reklamlı sürümde Google Mobile Ads SDK ve Google User Messaging Platform (UMP) kullanılır. Bu SDK&apos;lar Google tarafından işletilir ve şu verileri toplayabilir: reklam kimliği, cihaz ve uygulama bilgileri, IP adresinden türetilen yaklaşık konum, reklam gösterim ve tıklama bilgileri, tanılama verileri. Amaç reklam sunmak, ölçmek ve kötüye kullanımı önlemektir. Biz bu verileri görmeyiz ve kendi sunucumuz yoktur. Ayrıntı için Google&apos;ın gizlilik politikasına ve AdMob belgelerine bakabilirsiniz.</p>
          {/* TODO(sahip): Google gizlilik politikası ve AdMob veri belgesi bağlantıları eklenecek; URL doğrulanmadığı için eklenmedi. */}
          <p>Reklamlar yalnızca ana ekranda (banner), bir tur bittikten sonra (geçiş reklamı) ve sizin isteğinizle ek ipucu için (ödüllü reklam) gösterilir; oyun sırasında reklam yoktur.</p>
        </>
      ) },
      { h: "5. Rıza ve tercihleriniz", body: <p>Uygulama ilk açılışta, gerekli bölgelerde, Google UMP ile bir rıza formu gösterebilir. Rıza vermezseniz kişiselleştirilmemiş reklam istenir. Tercihinizi Ayarlar &gt; Gizlilik seçenekleri bölümünden (bölgenizde form gerekliyse) değiştirebilirsiniz. Cihazınızın ayarlarından reklam kimliğini sıfırlayabilir veya reklam kişiselleştirmesini kapatabilirsiniz.</p> },
      { h: "6. Çocuklar", body: (
        <>
          <p>Uygulama çocuklara yönelik değildir ve bilerek çocuklardan veri toplamaz.</p>
          {/* TODO(sahip): hedef yaş grubu kararı teyit edilecek. Kodda reklamlı sürümde çocuk/yaş altı etiketi (tag-for-child/under-age) AYARLANMAMIŞTIR; metin bunu yansıtır. */}
        </>
      ) },
      { h: "7. Paylaşım, saklama, güvenlik", body: <p>Kişisel verilerinizi satmayız. Veriler yalnızca yukarıda anılan reklam hizmetleri aracılığıyla (reklamlı sürümde) Google ile paylaşılır. Cihazdaki oyun verileri uygulama deposunda saklanır; saklama süresini siz belirlersiniz (silin veya kaldırın). Uygulamanın kendi sunucusu olmadığından bizde silinecek bir kayıt bulunmaz.</p> },
      { h: "8. Haklarınız", body: (
        <>
          <p>Bulunduğunuz yere göre (ör. KVKK veya GDPR) kişisel verilerinize erişme, düzeltme, silme, işlenmesine itiraz etme veya kısıtlama haklarınız olabilir. Yayıncı ve veri sorumlusu PORTZEN&apos;dir. Başvuru: {mail} veya <Link href="/iletisim" className="underline font-bold">iletişim sayfası</Link>.</p>
          {/* TODO(sahip/hukuk): KVKK aydınlatma ayrıntıları ve ülkeye göre hukuki içerik hukuk danışmanıyla netleştirilecek; doğrulanmadı. */}
        </>
      ) },
      { h: "9. Değişiklikler", body: <p>Bu politika güncellenebilir; geçerli sürüm bu sayfadadır ve üstteki tarih değişir.</p> }
    ];
  }
  return [
    { h: "1. In short", body: <p>KiloPlay is an offline logic-games app. There are no accounts, sign-ups or registrations. We do not ask for or collect your name, email, location, contacts, photos or payment information. Your game data stays on your device.</p> },
    { h: "2. Data stored on your device", body: <p>The following is kept only in the app&apos;s private storage on your device and is never sent to us: games in progress, statistics (wins, move and time records), daily streak, and settings (theme, language, timer display, etc.). App backup is disabled; uninstalling the app deletes this data. You can delete statistics or all local data yourself under Settings &gt; Local data.</p> },
    { h: "3. Versions", body: (
      <ul className="space-y-2">
        <li>• <strong>Ad-free version:</strong> requests no internet permission, makes no network connections, and collects or shares no data.</li>
        <li>• <strong>Ad-supported version:</strong> shows ads through Google AdMob. It uses internet access and the advertising-ID permission (see below).</li>
      </ul>
    ) },
    { h: "4. Ad-supported version: ad services", body: (
      <>
        <p className="mb-3">The ad-supported version uses the Google Mobile Ads SDK and the Google User Messaging Platform (UMP). These SDKs are operated by Google and may collect: advertising ID, device and app information, approximate location derived from your IP address, ad impression and click information, and diagnostics. The purposes are serving and measuring ads and preventing abuse. We do not see this data and operate no servers of our own. For details see Google&apos;s privacy policy and AdMob documentation.</p>
        {/* TODO(owner): add links to Google's privacy policy and AdMob data documentation; URLs not verified so not added. */}
        <p>Ads appear only on the home screen (banner), after a round ends (interstitial), and on request for an extra hint (rewarded ad). There are no ads during play.</p>
      </>
    ) },
    { h: "5. Consent and your choices", body: <p>On first launch, in regions where it is required, the app may show a consent form from Google UMP. If you do not consent, non-personalized ads are requested. You can change your choice under Settings &gt; Privacy options (where a form is required in your region). You can reset your advertising ID or disable ad personalization in your device settings.</p> },
    { h: "6. Children", body: (
      <>
        <p>The app is not directed to children and does not knowingly collect data from children.</p>
        {/* TODO(owner): confirm target-audience decision. In code the ad-supported build sets NO tag-for-child/under-age flag; this text reflects that. */}
      </>
    ) },
    { h: "7. Sharing, retention, security", body: <p>We do not sell personal data. Data is shared only with Google through the ad services above (ad-supported version). Game data lives in the app&apos;s private storage and you control how long it is kept (delete it or uninstall). Because the app has no server of its own, we hold no records to delete.</p> },
    { h: "8. Your rights", body: (
      <>
        <p>Depending on where you live (for example the GDPR in the EU/UK or KVKK in Turkey) you may have rights to access, correct, delete, object to or restrict processing of personal data. The publisher and data controller is PORTZEN. Contact: {mail} or the <Link href="/iletisim" className="underline font-bold">contact page</Link> (Turkish).</p>
        {/* TODO(owner/legal): jurisdiction-specific legal content to be confirmed with counsel; not verified. */}
      </>
    ) },
    { h: "9. Changes", body: <p>This policy may be updated; the current version is on this page and the date above changes.</p> }
  ];
}

export function KiloPlayPrivacy({ lang }: { lang: Lang }) {
  const tr = lang === "tr";
  const secs = sections(lang);
  return (
    <section className="py-section" lang={lang}>
      <div className="mx-auto max-w-container px-6 max-w-4xl">
        <Reveal>
          <div className="inline-flex items-center gap-2 border-3 border-ink/15 bg-slate text-white px-3 py-1 text-xs font-black tracking-wider mb-3 shadow-brutal-sm rounded-full">
            <Lock className="h-3 w-3" />
            KiloPlay
          </div>
        </Reveal>
        <Reveal delay={100}>
          <h1 className="font-display text-h1 font-black leading-tight">
            {tr ? "KiloPlay Gizlilik Politikası" : "KiloPlay Privacy Policy"}
          </h1>
        </Reveal>
        <Reveal delay={200}>
          <p className="mt-3 text-sm text-ink/60">
            {tr ? "Son güncelleme: 18 Aralık 2026" : "Last updated: 18 December 2026"} ·{" "}
            {tr ? "Yayıncı / veri sorumlusu: PORTZEN" : "Publisher / data controller: PORTZEN"} ·{" "}
            {tr ? "İletişim: " : "Contact: "}
            <a href={`mailto:${CONTACT_EMAIL}`} className="underline">{CONTACT_EMAIL}</a>
          </p>
          {/* TODO(sahip): yayın tarihi onay anında güncellenecek; 18.12.2026 kaynak kod tarihidir. */}
        </Reveal>
        <Reveal delay={300}>
          <div className="mt-10 space-y-8">
            {secs.map((s) => (
              <section key={s.h}>
                <h2 className="font-display text-2xl font-black mb-3">{s.h}</h2>
                <div className="text-ink/80 leading-relaxed">{s.body}</div>
              </section>
            ))}
          </div>
        </Reveal>
        <Reveal delay={400}>
          <div className="mt-8 flex flex-wrap gap-3 text-sm">
            <Link href={tr ? "/kiloplay/privacy" : "/tr/kiloplay/gizlilik"} hrefLang={tr ? "en" : "tr"} className="underline text-ink/70 hover:text-ink">
              {tr ? "English" : "Türkçe"}
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
