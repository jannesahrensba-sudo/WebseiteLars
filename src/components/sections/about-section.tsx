import { Building2, MapPin, User, Wrench } from "lucide-react";

import { Media } from "@/components/site/media";
import { Section, SectionHeading } from "@/components/site/section-heading";
import { site } from "@/content/site";

const facts = [
  { icon: User, label: "Inhaber", value: site.owner },
  {
    icon: MapPin,
    label: "Betriebssitz",
    value: `${site.contact.street}, ${site.contact.zip} ${site.contact.city}`,
  },
  { icon: Building2, label: "Region", value: site.contact.region },
  {
    icon: Wrench,
    label: "Tätigkeit",
    value:
      "Landwirtschaftliche Dienstleistungen, Tätigkeiten nach der Ernte, Handel mit Land- & Baumaschinen",
  },
];

export function AboutSection() {
  return (
    <Section id="ueber-uns">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="relative">
          <Media
            label="Lars Ahrens & Team / Hof in Middefeitz"
            icon={User}
            className="aspect-[4/3] rounded-2xl"
          />
          <div className="absolute -right-3 -bottom-6 hidden rounded-xl border bg-popover/90 px-5 py-4 shadow-xl backdrop-blur-md sm:block">
            <p className="text-[11px] text-muted-foreground">Zuhause in</p>
            <p className="font-semibold">Middefeitz · Zernien</p>
          </div>
        </div>

        <div className="flex flex-col gap-8">
          {/* TODO: Text mit Lars abstimmen (Geschichte, Gründungsjahr, Team, Maschinenpark) */}
          <SectionHeading
            eyebrow="Über uns"
            title="Aus der Region. Für die Region."
            description={
              <>
                Hinter {site.name} steht {site.owner} – mit Erfahrung aus der
                Praxis, einem Blick für saubere Arbeit und Technik, auf die
                man sich verlassen kann.
              </>
            }
          />
          <p className="text-pretty text-muted-foreground">
            Wir verstehen uns als verlässlicher Partner für Landwirte,
            Waldbesitzer, Gemeinden und private Bauherren im Wendland. Kurze
            Wege, klare Absprachen und ein Ansprechpartner, der selbst mit
            anpackt – darauf können Sie sich bei uns verlassen.
          </p>
          <dl className="grid gap-3 sm:grid-cols-2">
            {facts.map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex gap-3 rounded-xl border bg-card p-4">
                <Icon className="mt-0.5 size-4 shrink-0 text-primary" />
                <div className="flex flex-col gap-1">
                  <dt className="text-xs text-muted-foreground">{label}</dt>
                  <dd className="text-sm font-medium">{value}</dd>
                </div>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  );
}
