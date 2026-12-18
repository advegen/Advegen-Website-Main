# Advegen Architecture

Technical reference for the rebuilt Advegen site. This document matches the repository at release `v2.0.0-advegen` plus the 16 December 2026 Decision Ledger refinements and is governed by `ADVEGEN_REBUILD_LOCK_v4.3.md`, `BRAND_AUTHORITY_v2.md` and `DESIGN_SPEC.md` v2.0.

## Stack and entry points

- Astro 5.18.2 with `output: 'static'` and `@astrojs/vercel` 9.0.5
- Tailwind CSS 4.3.5 through `@tailwindcss/vite` 4.3.5 for reset and utility layers; Decision Ledger palette, type and radii are CSS custom properties in `src/styles/global.css`
- Zod 3.25.76 for server form validation
- TypeScript 5.7.2 strict mode
- Node.js 22 or later
- No React integration or React packages. All interaction is vanilla TypeScript.
- Site origin configured in `astro.config.mjs`: `https://advegen.com`
- Client router enabled through `<ClientRouter />` in `src/layouts/BaseLayout.astro`
- Prefetch enabled through `prefetch: { prefetchAll: true, defaultStrategy: 'hover' }` in `astro.config.mjs`
- `assetsInlineLimit: 0` keeps Astro scripts external so CSP `script-src 'self'` allows them

Package scripts:

| Script | Command |
| --- | --- |
| `dev` | `astro dev` |
| `build` | `astro build` |
| `preview` | `astro preview` |
| `check` | `astro check` |
| `check:brand` | `node scripts/check-brand.mjs` |
| `test:backend` | `node scripts/check-backend.mjs` |

## Directory layout

```text
.
├── astro.config.mjs
├── tsconfig.json
├── vercel.json
├── package.json
├── .env.example
├── README.md
├── STATE.md
├── CONTEXT.md
├── DESIGN_SPEC.md
├── ARCHITECTURE.md
├── BRAND_AND_COPY.md
├── DEPLOY_RUNBOOK.md
├── HANDOFF.md
├── WEBSITE_BREAKDOWN.md
├── GOVERNANCE_POLICIES.md
├── BRAND_AUTHORITY_v2.md
├── TYPOGRAPHY_SPEC.md
├── SEO_PLAN_v1.md
├── docs/
│   ├── NEXT_STEPS.md
│   ├── audits/
│   └── media/
├── public/
│   ├── .well-known/security.txt
│   ├── assets/fonts/
│   │   ├── boldonse-latin.woff2
│   │   ├── boldonse-latin-ext.woff2
│   │   ├── plus-jakarta-sans-latin.woff2
│   │   └── plus-jakarta-sans-latin-ext.woff2
│   ├── assets/logos/advegen-primary-256.jpg
│   ├── assets/logos/advegen-primary-64.jpg
│   └── scripts/
│       ├── os-boot.js
│       └── theme-init.js
├── scripts/
│   ├── backup-iteration.sh
│   ├── check-backend.mjs
│   ├── check-brand.mjs
│   └── check-design.mjs
└── src/
    ├── components/
    │   ├── CommandPalette.astro
    │   ├── ContactForm.astro
    │   ├── LegalDocument.astro
    │   ├── MemberProfile.astro
    │   ├── MessagePage.astro
    │   ├── NavIcon.astro
    │   ├── OnDemandBlock.astro
    │   ├── ProcessRoadmap.astro
    │   ├── QuickSearch.astro
    │   ├── ReadingProgress.astro
    │   ├── ServiceList.astro
    │   ├── ShareActions.astro
    │   ├── SideNav.astro
    │   ├── SiteFooter.astro
    │   ├── StatusPanel.astro
    │   └── ThemeToggle.astro
    ├── content/
    │   ├── brandvegen.ts
    │   ├── contact.ts
    │   ├── design.json
    │   ├── design.ts
    │   ├── forms.ts
    │   ├── home.ts
    │   ├── legal.ts
    │   ├── os.ts
    │   ├── pages.ts
    │   ├── process.ts
    │   ├── search.ts
    │   ├── services.ts
    │   ├── site.ts
    │   ├── system.ts
    │   ├── teamProfiles.ts
    │   └── tools.ts
    ├── layouts/BaseLayout.astro
    ├── lib/
    │   ├── form-token.ts
    │   ├── forms.ts
    │   ├── rate-limit.ts
    │   └── schema.ts
    ├── pages/
    │   ├── admin.ts
    │   ├── admin/[...path].ts
    │   ├── api/contact.ts
    │   ├── api/design.ts
    │   ├── api/nav.ts
    │   ├── api/os.ts
    │   ├── api/waitlist.ts
    │   ├── brand-analyzer/index.astro
    │   ├── brands-built-on-strategy/index.astro
    │   ├── brandvegen/index.astro
    │   ├── contact/index.astro
    │   ├── easter-egg/index.astro
    │   ├── index.astro
    │   ├── partners/index.astro
    │   ├── privacy/index.astro
    │   ├── process/index.astro
    │   ├── resources/index.astro
    │   ├── robots.txt.ts
    │   ├── services/index.astro
    │   ├── sitemap.xml.ts
    │   ├── team/abdul-hadi.astro
    │   ├── team/index.astro
    │   ├── team/muhammad-ali.astro
    │   ├── team/tooba-sheikh.astro
    │   ├── terms/index.astro
    │   ├── thanks/index.astro
    │   ├── waitlist/index.astro
    │   ├── who-we-work-with/index.astro
    │   ├── why-work-with-us/index.astro
    │   ├── 404.astro
    │   └── 500.astro
    ├── scripts/
    │   ├── appearance.ts
    │   ├── brand-analyzer.ts
    │   ├── command.ts
    │   ├── enhance-form.ts
    │   ├── filters.ts
    │   ├── motion.ts
    │   ├── os.ts
    │   ├── reading.ts
    │   ├── search.ts
    │   ├── share.ts
    │   └── sidebar.ts
    └── styles/global.css
```

