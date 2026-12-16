# Advegen Architecture

Technical reference for the rebuilt Advegen site. This document matches the repository at release `v2.0.0-advegen` and is governed by `ADVEGEN_REBUILD_LOCK_v4.3.md`, `BRAND_AUTHORITY_v2.md` and `DESIGN_SPEC.md`.

## Stack and entry points

- Astro 5.18.2 with `output: 'static'` and `@astrojs/vercel` 9.0.5
- React 19 islands through `@astrojs/react` 4.4.2
- Tailwind CSS v4.3.5 through `@tailwindcss/vite` 4.3.5
- TypeScript 5.7.2 strict mode
- Node.js 22 or later
- Site origin configured in `astro.config.mjs`: `https://advegen.com`
- Client router enabled through `<ClientRouter />` in `src/layouts/BaseLayout.astro`
- Prefetch enabled through `prefetch: { prefetchAll: true, defaultStrategy: 'hover' }` in `astro.config.mjs`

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
├── BRAND_AUTHORITY_v2.md
├── TYPOGRAPHY_SPEC.md
├── SEO_PLAN_v1.md
├── GOVERNANCE_POLICIES.md
├── public/assets/fonts/
│   ├── boldonse-latin.woff2
│   ├── boldonse-latin-ext.woff2
│   ├── plus-jakarta-sans-latin.woff2
│   ├── plus-jakarta-sans-latin-ext.woff2
│   ├── playwrite-us-trad-latin.woff2
│   └── playwrite-us-trad-latin-ext.woff2
├── public/assets/logos/advegen-primary-256.jpg
├── public/assets/logos/advegen-primary-64.jpg
├── scripts/check-brand.mjs
└── src/
    ├── components/
    │   ├── home/
    │   │   ├── Faq.astro
    │   │   ├── FinalCta.astro
    │   │   ├── Hero.astro
    │   │   ├── Problem.astro
    │   │   ├── Process.astro
    │   │   ├── SelectedWork.astro
    │   │   └── ServicesOverview.astro
    │   ├── ContactForm.astro
    │   ├── CtaBand.astro
    │   ├── FaqSection.astro
    │   ├── LegalDocument.astro
    │   ├── MemberProfile.astro
    │   ├── MessagePage.astro
    │   ├── PageHero.astro
    │   ├── ServiceDetail.astro
    │   ├── SiteFooter.astro
    │   └── SiteHeader.astro
    ├── content/
    │   ├── about.ts
    │   ├── brandvegen.ts
    │   ├── contact.ts
    │   ├── forms.ts
    │   ├── home.ts
    │   ├── legal.ts
    │   ├── process.ts
    │   ├── services.ts
    │   ├── site.ts
    │   ├── system.ts
    │   ├── teamProfiles.ts
    │   └── work.ts
    ├── layouts/BaseLayout.astro
    ├── lib/
    │   ├── forms.ts
    │   └── schema.ts
    ├── pages/
    │   ├── api/contact.ts
    │   ├── api/waitlist.ts
    │   ├── meet-advegen/abdul-hadi.astro
    │   ├── meet-advegen/index.astro
    │   ├── meet-advegen/muhammad-ali.astro
    │   ├── meet-advegen/tooba-sheikh.astro
    │   ├── services/branding.astro
    │   ├── services/content.astro
    │   ├── services/index.astro
    │   ├── services/seo.astro
    │   ├── admin.ts
    │   ├── admin/[...path].ts
    │   ├── index.astro
    │   ├── 404.astro
    │   ├── 500.astro
    │   ├── brandvegen/index.astro
    │   ├── contact/index.astro
    │   ├── easter-egg/index.astro
    │   ├── privacy/index.astro
    │   ├── robots.txt.ts
    │   ├── sitemap.xml.ts
    │   ├── terms/index.astro
    │   ├── thanks/index.astro
    │   ├── waitlist/index.astro
    │   └── work/index.astro
    ├── scripts/enhance-form.ts
    └── styles/global.css
