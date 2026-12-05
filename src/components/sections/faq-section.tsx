import Link from "next/link";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Section, SectionHeading } from "@/components/site/section-heading";
import { faqs } from "@/content/faq";
import { site } from "@/content/site";

export function FaqSection() {
  return (
    <Section id="faq" className="border-y bg-card/30">
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <SectionHeading
          eyebrow="Häufige Fragen"
          title="Gut zu wissen."
          description={
            <>
              Ihre Frage ist nicht dabei? Rufen Sie an unter{" "}
              <a href={site.contact.phoneHref} className="text-foreground underline underline-offset-4">
                {site.contact.phone}
              </a>{" "}
              oder nutzen Sie das{" "}
              <Link href="/anfrage" className="text-foreground underline underline-offset-4">
                Anfrageformular
              </Link>
              .
            </>
          }
        />
        <Accordion type="single" collapsible defaultValue="item-0" className="rounded-xl border bg-card px-6">
          {faqs.map((faq, i) => (
            <AccordionItem key={faq.q} value={`item-${i}`}>
              <AccordionTrigger>{faq.q}</AccordionTrigger>
              <AccordionContent className="text-[15px] leading-relaxed">{faq.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </Section>
  );
}