`_legacy/` was removed on 16 Dec 2026 after the rebuild passed verification and the pre-rebuild backup and `legacy-v1` branch were confirmed. `_design_refs/` (brand reference PDF and PNG slices) remains excluded from git and deployment. `dist/`, `.astro/` and `.vercel/` are ignored build output. Audit reports live in `docs/audits/`. The forward plan lives in `docs/NEXT_STEPS.md`.

## Design tokens, typography and shell

`src/content/design.json` is the canonical design identity and `src/content/design.ts` generates the root CSS variables injected by `BaseLayout.astro` from it; `src/styles/global.css` consumes those tokens for palette, radius, type and layout. `scripts/check-design.mjs` and `scripts/check-brand.mjs` fail if locked values drift. Token details are recorded in `DESIGN_SPEC.md` section 1.

### Colour tokens

| Token | Value | Role |
| --- | --- | --- |
| `--royal` | `#3D1A54` | Primary brand, links, active states, focus rings on light |
| `--plum` | `#240E33` | Dark surfaces, hero, footer, result card |
| `--saffron` | `#F5B82E` | Accent, fills, primary CTA fill with Charcoal text |
| `--ochre` | `#9A6B00` | Accessible small text on light |
| `--charcoal` | `#1A1622` | Body text on light, text on Saffron |
| `--soft` | `#F4EFF8` | Quiet surfaces and page ground |
| `--paper` | `#FAF8FC` | Panel and card ground |
| `--violet` | `#5A2B7A` | Secondary text and borders where contrast passes |
| `--teal` | `#1E6B6B` | Charts and success states only |
| `--brick` | `#B83A3A` | Error states only |
| `--white` | `#FFFFFF` | Cards, panels, sidebar |
| `--line` | `#E4E2E7` | 1px hairline borders |
| `--saffron-hover` | `#DDA629` | Saffron button hover step |
| `--saffron-pressed` | `#C49325` | Saffron button pressed step |

