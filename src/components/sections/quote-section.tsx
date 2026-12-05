import { QuotePanel } from "@/components/site/quote-panel";
import { Section, SectionHeading } from "@/components/site/section-heading";

export function QuoteSection() {
  return (
    <Section id="anfrage">
      <SectionHeading
        eyebrow="Angebot anfragen"
        title="Ihre Anfrage – unser Angebot per E-Mail."
        description="Wählen Sie Leistung oder Maschine, beschreiben Sie kurz Ihr Vorhaben und wir melden uns mit einem unverbindlichen Angebot."
        className="mb-12"
      />
      <QuotePanel />
    </Section>
  );
}
