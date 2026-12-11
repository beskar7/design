# @beskar7/design

The Beskar7 design system as code: design tokens, React components, a framework-free stylesheet, the logos and the fonts. Documented in the Storybook at https://beskar7.github.io/design/storybook/.

## Install

```sh
npm install @beskar7/design
```

Until the first npm release, install the tarball the Pages site publishes from `main`:

```sh
npm install https://beskar7.github.io/design/packages/design/beskar7-design.tgz
```

## Use

```tsx
import "@beskar7/design/fonts.css";
import "@beskar7/design/styles.css";
import { Button, StatusBadge } from "@beskar7/design";

<StatusBadge state="Ready" />;
<Button>Claim host</Button>;
```

| Export | What |
|---|---|
| `@beskar7/design` | React components, `useTheme`, `phaseTone`, the tone class maps |
| `@beskar7/design/tokens` | the tokens as typed data |
| `@beskar7/design/styles.css` | Tailwind preflight + the utilities the components use + tokens, in cascade layers |
| `@beskar7/design/tokens.css` | the CSS custom properties alone |
| `@beskar7/design/tailwind.css` | a Tailwind 4 theme over the tokens, for apps with their own Tailwind |
| `@beskar7/design/components.css` | the `b7-` classes, for pages with no build step |
| `@beskar7/design/fonts.css` | Archivo and DM Mono, self-hosted |
| `@beskar7/design/assets/*` | logos and fonts |
| `@beskar7/design/tokens.json` | the source, W3C Design Tokens format |

React 18 or 19 is an optional peer dependency: the CSS and the tokens work without it.

## Develop

```sh
npm ci
npm run storybook        # http://localhost:6006
npm run build            # tokens → CSS, the library, the stylesheets
npm run check:tokens     # generated files, contrast floors, pages, logo module
npm run lint && npm run typecheck && npm test
```

`tokens.json` is the source. Never edit `tokens.css`, `tailwind.css`, `src/tokens/resolved.json` or `src/components/Logo/logos.generated.ts` by hand. See `CONTRIBUTING.md` and `docs/CONVENTIONS.md`.

## Releasing

1. A pull request bumps `version` in `package.json` and adds a `CHANGELOG.md` section.
2. After it merges, a maintainer pushes an annotated tag: `git tag -a vX.Y.Z -m "vX.Y.Z" && git push origin refs/tags/vX.Y.Z`.
3. `.github/workflows/release.yml` checks, builds, publishes to npm with provenance and makes the GitHub release.

One-time npm setup, by a maintainer in the npm web UI: create the `@beskar7` scope, publish the first version by hand, then add a trusted publisher (organisation `beskar7`, repository `design`, workflow `release.yml`). No npm token is ever stored in the repository.
