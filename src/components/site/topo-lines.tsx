import { cn } from "@/lib/utils";

/**
 * Dekoratives Höhenlinien-Muster (deterministisch, ohne Bilddatei).
 * Wird im Hero und in Bildplatzhaltern verwendet.
 */

function contour(cx: number, cy: number, r: number, seed: number, points = 72) {
  let d = "";
  for (let k = 0; k <= points; k++) {
    const a = (k / points) * Math.PI * 2;
    const rr =
      r *
      (1 +
        0.13 * Math.sin(3 * a + seed) +
        0.07 * Math.sin(5 * a + seed * 1.7) +
        0.035 * Math.sin(8 * a + seed * 0.6));
    const x = cx + rr * Math.cos(a);
    const y = cy + rr * Math.sin(a) * 0.78;
    d += `${k === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`;
  }
  return `${d}Z`;
}

const hills = [
  { cx: 170, cy: 150, rings: 11, step: 22, seed: 1.2 },
  { cx: 470, cy: 420, rings: 13, step: 24, seed: 2.6 },
];

export function TopoLines({
  className,
  strokeOpacity = 0.22,
}: {
  className?: string;
  strokeOpacity?: number;
}) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 600 600"
      preserveAspectRatio="xMidYMid slice"
      className={cn("pointer-events-none", className)}
    >
      <g fill="none" strokeWidth="1" className="stroke-primary">
        {hills.flatMap((h, hi) =>
          Array.from({ length: h.rings }, (_, i) => (
            <path
              key={`${hi}-${i}`}
              d={contour(h.cx, h.cy, 14 + i * h.step, h.seed + i * 0.18)}
              strokeOpacity={strokeOpacity * (1 - i / (h.rings + 3))}
            />
          )),
        )}
      </g>
    </svg>
  );
}
