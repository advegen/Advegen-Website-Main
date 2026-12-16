# Design Identity and Allocation Audit

Date: 16 Dec 2026
Status: Implemented and verified locally. Not deployed.
Scope: buttons, animations, fonts, layout regions, libraries, content allocation and backend routes.
Sources: landing page implementation, Final Brand Kit 2026 v2.0 and brand kit render pages in `_design_refs/`. No Figma file or separate website designer handoff was supplied; the landing page plus brand kit were used as the design identity source.

## 1. Design identity single source

`src/content/design.json` is the canonical design identity. It records colours, fonts and faces, radii, spacing, shell and sidebar layout, motion, regions, controls and icons. `src/content/design.ts` converts it into root CSS custom properties (`designRootVariables`, `designRootCss`), and `src/layouts/BaseLayout.astro` injects the generated `:root` block in the document head, so token, font stack, spacing, shell width, sidebar and motion values change from one file without editing `global.css`.

Colour tokens follow Final Brand Kit 2026 v2.0: `#3d1a54`, `#240e33`, `#f5b82e`, `#9a6b00`, `#1a1622`, `#f4eff8`, `#faf8fc`, `#5a2b7a`, `#1e6b6b`, `#b83a3a`, `#ffffff`, `#e4e2e7` and the derived saffron hover and pressed steps.

## 2. Fonts

- Active families: Boldonse (display, weight 400) and Plus Jakarta Sans (body, variable weight 200 to 800), both OFL 1.1.
- Shipped faces: four WOFF2 files in `public/assets/fonts/` (latin and latin-ext for each family). Boldonse latin and Plus Jakarta Sans latin are preloaded.
- `@font-face` declarations in `src/styles/global.css` are checked against `design.json` faces and shipped files by `npm run check:design`.
- Playwrite US Trad was retired in the landing pass. No `src/` or `public/` reference remains; retired archive files under `assets/fonts/` are not shipped. `CONTEXT.md` §0.1 records the 15 December confirmation and the 16 December retirement note; the current site and design identity use only Boldonse and Plus Jakarta Sans.

## 3. Buttons and controls

- Base button class `btn` with variants `btn-saff`, `btn-plum` and `btn-purple`, all declared in `design.json` controls.
- Icon-only controls: `reset-btn` and `copy-btn` (Brand Analyzer). `play-btn` was removed from the method player in the later service list and roadmap pass, and `win-btn` was removed with the sidebar window controls on 16 December 2026.
- Unused `.btn-outline` rule was removed from `src/styles/global.css`.
- `npm run check:design` checks class usage, control types, links and forms so a control cannot point at a missing handler or element.

## 4. Animations

- Reveal animation `reveal-in` with `--motion-reveal` (`360ms cubic-bezier(0.22, 0.61, 0.36, 1)`), shared hover and fast timing variables `--motion-hover` (`180ms ease`) and `--motion-fast` (`160ms ease`).
- Shape float keyframes `shape-float` with four durations; boot keyframes `os-boot-pulse` and `os-boot-progress`.
- Animated properties stay within transform, opacity and colour. The design guard rejects other animated properties, and reduced motion is handled by `@media (prefers-reduced-motion: reduce)` plus the boot script skip.

## 5. Layout regions and icons

- Regions: `.shell`, `.main`, `.side`, `.nav`, `.footer`.
- Shell max width `1680px`, fluid padding and gap, sidebar width `clamp(192px, 14.5vw, 216px)`; the collapsed rail was removed on 16 December 2026.
- Icon set declared in `design.json` covers the seven primary sidebar links and the secondary footer routes; `NavIcon` renders them and the guard confirms each declared icon is used.

## 6. Backend and API allocation

| Route | Methods | Purpose | Headers |
| :--- | :--- | :--- | :--- |
| `POST /api/contact` | POST | Contact form validation, spam control and provider delivery | no-store, nosniff, noindex, 405 for other methods |
| `POST /api/waitlist` | POST | Waitlist form validation and provider delivery | no-store, nosniff, noindex, 405 for other methods |
| `GET /api/os` | GET | Advegen OS boot steps and tips | no-store, nosniff, noindex, no-referrer, 405 for other methods |
| `GET /api/nav` | GET | Primary and secondary navigation data | no-store, nosniff, noindex, 405 for other methods |
| `GET /api/design` | GET | Design identity and generated root variables | no-store, nosniff, noindex, no-referrer, 405 for other methods |
| `/admin`, `/admin/*` | ALL | Returns 410 Gone | no-store, noindex |

`scripts/check-backend.mjs` asserts status, headers, payload fields and method handling for every API route, including `/api/design`.

## 7. Libraries and dependency allocation

- Astro 5 with `@astrojs/vercel` for pages, endpoints and the server function.
- Tailwind CSS 4 and `@tailwindcss/vite` for reset and preflight only; all Advegen styling uses the design identity variables and `src/styles/global.css`.
- Zod for server-side form schemas in `src/lib/forms.ts`.
- `@astrojs/check` and TypeScript for the `npm run check` gate.
- No React integration, no Supabase and no client framework islands are installed. No new dependency was added in this pass.

## 8. Guards and verification

- `npm run check:design` validates root variable generation, no `:root` duplication in `global.css`, BaseLayout injection, font faces, keyframes and animated properties, reduced motion, controls, regions, icons, imports for every component, script, library and content file, dependency evidence, and that asset and script references exist.
- `npm run check`: 0 errors, 0 warnings, 0 hints (68 files).
- `npm run check:brand`: passed.
- `npm run check:design`: passed.
- `npm run test:backend`: passed, including `/api/design`.
- `npm run build`: 22 HTML routes plus sitemap, robots and the Vercel server function.
- Headless Chromium at 1440 and 390 on `/`, `/services/` and `/contact/`: root variables applied, Boldonse and Plus Jakarta Sans loaded, 1680px shell max present, sidebar width within range, zero horizontal overflow and zero console errors.

## 9. Open items

- `[NEED: vector logo artwork]` and `[NEED: logo colour source of truth]` remain open from `CONTEXT.md`.
- Existing pages still contain some inline `style=` attributes using design variables and literal sizes. They were not mass-refactored in this pass to avoid visual churn; the guard records them as drift risk for a later pass.
- Retired Playwrite archive files remain under `assets/fonts/` as an archival record and are not shipped; they are documented as retired in `TYPOGRAPHY_SPEC.md` and `CONTEXT.md`.
