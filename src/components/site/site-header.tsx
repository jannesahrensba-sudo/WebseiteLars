import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { Logo } from "./logo";
import { MobileNav } from "./mobile-nav";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/75 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Logo />

        <NavigationMenu className="hidden lg:flex" aria-label="Hauptnavigation">
          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuTrigger>Leistungen</NavigationMenuTrigger>
              <NavigationMenuContent>
                <div className="grid w-[680px] grid-cols-[1fr_220px] gap-2 p-1">
                  <ul className="grid grid-cols-2 gap-1">
                    {services.map((s) => (
                      <li key={s.slug}>
                        <NavigationMenuLink asChild>
                          <Link
                            href={`/leistungen/${s.slug}`}
                            className="flex-row items-start gap-3"
                          >
                            <s.icon className="mt-0.5 text-primary" />
                            <span className="flex flex-col gap-1">
                              <span className="font-medium leading-none">
                                {s.title}
                              </span>
                              <span className="line-clamp-2 text-xs leading-snug text-muted-foreground">
                                {s.kicker}
                              </span>
                            </span>
                          </Link>
                        </NavigationMenuLink>
                      </li>
                    ))}
                  </ul>
                  <NavigationMenuLink asChild>
                    <Link
                      href="/anfrage"
                      className="relative justify-end gap-2 overflow-hidden rounded-lg border bg-[linear-gradient(160deg,color-mix(in_oklch,var(--primary)_18%,transparent),transparent_70%)] p-4"
                    >
                      <span className="text-sm font-semibold">
                        Angebot anfragen
                      </span>
                      <span className="text-xs leading-snug text-muted-foreground">
                        Leistung wählen, Einsatzort angeben – Angebot kommt per
                        E-Mail.
                      </span>
                      <span className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-primary">
                        Zum Formular <ArrowRight className="size-3" />
                      </span>
                    </Link>
                  </NavigationMenuLink>
                </div>
              </NavigationMenuContent>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
                <Link href="/angebote">Aktuelle Angebote</Link>
              </NavigationMenuLink>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
                <Link href="/#saison">Saisonkalender</Link>
              </NavigationMenuLink>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
                <Link href="/#ueber-uns">Über uns</Link>
              </NavigationMenuLink>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>

        <div className="flex items-center gap-2">
          <Button
            asChild
            variant="ghost"
            className="hidden text-muted-foreground hover:text-foreground xl:inline-flex"
          >
            <a href={site.contact.phoneHref}>
              <Phone />
              {site.contact.phone}
            </a>
          </Button>
          <Button asChild className="hidden sm:inline-flex">
            <Link href="/anfrage">
              Angebot anfragen
              <ArrowRight />
            </Link>
          </Button>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
