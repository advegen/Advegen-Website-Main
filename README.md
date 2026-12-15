# Advegen Website

Static marketing site for Advegen, built with Astro 5, React islands, Tailwind CSS v4 and the Vercel adapter. The site is a clean-slate rebuild governed by `ADVEGEN_REBUILD_LOCK_v4.3.md`, `BRAND_AUTHORITY_v2.md` and `DESIGN_SPEC.md`.

## Requirements

- Node.js 22 or later (`engines.node` is `>=22`)
- npm
- Vercel CLI for deployment and environment sync

## Project structure

```text
.
├── src/
│   ├── components/       Shared UI, home sections and form components
│   ├── content/          Typed copy and content files
│   ├── layouts/          Base layout with metadata, schema and router
│   ├── lib/              Form handling and JSON-LD schema helpers
│   ├── pages/            Astro routes, API endpoints, sitemap, robots and admin
│   ├── scripts/          Progressive form enhancement and draft persistence
│   └── styles/           Tailwind v4 @theme tokens and global CSS
├── public/assets/
│   ├── fonts/            Self-hosted WOFF2 font subsets
│   └── logos/            Supplied header and footer logo mark
├── scripts/
│   └── check-brand.mjs   Brand palette, font and token guard
├── astro.config.mjs      Astro, React, Tailwind and Vercel configuration
├── vercel.json           Clean URLs, redirects, rewrites, headers and caching
├── tsconfig.json         Strict TypeScript configuration
├── .env.example          Blank environment variable template
└── package.json          Scripts and dependencies
```

Key routes:

- Public: `/`, `/meet-advegen/`, `/meet-advegen/<member>/`, `/work/`, `/services/`, `/services/<service>/`, `/contact/`, `/brandvegen/`
- Unlisted utility: `/terms/`, `/privacy/`, `/waitlist/`, `/thanks/`, `/404`, `/500`, `/easter-egg/`
- Server routes: `/api/contact`, `/api/waitlist`, `/admin` (HTTP 410)
- Generated static files: `/sitemap.xml`, `/robots.txt`

`_legacy/` holds quarantined legacy v1 files and `_design_refs/` holds brand reference material. Both are ignored by git and excluded from deployment.

## Setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

The local development server starts from `astro dev`. Set any required values in `.env.local`, which is ignored by git. Do not commit `.env` or `.env.local`.

## Commands

| Command | Action |
| --- | --- |
| `npm run dev` | Start the Astro development server |
| `npm run build` | Build static pages, static endpoints and the Vercel server function |
| `npm run preview` | Preview the production build locally |
| `npm run check` | Run Astro and TypeScript checks |
| `npm run check:brand` | Run the brand token guard |

Before handing off a change, run:

```bash
npm run check
npm run check:brand
npm run build
```

## Environment variables

Only two environment keys are active. Both are server-only and must never carry `PUBLIC_` prefixes or client exposure.

| Key | Required | Purpose |
| --- | --- | --- |
| `FORM_PROVIDER_URL` | Yes for live forms | Endpoint of the approved form provider or webhook. When unset, `/api/contact` and `/api/waitlist` return HTTP 503 with a direct-contact fallback. |
| `FORM_PROVIDER_TOKEN` | Optional | Bearer token sent to the provider when it requires authentication. |

The form endpoints validate submissions with Zod, enforce same-origin checks, a honeypot, a minimum fill time and a 32KB payload cap, then forward `{ form, submittedAt, data }` as JSON. Native posts redirect to `/thanks/` on success. Client-side posts show inline success or error states.

Supabase is not used in this project (Step 4.1 N/A), so no Supabase keys are configured. Do not add analytics, tracking or other keys without approval.

Values in `.env.example` are blank placeholders. Never store real secrets, provider URLs, tokens or credentials in committed files.

## Vercel CLI deployment flow

Vercel CLI is not bundled with this repository. Install it globally or run it through `npx vercel`.

```bash
npm install -g vercel
vercel login
vercel link
```

Link the local directory to the Advegen Vercel project when prompted. Linking creates `.vercel/`, which is ignored by git.

Sync environment variables for the required Vercel environments (Development, Preview, Production):

```bash
vercel env add FORM_PROVIDER_URL
vercel env add FORM_PROVIDER_TOKEN
vercel env ls
```

Add `FORM_PROVIDER_TOKEN` only if the provider requires bearer authentication. Pull values for local verification when needed:

```bash
vercel env pull .env.local
```

Run checks and a local build before deploying:

```bash
npm run check
npm run check:brand
npm run build
```

Deploy a preview and smoke test the returned preview URL:

```bash
vercel deploy
```

Confirm HTTP 200 on every public route and check the form endpoints with a configured provider. Record the preview URL in `CONTEXT.md`. Production deployment is gated: obtain explicit approval, then run:

```bash
vercel --prod
```

Verify live routes, record the production URL in `CONTEXT.md` and tag the release `v2.0.0-advegen`. Follow `ARCHITECTURE.md` and the deploy runbook for the full preview, production, DNS and rollback gates.

## Notes

- Build output is written to `dist/` and `.vercel/output/`; both are ignored by git.
- `vercel.json` sets clean URLs, legacy 301 redirects, `/admin` rewrites, security headers and immutable asset caching.
- Brand tokens, fonts, radius scale and colour rules live in `src/styles/global.css` and are checked by `scripts/check-brand.mjs`.
- Governance and planning documents: `STATE.md`, `CONTEXT.md`, `DESIGN_SPEC.md`, `TYPOGRAPHY_SPEC.md`, `SEO_PLAN_v1.md`, `BRAND_AUTHORITY_v2.md` and `GOVERNANCE_POLICIES.md`.