### Radii, fonts and scaling

- `--radius-xs: 4px`, `--radius-sm: 7px`, `--radius-md: 11px`, `--radius-lg: 18px`, `--radius-xl: 29px`, `--radius-pill: 9999px`.
- `@font-face` definitions load self-hosted WOFF2 subsets from `/assets/fonts/` with `font-display: swap` and explicit Unicode ranges.
- `--display`: Boldonse, weight 400. `--body`: Plus Jakarta Sans, variable weight 200 to 800. Playwrite US Trad files and `--hand` were removed from the site on 16 Dec 2026.
- Surfaces use flat colour fills; no gradients, shadows, blur or texture patterns are used.
- Fluid scaling: `.shell` has `max-width: 1680px`, centred with fluid padding and gap `clamp(8px, 0.85vw, 12px)`. Desktop grid columns are `minmax(0, 1fr) clamp(192px, 14.5vw, 216px)` with the sidebar on the right. Headings, hero padding, section padding and footer spacing use `clamp()` with compaction at 1220px, 1024px, 820px and 620px.
- Motion: `transform`, `opacity` and colour only; `prefers-reduced-motion` disables transitions, animations, smooth scrolling and root view transitions.
- Surface rules: flat editorial layout with no gradients, shadows, glow, blur, glass, 3D or bevels.

### Shared shell and sidebar

`BaseLayout.astro` renders the skip link, `.shell#top` with `main.main#main` (page slot plus `SiteFooter`) and the right-hand `SideNav`. There is no top header. Every page uses the same shell.

- `src/scripts/sidebar.ts` exports `initSidebar()`, called on load and on `astro:page-load`. It centres the active nav item in the mobile horizontal strip on load and resize.
- Sidebar navigation is one flat seven-link list with 6px gaps: Home, Services, Brands, Team, Brandvegen, Brand Analyzer, Contact, with no sidebar scrollbar. Secondary routes sit in the footer More pages directory.
- The sidebar has no window controls or collapse state; the top area shows the brand link only.
- `public/scripts/os-boot.js` and `src/scripts/os.ts` run the first-visit boot overlay from `/api/os` once per tab session, skipped for reduced motion and no JavaScript.
- Mobile at 1024px and below: `SideNav` becomes a sticky top bar with brand and a horizontally scrolling nav strip.
- Page components: `ServiceList.astro` renders three service rows with a summary, "Three pillars" label and three bullets; `OnDemandBlock.astro` pairs the dark on-demand block with a transparent quote; `ProcessRoadmap.astro` renders the connected four-stage roadmap with arrow connectors, colour bleed blobs and a compact variant; `BaseLayout.astro` injects the design root variables from `src/content/design.ts`.
- `SiteFooter.astro` renders `.footer-main` with three columns: brand and tagline, one combined footer nav of `footerMain` plus `footerItems` (13 links, Brand Analyzer tagged Live), and contact details. `.footer-fine` holds copyright, a "Back to top" link to `#top`, and "Pakistan, remote".

## Route tree

### Public routes, indexable (20)