```

`_legacy/` was removed on 16 Dec 2026 after the rebuild passed verification and the pre-rebuild backup and `legacy-v1` branch were confirmed. `_design_refs/` (brand reference PDF and PNG slices) remains excluded from git and deployment. `dist/`, `.astro/` and `.vercel/` are ignored build output. Audit reports live in `docs/audits/`.

## `@theme` tokens and typography

`src/styles/global.css` is the single source for palette, radius, type and font tokens. The brand guard `scripts/check-brand.mjs` fails if locked values drift.

### Colour tokens in `@theme`

| Token | Value | Role |
| --- | --- | --- |
| `--color-royal-purple` | `#3D1A54` | Primary brand colour, links, focus rings on light |
| `--color-deep-plum` | `#240E33` | Inverse surfaces, footer, hero |
| `--color-saffron` | `#F5B82E` | Accent, primary CTA fill with Charcoal text |
| `--color-ochre` | `#9A6B00` | Accessible small-text twin on light |
| `--color-charcoal` | `#1A1622` | Body text on light, text on Saffron |
| `--color-soft-lilac` | `#F4EFF8` | Quiet surfaces and cards |
| `--color-lilac-paper` | `#FAF8FC` | Page background |
| `--color-velvet-violet` | `#5A2B7A` | Secondary token where contrast passes |
| `--color-deep-teal` | `#1E6B6B` | Charts and success states only |
| `--color-brick-red` | `#B83A3A` | Error states only |
| `--color-white` | `#FFFFFF` | Primary light surface |
| `--color-hairline` | `#E4E2E7` | 1px neutral divider |

Semantic variables in `:root` map these to `--color-bg-primary`, `--color-bg-secondary`, `--color-bg-inverse`, `--color-text-primary`, `--color-text-muted`, `--color-accent`, `--color-border`, `--color-error` and `--color-success`. Derived CTA luminance steps `--color-saffron-hover` (`#DDA629`) and `--color-saffron-pressed` (`#C49325`) follow Brand Authority v2.0 section 4.

### Radius tokens

`--radius-xs: 4px`, `--radius-sm: 7px`, `--radius-md: 11px`, `--radius-lg: 18px`, `--radius-xl: 29px`, `--radius-pill: 9999px`. No other radius values are permitted.

### Font and text tokens

- `@font-face` definitions load self-hosted WOFF2 subsets from `/assets/fonts/` with `font-display: swap` and explicit Unicode ranges.
- `--font-display`: Boldonse, weight 400.
- `--font-body` and `--font-label`: Plus Jakarta Sans, variable weight 200 to 800.
- `--font-cursive`: Playwrite US Trad, variable weight 100 to 400.
- Text scale: `--text-display`, `--text-h1`, `--text-h2`, `--text-h3`, `--text-body`, `--text-small`, `--text-label`, each with a paired line-height token.
- Layout shell: `.container` max width 1200px, `.grid-shell` 4 columns below 900px and 12 columns at 900px and above.
- Motion: `transform`, `opacity` and colour only; `prefers-reduced-motion` disables transitions, animations, smooth scrolling and root view transitions.
- Surface rules: flat editorial layout with no gradients, shadows, glow, blur, glass, 3D or bevels.

## Route tree

### Public routes, indexable

| Route | File |
| --- | --- |
| `/` | `src/pages/index.astro` |
| `/meet-advegen/` | `src/pages/meet-advegen/index.astro` |
| `/meet-advegen/muhammad-ali/` | `src/pages/meet-advegen/muhammad-ali.astro` |
| `/meet-advegen/tooba-sheikh/` | `src/pages/meet-advegen/tooba-sheikh.astro` |
| `/meet-advegen/abdul-hadi/` | `src/pages/meet-advegen/abdul-hadi.astro` |
| `/work/` | `src/pages/work/index.astro` |
| `/services/` | `src/pages/services/index.astro` |
| `/services/branding/` | `src/pages/services/branding.astro` |
| `/services/seo/` | `src/pages/services/seo.astro` |
| `/services/content/` | `src/pages/services/content.astro` |
| `/contact/` | `src/pages/contact/index.astro` |
| `/brandvegen/` | `src/pages/brandvegen/index.astro` |

