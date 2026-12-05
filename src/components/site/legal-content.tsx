import { TriangleAlert } from "lucide-react";

export function LegalContent({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-10 flex items-start gap-3 rounded-xl border border-dashed border-wheat/40 bg-wheat/10 p-4 text-sm text-wheat">
        <TriangleAlert className="mt-0.5 size-4 shrink-0" />
        <p>
          Entwurf / Platzhalter: Dieser Text muss vor der Veröffentlichung
          vervollständigt und rechtlich geprüft werden.
        </p>
      </div>
      <div className="text-[15px] leading-relaxed text-muted-foreground [&_a]:text-foreground [&_a]:underline [&_a]:underline-offset-4 [&_h2]:mt-10 [&_h2]:mb-3 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:tracking-tight [&_h2]:text-foreground [&_h3]:mt-6 [&_h3]:mb-2 [&_h3]:font-semibold [&_h3]:text-foreground [&_li]:mt-1 [&_p]:mt-3 [&_strong]:text-foreground [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:pl-5">
        {children}
      </div>
    </div>
  );
}
