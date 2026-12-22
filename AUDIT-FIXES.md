# Audit Fixes Summary (`AUDIT-FIXES.md`)

Static repo scan (`npm run audit:repo`) dropped from **29 findings (`P0: 27`, `P1: 2`)** down to **2 findings (`P0: 2`, both intentional anti-spam honeypot fields: `contact-fax` and `waitlist-fax`)**.

## Completed Fixes
- **T1.1 Configurable `SITE_URL`:** Replaced hard-coded `https://advegen.com` with `SITE_URL` env var (defaulting to `https://advegen.vercel.app`) across `astro.config.mjs`, `src/content/site.ts`, `src/pages/robots.txt.ts`, and `src/pages/sitemap.xml.ts`.
- **T1.2 Policy copy cleanup:** Removed internal policy jargon (`Publication rule`, `Status terms`, `Nothing is shown before permission`, `No invented proof`, `No numbers or fixed frequency`, `Fixed packages and prices are not published`) from:
  - `src/content/contact.ts`, `src/content/legal.ts`, `src/content/pages.ts`, `src/content/system.ts`
  - `src/pages/brands-built-on-strategy/index.astro`, `src/pages/partners/index.astro`, `src/pages/resources/index.astro`, `src/pages/why-work-with-us/index.astro`
- **T1.6 `Advegen OS` removal:** Removed the boot preloader overlay and script from `src/layouts/BaseLayout.astro`; updated labels/comments in `src/content/os.ts`, `src/components/SideNav.astro`, and `src/styles/global.css`.
- **`v4.7.1` Footer compliance:** Flattened banned `linear-gradient` on `.landing-wordmark` in `src/styles/global.css` to solid `rgba(255, 255, 255, 0.08)`; renamed `FatimaFooter.astro` to `LandingFooter.astro`.
- **T3.2 Team roster sync:** Added `muhammad-ali`, `tooba-sheikh`, and `abdul-hadi` to `team[]` in `src/content/site.ts` (all 8 live squad members now listed with approved roles).
- **T6.7 Legal draft notice:** Removed rendered `"This page is under legal review..."` notice from `src/content/legal.ts` (kept legal review note as a code comment; `noindex` on `/terms/` and `/privacy/` preserved).
- **T9.2 Security contact:** Added `public/.well-known/security.txt`.
- **Copy & QA:** Replaced duplicate `SEO`/`Content` bullets in `src/content/services.ts`; updated `scripts/check-backend.mjs` nav assertion from `7` to `6`; synced `purple-dark` tokens between `src/content/design.json` and `src/styles/global.css`; archived `.qoder/rules/*.md` into `documents/misc/redundant/`.
- **Zero-network invariant (`SC-36`):** Verified `src/scripts/brand-analyzer.ts` makes 0 `fetch`/`axios`/`XMLHttpRequest` calls.

## Remaining (Content-Dependent or Deferred)
- See `CONTENT-NEEDED.md` for all slots awaiting approved business assets (case studies, testimonials, showreel URL, contact email, booking link, partner logos/descriptions, final legal text).
- Two `Fax` matches in `audit/issues.json` are intentional hidden anti-spam honeypot fields (`contact-fax`, `waitlist-fax`).