### Unlisted utility routes, noindex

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
| `/sitemap.xml` | `src/pages/sitemap.xml.ts` | Prerendered XML listing the 12 public routes |
| `/robots.txt` | `src/pages/robots.txt.ts` | Prerendered text; allows `/`, disallows `/waitlist/`, `/thanks/`, `/easter-egg/` and `/api/`, references `https://advegen.com/sitemap.xml` |
| `/.well-known/security.txt` | `public/.well-known/security.txt` | Static security contact file with canonical URL, English language and 2027-12-16 expiry |
| `/contact/` | `src/pages/contact/index.astro` | Server-rendered page, `prerender = false`, `Cache-Control: no-store`, signed form token |
| `/waitlist/` | `src/pages/waitlist/index.astro` | Server-rendered page, `prerender = false`, `Cache-Control: no-store`, signed form token |
| `POST /api/contact` | `src/pages/api/contact.ts` | Server route, `prerender = false` |
| `POST /api/waitlist` | `src/pages/api/waitlist.ts` | Server route, `prerender = false` |
| `/admin` and `/admin/*` | `src/pages/admin.ts`, `src/pages/admin/[...path].ts` | Server route, `ALL` returns HTTP 410 with `Cache-Control: no-store` and `X-Robots-Tag: noindex` |

Built output contains 19 HTML routes plus `/sitemap.xml`, `/robots.txt` and the Vercel server function. Shared layout `src/layouts/BaseLayout.astro` renders metadata, canonical URL, Open Graph and Twitter tags, `Organization` JSON-LD, `<ClientRouter />`, font preloads, skip link, `SiteHeader`, `main#main` and `SiteFooter`. Structured data builders live in `src/lib/schema.ts`.

## API contracts

`src/lib/forms.ts` exports `handleFormRequest`, shared by `src/pages/api/contact.ts` and `src/pages/api/waitlist.ts`. Both endpoints accept `POST` only.

### Request format

- `/contact/` and `/waitlist/` render on demand with `Cache-Control: no-store` and embed a server-signed `startedAt` token bound to the form kind. Signing uses HMAC-SHA256 through Web Crypto with `FORM_SIGNING_SECRET`; without the secret a numeric timestamp fallback is rendered.
- Accepted media types are exactly `application/x-www-form-urlencoded` and `multipart/form-data`, parsed before parameters. Other types return HTTP 415.
- Maximum body size is 32,000 bytes, enforced by a streaming read after the declared `Content-Length` check. Larger values return HTTP 413. Uploaded files and payloads over 32 fields are rejected.
- Rate limit: 5 POST requests per 60 seconds per hashed client IP and form kind. Excess requests return HTTP 429 with `Retry-After`. Limits are held in memory per serverless isolate.
- Same-origin check: `Origin` or `Referer` must be present and its host must match `X-Forwarded-Host` or the request host. `Sec-Fetch-Site` values `cross-site` and `same-site` return HTTP 403.
- Spam protection: a non-empty `companyFax` honeypot returns HTTP 400; `startedAt` must verify against the signing secret, match the form kind and be between 1.2 seconds and 24 hours old. Control characters, CR or LF in single-line fields, and more than 5 links in text fields return HTTP 400. Hidden fields are removed before validation.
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

Environment keys are server-only and read from `process.env` first, then `import.meta.env`:

| Key | Required | Use |
| --- | --- | --- |
| `FORM_PROVIDER_URL` | Yes for live delivery | Provider or webhook endpoint. Missing or invalid returns HTTP 503 with fallback. |
| `FORM_PROVIDER_TOKEN` | Optional | Sent as `Authorization: Bearer <token>` when present. |
| `FORM_SIGNING_SECRET` | Recommended | Signs form timing tokens with HMAC-SHA256. Without it, timing tokens fall back to unsigned numeric timestamps. |

