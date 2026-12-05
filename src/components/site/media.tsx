import Image from "next/image";
import type { LucideIcon } from "lucide-react";
import { ImageIcon } from "lucide-react";

import { cn } from "@/lib/utils";
import { TopoLines } from "./topo-lines";

type MediaProps = {
  /** Bildpfad, z. B. "/images/leistungen/mais.jpg". Leer = Platzhalter. */
  src?: string;
  alt?: string;
  /** Beschriftung des Platzhalters, z. B. „Maisernte“. */
  label: string;
  icon?: LucideIcon;
  className?: string;
  sizes?: string;
  priority?: boolean;
  /** Position des „Foto folgt“-Hinweises. */
  labelPosition?: "bottom-left" | "top-left";
};

/**
 * Zeigt ein Bild – oder, solange noch keins hinterlegt ist, einen
 * gestalteten Platzhalter mit Hinweis „Foto folgt“.
 */
export function Media({
  src,
  alt,
  label,
  icon: Icon,
  className,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  priority,
  labelPosition = "bottom-left",
}: MediaProps) {
  return (
    <div
      className={cn(
        "relative isolate overflow-hidden rounded-xl border bg-card",
        className,
      )}
    >
      {src ? (
        <Image
          src={src}
          alt={alt ?? label}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover"
        />
      ) : (
        <>
          <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_20%_0%,color-mix(in_oklch,var(--primary)_16%,transparent),transparent_60%),linear-gradient(160deg,var(--secondary),var(--background))]" />
          <TopoLines className="absolute inset-0 size-full" strokeOpacity={0.28} />
          <div className="absolute inset-0 bg-rows opacity-60" />
          {Icon ? (
            <div className="absolute inset-0 grid place-items-center">
              <span className="grid size-16 place-items-center rounded-2xl border border-primary/20 bg-primary/10 text-primary backdrop-blur-sm">
                <Icon className="size-8" strokeWidth={1.6} />
              </span>
            </div>
          ) : null}
          <div
            className={cn(
              "absolute left-3 flex max-w-[calc(100%-1.5rem)] items-center gap-1.5 rounded-md border bg-background/70 px-2 py-1 text-[11px] text-muted-foreground backdrop-blur",
              labelPosition === "top-left" ? "top-3" : "bottom-3",
            )}
          >
            <ImageIcon className="size-3.5 shrink-0" />
            <span className="truncate">Foto folgt · {label}</span>
          </div>
        </>
      )}
    </div>
  );
}
