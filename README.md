# Beskar7 design system

The visual language of [Beskar7](https://github.com/beskar7/beskar7), the Cluster API infrastructure provider for bare-metal hosts: logo, colour, type, spacing, components and screens for the site, the docs, a future console and talks.

**Live:** https://beskar7.github.io/design/ (published by `.github/workflows/pages.yml` from `main`). The Storybook is at https://beskar7.github.io/design/storybook/, and the packed package at https://beskar7.github.io/design/packages/design/beskar7-design.tgz.

Modelled on the Kairos design system ([kairos-io/design](https://github.com/kairos-io/design)): one W3C Design Tokens file is the source, and everything else is generated from it or checked against it.

Locally: `python3 -m http.server` in this folder, then open http://localhost:8000. Every page has a light/dark toggle and follows the system setting.

## Contents

- `Beskar7 - Foundations.html`: logo, colour, host status, type, space and shape, components, voice
- `Beskar7 - Homepage.html`: the project site (proposal)
- `Beskar7 Docs - Product Page.html`: the docs landing
- `Beskar7 Console - Hosts.html`, `Beskar7 Console - Host Detail.html`: an operator console (proposal; Beskar7 has no console today)
- `Beskar7 - Talk Deck.html`: conference slide template (1920×1080); `Beskar7 - Presentations.html`: how to present it and download it as PDF (`npm run pdf`)
- `Beskar7 - Naming.html`: names, states and writing rules
- `docs/brand-book.md`: the brand book in prose
- `packages/design/`: `@beskar7/design`, the design system as code: `tokens.json` (the source), the generated CSS and Tailwind theme, React components, the framework-free `components.css`, the logos and fonts, the Storybook, and examples for plain HTML, React with Vite, and a Go server that embeds the CSS. See its README.
- `scripts/build-logos.py`: generates the logos from the mark's geometry
- `scripts/export-artifact.cjs`: writes the Claude Design System artifact's files from this repository

## Key decisions

- **Palette from the logo.** The mark's three plates (#F0F1F4, #AEB3C0, #8F95A3) on void (#02030F) give a cool steel ramp; every neutral comes from it.
- **Forge amber #EF9743 is the one accent**, with void ink on it (8.98:1), never white.
- **Status is a plate.** A small isometric rhombus in the state colour beside the state's API name: Ready green, progress blue, error red, warning yellow (lighter and yellower than forge), idle and unknown in plate steel, InUse in forge.
- **Light**: top-plate canvas with white surfaces. **Dark**: void-tinted steel, never navy, never neutral grey.
- **Archivo + DM Mono**, self-hosted. Headings semi-expanded on Archivo's width axis; mono for everything a machine wrote. Text floor 12px.
- **Radius 3px** (2 for tags, 6 for dialogs). **No shadows.**
- The name in text is Beskar7. Two wordmarks ship until the maintainers pick one: lower-case `beskar7` (the plain logo files) and capital-B Beskar7 (the `-capital` files; `<Logo wordmark="capital" />`). No wordplay on the name.

## Testing

- `.github/workflows/ci.yml` ("Design package"): token, contrast, page and logo checks; lint, format, typecheck, tests, build, Storybook build, pack; the React example installs the packed tarball; the Go example vets and builds.
- `.github/workflows/render.yml`: every root page in Chromium, Firefox and WebKit on Linux, macOS and Windows, desktop and phone sizes, both themes, fonts allowed and blocked; fails on console errors, horizontal overflow or text under 12px. Locally: `npm install && npx playwright install --with-deps && npm test`.
- `.github/workflows/release.yml`: publishes `@beskar7/design` to npm on a `vX.Y.Z` tag (see the package README for the one-time npm setup).
