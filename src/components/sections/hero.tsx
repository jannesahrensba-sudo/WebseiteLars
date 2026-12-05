import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2, Phone, Tractor } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Media } from "@/components/site/media";
import { TopoLines } from "@/components/site/topo-lines";
import { getService } from "@/content/services";
import { site, trustPoints } from "@/content/site";

const quickLinks = ["maisfahren-maisschieben", "grundstuecksraeumung", "holzernte-harvester"]
  .map((slug) => getService(slug))
  .filter((s) => s !== undefined);

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden border-b">
      <div className="absolute inset-0 -z-10 bg-grid [mask-image:radial-gradient(ellipse_70%_60%_at_30%_20%,black,transparent)]" />
      <div className="absolute inset-x-0 -top-40 -z-10 h-[520px] bg-[radial-gradient(50%_60%_at_30%_40%,color-mix(in_oklch,var(--primary)_20%,transparent),transparent)]" />
      <TopoLines className="absolute top-0 -right-60 -z-10 hidden h-[900px] w-[900px] opacity-60 lg:block" />

      <div className="container-page grid grid-cols-1 items-center gap-16 py-16 sm:py-24 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:py-28">
        <div className="flex flex-col gap-7">
          <Link
            href="/angebote"
            className="group inline-flex w-fit items-center gap-2.5 rounded-full border bg-card/60 py-1 pr-3 pl-1 text-xs text-muted-foreground backdrop-blur transition-colors hover:border-primary/40 hover:text-foreground"
          >
            <Badge className="rounded-full px-2">Neu</Badge>
            Maschinen &amp; Hackschnitzel im Angebot
            <ArrowRight className="size-3 transition-transform group-hover:translate-x-0.5" />
          </Link>

          <h1 className="text-[2.6rem] leading-[1.05] font-semibold tracking-tight text-balance sm:text-6xl lg:text-[4.1rem]">
            Lohnarbeit mit{" "}
            <span className="bg-[linear-gradient(100deg,var(--primary),color-mix(in_oklch,var(--primary)_60%,var(--wheat)))] bg-clip-text text-transparent">
              Schlagkraft
            </span>{" "}
            – für Feld, Wald &amp; Baustelle.
          </h1>

          <p className="max-w-xl text-lg text-pretty text-muted-foreground">
            {site.name} aus Zernien: von der Maisernte über die
            Grundstücksräumung bis zur Holzernte mit dem Harvester –
            zuverlässig, termingerecht und mit moderner Technik.
          </p>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Button asChild size="xl">
              <Link href="/anfrage">
                Angebot anfragen <ArrowRight />
              </Link>
            </Button>
            <Button asChild size="xl" variant="outline">
              <Link href="/leistungen">Leistungen ansehen</Link>
            </Button>
          </div>

          <ul className="flex flex-col gap-2.5 pt-2 text-sm text-muted-foreground">
            {trustPoints.map((point) => (
              <li key={point} className="flex items-center gap-2.5">
                <CheckCircle2 className="size-4 shrink-0 text-primary" />
                {point}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto w-full max-w-md sm:max-w-lg lg:max-w-none">
          <div className="absolute -inset-10 -z-10 bg-[radial-gradient(closest-side,color-mix(in_oklch,var(--primary)_22%,transparent),transparent)] blur-2xl" />
          <Media
            label="Maschine im Einsatz"
            icon={Tractor}
            priority
            labelPosition="top-left"
            className="aspect-[4/5] rounded-2xl shadow-2xl shadow-black/40 sm:aspect-square lg:aspect-[4/5]"
          />

          <div className="absolute -top-5 -right-2 flex items-center gap-3 rounded-xl border bg-popover/90 px-4 py-3 shadow-xl backdrop-blur-md sm:-right-6">
            <span className="grid size-9 place-items-center rounded-lg bg-primary text-primary-foreground">
              <Phone className="size-4" />
            </span>
            <span className="flex flex-col">
              <span className="text-[11px] text-muted-foreground">Direkt zum Inhaber</span>
              <a href={site.contact.phoneHref} className="text-sm font-semibold hover:text-primary">
                {site.contact.phone}
              </a>
            </span>
          </div>

          <div className="absolute -bottom-8 -left-2 w-[min(92%,330px)] rounded-xl border bg-popover/90 p-2 shadow-xl backdrop-blur-md sm:-left-8">
            <p className="px-2.5 pt-1.5 pb-2 text-[11px] font-medium tracking-wider text-muted-foreground uppercase">
              Schnell anfragen
            </p>
            <ul className="flex flex-col">
              {quickLinks.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/anfrage?thema=${s.slug}#formular`}
                    className="group flex items-center gap-3 rounded-lg px-2.5 py-2 text-sm hover:bg-accent/60"
                  >
                    <s.icon className="size-4 text-primary" />
                    <span className="flex-1">{s.title}</span>
                    <ArrowUpRight className="size-4 text-muted-foreground group-hover:text-primary" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
