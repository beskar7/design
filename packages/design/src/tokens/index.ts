// The Beskar7 design tokens as data, for charts, canvases and config files.
//
// tokens.json at the package root is the single source of truth: scripts/build.cjs
// writes tokens.css, tailwind.css and resolved.json from it, and this module is a
// typed view of resolved.json, so a value here is always the value the stylesheets carry.
import data from "./resolved.json" with { type: "json" };

export const tokens = data;
export default tokens;

/** The colours of the mark and the forge accent. They do not change with the theme. */
export const brand = data.color.brand;
export type BrandColor = keyof typeof brand;

/** The three plates of the mark, top to bottom, and the ground behind it. */
export const plates = {
  top: brand["plate-1"],
  middle: brand["plate-2"],
  bottom: brand["plate-3"],
  void: brand.void,
} as const;

/** Forge amber: the one accent, with its lighter and deeper companions. */
export const forge = {
  light: brand["forge-light"],
  base: brand.forge,
  deep: brand["forge-deep"],
} as const;

/** The steel ramp, drawn through the plates; the themes take their neutrals from it. */
export const steel = data.color.steel;

/** Host-state fills and the inks that sit on them. The same in both themes. */
export const status = data.color.status;

/** The semantic colours: one value per theme (bg, surface, ink, line, accent, ...). */
export const themes = data.themes;
export const themeLight = data.themes.light;
export const themeDark = data.themes.dark;
export type ThemeToken = keyof typeof data.themes.light;
export const themeTokens = Object.keys(data.themes.light) as ThemeToken[];
export type ThemeName = keyof typeof data.themes;

export const font = data.font;
export const fonts = { sans: data.font.family.sans, mono: data.font.family.mono } as const;
export type TypeStep = keyof typeof data.font.size;

/** The spacing scale in px: 4, 8, 12, 16, 24, 32, 48, 64, 96. Tailwind's step is 4px, so p-4 is 16px. */
export const space = data.space;
export const radius = data.radius;
export const layout = data.layout;
export const motion = data.motion;
export const rules = data.rules;

/** Responsive breakpoints in px (min-width): Tailwind's, which the components use through sm:, md:, lg:. */
export const breakpoints = { sm: 640, md: 768, lg: 1024, xl: 1280, "2xl": 1536 } as const;

/**
 * The status tones every status, badge, alert and plate understands. They are
 * Beskar7's own, named for what a host is doing rather than for a mood.
 */
export const tones = ["ready", "progress", "claimed", "idle", "warning", "error", "unknown"] as const;
export type Tone = (typeof tones)[number];

/**
 * What each tone paints with: the plate's fill, the ink on that fill, and the
 * ink for text that carries the tone itself on a surface.
 */
export const toneTokens: Record<Tone, { fill: string; onFill: string; text: string }> = {
  ready: { fill: "status-ready", onFill: "status-ink", text: "ok" },
  progress: { fill: "status-progress", onFill: "status-ink", text: "info" },
  claimed: { fill: "accent", onFill: "on-accent", text: "link" },
  idle: { fill: "status-idle", onFill: "status-ink-dark", text: "sub" },
  warning: { fill: "status-warning", onFill: "status-ink-dark", text: "ink" },
  error: { fill: "status-error", onFill: "status-ink", text: "danger" },
  unknown: { fill: "status-unknown", onFill: "status-ink-dark", text: "muted" },
};
