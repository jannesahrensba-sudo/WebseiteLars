import Link from "next/link";

import { cn } from "@/lib/utils";
import { site } from "@/content/site";

/**
 * Platzhalter-Logo.
 * Sobald das echte Logo vorliegt: Datei nach /public/logo.svg legen und
 * das <LogoMark /> unten durch
 *   <Image src="/logo.svg" alt={site.name} width={36} height={36} />
 * ersetzen (import Image from "next/image").
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "relative grid size-9 place-items-center overflow-hidden rounded-lg bg-primary text-primary-foreground shadow-[inset_0_-2px_0_rgb(0_0_0/0.15)]",
        className,
      )}
    >
      <svg viewBox="0 0 32 32" className="size-6" fill="none">
        {/* Stilisierte Feldfurchen + Sonne */}
        <circle cx="22" cy="10" r="3.2" fill="currentColor" />
        <path
          d="M4 26 L13 9 M9.5 26 L16 13.5 M15 26 L19 18.5 M20.5 26 L22.5 22"
          stroke="currentColor"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn("group flex items-center gap-2.5 rounded-md outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50", className)}
      aria-label={`${site.name} – Startseite`}
    >
      <LogoMark />
      <span className="flex flex-col leading-none">
        <span className="text-[15px] font-semibold tracking-tight">
          {site.shortName}
        </span>
        <span className="mt-1 text-[10.5px] font-medium tracking-[0.18em] text-muted-foreground uppercase">
          {site.legalForm}
        </span>
      </span>
    </Link>
  );
}
