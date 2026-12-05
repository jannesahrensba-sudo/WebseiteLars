import type { Metadata } from "next";

import { PageHero } from "@/components/site/page-hero";
import { QuotePanel } from "@/components/site/quote-panel";
import { Section } from "@/components/site/section-heading";

export const metadata: Metadata = {
  title: "Angebot anfragen",
  description:
    "Unverbindliche Angebotsanfrage an Lars Ahrens Lohnunternehmen – das Angebot erhalten Sie per E-Mail.",
};

export default function AnfragePage() {
  return (
    <>
      <PageHero
        eyebrow="Angebot anfragen"
        title="Ihre Anfrage – unser Angebot per E-Mail."
        description="Leistung oder Maschine auswählen, Einsatzort angeben, kurz beschreiben. Wir melden uns zeitnah mit einem unverbindlichen Angebot."
        breadcrumbs={[{ title: "Angebot anfragen" }]}
      />
      <Section className="pt-12 sm:pt-16">
        <QuotePanel />
      </Section>
    </>
  );
}
