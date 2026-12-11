# Beskar7

The design system for Beskar7, the Cluster API infrastructure provider that turns bare-metal hosts into Kubernetes machines over Redfish and iPXE. It covers the project site, the docs, a future console, slides and diagrams.

The source of truth is the `beskar7/design` repository: `packages/design/tokens.json` (W3C Design Tokens), generated into CSS custom properties, a Tailwind 4 theme and this system. Change a value there, not here.

## The idea

The mark is an isometric stack of three plates, and everything else follows from it:

- **Steel** for every neutral. The three plates of the mark, a cool blue-grey at about 225°, give the whole neutral ramp. There is no pure grey and no pure black.
- **Forge amber** (`forge`, #EF9743) as the single accent: the primary action, the active tab, the focus ring, the claimed host. Void ink on it, never white.
- **One plate shape** carries status everywhere: a small isometric rhombus in the state's colour beside the state's name.

## Logo

The mark is a notched top plate over two chevrons, the lower faces of the plates beneath. Use the files in the Logos group; never redraw, recolour single plates, rotate off the isometric axis, outline, or add amber to the mark.

| On | Use |
|---|---|
| `void` or a dark ground | `beskar7-*-color-dark.svg` (plates `plate-1`, `plate-2`, `plate-3`) |
| the light canvas (`bg`, `plate-1`) or white | `beskar7-*-color-light.svg` (plates `void`, `steel-600`, `plate-3`) |
| forge amber, photos, single-colour print | `beskar7-*-black.svg` or `beskar7-*-white.svg` |

Clear space is one plate thickness on every side. Minimum size: 20px tall for the mark, 96px wide for the horizontal logo. Write the name **Beskar7** in text (capital B, no space before the 7). Two wordmarks ship until the maintainers pick one: lower-case `beskar7` (the plain files), as the CLI is, and capital-B Beskar7 (the `-capital` files).

## Colour

### Brand

| Token | Value | Use |
|---|---|---|
| `void` | #02030F | The ground behind the mark. Dark code blocks and deep bands. |
| `plate-1` | #F0F1F4 | The top plate. The light canvas and the dark theme's ink. |
| `plate-2` | #AEB3C0 | The middle plate. Idle (Available) hosts. |
| `plate-3` | #8F95A3 | The bottom plate. Unknown state. |
| `forge-light` | #F7BC82 | Hover on primary buttons; links in the dark theme. |
| `forge` | #EF9743 | The accent. |
| `forge-deep` | #C46F1C | Pressed buttons; the focus ring on light grounds. |

The steel ramp (`steel-50` … `steel-950`) runs through the three plates; themes take their neutrals from it.

### Themes

Light is the default: the top-plate canvas (`bg`) with white `surface`s. Dark grounds in void-tinted steel (`bg` = `steel-950`, `surface` = `steel-900`), never navy and never neutral grey. Paint with the semantic tokens, never the ramp directly:

- Grounds: `bg` (page), `side` (sidebar), `surface` (cards, inputs, tables), `inner` (a well inside a surface), `head` (table heads), `raised` (tags, tracks), `hover`.
- Lines: `line` (hairlines, card borders), `line-strong` (control borders, 3:1 on surface).
- Text: `ink` (primary), `sub` (body copy), `muted` (labels, metadata), `link`.
- Accent: `accent`, `accent-soft` (selected rows), `accent-line` (focus, active tab), `on-accent` (text on the accent: void).
- Status text: `ok`, `info`, `danger`; banner grounds `warn-bg`, `danger-bg`.
- Code: `code`, `code-bar`, `code-key` (the prompt), `code-ink`, `code-muted`.

Every text pair holds 4.5:1 in both themes, and control borders and focus rings hold 3:1; the repository's `npm run check` fails a pair that drops under its floor.

### Host status

States are the ones the PhysicalHost and Beskar7Machine controllers report, written exactly as the API writes them.

| Status | Token | API states | Ink on fill |
|---|---|---|---|
| Ready | `status-ready` #2B8550 | Ready, Provisioned, Complete | white |
| Progress | `status-progress` #2F67C8 | Enrolling, Inspecting, Deploying, Provisioning, Booting | white |
| Claimed | `accent` (forge) | InUse | void |
| Idle | `status-idle` (plate-2) | Available | void |
| Warning | `status-warning` #E8C547 | a False condition that is not terminal | void |
| Error | `status-error` #C42F38 | Error, Failed, Timeout | white |
| Unknown | `status-unknown` (plate-3) | Unknown, or no state yet | void |

Warning yellow is lighter and yellower than forge amber, so a degraded host never reads as a claimed one. Progress and error differ in lightness as well as hue. Only progress pulses, and never under reduced motion.

## Type

- **Archivo** (variable, wght 100–900, wdth 62–125%) for everything people wrote. Display and headings run semi-expanded (115% and 108%), like lettering stamped into a plate; body text stays at 100%.
- **DM Mono** (400, 500) for everything a machine wrote: resource names, provider IDs, MACs, digests, YAML, terminal output, and the upper-case overlines.

Both are self-hosted under the SIL Open Font License; no page makes a font request to an outside host. Scale: display 72, h1 48, h2 34, h3 22, body-lg 18, body 15, label 13, overline 12 (mono, upper-case, +0.08em), mono 13. Text is never smaller than 12px.

## Space, shape, elevation, motion

- A 4px grid: `space-4` … `space-96`. Gaps between siblings come from layout gaps, not margins.
- Corners are softened, not round: `radius-sm` 2px for tags and status, `radius-base` 3px by default, `radius-lg` 6px for dialogs. `radius-full` only for toggles and avatars, never buttons.
- **No shadows.** Elevation is a tone step (canvas, surface, raised) plus a `line` hairline.
- Motion is short and firm: 120, 180 and 320ms on one ease-out, all zero under `prefers-reduced-motion`.

## Iconography

Icons are [Lucide](https://lucide.dev): 16px in controls, 20px in navigation, in the colour of the text beside them. Status is never an icon: it is the plate glyph beside the state's name. Do not mix icon libraries.

## Voice

Written for operators who run racks. Say what the system did and what to do next, in the words the API uses.

- **Name things as the API does**: PhysicalHost, Beskar7Machine, InUse, Provisioned.
- **Errors say what and how**: "Secret bmc-r12 has no password key. Add one and save again." Never "Something went wrong", never an apology.
- **Buttons say what happens**: Claim host, Release host, Re-run inspection. A toast confirms in the past tense: Host released.
- **Never show secrets**: no BMC passwords, no URLs with credentials, not even whether a password is set.
- **No wordplay on the name**: copy is about hosts, machines and clusters, never puns or lore around "Beskar".

## Components

Two layers, one look. `@beskar7/design` ships React components (Button, StatusBadge, Alert, Dialog, Table, Phases, PlateStack and more; see the Storybook at https://beskar7.github.io/design/storybook/). The framework-free CSS (`packages/design/src/styles/components.css`, the `b7-` classes) covers pages with no build step. Each component card here shows the `b7-` markup and states: Button, Status, Badge, Phases, HostCard, HostsTable, Alert, Field, Tabs, Terminal.
