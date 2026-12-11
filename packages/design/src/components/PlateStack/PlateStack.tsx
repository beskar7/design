import * as React from "react";
import { cn } from "../../lib/cn.ts";
import { toneFill } from "../../lib/tone.ts";
import { GAP, HALF_H, HALF_W, SLOPE, THICK, chevron, rhombus, seeded } from "./geometry.ts";

/**
 * The plate colours, top to bottom. "theme" follows the logo's colourways
 * (void and steel on a light ground, the pale plates on a dark one); "steel"
 * is the dark colourway for a ground that is always dark; "forge" puts the
 * accent on the top plate.
 */
export type PlatePalette = "theme" | "steel" | "forge";

const palettes: Record<PlatePalette, readonly [string, string, string]> = {
  theme: ["fill-ink", "fill-muted", "fill-plate-3"],
  steel: ["fill-plate-1", "fill-plate-2", "fill-plate-3"],
  forge: ["fill-forge", "fill-plate-2", "fill-plate-3"],
};

/** The colour slot of plate `i` of `count`, top first: top, middle plates, bottom. */
function slot(i: number, count: number): 0 | 1 | 2 {
  if (i === 0) return 0;
  if (i === count - 1 && count >= 3) return 2;
  return 1;
}

// --plate-delay staggers .plate-drop and .plate-cycle. It is a multiple of a
// duration token, so the Motion toolbar and reduced motion retime it too.
function delay(step: number): React.CSSProperties {
  return { "--plate-delay": `calc(var(--duration-slow) * ${step})` } as React.CSSProperties;
}

export interface PlateStackProps extends Omit<React.SVGAttributes<SVGSVGElement>, "children"> {
  /** Plates in the stack; the mark has three. */
  count?: number;
  palette?: PlatePalette;
  /**
   * "drop" lands the plates once, bottom first; "cycle" loops as a loader and
   * makes the stack a status with `label` as its name. Under reduced motion
   * the stack is shown at rest.
   */
  motion?: "none" | "drop" | "cycle";
  /** Width in px; the height follows the plates. */
  size?: number;
  /** The loader's accessible name ("Provisioning bmh-r12-04"); "Loading" by default. */
  label?: string;
  /** Hide a cycling stack from assistive technology, when its container is already aria-busy. */
  decorative?: boolean;
}

/**
 * The brand's stack of plates, drawn from the mark's geometry: a rhombus on
 * top and the lower faces of the plates beneath. Static, dropping in once,
 * or looping as a loader.
 */
export const PlateStack = React.forwardRef<SVGSVGElement, PlateStackProps>(
  (
    { count = 3, palette = "theme", motion = "none", size = 48, label, decorative = false, className, ...props },
    ref,
  ) => {
    const n = Math.max(1, Math.floor(count));
    const step = GAP + THICK;
    const height = 2 * HALF_H + (n - 1) * step;
    const fills = palettes[palette];
    const status = motion === "cycle" && !decorative;
    const plates: React.ReactNode[] = [];
    // Painted bottom first, so a plate dropping in passes in front of the one it lands on.
    for (let i = n - 1; i >= 0; i--) {
      const fromBottom = n - 1 - i;
      const pts =
        i === 0 ? rhombus(HALF_W, HALF_H, HALF_W) : chevron(HALF_W, HALF_H, HALF_W, GAP + (i - 1) * step, THICK);
      plates.push(
        <polygon
          key={i}
          points={pts}
          data-plate={i}
          className={cn(fills[slot(i, n)], motion === "drop" && "plate-drop", motion === "cycle" && "plate-cycle")}
          style={motion === "none" ? undefined : delay(fromBottom * (motion === "cycle" ? 0.6 : 0.5))}
        />,
      );
    }
    return (
      <svg
        ref={ref}
        viewBox={`0 0 ${HALF_W * 2} ${height.toFixed(2)}`}
        width={size}
        height={Math.round((size * height) / (HALF_W * 2))}
        role={status ? "status" : undefined}
        aria-label={status ? (label ?? "Loading") : undefined}
        aria-hidden={status ? undefined : true}
        focusable="false"
        className={cn("shrink-0 overflow-visible", className)}
        {...props}
      >
        {plates}
      </svg>
    );
  },
);
PlateStack.displayName = "PlateStack";

export type PlateFade = "left" | "right" | "top" | "bottom" | "none";

export interface PlateFieldProps extends Omit<React.SVGAttributes<SVGSVGElement>, "children"> {
  /** The edge the plates gather at; they thin out toward the opposite one. */
  fade?: PlateFade;
  /** Same seed, same field, on the server and in the browser. */
  seed?: number;
  /** Plate width in viewBox units: 48 reads as texture, 96 as shapes. */
  size?: number;
  /** The viewBox; the SVG fills its box and crops (slice). */
  width?: number;
  height?: number;
  /** 0 to 1: how full the dense edge is. */
  density?: number;
  /** 0 to 1: the share of plates tinted in the accent. */
  tint?: number;
}

const fieldShades = ["fill-raised", "fill-line", "fill-line-strong"] as const;

function weight(fade: PlateFade, u: number, v: number): number {
  switch (fade) {
    case "right":
      return u;
    case "left":
      return 1 - u;
    case "top":
      return 1 - v;
    case "bottom":
      return v;
    default:
      return 1;
  }
}

