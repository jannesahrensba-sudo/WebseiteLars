import { Clock, Mail, MapPin, Navigation, Phone } from "lucide-react";

import { Button } from "@/components/ui/button";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

export function ContactCard({ className }: { className?: string }) {
  const items = [
    {
      icon: Phone,
      label: "Telefon",
      value: site.contact.phone,
      href: site.contact.phoneHref,
    },
    {
      icon: Mail,
      label: "E-Mail",
      value: site.contact.email,
      href: `mailto:${site.contact.email}`,
    },
    {
      icon: MapPin,
      label: "Betriebssitz",
      value: `${site.contact.street}, ${site.contact.zip} ${site.contact.city}`,
    },
    { icon: Clock, label: "Erreichbarkeit", value: site.availability },
  ];

  return (
    <div className={cn("flex flex-col gap-5 rounded-xl border bg-card p-6", className)}>
      <div>
        <h3 className="text-lg font-semibold tracking-tight">Direkter Draht</h3>
        <p className="mt-1 text-sm text-muted-foreground">
          Lieber persönlich? Rufen Sie einfach an – Sie sprechen direkt mit{" "}
          {site.owner}.
        </p>
      </div>
      <ul className="flex flex-col gap-4">
        {items.map(({ icon: Icon, label, value, href }) => (
          <li key={label} className="flex gap-3">
            <span className="grid size-9 shrink-0 place-items-center rounded-lg border bg-muted/50 text-primary">
              <Icon className="size-4" />
            </span>
            <span className="flex min-w-0 flex-col">
              <span className="text-xs text-muted-foreground">{label}</span>
              {href ? (
                <a href={href} className="truncate text-sm font-medium hover:text-primary">
                  {value}
                </a>
              ) : (
                <span className="text-sm font-medium">{value}</span>
              )}
            </span>
          </li>
        ))}
      </ul>
      <Button asChild variant="outline">
        <a href={site.contact.mapsUrl} target="_blank" rel="noopener noreferrer">
          <Navigation /> Route planen
        </a>
      </Button>
    </div>
  );
}
