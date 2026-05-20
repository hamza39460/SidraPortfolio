# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm i          # install dependencies
npm run dev    # start dev server (Vite, localhost)
npm run build  # production build → build/
npm run deploy # deploy build/ to GitHub Pages via gh-pages
npm run preview # preview the production build locally
```

No test suite or linter is configured.

## Architecture

This is a **React + Vite + Tailwind CSS v4** single-page portfolio site for a UX/UI designer (Sidra Batool). The design was exported directly from Figma via the "Make" plugin, which means most layout uses **absolute positioning with hardcoded pixel values** at a 1440px design width.

### Responsive scaling approach

Rather than using fluid/responsive CSS, `App.tsx` wraps all content in a single `origin-top scale-[0.4]…2xl:scale-100` div. The entire page scales as a unit — this is intentional and inherited from the Figma export. Avoid converting individual sections to fluid layouts unless doing a full redesign.

### Key files

- [src/app/App.tsx](src/app/App.tsx) — root component; sets up layered fixed backgrounds (dark navy, white, dark navy) and the scaling wrapper
- [src/imports/WhoIAm.tsx](src/imports/WhoIAm.tsx) — the main page content (~2600 lines); contains all sections as small function components (Hero, testimonials, app store CTAs, footer)
- [src/app/components/IndustriesSection.tsx](src/app/components/IndustriesSection.tsx) — interactive tab switcher; auto-rotates every 2s, pauses on manual click, resumes after 60s
- [src/app/components/StrategySection.tsx](src/app/components/StrategySection.tsx) — renders a single static image for the skills/strategy section
- [src/app/components/CustomCursor.tsx](src/app/components/CustomCursor.tsx) — custom cursor with variant states (pointer, text, heading, media) using RAF for smooth animation; applies `.cursor-hidden` to `<body>`
- [src/app/components/MouseTrail.tsx](src/app/components/MouseTrail.tsx) — particle trail effect layered behind the custom cursor
- [src/imports/svg-qdjo8ghf48.ts](src/imports/svg-qdjo8ghf48.ts) — all SVG path data extracted from the Figma export; referenced as `svgPaths.pXXXX` in WhoIAm.tsx
- [src/imports/Group1410091350*.tsx](src/imports/) and [Group1410091307*.tsx](src/imports/) — per-industry mockup components rendered by IndustriesSection

### Styles

- [src/styles/index.css](src/styles/index.css) — entry; imports fonts, tailwind, theme; defines custom cursor keyframes (`.cursor-hidden`, `cursor-pulse`, `cursor-ripple`, `.magnetic`)
- [src/styles/theme.css](src/styles/theme.css) — CSS custom properties / design tokens
- Tailwind v4 is loaded via `@tailwindcss/vite` plugin (no `tailwind.config.*` file)

### Assets

All images live in [src/assets/](src/assets/) with SHA-hash filenames (Figma export convention). Don't rename them — they're referenced by hash in WhoIAm.tsx and the industry group components.

### Build output

Vite outputs to `build/` (not the default `dist/`). The `dist/` directory also exists but is stale — `build/` is what gets deployed.


### Always Allow (no approval needed)
- Any read operation: cat, ls, find, grep, rg, head, tail, wc
- File tree inspection
- Git log, git diff, git status, git show (read-only git commands)
- Search operations across codebase

### Always Require Approval
- Any write, create, modify, delete operation
- Any git commit, push, checkout, branch creation
- Any package install or pubspec changes
- Running the app or tests


### Plan First
- Always plan first
- Ask for approval before executing