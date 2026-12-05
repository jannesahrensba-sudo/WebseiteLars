import Link from "next/link";
import { ArrowRight, Leaf, Tractor, Truck } from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  offerCategories,
  offerStatus,
  type Offer,
  type OfferCategory,
  type OfferStatus,
} from "@/content/offers";
import { cn } from "@/lib/utils";
import { Media } from "./media";

const categoryIcon: Record<OfferCategory, LucideIcon> = {
  baumaschinen: Truck,
  landmaschinen: Tractor,
  "holz-energie": Leaf,
};

const statusVariant: Record<OfferStatus, "default" | "soft" | "wheat" | "secondary"> = {
  neu: "default",
  verfuegbar: "soft",
  reserviert: "wheat",
  verkauft: "secondary",
};

export function OfferCard({ offer, className }: { offer: Offer; className?: string }) {
  const Icon = categoryIcon[offer.category];
  const sold = offer.status === "verkauft";

  return (
    <article
      data-category={offer.category}
      className={cn(
        "group flex flex-col overflow-hidden rounded-xl border bg-card transition-colors hover:border-primary/30",
        sold && "opacity-60",
        className,
      )}
    >
      <div className="relative aspect-[4/3]">
        <Media
          src={offer.image}
          alt={offer.imageAlt}
          label={offer.title}
          icon={Icon}
          className="absolute inset-0 rounded-none border-0"
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
        />
        <div className="absolute top-3 left-3 flex gap-1.5">
          <Badge variant={statusVariant[offer.status]} className="backdrop-blur">
            {offerStatus[offer.status]}
          </Badge>
        </div>
        {offer.example ? (
          <Badge
            variant="outline"
            className="absolute top-3 right-3 border-dashed bg-background/70 text-muted-foreground backdrop-blur"
          >
            Beispiel
          </Badge>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col gap-4 p-5">
        <div className="flex flex-col gap-1.5">
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
            <Icon className="size-3.5 text-primary" />
            {offerCategories[offer.category]}
          </span>
          <h3 className="text-lg font-semibold tracking-tight">{offer.title}</h3>
          <p className="text-sm leading-relaxed text-muted-foreground">{offer.summary}</p>
        </div>

        <dl className="grid grid-cols-3 divide-x rounded-lg border bg-muted/40 text-xs">
          {offer.specs.slice(0, 3).map((spec) => (
            <div key={spec.label} className="flex flex-col gap-1 px-3 py-2.5">
              <dt className="text-muted-foreground">{spec.label}</dt>
              <dd className="font-medium">{spec.value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-auto flex items-center justify-between gap-3 pt-1">
          <span className="text-sm font-medium">{offer.priceNote}</span>
          {sold ? (
            <Button size="sm" variant="secondary" disabled>
              Verkauft
            </Button>
          ) : (
            <Button asChild size="sm">
              <Link href={`/anfrage?thema=${offer.slug}#formular`}>
                Anfragen <ArrowRight />
              </Link>
            </Button>
          )}
        </div>
      </div>
    </article>
  );
}
