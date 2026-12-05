import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Section, SectionHeading } from "@/components/site/section-heading";
import { audiences } from "@/content/audiences";
import { services } from "@/content/services";

export function AudiencesSection() {
  return (
    <Section id="fuer-wen" className="border-y bg-card/30">
      <SectionHeading
        eyebrow="Für wen wir arbeiten"
        title="Ein Partner – für jede Fläche und jeden Auftraggeber."
        description="Ob landwirtschaftlicher Betrieb, Gemeinde, Waldbesitzer oder Bauherr: Wählen Sie Ihren Bereich und sehen Sie, wie wir Sie unterstützen."
      />

      <Tabs defaultValue={audiences[0].id} className="mt-10 gap-6">
        <div className="-mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0">
          <TabsList className="h-auto">
            {audiences.map((a) => (
              <TabsTrigger key={a.id} value={a.id} className="px-3.5 py-2">
                <a.icon />
                {a.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>

        {audiences.map((a) => {
          const related = services.filter((s) => s.audiences.includes(a.id));
          return (
            <TabsContent
              key={a.id}
              value={a.id}
              className="grid grid-cols-1 gap-6 rounded-2xl border bg-card p-6 sm:p-8 lg:grid-cols-[1.1fr_1fr] lg:gap-10 lg:p-10 data-[state=active]:animate-in data-[state=active]:fade-in-0"
            >
              <div className="flex flex-col gap-5">
                <span className="grid size-12 place-items-center rounded-xl border border-primary/20 bg-primary/10 text-primary">
                  <a.icon className="size-6" />
                </span>
                <h3 className="text-2xl font-semibold tracking-tight text-balance sm:text-3xl">
                  {a.headline}
                </h3>
                <p className="text-pretty text-muted-foreground">{a.text}</p>
                <ul className="flex flex-col gap-2.5">
                  {a.points.map((p) => (
                    <li key={p} className="flex items-center gap-2.5 text-sm">
                      <CheckCircle2 className="size-4 shrink-0 text-primary" />
                      {p}
                    </li>
                  ))}
                </ul>
                <Button asChild className="mt-2 w-fit">
                  <Link href={`/anfrage?kundentyp=${a.id}#formular`}>
                    Anfrage als {a.label} <ArrowRight />
                  </Link>
                </Button>
              </div>

              <div className="flex flex-col gap-3">
                <p className="text-xs font-medium tracking-wider text-muted-foreground uppercase">
                  Passende Leistungen
                </p>
                <ul className="flex flex-col gap-2">
                  {related.map((s) => (
                    <li key={s.slug}>
                      <Link
                        href={`/leistungen/${s.slug}`}
                        className="group flex items-start gap-4 rounded-xl border bg-muted/30 p-4 transition-colors hover:border-primary/40 hover:bg-accent/40"
                      >
                        <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-background text-primary">
                          <s.icon className="size-4" />
                        </span>
                        <span className="flex flex-1 flex-col gap-1">
                          <span className="text-sm font-medium">{s.title}</span>
                          <span className="line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                            {s.summary}
                          </span>
                        </span>
                        <ArrowRight className="mt-1 size-4 shrink-0 text-muted-foreground transition group-hover:translate-x-0.5 group-hover:text-primary" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </TabsContent>
          );
        })}
      </Tabs>
    </Section>
  );
}
