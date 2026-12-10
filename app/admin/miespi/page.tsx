import { redirect } from "next/navigation";
import { getSession } from "@/server/auth";
import { miespiLast30 } from "@/server/miespi-stats";
import { Card, Empty, PageHead } from "@/components/admin/ui";

export const dynamic = "force-dynamic";

export default async function MiespiClicksPage() {
  // proxy.ts ilk kapıdır; yetki burada da (savunma derinliği) doğrulanır. Salt okunur sayfa.
  if (!(await getSession())) redirect("/admin/giris");
  const rows = await miespiLast30();
  const sum = rows.reduce((a, r) => ({ human: a.human + r.human, bot: a.bot + r.bot }), { human: 0, bot: 0 });
  return (
    <>
      <PageHead
        title="Miespi tıklamaları"
        intro="Son 30 gün, yerleşim başına. İnsan tıklamaları müşteri sayısıdır; bot, önizleme ve otomasyon tıklamaları ayrı sayılır ve buraya karışmaz."
      />
      <Card className="mt-6">
        {rows.length === 0 ? (
          <Empty>Son 30 günde tıklama yok.</Empty>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <caption className="sr-only">Miespi tıklamaları, son 30 gün</caption>
              <thead>
                <tr className="border-b border-slate/10 text-slate/70">
                  <th scope="col" className="py-2 pr-4 font-semibold">Yerleşim</th>
                  <th scope="col" className="py-2 pr-4 text-right font-semibold">İnsan</th>
                  <th scope="col" className="py-2 text-right font-semibold">Bot</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.placement} className="border-b border-slate/5">
                    <th scope="row" className="py-2 pr-4 font-medium text-slate">{r.placement}</th>
                    <td className="py-2 pr-4 text-right tabular-nums">{r.human}</td>
                    <td className="py-2 text-right tabular-nums">{r.bot}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="font-bold text-slate">
                  <th scope="row" className="py-2 pr-4">Toplam</th>
                  <td className="py-2 pr-4 text-right tabular-nums">{sum.human}</td>
                  <td className="py-2 text-right tabular-nums">{sum.bot}</td>
                </tr>
              </tfoot>
            </table>
          </div>
        )}
      </Card>
    </>
  );
}
