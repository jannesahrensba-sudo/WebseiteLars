"use client";

import * as React from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowRight,
  Check,
  CircleAlert,
  CircleCheck,
  LoaderCircle,
  Phone,
  Send,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { customerTypes, inquiryTopicGroups } from "@/content/inquiry";
import { site } from "@/content/site";
import {
  submitQuote,
  type QuoteField,
  type QuoteState,
} from "@/lib/actions/quote";
import { cn } from "@/lib/utils";

const initialState: QuoteState = { status: "idle" };

type QuoteFormProps = {
  defaultTopics?: string[];
  defaultCustomerType?: string;
};

/**
 * Liest Vorauswahl aus der URL, z. B. /anfrage?thema=minibagger-1-8-t
 * Muss in einer <Suspense>-Grenze gerendert werden.
 */
export function QuoteFormFromParams() {
  const params = useSearchParams();
  const topics = params.getAll("thema");
  const customerType = params.get("kundentyp") ?? undefined;
  return (
    <QuoteForm
      key={`${topics.join(",")}|${customerType ?? ""}`}
      defaultTopics={topics}
      defaultCustomerType={customerType}
    />
  );
}

export function QuoteForm(props: QuoteFormProps) {
  // Ein neuer key setzt das Formular nach erfolgreichem Versand zurück.
  const [round, setRound] = React.useState(0);
  return (
    <QuoteFormInner key={round} {...props} onReset={() => setRound((r) => r + 1)} />
  );
}

