import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CalendarClock, CheckCircle2, Phone, Sparkles } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ContactCard } from "@/components/site/contact-card";
import { CtaBanner } from "@/components/site/cta-banner";
import { Media } from "@/components/site/media";
import { OfferCard } from "@/components/site/offer-card";
import { PageHero } from "@/components/site/page-hero";
import { Section, SectionHeading } from "@/components/site/section-heading";
import { ServiceCard } from "@/components/site/service-card";
import { audiences } from "@/content/audiences";
import { offers } from "@/content/offers";
import { getService, services } from "@/content/services";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

const monthLabels = ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/leistungen/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return { title: service.title, description: service.summary };
}

export default async function LeistungPage({ params }: PageProps<"/leistungen/[slug]">) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const Icon = service.icon;
  const inquiryHref = `/anfrage?thema=${service.slug}#formular`;
  const relatedOffers = offers.filter(
    (o) => service.offerCategories?.includes(o.category) && o.status !== "verkauft",
  );
  const forAudiences = audiences.filter((a) => service.audiences.includes(a.id));
  const index = services.indexOf(service);
  const others = [1, 2, 3].map((k) => services[(index + k) % services.length]);

  return (
    <>
      <PageHero
        eyebrow={service.kicker}
        title={service.title}
        description={service.summary}
        breadcrumbs={[{ title: "Leistungen", href: "/leistungen" }, { title: service.title }]}
      >
        <div className="flex flex-col gap-3 pt-2 sm:flex-row">
          <Button asChild size="xl">
            <Link href={inquiryHref}>
              Angebot anfragen <ArrowRight />
            </Link>
          </Button>
          <Button asChild size="xl" variant="outline">
            <a href={site.contact.phoneHref}>
              <Phone /> {site.contact.phone}
            </a>
          </Button>
        </div>
      </PageHero>

      <Section className="pt-12 sm:pt-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-12">
          <div className="flex flex-col gap-10">
            <Media
              src={service.image}
              alt={service.imageAlt}
              label={service.title}
              icon={Icon}
              priority
              className="aspect-[16/9] rounded-2xl"
              sizes="(min-width: 1024px) 60vw, 100vw"
            />

            <div className="flex flex-col gap-4">
              <h2 className="text-2xl font-semibold tracking-tight">Leistungsbeschreibung</h2>
              <p className="text-lg leading-relaxed text-pretty text-muted-foreground">
                {service.description}
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border bg-card p-6">
                <h3 className="font-semibold tracking-tight">Leistungsumfang</h3>
                <ul className="mt-4 flex flex-col gap-3">
                  {service.scope.map((item) => (
                    <li key={item} className="flex gap-3 text-sm">
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl border bg-card p-6">
                <h3 className="font-semibold tracking-tight">Ihre Vorteile</h3>
                <ul className="mt-4 flex flex-col gap-3">
                  {service.benefits.map((item) => (
                    <li key={item} className="flex gap-3 text-sm">
                      <Sparkles className="mt-0.5 size-4 shrink-0 text-wheat" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border bg-card p-6">
                <h3 className="flex items-center gap-2 font-semibold tracking-tight">
                  <CalendarClock className="size-4 text-primary" /> Saison
                </h3>
                <div className="mt-4 grid grid-cols-12 gap-1">
                  {monthLabels.map((m, i) => {
                    const active = service.season.months.includes(i + 1);
                    return (
                      <div key={i} className="flex flex-col items-center gap-1.5">
                        <span
                          className={cn(
                            "h-7 w-full rounded-sm",
                            active ? "bg-primary/80" : "bg-muted/60",
                          )}
                        />
                        <span className="text-[10px] text-muted-foreground">{m}</span>
                      </div>
                    );
                  })}
                </div>
                {service.season.note ? (
                  <p className="mt-3 text-xs text-muted-foreground">{service.season.note}</p>
                ) : null}
              </div>
              <div className="rounded-xl border bg-card p-6">
                <h3 className="font-semibold tracking-tight">Geeignet für</h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {forAudiences.map((a) => (
                    <Badge key={a.id} variant="soft" className="gap-1.5 px-2.5 py-1 text-sm">
                      <a.icon className="size-3.5" />
                      {a.label}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <aside className="flex flex-col gap-6 lg:sticky lg:top-24 lg:self-start">
            <div className="flex flex-col gap-4 rounded-xl border border-primary/30 bg-[linear-gradient(160deg,color-mix(in_oklch,var(--primary)_14%,var(--card)),var(--card))] p-6">
              <span className="grid size-11 place-items-center rounded-lg bg-primary text-primary-foreground">
                <Icon className="size-5" />
              </span>
              <h3 className="text-lg font-semibold tracking-tight">
                Angebot für „{service.title}“ anfragen
              </h3>
              <p className="text-sm text-muted-foreground">
                Kurz Einsatzort, Umfang und Wunschzeitraum angeben – das
                Angebot erhalten Sie per E-Mail.
              </p>
              <Button asChild size="lg">
                <Link href={inquiryHref}>
                  Zum Anfrageformular <ArrowRight />
                </Link>
              </Button>
            </div>
            <ContactCard />
          </aside>
        </div>
      </Section>

      {relatedOffers.length > 0 ? (
        <Section className="border-t bg-card/30">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading eyebrow="Aktuelle Angebote" title="Passend dazu im Angebot." />
            <Button asChild variant="outline">
              <Link href="/angebote">
                Alle Angebote <ArrowRight />
              </Link>
            </Button>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {relatedOffers.map((offer) => (
              <OfferCard key={offer.slug} offer={offer} />
            ))}
          </div>
        </Section>
      ) : null}

      <Section className={cn(relatedOffers.length === 0 && "border-t")}>
        <SectionHeading eyebrow="Weitere Leistungen" title="Das könnte Sie auch interessieren." />
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {others.map((s) => (
            <ServiceCard key={s.slug} service={s} />
          ))}
        </div>
        <CtaBanner className="mt-16" />
      </Section>
    </>
  );
}
