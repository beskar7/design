import * as React from "react";
import { cn } from "../../lib/cn.ts";
import { logos } from "./logos.generated.ts";

export type LogoLockup = "mark" | "horizontal" | "stacked";
/** auto follows the theme: color-light on a light ground, color-dark on a dark one. */
export type LogoColor = "auto" | "color-dark" | "color-light" | "white" | "black";

/**
 * The wordmark's case. Both are drawn until the maintainers pick one:
 * "lower" is beskar7, "capital" is Beskar7. The mark alone has no wordmark.
 */
export type LogoWordmark = "lower" | "capital";

export interface LogoProps extends Omit<React.SVGAttributes<SVGSVGElement>, "children" | "color"> {
  lockup?: LogoLockup;
  color?: LogoColor;
  wordmark?: LogoWordmark;
  /** The accessible name. Pass "" when the logo sits beside the word Beskar7 already. */
  title?: string;
}

function Art({
  lockup = "horizontal",
  color,
  wordmark = "lower",
  title,
  className,
  ...props
}: LogoProps & { color: Exclude<LogoColor, "auto"> }) {
  const art =
    logos[`${lockup === "mark" || wordmark === "lower" ? lockup : `${lockup}-capital`}/${color}` as keyof typeof logos];
  const decorative = title === "";
  return (
    <svg
      viewBox={art.viewBox}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : (title ?? "Beskar7")}
      aria-hidden={decorative ? true : undefined}
      className={cn("h-8 w-auto", className)}
      dangerouslySetInnerHTML={{ __html: art.body }}
      {...props}
    />
  );
}

/**
 * The Beskar7 logo, inlined from the generated SVGs. The mark is never
 * redrawn or recoloured; pick a lockup and a colourway. "auto" renders both
 * colour versions and lets the theme show one.
 */
export function Logo({ lockup = "horizontal", color = "auto", className, ...props }: LogoProps) {
  if (color !== "auto") return <Art lockup={lockup} color={color} className={className} {...props} />;
  return (
    <>
      <Art lockup={lockup} color="color-light" className={cn("b7-logo-light", className)} {...props} />
      <Art lockup={lockup} color="color-dark" className={cn("b7-logo-dark", className)} {...props} title="" />
    </>
  );
}