| Route | File |
| --- | --- |
| `/` | `src/pages/index.astro` |
| `/why-work-with-us/` | `src/pages/why-work-with-us/index.astro` |
| `/services/` | `src/pages/services/index.astro` |
| `/brands-built-on-strategy/` | `src/pages/brands-built-on-strategy/index.astro` |
| `/team/` | `src/pages/team/index.astro` |
| `/team/muhammad-ali/` | `src/pages/team/muhammad-ali.astro` |
| `/team/tooba-sheikh/` | `src/pages/team/tooba-sheikh.astro` |
| `/team/abdul-hadi/` | `src/pages/team/abdul-hadi.astro` |
| `/team/fatima/` | `src/pages/team/fatima.astro` |
| `/team/kanza/` | `src/pages/team/kanza.astro` |
| `/team/awais-fahad/` | `src/pages/team/awais-fahad.astro` |
| `/team/uzair-ahmad/` | `src/pages/team/uzair-ahmad.astro` |
| `/team/syed-imad-alam/` | `src/pages/team/syed-imad-alam.astro` |
| `/brandvegen/` | `src/pages/brandvegen/index.astro` |
| `/process/` | `src/pages/process/index.astro` |
| `/who-we-work-with/` | `src/pages/who-we-work-with/index.astro` |
| `/partners/` | `src/pages/partners/index.astro` |
| `/brand-analyzer/` | `src/pages/brand-analyzer/index.astro` |
| `/resources/` | `src/pages/resources/index.astro` |
| `/contact/` | `src/pages/contact/index.astro` |

### Unlisted utility routes, noindex (7)

| Route | File |
| --- | --- |
| `/terms/` | `src/pages/terms/index.astro` |
| `/privacy/` | `src/pages/privacy/index.astro` |
| `/waitlist/` | `src/pages/waitlist/index.astro` |
| `/thanks/` | `src/pages/thanks/index.astro` |
| `/404` | `src/pages/404.astro` |
| `/500` | `src/pages/500.astro` |
| `/easter-egg/` | `src/pages/easter-egg/index.astro` |

### Generated and server routes

| Endpoint | File | Behaviour |
| --- | --- | --- |
| `/sitemap.xml` | `src/pages/sitemap.xml.ts` | Prerendered XML listing 17 URLs (three additional live team profiles await a separate approved SEO update) |
| `/robots.txt` | `src/pages/robots.txt.ts` | Prerendered text; allows `/`, disallows `/waitlist/`, `/thanks/`, `/easter-egg/` and `/api/`, references `https://advegen.com/sitemap.xml` |
| `/.well-known/security.txt` | `public/.well-known/security.txt` | Static security contact file with canonical URL, English language and 2027-12-16 expiry |
| `/contact/` | `src/pages/contact/index.astro` | Server-rendered page, `prerender = false`, `Cache-Control: no-store`, signed form token |
| `/waitlist/` | `src/pages/waitlist/index.astro` | Server-rendered page, `prerender = false`, `Cache-Control: no-store`, signed form token |
| `POST /api/contact` | `src/pages/api/contact.ts` | Server route, `prerender = false` |
| `POST /api/waitlist` | `src/pages/api/waitlist.ts` | Server route, `prerender = false` |
| `/admin` and `/admin/*` | `src/pages/admin.ts`, `src/pages/admin/[...path].ts` | Server route, `ALL` returns HTTP 410 with `Cache-Control: no-store` and `X-Robots-Tag: noindex` |
| `GET /api/design` | `src/pages/api/design.ts` | Server route, returns the design identity JSON with `no-store`, `nosniff`, `noindex` and `no-referrer`; non-GET returns 405 |
| `GET /api/nav` | `src/pages/api/nav.ts` | Server route, returns primary and secondary navigation with `no-store`, `noindex`; non-GET returns 405 |
| `GET /api/os` | `src/pages/api/os.ts` | Server route, returns Advegen OS config and boot steps with `no-store`, `nosniff`, `noindex` and `no-referrer`; non-GET returns 405 |

Built output contains 25 HTML routes plus `/sitemap.xml`, `/robots.txt`, `/.well-known/security.txt` and the Vercel server function. Shared layout `src/layouts/BaseLayout.astro` renders metadata, canonical URL, Open Graph and Twitter tags, `Organization` JSON-LD, `<ClientRouter />`, font preloads, skip link, `SideNav`, `main#main` and `SiteFooter`. Structured data builders live in `src/lib/schema.ts`.

## Client scripts

