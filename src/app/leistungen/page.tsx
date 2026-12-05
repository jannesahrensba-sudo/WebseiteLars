import type { Metadata } from "next";

import { CtaBanner } from "@/components/site/cta-banner";
import { PageHero } from "@/components/site/page-hero";
import { SeasonCalendar } from "@/components/site/season-calendar";
import { Section, SectionHeading } from "@/components/site/section-heading";
import { ServiceCard } from "@/components/site/service-card";
import { services } from "@/content/services";

export const metadata: Metadata = {
  title: "Leistungen",
  description:
    "Maisfahren & Maisschieben, Grundstücksräumung, Land- & Baumaschinen-Handel, Holzhackschnitzel, Rand- & Heckenpflege, Holzernte mit Harvester und Baumpflanzung.",
};

export default function LeistungenPage() {
  return (
    <>
      <PageHero
        eyebrow="Leistungen"
        title="Was wir für Sie erledigen."
        description="Von der Ernte über die Flächenpflege bis zur Holzernte: Unsere Leistungen im Überblick. Zu jeder Leistung erhalten Sie ein individuelles Angebot per E-Mail."
        breadcrumbs={[{ title: "Leistungen" }]}
      />
      <Section className="pt-14 sm:pt-16">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>
      </Section>
      <Section className="pt-0 sm:pt-0">
        <SectionHeading
          eyebrow="Saisonkalender"
          title="Wann welche Leistung Saison hat."
          className="mb-10"
        />
        <SeasonCalendar />
      </Section>
      <Section className="pt-0 sm:pt-0">
        <CtaBanner />
      </Section>
    </>
  );
}
