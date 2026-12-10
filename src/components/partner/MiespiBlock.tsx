import { ArrowUpRight, ShieldCheck } from "lucide-react";
import { MIESPI_COPY, miespiGo, type PlacementKey } from "@/lib/miespi";
import { cn } from "@/lib/utils";

/**
 * "İşiniz için Miespi": hizmet sayfalarında sakin bir öneri bloğu (reklam/pop-up değil).
 * Başlık h2'dir; sayfa h1'i ve diğer h2'lerle aynı düzeyde kalır, h3 kullanılmaz (hiyerarşi bozulmaz).
 * Bağlantılar birinci taraf sayaçlı yönlendirmeye gider (/git/miespi); rel="noopener".
 * `placement` bir PLACEMENTS anahtarı olmalı; "<placement>-bilgi" ikincil bağlantıdır.
 */
export function MiespiBlock({ placement, className }: { placement: Exclude<PlacementKey, "footer" | "diger" | `${string}-bilgi`>; className?: string }) {
  const infoKey = `${placement}-bilgi` as PlacementKey;
  return (
    <section aria-labelledby={`miespi-${placement}`} className={cn("py-section", className)} data-partner="miespi">
      <div className="mx-auto max-w-container px-6">
        <div className="flex flex-col gap-5 rounded-2xl border-3 border-ink/15 bg-paper p-6 text-ink md:flex-row md:items-center md:justify-between md:p-8">
          <div className="max-w-2xl">
            <p className="mb-2 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-ink/60">
              <ShieldCheck className="h-4 w-4" aria-hidden />
              {MIESPI_COPY.eyebrow}
            </p>
            <h2 id={`miespi-${placement}`} className="font-display text-2xl font-black leading-tight">
              {MIESPI_COPY.heading}
            </h2>
            <p className="mt-2 text-[15px] leading-relaxed text-ink/80">{MIESPI_COPY.value}</p>
            <p className="mt-2 text-xs text-ink/60">{MIESPI_COPY.note}</p>
          </div>
          <div className="flex shrink-0 flex-col gap-2 md:items-end">
            <a
              href={miespiGo(placement)}
              rel="noopener"
              className="inline-flex items-center gap-2 rounded-full border-3 border-ink/15 bg-slate px-5 py-3 text-sm font-bold text-white transition-all hover:-translate-y-0.5"
            >
              {MIESPI_COPY.cta} <ArrowUpRight className="h-4 w-4" aria-hidden />
            </a>
            <a href={miespiGo(infoKey)} rel="noopener" className="text-sm font-bold text-ink underline underline-offset-4 hover:no-underline">
              {MIESPI_COPY.info}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
