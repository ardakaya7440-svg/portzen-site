import { getDb } from "@/server/db";

export type MiespiRow = { placement: string; human: number; bot: number };

/** Son 30 gün (bugün dahil, Europe/Istanbul) yerleşim başına insan ve bot tıklamaları. Salt okunur. */
export async function miespiLast30(): Promise<MiespiRow[]> {
  const db = await getDb();
  const r = await db.query<{ placement: string; human: string; bot: string }>(
    `with p as (
       select placement from miespi_clicks where day > (now() at time zone 'Europe/Istanbul')::date - 30
       union
       select placement from miespi_bot_clicks where day > (now() at time zone 'Europe/Istanbul')::date - 30
     )
     select p.placement,
       coalesce((select sum(n) from miespi_clicks c where c.placement = p.placement and c.day > (now() at time zone 'Europe/Istanbul')::date - 30), 0)::text as human,
       coalesce((select sum(n) from miespi_bot_clicks b where b.placement = p.placement and b.day > (now() at time zone 'Europe/Istanbul')::date - 30), 0)::text as bot
     from p order by p.placement`
  );
  return r.rows.map((x) => ({ placement: x.placement, human: Number(x.human), bot: Number(x.bot) }));
}