| Script | Role |
| --- | --- |
| `src/scripts/appearance.ts` | Light and dark appearance toggle for inner routes, persisted in localStorage `advegen:appearance` with system fallback and `aria-pressed` state |
| `src/scripts/brand-analyzer.ts` | Local gap check for links, logo and brand kit categories; live counts, gauge, progress, gap list, Copy gaps, text export and reset; zero network requests |
| `src/scripts/command.ts` | Command palette for routes and actions on `Cmd/Ctrl+K`, with filtering, focus trap, Escape close and focus restore |
| `src/scripts/enhance-form.ts` | Fetch submission states, inline errors, draft persistence in sessionStorage with autosave indicator and restore notice |
| `src/scripts/filters.ts` | Proof project status filtering on Brands built on strategy with live result count |
| `src/scripts/motion.ts` | Load-time reveal animation for sections with reduced-motion and no-JS fallbacks; never leaves content hidden |
| `src/scripts/os.ts` | First-visit boot progression from `/api/os` with reduced-motion and error fallbacks |
| `src/scripts/reading.ts` | Reading progress bar and active table of contents state on long pages using transform and opacity only |
| `src/scripts/search.ts` | Sidebar service and resource quick search from typed local content |
| `src/scripts/share.ts` | Native share with clipboard fallback and status feedback on resources and service pages |
| `src/scripts/sidebar.ts` | Active nav centring and resize handling |
| `public/scripts/os-boot.js` | Pre-paint first-visit boot flag with per-tab `sessionStorage` guard |
| `public/scripts/theme-init.js` | Pre-paint appearance flag from localStorage or system preference under the strict CSP |

Feature components: `QuickSearch.astro`, `CommandPalette.astro`, `ThemeToggle.astro`, `ShareActions.astro`, `ReadingProgress.astro` and `StatusPanel.astro`. `src/content/search.ts` holds the typed search index and command entries; `src/content/tools.ts` holds shared labels for search, share, reading, filters, status panels and appearance. Dark appearance uses locked palette tokens only (`--charcoal`, `--plum`, `--royal`, `--violet`, `--saffron`) inside `@media screen` so print stays light. No new dependencies were added.

Brand Analyzer details: links 4 checks, logo 3 checks (presence, SVG viewBox or raster at least 512px short side, transparent background) and brand kit 5 category checks (guidelines, logo file, colour reference, font or typography, templates or social files) by file name and extension heuristics. Total 12 checks. Files are read on the device only and never uploaded, stored or sent. When gaps exist, Copy gaps copies the visible list to the clipboard through the browser API.

## API contracts

`src/lib/forms.ts` exports `handleFormRequest`, shared by `src/pages/api/contact.ts` and `src/pages/api/waitlist.ts`. Both endpoints accept `POST` only.

### Request format

- `/contact/` and `/waitlist/` render on demand with `Cache-Control: no-store` and embed a server-signed `startedAt` token bound to the form kind. Signing uses HMAC-SHA256 through Web Crypto with `FORM_SIGNING_SECRET` and a random nonce. Production fails closed when the secret is unset: no unsigned token is rendered and verification rejects submissions; local development uses a dev-only fallback signer. Tokens expire after 2 hours, are reserved once per submission in a bounded in-memory guard and are rotated in the success JSON for the enhanced client.
- Accepted media types are exactly `application/x-www-form-urlencoded` and `multipart/form-data`, parsed before parameters. Other types return HTTP 415.
- Maximum body size is 32,000 bytes, enforced by a streaming read after the declared `Content-Length` check. Larger values return HTTP 413. Uploaded files, duplicate field names and payloads over 32 fields are rejected.
- Rate limit: 5 POST requests per 60 seconds per hashed client IP and form kind. Excess requests return HTTP 429 with `Retry-After`. The check runs after content-type, same-origin and declared-size checks so rejected probes do not consume quota. Client IP uses the rightmost valid `X-Forwarded-For` address, then a valid `X-Real-IP`, hashed with SHA-256. Buckets prune expired entries and evict least recently used keys when full. Limits are held in memory per serverless isolate.
- Same-origin check: `Origin` or `Referer` must be present and its host must match a sanitised `X-Forwarded-Host` or the request host. HTTPS is required except for loopback hosts in local development. `Sec-Fetch-Site` values `cross-site` and `same-site` return HTTP 403.
- Spam protection: a non-empty `companyFax` honeypot returns HTTP 400; `startedAt` must verify against the signing secret, match the form kind and be between 1.2 seconds and 2 hours old. Control characters including zero-width and bidirectional marks, CR, LF or Unicode line breaks in single-line fields, and more than 5 links in text fields return HTTP 400. Hidden fields are removed before validation.
- Validation: Zod schemas are defined in each endpoint. Field lengths are trimmed before checking.

