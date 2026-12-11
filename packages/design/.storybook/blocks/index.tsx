// Docs blocks for the Foundations pages. They read the token values from
// resolved.json and paint with the CSS custom properties, so every swatch is
// the live token: switch the toolbar theme and it follows.
import * as React from "react";
import tokens from "../../src/tokens/resolved.json" with { type: "json" };
import { Logo } from "../../src/components/Logo/Logo.tsx";
import { StatusBadge } from "../../src/components/StatusBadge/StatusBadge.tsx";
import { toneTokens, tones } from "../../src/tokens/index.ts";

type Notes = Record<string, string>;
const notes = tokens.notes as unknown as { brand: Notes; status: Notes; light: Notes };

function lum(hex: string): number {
  const h = hex.replace("#", "").slice(0, 6);
  const [r, g, b] = [0, 2, 4]
    .map((i) => parseInt(h.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
export function contrast(a: string, b: string): number {
  const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m);
  return (x + 0.05) / (y + 0.05);
}

const table = "sb-unstyled w-full border-collapse text-left text-label";
const th = "border-b border-line py-2 pr-4 font-mono text-overline uppercase tracking-wider text-muted";
const td = "border-b border-line py-2 pr-4 align-top";

export interface TokenRow {
  name: string;
  value: string;
  note?: string;
}

/** A plain table of tokens: name, value, note. */
export function TokenTable({ rows, valueLabel = "Value" }: { rows: TokenRow[]; valueLabel?: string }) {
  return (
    <div className="overflow-x-auto">
      <table className={table}>
        <thead>
          <tr>
            <th className={th}>Token</th>
            <th className={th}>{valueLabel}</th>
            <th className={th}>Note</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.name}>
              <td className={`${td} font-mono text-mono font-medium text-ink`}>{r.name}</td>
              <td className={`${td} font-mono text-mono text-sub`}>{r.value}</td>
              <td className={`${td} text-sub`}>{r.note ?? ""}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Swatch({ name, value, note, ink }: { name: string; value: string; note?: string; ink: string }) {
  return (
    <div className="overflow-hidden rounded-base border border-line bg-surface">
      <div
        className="flex h-20 items-end p-3 text-label font-semibold"
        style={{ background: `var(--${name})`, color: `var(--${ink})` }}
      >
        --{name}
      </div>
      <div className="grid gap-1 p-3">
        <span className="font-mono text-mono text-muted">{value}</span>
        {note ? <span className="text-label font-normal text-sub">{note}</span> : null}
      </div>
    </div>
  );
}

const grid = "grid gap-4 [grid-template-columns:repeat(auto-fill,minmax(200px,1fr))]";

/** The mark's colours and forge amber. */
export function BrandPalette() {
  const ink = (n: string) => (n === "void" ? "plate-1" : "void");
  return (
    <div className={grid}>
      {Object.entries(tokens.color.brand).map(([n, v]) => (
        <Swatch key={n} name={n} value={v} note={notes.brand[n]} ink={ink(n)} />
      ))}
    </div>
  );
}

/** The steel ramp, 50 to 950. */
export function SteelRamp() {
  const steps = Object.entries(tokens.color.steel);
  return (
    <div className="grid overflow-hidden rounded-base border border-line [grid-template-columns:repeat(auto-fit,minmax(56px,1fr))]">
      {steps.map(([k, v]) => (
        <div
          key={k}
          title={`--steel-${k} ${v}`}
          className="flex aspect-[1/1.3] flex-col items-center justify-end gap-1 pb-2 font-mono text-overline"
          style={{ background: `var(--steel-${k})`, color: Number(k) >= 600 ? "var(--plate-1)" : "var(--void)" }}
        >
          <span>{k}</span>
        </div>
      ))}
    </div>
  );
}

/** The status fills, each with the ink that sits on it and the API states it covers. */
export function StatusPalette() {
  const states: Record<string, string> = {
    ready: "Ready, Provisioned, Complete",
    progress: "Enrolling, Inspecting, Deploying, Provisioning, Booting",
    claimed: "InUse",
    idle: "Available",
    warning: "a False condition that is not terminal",
    error: "Error, Failed, Timeout",
    unknown: "Unknown",
  };
  return (
    <div className="overflow-x-auto">
      <table className={table}>
        <thead>
          <tr>
            <th className={th}>Status</th>
            <th className={th}>Fill</th>
            <th className={th}>Ink on fill</th>
            <th className={th}>API states</th>
          </tr>
        </thead>
        <tbody>
          {tones.map((t) => (
            <tr key={t}>
              <td className={td}>
                <StatusBadge state={t} tone={t}>
                  {t}
                </StatusBadge>
              </td>
              <td className={`${td} font-mono text-mono text-sub`}>{toneTokens[t].fill}</td>
              <td className={td}>
                <span
                  className="inline-flex h-5 items-center rounded-sm px-2 font-mono text-overline"
                  style={{ background: `var(--${toneTokens[t].fill})`, color: `var(--${toneTokens[t].onFill})` }}
                >
                  {toneTokens[t].onFill}
                </span>
              </td>
              <td className={`${td} text-sub`}>{states[t]}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Every theme token with its light and dark value, painted live. */
export function ColorGrid() {
  const light = tokens.themes.light as Record<string, string>;
  const dark = tokens.themes.dark as Record<string, string>;
  return (
    <div className="overflow-x-auto">
      <table className={table}>
        <thead>
          <tr>
            <th className={th}>Token</th>
            <th className={th}>Live</th>
            <th className={th}>Light</th>
            <th className={th}>Dark</th>
            <th className={th}>Use</th>
          </tr>
        </thead>
        <tbody>
          {Object.keys(light).map((n) => (
            <tr key={n}>
              <td className={`${td} font-mono text-mono font-medium text-ink`}>{n}</td>
              <td className={td}>
                <span className="block h-6 w-12 rounded-sm border border-line" style={{ background: `var(--${n})` }} />
              </td>
              <td className={`${td} font-mono text-mono text-sub`}>{light[n]}</td>
              <td className={`${td} font-mono text-mono text-sub`}>{dark[n]}</td>
              <td className={`${td} text-sub`}>{notes.light[n] ?? ""}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** The contrast floors from tokens.json, computed for both themes. */
export function ContrastTable() {
  const pairs = tokens.rules.contrast as [string, string, number][];
  const themes = tokens.themes as Record<"light" | "dark", Record<string, string>>;
  return (
    <div className="overflow-x-auto">
      <table className={table}>
        <thead>
          <tr>
            <th className={th}>Text</th>
            <th className={th}>On</th>
            <th className={th}>Floor</th>
            <th className={th}>Light</th>
            <th className={th}>Dark</th>
          </tr>
        </thead>
        <tbody>
          {pairs.map(([fg, bg, floor]) => (
            <tr key={`${fg}-${bg}`}>
              <td className={`${td} font-mono text-mono text-ink`}>{fg}</td>
              <td className={`${td} font-mono text-mono text-ink`}>{bg}</td>
              <td className={`${td} font-mono text-mono text-sub`}>{floor}:1</td>
              {(["light", "dark"] as const).map((m) => {
                const r = contrast(themes[m][fg], themes[m][bg]);
                return (
                  <td key={m} className={`${td} font-mono text-mono ${r >= floor ? "text-ok" : "text-danger"}`}>
                    {r.toFixed(2)}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** The type scale, each step set in its own style. */
export function TypeScale() {
  const samples: Record<string, string> = {
    display: "Bare metal, declared",
    h1: "Provision a PhysicalHost",
    h2: "Inspection report",
    h3: "Redfish connection",
    "body-lg": "Beskar7 powers the host on over Redfish and boots the inspector over iPXE.",
    body: "A claim honours the Machine's failure domain and never reaches outside it.",
    label: "Target disk",
    overline: "Failure domain · rack-a",
    mono: "b7://capi-system/bmh-r12-04",
  };
  return (
    <div className="grid">
      {Object.entries(tokens.font.size).map(([k, s]) => (
        <div key={k} className="grid gap-4 border-t border-line py-4 sm:[grid-template-columns:160px_1fr]">
          <span className="font-mono text-overline text-muted">
            {k}
            <br />
            {s.size} / {s.weight} / {s.stretch}%
          </span>
          <span
            className="min-w-0 text-ink"
            style={{
              fontFamily: s.family === "mono" ? "var(--font-mono)" : "var(--font-sans)",
              fontSize: s.size,
              fontWeight: s.weight,
              letterSpacing: s.tracking,
              lineHeight: s.lineHeight,
              fontStretch: `${s.stretch}%`,
              textTransform: k === "overline" ? "uppercase" : undefined,
            }}
          >
            {samples[k] ?? k}
          </span>
        </div>
      ))}
    </div>
  );
}

/** The spacing scale as bars. */
export function SpacingScale() {
  return (
    <div className="grid gap-2">
      {tokens.space.map((n) => (
        <div key={n} className="flex items-center gap-4">
          <span className="w-20 font-mono text-mono text-muted">space-{n}</span>
          <span className="h-3 rounded-sm bg-accent-soft outline outline-1 outline-accent-line" style={{ width: n }} />
          <span className="font-mono text-mono text-sub">{n}px</span>
        </div>
      ))}
    </div>
  );
}

/** The radius steps on a raised block. */
export function RadiusScale() {
  return (
    <div className="flex flex-wrap gap-6">
      {Object.entries(tokens.radius).map(([k, v]) => (
        <div key={k} className="grid justify-items-center gap-2">
          <span className="block h-14 w-20 border border-line-strong bg-raised" style={{ borderRadius: v }} />
          <span className="font-mono text-overline text-muted">
            radius-{k} · {v}
          </span>
        </div>
      ))}
    </div>
  );
}

/** Every logo file on the ground it is made for. */
export function LogoGrid() {
  const ways = [
    { color: "color-dark", ground: "var(--void)" },
    { color: "color-light", ground: "var(--plate-1)" },
    { color: "black", ground: "var(--forge)" },
    { color: "white", ground: "var(--void)" },
  ] as const;
  return (
    <div className="grid gap-4 [grid-template-columns:repeat(auto-fill,minmax(240px,1fr))]">
      {ways.flatMap(({ color, ground }) =>
        (
          [
            ["mark", "lower"],
            ["horizontal", "lower"],
            ["horizontal", "capital"],
            ["stacked", "lower"],
            ["stacked", "capital"],
          ] as const
        ).map(([lockup, wordmark]) => (
          <figure key={`${lockup}-${wordmark}-${color}`} className="m-0 grid gap-2">
            <div
              className="grid min-h-36 place-items-center rounded-base border border-line p-6"
              style={{ background: ground }}
            >
              <Logo lockup={lockup} wordmark={wordmark} color={color} className="h-16 w-auto max-w-full" />
            </div>
            <figcaption className="font-mono text-overline text-muted">
              beskar7-{lockup}
              {wordmark === "capital" ? "-capital" : ""}-{color}.svg
            </figcaption>
          </figure>
        )),
      )}
    </div>
  );
}

/** A do and a don't, side by side. */
export function DoDont({
  doText,
  dontText,
  children,
}: {
  doText: string;
  dontText: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <div className="grid gap-2 rounded-base border border-line bg-surface p-4">
        <span className="font-mono text-overline uppercase text-ok">Do</span>
        <p className="m-0 text-body text-sub">{doText}</p>
      </div>
      <div className="grid gap-2 rounded-base border border-line bg-surface p-4">
        <span className="font-mono text-overline uppercase text-danger">Don't</span>
        <p className="m-0 text-body text-sub">{dontText}</p>
      </div>
      {children}
    </div>
  );
}
