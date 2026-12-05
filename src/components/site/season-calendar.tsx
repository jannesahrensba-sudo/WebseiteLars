import Link from "next/link";

import { services } from "@/content/services";
import { cn } from "@/lib/utils";

const months = ["Jan", "Feb", "Mär", "Apr", "Mai", "Jun", "Jul", "Aug", "Sep", "Okt", "Nov", "Dez"];

export function SeasonCalendar() {
  return (
    <div className="relative overflow-hidden rounded-xl border bg-card">
      <div className="relative overflow-x-auto">
        <table className="w-full min-w-[760px] border-collapse text-sm">
          <caption className="sr-only">
            Saisonkalender: In welchen Monaten welche Leistung angeboten wird
          </caption>
          <thead>
            <tr className="border-b bg-muted/40">
              <th scope="col" className="w-[38%] px-5 py-3 text-left font-medium text-muted-foreground">
                Leistung
              </th>
              {months.map((m) => (
                <th key={m} scope="col" className="px-0.5 py-3 text-center text-xs font-medium text-muted-foreground">
                  {m}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {services.map((s) => {
              const Icon = s.icon;
              return (
                <tr key={s.slug} className="border-b last:border-b-0 hover:bg-accent/20">
                  <th scope="row" className="px-5 py-3.5 text-left font-normal">
                    <Link href={`/leistungen/${s.slug}`} className="group flex items-start gap-3">
                      <Icon className="mt-0.5 size-4 shrink-0 text-primary" />
                      <span className="flex flex-col gap-0.5">
                        <span className="font-medium group-hover:underline">{s.title}</span>
                        {s.season.note ? (
                          <span className="text-xs text-muted-foreground">{s.season.note}</span>
                        ) : null}
                      </span>
                    </Link>
                  </th>
                  {months.map((m, i) => {
                    const month = i + 1;
                    const active = s.season.months.includes(month);
                    const prev = s.season.months.includes(month === 1 ? 12 : month - 1);
                    const next = s.season.months.includes(month === 12 ? 1 : month + 1);
                    return (
                      <td key={m} className="px-0 py-3.5">
                        <span
                          title={active ? `${s.title}: ${m}` : undefined}
                          className={cn(
                            "block h-6",
                            active
                              ? "bg-primary/80 shadow-[0_0_16px_-4px_var(--primary)]"
                              : "mx-0.5 rounded-sm bg-foreground/[0.07]",
                            active && (!prev || month === 1) && "ml-0.5 rounded-l-md",
                            active && (!next || month === 12) && "mr-0.5 rounded-r-md",
                          )}
                        >
                          <span className="sr-only">{active ? "in Saison" : "–"}</span>
                        </span>
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
