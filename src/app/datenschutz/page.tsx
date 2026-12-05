import type { Metadata } from "next";

import { LegalContent } from "@/components/site/legal-content";
import { PageHero } from "@/components/site/page-hero";
import { Section } from "@/components/site/section-heading";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Datenschutz",
  robots: { index: false },
};

export default function DatenschutzPage() {
  return (
    <>
      <PageHero title="Datenschutzerklärung" breadcrumbs={[{ title: "Datenschutz" }]} />
      <Section className="pt-12 sm:pt-16">
        <LegalContent>
          <h2>1. Verantwortlicher</h2>
          <p>
            {site.name}, Inhaber {site.owner}, {site.contact.street},{" "}
            {site.contact.zip} {site.contact.city}
            <br />
            Telefon: {site.contact.phone} · E-Mail: {site.contact.email}
          </p>

          <h2>2. Hosting</h2>
          <p>[Angaben zum Hosting-Anbieter, Serverstandort und Auftragsverarbeitung folgen.]</p>

          <h2>3. Anfrageformular</h2>
          <p>
            Wenn Sie uns über das Anfrageformular kontaktieren, verarbeiten wir
            die von Ihnen angegebenen Daten (z. B. Name, E-Mail-Adresse,
            Telefonnummer, Einsatzort und Ihre Nachricht) ausschließlich zur
            Bearbeitung Ihrer Anfrage und zur Erstellung eines Angebots.
            Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO (vorvertragliche
            Maßnahmen) sowie Ihre Einwilligung nach Art. 6 Abs. 1 lit. a DSGVO.
          </p>
          <p>[Speicherdauer, eingesetzter E-Mail-Dienst und Empfänger ergänzen.]</p>

          <h2>4. Server-Logfiles</h2>
          <p>[Angaben zu automatisch erfassten Zugriffsdaten folgen.]</p>

          <h2>5. Externe Links</h2>
          <p>
            Über den Button „Route planen“ gelangen Sie zu Google Maps. Erst
            beim Klick werden Daten an Google übermittelt. Eine Einbindung von
            Karten auf dieser Website findet nicht statt.
          </p>

          <h2>6. Ihre Rechte</h2>
          <ul>
            <li>Auskunft (Art. 15 DSGVO)</li>
            <li>Berichtigung (Art. 16 DSGVO)</li>
            <li>Löschung (Art. 17 DSGVO)</li>
            <li>Einschränkung der Verarbeitung (Art. 18 DSGVO)</li>
            <li>Datenübertragbarkeit (Art. 20 DSGVO)</li>
            <li>Widerspruch (Art. 21 DSGVO) und Widerruf erteilter Einwilligungen</li>
            <li>Beschwerde bei einer Aufsichtsbehörde (Art. 77 DSGVO)</li>
          </ul>
        </LegalContent>
      </Section>
    </>
  );
}
