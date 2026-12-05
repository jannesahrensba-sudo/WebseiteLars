import { Suspense } from "react";
import { CheckCircle2 } from "lucide-react";

import { processSteps } from "@/content/site";
import { cn } from "@/lib/utils";
import { ContactCard } from "./contact-card";
import { QuoteForm, QuoteFormFromParams } from "./quote-form";

/**
 * Anfrageformular + Seitenleiste (Kontakt, Ablauf).
 * Vorauswahl über die URL, z. B. /anfrage?thema=baumpflanzung
 */
export function QuotePanel({ className }: { className?: string }) {
  return (
    <div className={cn("grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_340px]", className)}>
      <div
        id="formular"
        className="scroll-mt-24 rounded-2xl border bg-card p-6 shadow-sm sm:p-8 lg:self-start lg:p-10"
      >
        <Suspense fallback={<QuoteForm />}>
          <QuoteFormFromParams />
        </Suspense>
      </div>

      <aside className="flex flex-col gap-6 lg:sticky lg:top-24 lg:self-start">
        <ContactCard />
        <div className="rounded-xl border bg-card p-6">
          <h3 className="font-semibold tracking-tight">So geht es weiter</h3>
          <ol className="mt-4 flex flex-col gap-4">
            {processSteps.map((step, i) => (
              <li key={step.title} className="flex gap-3">
                <CheckCircle2
                  className={cn(
                    "mt-0.5 size-4 shrink-0",
                    i === 0 ? "text-primary" : "text-muted-foreground",
                  )}
                />
                <span className="flex flex-col gap-0.5">
                  <span className="text-sm font-medium">{step.title}</span>
                  <span className="text-xs leading-relaxed text-muted-foreground">
                    {step.text}
                  </span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </aside>
    </div>
  );
}