Contact schema:

| Field | Rule |
| --- | --- |
| `name` | Required string, 2 to 100 characters |
| `email` | Required valid email, 5 to 254 characters |
| `business` | Required string, 2 to 120 characters |
| `website` | Optional string, up to 300 characters, empty or `http://` or `https://` URL |
| `painPoints` | Required string, 10 to 2000 characters |
| `deliverables` | Required string, 2 to 2000 characters |
| `budget` | Required string, 1 to 120 characters |
| `consent` | Required, exact value `yes` |

Waitlist schema:

| Field | Rule |
| --- | --- |
| `name` | Required string, 2 to 100 characters |
| `email` | Required valid email, 5 to 254 characters |
| `business` | Required string, 2 to 120 characters |
| `consent` | Required, exact value `yes` |

Validation failure returns HTTP 400 with the first field error as `message` and a field error map. HTML responses include a direct-contact fallback page with `noindex`.

### Provider forwarding

Environment keys are server-only and read through `src/lib/env.ts` from `process.env`; `import.meta.env` is consulted only in local development so build-time values cannot bake into the production server bundle:

| Key | Required | Use |
| --- | --- | --- |
| `FORM_PROVIDER_URL` | Yes for live delivery | Provider or webhook endpoint. Must be HTTPS except loopback HTTP in local development, with no embedded credentials. Missing or invalid returns HTTP 503 with fallback. |
| `FORM_PROVIDER_TOKEN` | Optional | Sent as `Authorization: Bearer <token>` when present. |
| `FORM_SIGNING_SECRET` | Required in production | Signs form timing tokens with HMAC-SHA256. Production fails closed when unset. |

The endpoint sends `POST` with `Content-Type: application/json` and body:

```json
{
  "form": "contact",
  "submittedAt": "2026-12-15T00:00:00.000Z",
  "data": {}
}
```

`form` is `contact` or `waitlist`; `submittedAt` is an ISO timestamp; `data` is the validated payload. Requests include an `Idempotency-Key` derived from the form-kind-bound token, refuse redirects and time out after 6 seconds per attempt. Network errors and 5xx responses are retried once after 250ms; 4xx responses are not retried. A 2xx response must return JSON with `{ "ok": true }`. Any failure returns HTTP 502 with fallback and releases the token reservation so the same token can be retried. On success the JSON response includes a fresh signed token for the next submission.

### Responses

- JSON clients (request `Accept` includes `application/json`): success returns HTTP 200 with `{ "ok": true, "message": "...", "token": "<next signed token>" }`; failure returns `{ "ok": false, "error": "<validation|origin|spam|rate_limit|provider|server>", "message": "...", "errors": { ... } }`. Error responses use `Cache-Control: no-store`, `X-Content-Type-Options: nosniff`, `X-Robots-Tag: noindex` and `Referrer-Policy: no-referrer`. Unknown failures return a generic HTTP 500 without details.
- Native form submissions: success returns HTTP 303 with relative `Location: /thanks/`. Failures return an escaped HTML error page with the matching status, `Cache-Control: no-store`, a restrictive CSP and a `noindex` meta tag.
- Structured logs emit only event name, form kind, status and error code. Field values, raw IP addresses and user agents are not logged.
- Client enhancement in `src/scripts/enhance-form.ts` sends fetch requests, shows inline status, persists draft fields in `sessionStorage` under `advegen:draft:contact` and `advegen:draft:waitlist`, excludes consent, honeypot and token fields, restores empty fields on load, clears drafts on success and replaces the hidden token with the rotated token returned by the server. Without JavaScript, forms submit natively.

