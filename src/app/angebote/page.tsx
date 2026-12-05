import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, HandCoins } from "lucide-react";

import { Button } from "@/components/ui/button";
import { CtaBanner } from "@/components/site/cta-banner";
import { OffersBrowser } from "@/components/site/offers-browser";
import { PageHero } from "@/components/site/page-hero";
import { Section } from "@/components/site/section-heading";
import { offers } from "@/content/offers";

export const metadata: Metadata = {
  title: "Aktuelle Angebote",
  description:
    "Gebrauchte Land- und Baumaschinen sowie Holzhackschnitzel – aktuell im Angebot. Preise und Details auf Anfrage per E-Mail.",
};

export default function AngebotePage() {
  return (
    <>
      <PageHero
        eyebrow="Aktuelle Angebote"
        title="Maschinen & Produkte im Angebot."
        description="Was wir gerade verkaufen oder liefern. Preise und Details erhalten Sie individuell per E-Mail – einfach beim gewünschten Artikel auf „Anfragen“ klicken."
        breadcrumbs={[{ title: "Aktuelle Angebote" }]}
      />

      <Section className="pt-12 sm:pt-16">
        <OffersBrowser offers={offers} />

        <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-2xl border border-dashed p-6 sm:p-8 md:flex-row md:items-center">
          <div className="flex items-start gap-4">
            <span className="grid size-11 shrink-0 place-items-center rounded-lg border border-wheat/30 bg-wheat/10 text-wheat">
              <HandCoins className="size-5" />
            </span>
            <div className="flex flex-col gap-1">
              <h2 className="text-lg font-semibold tracking-tight">Sie möchten eine Maschine verkaufen?</h2>
              <p className="text-sm text-muted-foreground">
                Wir kaufen gebrauchte Land- und Baumaschinen an oder nehmen sie in Zahlung.
              </p>
            </div>
          </div>
          <Button asChild variant="outline">
            <Link href="/anfrage?thema=maschine-verkaufen#formular">
              Maschine anbieten <ArrowRight />
            </Link>
          </Button>
        </div>
      </Section>

      <Section className="pt-0 sm:pt-0">
        <CtaBanner
          title="Nichts Passendes dabei?"
          description="Sagen Sie uns, wonach Sie suchen – wir halten die Augen offen und melden uns per E-Mail."
        />
      </Section>
    </>
  );
}
