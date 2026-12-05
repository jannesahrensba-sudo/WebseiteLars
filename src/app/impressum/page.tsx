import type { Metadata } from "next";

import { LegalContent } from "@/components/site/legal-content";
import { PageHero } from "@/components/site/page-hero";
import { Section } from "@/components/site/section-heading";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Impressum",
  robots: { index: false },
};

export default function ImpressumPage() {
  return (
    <>
      <PageHero title="Impressum" breadcrumbs={[{ title: "Impressum" }]} />
      <Section className="pt-12 sm:pt-16">
        <LegalContent>
          <h2>Angaben gemäß § 5 DDG</h2>
          <p>
            <strong>{site.name}</strong>
            <br />
            Inhaber: {site.owner}
            <br />
            {site.contact.street}
            <br />
            {site.contact.zip} {site.contact.city}
          </p>

          <h2>Kontakt</h2>
          <p>
            Telefon: <a href={site.contact.phoneHref}>{site.contact.phone}</a>
            <br />
            E-Mail: <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
          </p>

          <h2>Umsatzsteuer-ID</h2>
          <p>
            Umsatzsteuer-Identifikationsnummer gemäß § 27a Umsatzsteuergesetz:
            <br />
            [USt-IdNr. folgt]
          </p>

          <h2>Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</h2>
          <p>
            {site.owner}
            <br />
            {site.contact.street}, {site.contact.zip} {site.contact.city}
          </p>

          <h2>Verbraucherstreitbeilegung</h2>
          <p>
            Wir sind nicht bereit oder verpflichtet, an
            Streitbeilegungsverfahren vor einer
            Verbraucherschlichtungsstelle teilzunehmen.
          </p>
        </LegalContent>
      </Section>
    </>
  );
}