function QuoteFormInner({
  defaultTopics = [],
  defaultCustomerType,
  onReset,
}: QuoteFormProps & { onReset: () => void }) {
  const [state, formAction, pending] = React.useActionState(submitQuote, initialState);
  const formRef = React.useRef<HTMLFormElement>(null);

  if (state.status === "success") {
    return <SuccessPanel state={state} onReset={onReset} />;
  }

  const err = (field: QuoteField) => state.errors?.[field]?.[0];

  return (
    <form
      ref={formRef}
      action={formAction}
      onSubmit={(event) => {
        // Verhindert das automatische Zurücksetzen des Formulars bei
        // Validierungsfehlern – Eingaben bleiben erhalten.
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        React.startTransition(() => formAction(data));
      }}
      className="flex flex-col gap-10"
    >
      {/* Honeypot gegen Spam-Bots */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <Step number={1} title="Worum geht es?" description="Mehrfachauswahl möglich.">
        <div className="flex flex-col gap-5">
          {inquiryTopicGroups.map((group) => (
            <fieldset key={group.group} className="flex flex-col gap-2.5">
              <legend className="mb-2.5 text-xs font-medium tracking-wider text-muted-foreground uppercase">
                {group.group}
              </legend>
              <div className="grid gap-2 sm:grid-cols-2">
                {group.options.map((option) => (
                  <ChoiceChip
                    key={option.value}
                    type="checkbox"
                    name="themen"
                    value={option.value}
                    label={option.label}
                    defaultChecked={defaultTopics.includes(option.value)}
                  />
                ))}
              </div>
            </fieldset>
          ))}
        </div>
      </Step>

      <Step number={2} title="Wer fragt an?" description="Hilft uns, Ihr Anliegen richtig einzuordnen.">
        <div className="flex flex-wrap gap-2">
          {customerTypes.map((option) => (
            <ChoiceChip
              key={option.value}
              type="radio"
              name="kundentyp"
              value={option.value}
              label={option.label}
              defaultChecked={defaultCustomerType === option.value}
              compact
            />
          ))}
        </div>
      </Step>

      <Step number={3} title="Details zum Einsatz">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Einsatz- / Lieferort" htmlFor="ort" required error={err("ort")}>
            <Input
              id="ort"
              name="ort"
              placeholder="z. B. 29499 Zernien"
              required
              minLength={2}
              autoComplete="address-level2"
              aria-invalid={!!err("ort")}
            />
          </Field>
          <Field label="Wunschzeitraum" htmlFor="zeitraum" error={err("zeitraum")}>
            <Input id="zeitraum" name="zeitraum" placeholder="z. B. ab Mitte Oktober" />
          </Field>
          <Field
            label="Umfang / Menge"
            htmlFor="umfang"
            hint="Fläche, Länge, Stückzahl – soweit bekannt"
            className="sm:col-span-2"
            error={err("umfang")}
          >
            <Input id="umfang" name="umfang" placeholder="z. B. ca. 1.200 m² Grundstück, 30 SRM Hackschnitzel …" />
          </Field>
          <Field
            label="Ihre Nachricht"
            htmlFor="nachricht"
            required
            className="sm:col-span-2"
            error={err("nachricht")}
          >
            <Textarea
              id="nachricht"
              name="nachricht"
              required
              minLength={10}
              rows={5}
              placeholder="Beschreiben Sie kurz, was gemacht werden soll – Zufahrt, Besonderheiten, Fragen …"
              aria-invalid={!!err("nachricht")}
            />
          </Field>
        </div>
      </Step>

      <Step number={4} title="Ihre Kontaktdaten" description="Das Angebot senden wir Ihnen per E-Mail.">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Name" htmlFor="name" required error={err("name")}>
            <Input
              id="name"
              name="name"
              required
              minLength={2}
              autoComplete="name"
              aria-invalid={!!err("name")}
            />
          </Field>
          <Field label="Firma / Betrieb" htmlFor="firma" error={err("firma")}>
            <Input id="firma" name="firma" autoComplete="organization" />
          </Field>
          <Field label="E-Mail" htmlFor="email" required error={err("email")}>
            <Input
              id="email"
              name="email"
              type="email"
              required
              autoComplete="email"
              aria-invalid={!!err("email")}
            />
          </Field>
          <Field label="Telefon" htmlFor="telefon" hint="Für Rückfragen" error={err("telefon")}>
            <Input id="telefon" name="telefon" type="tel" autoComplete="tel" />
          </Field>
        </div>
      </Step>

      <div className="flex flex-col gap-5 border-t pt-8">
        <label className="flex items-start gap-3 text-sm text-muted-foreground">
          <input
            type="checkbox"
            name="datenschutz"
            required
            className="peer sr-only"
            aria-invalid={!!err("datenschutz")}
          />
          <span
            aria-hidden
            className={cn(
              "mt-0.5 grid size-4.5 shrink-0 place-items-center rounded-[5px] border border-input bg-input/20 text-primary-foreground transition-colors peer-checked:border-primary peer-checked:bg-primary peer-focus-visible:ring-[3px] peer-focus-visible:ring-ring/50 [&>svg]:opacity-0 peer-checked:[&>svg]:opacity-100",
              err("datenschutz") && "border-destructive",
            )}
          >
            <Check className="size-3.5" strokeWidth={3} />
          </span>
          <span>
            Ich bin einverstanden, dass meine Angaben zur Bearbeitung der
            Anfrage verarbeitet werden. Details in der{" "}
            <Link href="/datenschutz" className="text-foreground underline underline-offset-4">
              Datenschutzerklärung
            </Link>
            . <span className="text-primary">*</span>
          </span>
        </label>
        {err("datenschutz") ? <FieldError>{err("datenschutz")}</FieldError> : null}

        {state.status === "error" && state.message ? (
          <div
            role="alert"
            className="flex items-start gap-3 rounded-lg border border-destructive/40 bg-destructive/10 p-4 text-sm"
          >
            <CircleAlert className="mt-0.5 size-4 shrink-0 text-destructive" />
            <p>{state.message}</p>
          </div>
        ) : null}

        <div className="flex flex-col-reverse items-start justify-between gap-4 sm:flex-row sm:items-center">
          <p className="text-xs text-muted-foreground">
            <span className="text-primary">*</span> Pflichtfelder · Ihre Anfrage
            ist unverbindlich und kostenlos.
          </p>
          <Button type="submit" size="xl" disabled={pending} className="w-full sm:w-auto">
            {pending ? (
              <>
                <LoaderCircle className="animate-spin" /> Wird gesendet …
              </>
            ) : (
              <>
                Anfrage senden <Send />
              </>
            )}
          </Button>
        </div>
      </div>
    </form>
  );
}

function Step({
  number,
  title,
  description,
  children,
}: {
  number: number;
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="grid gap-5 md:grid-cols-[180px_1fr] md:gap-8">
      <div className="flex items-start gap-3 md:flex-col md:gap-2">
        <span className="grid size-7 shrink-0 place-items-center rounded-full border border-primary/30 bg-primary/10 font-mono text-xs font-semibold text-primary">
          {number}
        </span>
        <div className="flex flex-col gap-1">
          <h3 className="font-semibold tracking-tight">{title}</h3>
          {description ? (
            <p className="text-xs leading-relaxed text-muted-foreground">{description}</p>
          ) : null}
        </div>
      </div>
      <div>{children}</div>
    </section>
  );
}

function ChoiceChip({
  type,
  name,
  value,
  label,
  defaultChecked,
  compact,
}: {
  type: "checkbox" | "radio";
  name: string;
  value: string;
  label: string;
  defaultChecked?: boolean;
  compact?: boolean;
}) {
  return (
    <label
      className={cn(
        "group relative flex cursor-pointer items-center gap-3 rounded-lg border bg-input/10 text-sm transition-colors select-none hover:bg-accent/40",
        "has-[:checked]:border-primary/60 has-[:checked]:bg-primary/10 has-[:focus-visible]:ring-[3px] has-[:focus-visible]:ring-ring/50",
        compact ? "px-3.5 py-2" : "px-3.5 py-3",
      )}
    >
      <input
        type={type}
        name={name}
        value={value}
        defaultChecked={defaultChecked}
        className="sr-only"
      />
      <span
        aria-hidden
        className={cn(
          "grid size-4 shrink-0 place-items-center border border-input text-primary-foreground transition-colors group-has-[:checked]:border-primary group-has-[:checked]:bg-primary",
          type === "radio" ? "rounded-full" : "rounded-[4px]",
        )}
      >
        <Check className="size-3 opacity-0 group-has-[:checked]:opacity-100" strokeWidth={3} />
      </span>
      <span className="leading-snug">{label}</span>
    </label>
  );
}

function Field({
  label,
  htmlFor,
  required,
  hint,
  error,
  className,
  children,
}: {
  label: string;
  htmlFor: string;
  required?: boolean;
  hint?: string;
  error?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <div className="flex items-baseline justify-between gap-2">
        <Label htmlFor={htmlFor}>
          {label}
          {required ? <span className="text-primary">*</span> : null}
        </Label>
        {hint ? <span className="text-xs text-muted-foreground">{hint}</span> : null}
      </div>
      {children}
      {error ? <FieldError>{error}</FieldError> : null}
    </div>
  );
}

function FieldError({ children }: { children: React.ReactNode }) {
  return <p className="text-xs font-medium text-destructive">{children}</p>;
}

function SuccessPanel({ state, onReset }: { state: QuoteState; onReset: () => void }) {
  return (
    <div
      role="status"
      className="flex flex-col items-start gap-6 rounded-xl border border-primary/30 bg-primary/5 p-8"
    >
      <span className="grid size-12 place-items-center rounded-full bg-primary text-primary-foreground">
        <CircleCheck className="size-6" />
      </span>
      <div className="flex flex-col gap-2">
        <h3 className="text-2xl font-semibold tracking-tight">
          Vielen Dank für Ihre Anfrage!
        </h3>
        <p className="max-w-prose text-muted-foreground">
          Wir haben Ihre Angaben erhalten, melden uns zeitnah und senden Ihnen
          das Angebot per E-Mail.
        </p>
        {state.demo ? (
          <p className="mt-2 max-w-prose rounded-lg border border-dashed border-wheat/40 bg-wheat/10 p-3 text-sm text-wheat">
            {state.message}
          </p>
        ) : null}
      </div>
      <div className="flex flex-wrap gap-3">
        <Button variant="outline" onClick={onReset} data-action="reset">
          Weitere Anfrage stellen
        </Button>
        <Button asChild variant="ghost">
          <a href={site.contact.phoneHref}>
            <Phone /> {site.contact.phone}
          </a>
        </Button>
        <Button asChild variant="link">
          <Link href="/angebote">
            Aktuelle Angebote ansehen <ArrowRight />
          </Link>
        </Button>
      </div>
    </div>
  );
}
