import type { ReactNode } from "react";

/**
 * Ana sayfa hero kimlik bloğu (SEO 28.12): H1 artık "firma ne yapıyor?" sorusunu cevaplayan hizmet cümlesidir;
 * marka adı büyük wordmark olarak <p>'de kalır. Cümle sitedeki mevcut hizmet tanımlarından türetildi
 * (layout title/açıklaması).
 * Sahip kararı (01.01.2027): PORTZEN'de sosyal medya ve otomasyon birlikte öne çıkar; yazılım ve sunucu hizmetleri
 * ikinci planda kalır (silinmedi, hizmet sayfalarında). Eğitim/danışmanlık PORTZEN'de geçmez. Yeni iddia yok.
 */
export const ANA_SAYFA_H1 = "İzmir merkezli sosyal medya yönetimi ve iş otomasyonu ajansı";

export function HeroKimlik({ cta }: { cta: ReactNode }) {
  return (
    <>
      <div className="flex items-start gap-4 max-w-xl">
        <span className="mt-1 h-7 w-7 shrink-0 rounded-full bg-lime" aria-hidden />
        <div>
          <h1 className="text-white text-xl lg:text-2xl font-semibold leading-snug">{ANA_SAYFA_H1}</h1>
          <p className="mt-2 text-white/80 text-lg leading-relaxed">
            Sosyal medyanızı <span className="text-lime">yönetiriz</span>. İşlerinizi{" "}
            <span className="text-lime">otomatikleştiririz</span>.
          </p>
        </div>
      </div>
      <div className="mt-6 flex items-end gap-4 flex-wrap">
        <p className="text-white font-bold leading-[0.95] tracking-tight text-[clamp(3.5rem,12vw,9.5rem)]">PORTZEN</p>
        {cta}
      </div>
    </>
  );
}
