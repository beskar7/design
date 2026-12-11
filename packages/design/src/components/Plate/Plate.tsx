import * as React from "react";
import { cn } from "../../lib/cn.ts";
import { toneFill, type Tone } from "../../lib/tone.ts";

export interface PlateProps extends Omit<React.SVGAttributes<SVGSVGElement>, "children"> {
  /** The state colour. */
  tone?: Tone;
  /** Width in px; the height follows the mark's isometric slope. */
  size?: number;
  /** Fade in and out, for work under way. Stops under reduced motion. */
  pulse?: boolean;
}

/**
 * The plate: a small isometric rhombus, the top face of a plate of the mark.
 * It is the system's status glyph; it never stands alone, always beside the
 * words it colours. Decorative to assistive technology.
 */
export function Plate({ tone = "unknown", size = 12, pulse = false, className, ...props }: PlateProps) {
  const h = Math.round((size / 1.63) * 10) / 10;
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      width={size}
      height={h}
      viewBox="0 0 16 9.8"
      className={cn("shrink-0", toneFill[tone], pulse && "animate-pulse-plate", className)}
      {...props}
    >
      <polygon points="8,0 16,4.9 8,9.8 0,4.9" />
    </svg>
  );
}