/**
 * A lattice of plates for the background of a hero or a section: the
 * isometric grid of the mark, dense at one edge and thinning toward the copy,
 * with a few plates in the accent. Decorative; it never carries meaning.
 */
export const PlateField = React.forwardRef<SVGSVGElement, PlateFieldProps>(
  (
    {
      fade = "right",
      seed = 7,
      size = 72,
      width = 1200,
      height = 640,
      density = 0.85,
      tint = 0.06,
      preserveAspectRatio = "xMidYMid slice",
      className,
      ...props
    },
    ref,
  ) => {
    const plates = React.useMemo(() => {
      const rand = seeded(seed);
      const w = size;
      const h = size / SLOPE;
      // Each plate is inset in its cell so the lattice reads as separate plates; its side faces fill part of the gap.
      const halfW = (w / 2) * 0.84;
      const side = (h / 2) * 0.1;
      const out: { key: string; top: string; side: string; tinted: boolean; shade: number }[] = [];
      const rows = Math.ceil(height / (h / 2)) + 2;
      const cols = Math.ceil(width / w) + 2;
      for (let j = -1; j < rows; j++) {
        for (let i = -1; i < cols; i++) {
          const cx = i * w + (j % 2 !== 0 ? w / 2 : 0);
          const cy = (j * h) / 2;
          const u = Math.min(1, Math.max(0, cx / width));
          const v = Math.min(1, Math.max(0, cy / height));
          const wt = weight(fade, u, v);
          // Three draws per cell whatever happens, so one plate's outcome never shifts the next one's.
          const keep = rand();
          const shade = rand();
          const hue = rand();
          if (keep >= density * Math.pow(wt, 1.4)) continue;
          out.push({
            key: `${i}:${j}`,
            top: rhombus(cx, cy, halfW),
            side: chevron(cx, cy, halfW, 0, side),
            tinted: hue < tint,
            shade: shade < 0.55 ? 0 : shade < 0.85 ? 1 : 2,
          });
        }
      }
      return out;
    }, [fade, seed, size, width, height, density, tint]);

    return (
      <svg
        ref={ref}
        viewBox={`0 0 ${width} ${height}`}
        preserveAspectRatio={preserveAspectRatio}
        aria-hidden="true"
        focusable="false"
        className={cn("block h-full w-full", className)}
        {...props}
      >
        {plates.map((p) => (
          <g key={p.key} data-tinted={p.tinted || undefined}>
            <polygon points={p.side} className={p.tinted ? "fill-forge-deep" : "fill-line-strong"} />
            <polygon points={p.top} className={p.tinted ? "fill-forge" : fieldShades[p.shade]} />
          </g>
        ))}
      </svg>
    );
  },
);
PlateField.displayName = "PlateField";

export interface PlateBarProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Plates in the bar: one per step, or one per host of a MachineDeployment. */
  total: number;
  /** Plates completed. */
  done: number;
  /** The plate after the done ones failed: it turns red and stops. */
  failed?: boolean;
  /** Pulse the plate under way. On by default while the bar is not complete or failed. */
  active?: boolean;
  /** Plate width in px. The bar shrinks to fit a narrower column. */
  size?: number;
  /** Required: what is progressing ("Provisioning k3s-md-7xq2c"). */
  "aria-label": string;
  /** Read instead of "2 of 4" ("Deploying, step 3 of 4"). */
  valueText?: string;
}

/**
 * A progress bar of plates: done plates in the ready green, the one under
 * way in the accent and pulsing, a failed one in red, the rest on the raised
 * tone. For provisioning progress and rollouts with a handful of steps; use
 * Gauge for a capacity reading.
 */
export const PlateBar = React.forwardRef<HTMLDivElement, PlateBarProps>(
  ({ total, done, failed = false, active, size = 20, valueText, className, ...props }, ref) => {
    const n = Math.max(1, Math.floor(total));
    const d = Math.min(n, Math.max(0, Math.floor(done)));
    const busy = active ?? (!failed && d < n);
    const gap = HALF_W * 0.16;
    const vbW = n * HALF_W * 2 + (n - 1) * gap;
    const vbH = HALF_H * 2;
    return (
      <div
        ref={ref}
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={n}
        aria-valuenow={d}
        aria-valuetext={valueText ?? `${d} of ${n}${failed ? ", failed" : ""}`}
        data-state={failed ? "failed" : d === n ? "complete" : "running"}
        className={cn("w-full", className)}
        style={{ maxWidth: n * size + (n - 1) * (size * 0.08) }}
        {...props}
      >
        <svg
          viewBox={`0 0 ${vbW.toFixed(2)} ${vbH.toFixed(2)}`}
          aria-hidden="true"
          focusable="false"
          className="block h-auto w-full"
        >
          {Array.from({ length: n }, (_, i) => {
            const state = i < d ? "done" : i === d && failed ? "failed" : i === d && busy ? "current" : "pending";
            return (
              <polygon
                key={i}
                data-state={state}
                points={rhombus(HALF_W + i * (HALF_W * 2 + gap), HALF_H, HALF_W)}
                className={cn(
                  state === "done" && toneFill.ready,
                  state === "failed" && toneFill.error,
                  state === "current" && "fill-accent animate-pulse-plate",
                  state === "pending" && "fill-raised",
                )}
              />
            );
          })}
        </svg>
      </div>
    );
  },
);
PlateBar.displayName = "PlateBar";
