"use client";

import * as React from "react";

import {
  offerCategories,
  type Offer,
  type OfferCategory,
} from "@/content/offers";
import { cn } from "@/lib/utils";
import { OfferCard } from "./offer-card";

type Filter = "alle" | OfferCategory;

export function OffersBrowser({ offers }: { offers: Offer[] }) {
  const [filter, setFilter] = React.useState<Filter>("alle");

  const filters: { value: Filter; label: string; count: number }[] = [
    { value: "alle", label: "Alle", count: offers.length },
    ...(Object.keys(offerCategories) as OfferCategory[]).map((c) => ({
      value: c,
      label: offerCategories[c],
      count: offers.filter((o) => o.category === c).length,
    })),
  ];

  const visible = filter === "alle" ? offers : offers.filter((o) => o.category === filter);

  return (
    <div className="flex flex-col gap-8">
      <div role="tablist" aria-label="Kategorie filtern" className="flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f.value}
            type="button"
            role="tab"
            data-filter={f.value}
            aria-selected={filter === f.value}
            onClick={() => setFilter(f.value)}
            className={cn(
              "inline-flex h-9 items-center gap-2 rounded-full border px-4 text-sm font-medium transition-colors outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50",
              filter === f.value
                ? "border-primary bg-primary text-primary-foreground"
                : "bg-card text-muted-foreground hover:bg-accent/50 hover:text-foreground",
            )}
          >
            {f.label}
            <span
              className={cn(
                "rounded-full px-1.5 font-mono text-[11px]",
                filter === f.value ? "bg-primary-foreground/15" : "bg-muted",
              )}
            >
              {f.count}
            </span>
          </button>
        ))}
      </div>

      {visible.length > 0 ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((offer) => (
            <OfferCard key={offer.slug} offer={offer} />
          ))}
        </div>
      ) : (
        <p className="rounded-xl border border-dashed p-10 text-center text-muted-foreground">
          In dieser Kategorie ist aktuell nichts im Angebot.
        </p>
      )}
    </div>
  );
}
