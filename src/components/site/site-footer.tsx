import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";

import { Separator } from "@/components/ui/separator";
import { services } from "@/content/services";
import { legalNav, site } from "@/content/site";
import { Logo } from "./logo";

export function SiteFooter() {
  return (
    <footer className="border-t bg-[color-mix(in_oklch,var(--background)_80%,black)]">
      <div className="container-page grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div className="flex flex-col gap-4">
          <Logo />
          <p className="max-w-xs text-sm text-muted-foreground">
            Landwirtschaftliches Lohnunternehmen aus Zernien – für
            Landwirtschaft, Forst, Kommunen und Bauherren im Wendland.
          </p>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold">Leistungen</h3>
          <ul className="flex flex-col gap-2.5 text-sm text-muted-foreground">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/leistungen/${s.slug}`} className="hover:text-foreground">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold">Unternehmen</h3>
          <ul className="flex flex-col gap-2.5 text-sm text-muted-foreground">
            <li><Link href="/angebote" className="hover:text-foreground">Aktuelle Angebote</Link></li>
            <li><Link href="/#saison" className="hover:text-foreground">Saisonkalender</Link></li>
            <li><Link href="/#ueber-uns" className="hover:text-foreground">Über uns</Link></li>
            <li><Link href="/#faq" className="hover:text-foreground">Häufige Fragen</Link></li>
            <li><Link href="/anfrage" className="hover:text-foreground">Angebot anfragen</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold">Kontakt</h3>
          <ul className="flex flex-col gap-3 text-sm text-muted-foreground">
            <li className="flex gap-2.5">
              <MapPin className="mt-0.5 size-4 shrink-0 text-primary" />
              <span>
                {site.contact.street}
                <br />
                {site.contact.zip} {site.contact.city}
              </span>
            </li>
            <li>
              <a href={site.contact.phoneHref} className="flex gap-2.5 hover:text-foreground">
                <Phone className="mt-0.5 size-4 shrink-0 text-primary" />
                {site.contact.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.contact.email}`} className="flex gap-2.5 hover:text-foreground">
                <Mail className="mt-0.5 size-4 shrink-0 text-primary" />
                {site.contact.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <Separator />

      <div className="container-page flex flex-col items-start justify-between gap-3 py-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
        <p>
          © {site.copyrightYear} {site.name}. Alle Rechte vorbehalten.
        </p>
        <nav className="flex gap-5" aria-label="Rechtliches">
          {legalNav.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-foreground">
              {item.title}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
