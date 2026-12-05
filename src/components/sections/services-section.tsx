import Link from "next/link";
import { ArrowRight, MessageSquareText } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Section, SectionHeading } from "@/components/site/section-heading";
import { ServiceCard } from "@/components/site/service-card";
import { services } from "@/content/services";

export function ServicesSection() {
  const [featured, ...rest] = services;

  return (
    <Section id="leistungen">
      <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
        <SectionHeading
          eyebrow="Leistungen"
          title="Alles aus einer Hand – vom Feld bis zum Baufeld."
          description="Sieben Leistungsbereiche, ein Ansprechpartner. Wählen Sie eine Leistung für Details oder fragen Sie direkt an."
        />
        <Button asChild variant="outline">
          <Link href="/leistungen">
            Alle Leistungen <ArrowRight />
          </Link>
        </Button>
      </div>

      <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <ServiceCard service={featured} featured className="md:col-span-2 lg:col-span-1 lg:row-span-2" />
        {rest.map((service) => (
          <ServiceCard key={service.slug} service={service} />
        ))}
        <Link
          href="/anfrage?thema=sonstiges#formular"
          className="group flex flex-col justify-between gap-6 rounded-xl border border-dashed p-6 transition-colors hover:border-primary/50 hover:bg-primary/5"
        >
          <span className="grid size-11 place-items-center rounded-lg border bg-muted/50 text-muted-foreground group-hover:text-primary">
            <MessageSquareText className="size-5" />
          </span>
          <span className="flex flex-col gap-2">
            <span className="text-lg font-semibold tracking-tight">Nicht das Passende dabei?</span>
            <span className="text-sm text-muted-foreground">
              Beschreiben Sie uns Ihr Vorhaben – wir finden eine Lösung.
            </span>
            <span className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-primary">
              Anliegen schildern <ArrowRight className="size-4" />
            </span>
          </span>
        </Link>
      </div>
    </Section>
  );
}
