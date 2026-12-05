import { Section, SectionHeading } from "@/components/site/section-heading";
import { processSteps } from "@/content/site";

export function ProcessSection() {
  return (
    <Section id="ablauf">
      <SectionHeading
        eyebrow="Ablauf"
        title="In vier Schritten zum Angebot."
        description="Unkompliziert und transparent – das Angebot erhalten Sie immer schriftlich per E-Mail."
        align="center"
      />
      <ol className="relative mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <div
          aria-hidden
          className="absolute top-[38px] right-[12%] left-[12%] hidden h-px bg-[linear-gradient(90deg,transparent,var(--primary),transparent)] opacity-40 lg:block"
        />
        {processSteps.map((step, i) => (
          <li key={step.title} className="relative flex flex-col gap-4 rounded-xl border bg-card p-6">
            <span className="relative grid size-12 place-items-center rounded-full border border-primary/30 bg-background font-mono text-sm font-semibold text-primary shadow-[0_0_0_6px_var(--card)]">
              0{i + 1}
            </span>
            <h3 className="text-lg font-semibold tracking-tight">{step.title}</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">{step.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
