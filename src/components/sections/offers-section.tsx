import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";

import { Button } from "@/components/ui/button";
import { OfferCard } from "@/components/site/offer-card";
import { Section, SectionHeading } from "@/components/site/section-heading";
import { offers } from "@/content/offers";

export function OffersSection() {
  const visible = offers.filter((o) => o.status !== "verkauft").slice(0, 3);

  return (
    <Section id="angebote">
      <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
        <SectionHeading
          eyebrow="Aktuelle Angebote"
          title="Maschinen & Produkte, die wir gerade anbieten."
          description="Gebrauchte Land- und Baumaschinen sowie Hackschnitzel aus eigener Aufbereitung. Preise und Details erhalten Sie auf Anfrage per E-Mail."
        />
        <Button asChild variant="outline">
          <Link href="/angebote">
            Alle Angebote <ArrowRight />
          </Link>
        </Button>
      </div>

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((offer) => (
          <OfferCard key={offer.slug} offer={offer} />
        ))}
      </div>

      <p className="mt-8 flex items-center gap-2 text-sm text-muted-foreground">
        <Mail className="size-4 text-primary" />
        Alle Angebote erhalten Sie individuell und unverbindlich per E-Mail.
      </p>
    </Section>
  );
}
