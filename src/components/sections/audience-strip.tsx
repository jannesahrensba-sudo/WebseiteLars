import { audiences } from "@/content/audiences";

export function AudienceStrip() {
  return (
    <section aria-label="Unsere Kunden" className="border-b bg-card/40">
      <div className="container-page flex flex-col items-center gap-5 py-8 lg:flex-row lg:justify-between">
        <p className="shrink-0 text-xs font-medium tracking-[0.16em] text-muted-foreground uppercase">
          Partner für
        </p>
        <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 lg:justify-end">
          {audiences.map((a) => (
            <li key={a.id} className="flex items-center gap-2.5 text-sm font-medium text-foreground/80">
              <a.icon className="size-5 text-primary" strokeWidth={1.75} />
              {a.label}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
