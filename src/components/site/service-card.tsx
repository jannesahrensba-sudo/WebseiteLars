import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import type { Service } from "@/content/services";
import { cn } from "@/lib/utils";
import { Media } from "./media";

export function ServiceCard({
  service,
  featured = false,
  className,
}: {
  service: Service;
  featured?: boolean;
  className?: string;
}) {
  const Icon = service.icon;
  return (
    <Link
      href={`/leistungen/${service.slug}`}
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-xl border bg-card p-6 transition-colors outline-none hover:border-primary/40 hover:bg-[color-mix(in_oklch,var(--card)_85%,var(--primary))] focus-visible:ring-[3px] focus-visible:ring-ring/50",
        featured && "gap-6 lg:p-7",
        className,
      )}
    >
      {featured ? (
        <Media
          src={service.image}
          alt={service.imageAlt}
          label={service.title}
          icon={Icon}
          className="aspect-[16/9] w-full lg:aspect-auto lg:min-h-56 lg:flex-1"
          sizes="(min-width: 1024px) 40vw, 100vw"
        />
      ) : null}

      <div className="flex items-start justify-between gap-4">
        <span className="grid size-11 place-items-center rounded-lg border border-primary/20 bg-primary/10 text-primary">
          <Icon className="size-5" />
        </span>
        <ArrowUpRight className="size-5 text-muted-foreground transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary" />
      </div>

      <div className={cn("flex flex-col gap-2", !featured && "mt-6")}>
        <Badge variant="outline" className="text-muted-foreground">
          {service.kicker}
        </Badge>
        <h3 className={cn("mt-1 font-semibold tracking-tight", featured ? "text-2xl" : "text-lg")}>
          {service.title}
        </h3>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {service.summary}
        </p>
      </div>
    </Link>
  );
}
