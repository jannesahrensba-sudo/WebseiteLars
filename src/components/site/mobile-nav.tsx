"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, Menu, Phone } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { mainNav, site } from "@/content/site";
import { services } from "@/content/services";

export function MobileNav() {
  const [open, setOpen] = React.useState(false);
  const close = () => setOpen(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="outline" size="icon" className="lg:hidden" aria-label="Menü öffnen">
          <Menu />
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="w-[88vw] gap-0 overflow-y-auto sm:max-w-sm">
        <SheetHeader className="border-b">
          <SheetTitle>{site.name}</SheetTitle>
          <SheetDescription>{site.serviceArea}</SheetDescription>
        </SheetHeader>

        <nav className="flex flex-col gap-1 p-4" aria-label="Mobile Navigation">
          {mainNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={close}
              className="rounded-md px-3 py-2.5 text-base font-medium hover:bg-accent/60"
            >
              {item.title}
            </Link>
          ))}
        </nav>

        <Separator />

        <div className="flex flex-col gap-1 p-4">
          <p className="px-3 pb-1 text-xs font-medium tracking-wider text-muted-foreground uppercase">
            Leistungen
          </p>
          {services.map((s) => (
            <Link
              key={s.slug}
              href={`/leistungen/${s.slug}`}
              onClick={close}
              className="flex items-center gap-3 rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-accent/60 hover:text-foreground"
            >
              <s.icon className="size-4 text-primary" />
              {s.title}
            </Link>
          ))}
        </div>

        <SheetFooter className="border-t">
          <Button asChild size="lg">
            <Link href="/anfrage" onClick={close}>
              Angebot anfragen <ArrowRight />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <a href={site.contact.phoneHref}>
              <Phone /> {site.contact.phone}
            </a>
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