The endpoint sends `POST` with `Content-Type: application/json` and body:

```json
{
  "form": "contact",
  "submittedAt": "2026-12-15T00:00:00.000Z",
  "data": {}
}
```

`form` is `contact` or `waitlist`; `submittedAt` is an ISO timestamp; `data` is the validated payload. The request has an 8 second abort timeout. A non-OK response or network error returns HTTP 502 with fallback.

### Responses

- JSON clients (request `Accept` includes `application/json`): success returns HTTP 200 with `{ "ok": true, "message": "..." }`; failure returns `{ "ok": false, "error": "<validation|origin|spam|rate_limit|provider|server>", "message": "...", "errors": { ... } }`. Error responses use `Cache-Control: no-store`, `X-Content-Type-Options: nosniff`, `X-Robots-Tag: noindex` and `Referrer-Policy: no-referrer`. Unknown failures return a generic HTTP 500 without details.
- Native form submissions: success returns HTTP 303 with relative `Location: /thanks/`. Failures return an escaped HTML error page with the matching status, `Cache-Control: no-store`, a restrictive CSP and a `noindex` meta tag.
- Structured logs emit only event name, form kind, status and error code. Field values, raw IP addresses and user agents are not logged.
- Client enhancement in `src/scripts/enhance-form.ts` sends fetch requests, shows inline status, persists draft fields in `sessionStorage` under `advegen:draft:contact` and `advegen:draft:waitlist`, excludes consent, honeypot and token fields, restores empty fields on load and clears drafts on success. It leaves the server-rendered token intact. Without JavaScript, forms submit natively.

## `vercel.json` rules

- `cleanUrls: true`
- Legacy redirects, each with a 301 status code, for both trailing-slash and non-slash sources:
  - `/about/` and `/about` to `/meet-advegen/`
  - `/team/` and `/team` to `/meet-advegen/`
  - `/ali-nisar/` and `/ali-nisar` to `/meet-advegen/muhammad-ali/`
  - `/abdul-hadi/` and `/abdul-hadi` to `/meet-advegen/abdul-hadi/`
  - `/work/brand-breakdowns/`, `/work/advegen-website/`, `/work/advegen-method/` and `/work/extreme-commerce/`, plus their non-slash forms, to `/work/`
- Rewrites: `/admin/` and `/admin/:path*` to `/admin`
- Headers on `/(.*)`:
  - `Content-Security-Policy`: `default-src 'self'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'; img-src 'self' data:; font-src 'self'; style-src 'self' 'unsafe-inline'; script-src 'self'; object-src 'none'`
  - `Strict-Transport-Security`: `max-age=63072000; includeSubDomains; preload`
  - `X-Content-Type-Options`: `nosniff`
  - `X-Frame-Options`: `DENY`
  - `Referrer-Policy`: `strict-origin-when-cross-origin`
  - `Permissions-Policy`: `camera=(), microphone=(), geolocation=(), payment=(), usb=()`
- Headers on `/assets/(.*)`:
  - `Cache-Control`: `public, max-age=31536000, immutable`

## Operational notes

- `npm run build` emits `dist/` and `.vercel/output/`; static routes are pre-rendered and `/contact/`, `/waitlist/`, the API routes and the admin routes are bundled into the Vercel server function.
- `npm run check` runs Astro and TypeScript checks with zero errors, warnings and hints.
- `npm run check:brand` validates locked brand tokens and fonts.
- `npm run test:backend` starts a mock provider and dev server and verifies methods, validation, origin, token signing, payload limits, spam checks, provider forwarding, native redirect, rate limit, security.txt and log privacy.
- `public/.well-known/security.txt` is copied to the static output and served from `/.well-known/security.txt`.
- `.env.example` contains blank placeholders for `FORM_PROVIDER_URL`, `FORM_PROVIDER_TOKEN` and `FORM_SIGNING_SECRET` only. Supabase is not used (Step 4.1 N/A).
- Legacy routes, schema, sitemap and metadata were audited in Step 5.5; see `STATE.md` for recorded results.
