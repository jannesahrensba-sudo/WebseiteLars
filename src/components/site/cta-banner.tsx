import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";

import { Button } from "@/components/ui/button";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";
import { TopoLines } from "./topo-lines";

export function CtaBanner({
  title = "Projekt in Planung? Lassen Sie uns sprechen.",
  description = "Schicken Sie uns Ihre Anfrage – wir melden uns zeitnah und senden Ihnen ein unverbindliches Angebot per E-Mail.",
  href = "/anfrage",
  className,
}: {
  title?: string;
  description?: string;
  href?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative isolate overflow-hidden rounded-2xl border border-primary/25 bg-[linear-gradient(135deg,color-mix(in_oklch,var(--primary)_22%,var(--card)),var(--card)_55%)] px-6 py-12 sm:px-12 sm:py-16",
        className,
      )}
    >
      <TopoLines className="absolute -right-24 -bottom-40 -z-10 h-[520px] w-[520px] opacity-80" strokeOpacity={0.35} />
      <div className="flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex max-w-2xl flex-col gap-3">
          <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
            {title}
          </h2>
          <p className="text-pretty text-muted-foreground sm:text-lg">{description}</p>
        </div>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <Button asChild size="xl">
            <Link href={href}>
              Angebot anfragen <ArrowRight />
            </Link>
          </Button>
          <Button asChild size="xl" variant="outline">
            <a href={site.contact.phoneHref}>
              <Phone /> Anrufen
            </a>
          </Button>
        </div>
      </div>
    </div>
  );
}
