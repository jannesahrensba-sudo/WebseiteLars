import { CalendarClock } from "lucide-react";

import { SeasonCalendar } from "@/components/site/season-calendar";
import { Section, SectionHeading } from "@/components/site/section-heading";

export function SeasonSection() {
  return (
    <Section id="saison" className="border-y bg-card/30">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.9fr_2fr] lg:gap-14">
        <div className="flex flex-col gap-6">
          <SectionHeading
            eyebrow="Saisonkalender"
            title="Früh planen, Termin sichern."
            description="Viele Arbeiten haben feste Zeitfenster – etwa die Maisernte oder der Gehölzschnitt. Der Überblick hilft bei der Planung."
          />
          <div className="flex items-start gap-3 rounded-xl border bg-card p-4 text-sm text-muted-foreground">
            <CalendarClock className="mt-0.5 size-4 shrink-0 text-wheat" />
            <p>
              Tipp: Anfragen für die Saison am besten einige Wochen vorher
              stellen – dann können wir Ihren Einsatz fest einplanen.
            </p>
          </div>
          <div className="flex items-center gap-5 text-xs text-muted-foreground">
            <span className="flex items-center gap-2">
              <span className="h-3 w-6 rounded-sm bg-primary/80" /> Saison
            </span>
            <span className="flex items-center gap-2">
              <span className="h-3 w-6 rounded-sm bg-foreground/[0.07]" /> nach Absprache
            </span>
          </div>
        </div>
        <SeasonCalendar />
      </div>
    </Section>
  );
}
