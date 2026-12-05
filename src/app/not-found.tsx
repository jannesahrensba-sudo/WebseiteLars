import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { Button } from "@/components/ui/button";
import { TopoLines } from "@/components/site/topo-lines";

export default function NotFound() {
  return (
    <section className="relative isolate overflow-hidden">
      <TopoLines className="absolute inset-0 -z-10 size-full opacity-60" />
      <div className="container-page flex min-h-[60vh] flex-col items-center justify-center gap-6 py-24 text-center">
        <p className="font-mono text-sm text-primary">404</p>
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
          Hier wächst leider nichts.
        </h1>
        <p className="max-w-md text-muted-foreground">
          Die Seite wurde nicht gefunden. Vielleicht hilft ein Blick auf unsere
          Leistungen weiter.
        </p>
        <div className="flex gap-3">
          <Button asChild>
            <Link href="/">
              <ArrowLeft /> Zur Startseite
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/leistungen">Leistungen</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