## `vercel.json` rules

- `cleanUrls: true`
- Legacy redirects, each with a 301 status code, for both trailing-slash and non-slash sources (16 legacy paths, 32 rules):
  - `/about/` and `/about` to `/team/`
  - `/meet-advegen/` and `/meet-advegen` to `/team/`
  - `/meet-advegen/muhammad-ali/` and its non-slash form to `/team/muhammad-ali/`
  - `/meet-advegen/tooba-sheikh/` and its non-slash form to `/team/tooba-sheikh/`
  - `/meet-advegen/abdul-hadi/` and its non-slash form to `/team/abdul-hadi/`
  - `/ali-nisar/` and `/ali-nisar` to `/team/muhammad-ali/`
  - `/abdul-hadi/` and `/abdul-hadi` to `/team/abdul-hadi/`
  - `/work/`, `/work/brand-breakdowns/`, `/work/advegen-website/`, `/work/advegen-method/`, `/work/extreme-commerce/` and their non-slash forms to `/brands-built-on-strategy/`
  - `/services/branding/`, `/services/seo/`, `/services/content/`, `/what-we-do/` and their non-slash forms to `/services/`
- Rewrites: `/admin/` and `/admin/:path*` to `/admin`
- Headers on `/(.*)`:
  - `Content-Security-Policy`: `default-src 'self'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'; img-src 'self' data:; font-src 'self'; style-src 'self' 'unsafe-inline'; script-src 'self'; object-src 'none'; upgrade-insecure-requests`
  - `Strict-Transport-Security`: `max-age=63072000; includeSubDomains; preload`
  - `X-Content-Type-Options`: `nosniff`
  - `X-Frame-Options`: `DENY`
  - `Cross-Origin-Opener-Policy`: `same-origin`
  - `Cross-Origin-Resource-Policy`: `same-origin`
  - `X-Permitted-Cross-Domain-Policies`: `none`
  - `Referrer-Policy`: `strict-origin-when-cross-origin`
  - `Permissions-Policy`: `camera=(), microphone=(), geolocation=(), payment=(), usb=()`
- Headers on `/assets/(.*)` and `/_astro/(.*)`:
  - `Cache-Control`: `public, max-age=31536000, immutable`

## Operational notes

- `npm run build` emits `dist/` and `.vercel/output/`; 25 HTML routes are pre-rendered and `/contact/`, `/waitlist/`, the API routes and the admin routes are bundled into the Vercel server function.
- `npm run check` runs Astro and TypeScript checks with zero errors, warnings and hints.
- `npm run check:brand` validates locked brand tokens, fonts and banned effects.
- `npm run check:design` validates design identity tokens, fonts, motion, controls, regions, imports, libraries and assets.
- `npm run test:backend` starts a mock provider and dev server and verifies methods, HEAD handling, validation, origin, signed single-use tokens and rotation, payload limits, duplicate-field and Unicode control rejection, provider retry, redirect and acknowledgement checks, native redirect, rate limit ordering, security headers, security.txt and log privacy.
- `public/.well-known/security.txt` and `public/scripts/os-boot.js` are copied to the static output. The boot script is external so CSP `script-src 'self'` allows it.
- `.env.example` contains blank placeholders for `FORM_PROVIDER_URL`, `FORM_PROVIDER_TOKEN` and `FORM_SIGNING_SECRET` only. Supabase is not used (Step 4.1 N/A).
- Release and verification evidence lives in `STATE.md`; deployment state lives in `CONTEXT.md` section 6; the forward plan lives in `docs/NEXT_STEPS.md`.
