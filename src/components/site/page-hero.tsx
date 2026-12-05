import Link from "next/link";
import { ChevronRight } from "lucide-react";

import { cn } from "@/lib/utils";
import { Eyebrow } from "./section-heading";
import { TopoLines } from "./topo-lines";

export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumbs = [],
  className,
  children,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  breadcrumbs?: { title: string; href?: string }[];
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className={cn("relative isolate overflow-hidden border-b", className)}>
      <div className="absolute inset-0 -z-10 bg-grid [mask-image:radial-gradient(ellipse_at_top_left,black,transparent_70%)]" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(60%_80%_at_0%_0%,color-mix(in_oklch,var(--primary)_14%,transparent),transparent)]" />
      <TopoLines className="absolute -top-24 -right-40 -z-10 hidden h-[560px] w-[560px] opacity-70 md:block" />

      <div className="container-page flex flex-col gap-6 py-14 sm:py-20">
        <nav aria-label="Brotkrumen" className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
          <Link href="/" className="hover:text-foreground">
            Start
          </Link>
          {breadcrumbs.map((b) => (
            <span key={b.title} className="flex items-center gap-1.5">
              <ChevronRight className="size-3" />
              {b.href ? (
                <Link href={b.href} className="hover:text-foreground">
                  {b.title}
                </Link>
              ) : (
                <span className="text-foreground">{b.title}</span>
              )}
            </span>
          ))}
        </nav>
        {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
        <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
          {title}
        </h1>
        {description ? (
          <p className="max-w-2xl text-lg text-pretty text-muted-foreground">
            {description}
          </p>
        ) : null}
        {children}
      </div>
    </section>
  );
}
