<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/media/logo-readme-dark.png">
    <img src="docs/media/logo-readme-light.png" alt="Advegen" width="96" height="96">
  </picture>
</p>

<h3 align="center">Branding built on strategy.</h3>

<p align="center">
  Advegen is a creative marketing agency doing branding in Pakistan, working remotely. Discovery sets the work, scope fits the budget, and every claim has a basis. Services are Branding, SEO and Content.
</p>

<p align="center">
  <a href="https://advegen.vercel.app/">
    <img src="https://img.shields.io/badge/Advegen%20Vercel-Live-3D1A54?style=flat-square&logo=vercel&logoColor=white" alt="Advegen Vercel Live">
  </a>
  <a href="https://advegen-rebuild-9akwcfae7-advegen.vercel.app/">
    <img src="docs/media/badge-building.svg" alt="Current version: in progress" height="28">
  </a>
  <a href="https://github.com/advegen/Advegen-Website-Main">
    <img src="https://img.shields.io/badge/GitHub-Repository-1A1622?style=flat-square&logo=github&logoColor=white" alt="GitHub Repository">
  </a>
  <a href="https://advegen.github.io/advegen-main/">
    <img src="https://img.shields.io/badge/GitHub%20Pages-Legacy%20site-5A2B7A?style=flat-square&logo=githubpages&logoColor=white" alt="GitHub Pages Legacy site">
  </a>
  <a href="https://github.com/advegen/Advegen-Website-Main/releases">
    <img src="https://img.shields.io/badge/Release-v2.0.0%20advegen-9A6B00?style=flat-square" alt="Release v2.0.0-advegen">
  </a>
  <a href="scripts/check-brand.mjs">
    <img src="https://img.shields.io/badge/Brand%20guard-Pass-1E6B6B?style=flat-square" alt="Brand guard Pass">
  </a>
</p>

---

## Live Deployments & Repositories

| Project | Role | Live URL | GitHub Repository |
| :--- | :--- | :--- | :--- |
| **Advegen Website (Main)** | Public site: 15 routes, workspace sidebar shell, Brand Analyzer, contact and waitlist forms | [advegen.vercel.app](https://advegen.vercel.app/) ([advegen-rebuild.vercel.app](https://advegen-rebuild.vercel.app/)) | [`advegen/Advegen-Website-Main`](https://github.com/advegen/Advegen-Website-Main) |
| **Advegen Current Version** | Pre-production build in progress, available for review | [advegen-rebuild-9akwcfae7-advegen.vercel.app](https://advegen-rebuild-9akwcfae7-advegen.vercel.app/) (alias [advegen-preview.vercel.app](https://advegen-preview.vercel.app/)) | Same repository |
| **Advegen GitHub Pages (Legacy)** | Earlier static site hosted on GitHub Pages | [advegen.github.io/advegen-main](https://advegen.github.io/advegen-main/) | [`advegen/advegen-main`](https://github.com/advegen/advegen-main) |
| **Advegen Documentation Mirror** | Public documentation mirror | N/A | [`advegen/advegen-documentation`](https://github.com/advegen/advegen-documentation) |
| **Primary Backup** | Private backup of site history | N/A | [`advegen/advegen-main-backup`](https://github.com/advegen/advegen-main-backup) *(private)* |
| **Shadow Mirror** | Private secondary mirror of the site repository | N/A | [`advegen/advegen-main-shadow`](https://github.com/advegen/advegen-main-shadow) *(private)* |

### Current Build Sync (16 Dec 2026)

- **Build**: local `main` includes the 16 Dec 2026 backend hardening pass and the full website breakdown document `WEBSITE_BREAKDOWN.md`.
- **Production**: [advegen.vercel.app](https://advegen.vercel.app/) and [advegen-rebuild.vercel.app](https://advegen-rebuild.vercel.app/) follow deployment `https://advegen-rebuild-k8c1zdpla-advegen.vercel.app` with signed form tokens, rate limits, `security.txt` and server-rendered contact and waitlist forms.
- **Preview**: [advegen-preview.vercel.app](https://advegen-preview.vercel.app/) follows deployment `https://advegen-rebuild-g672uiuvm-advegen.vercel.app` with signed form tokens, rate limits, `security.txt` and server-rendered contact and waitlist forms.
- **Verified**: all 15 public routes, utility pages, `sitemap.xml`, `robots.txt` and `/.well-known/security.txt` return HTTP 200; unsupported API methods return 405; `/contact/` and `/waitlist/` return `cache-control: no-store` and signed timing tokens; cross-origin POST returns 403; wrong content type returns 415; `/admin/` returns 410; legacy redirects return 301; the retired logo path returns 404.
- **Website breakdown**: see [`WEBSITE_BREAKDOWN.md`](WEBSITE_BREAKDOWN.md) for the full platform document and phased plan.
- **GitHub sync**: repository links remain `advegen/Advegen-Website-Main`; push of local `main` is pending GitHub credentials in this environment.

---

## Website Preview (Desktop & Mobile · Light & Dark Mode)

### Desktop (`1440 × 900`)

| Light Mode | Dark Mode |
| :---: | :---: |
| ![Advegen home in light mode](docs/media/desktop-light.jpg) | ![Advegen home in dark mode](docs/media/desktop-dark.jpg) |

### Mobile (`375 × 812`)

| Light Mode | Dark Mode |
| :---: | :---: |
| <img src="docs/media/mobile-light.jpg" width="280" alt="Advegen mobile home in light mode"> | <img src="docs/media/mobile-dark.jpg" width="280" alt="Advegen mobile home in dark mode"> |

---

## Website Features

- **Unified workspace shell on every route**: a macOS-style right sidebar (`SideNav`) with Workspace, Method, Tools and Contact groups, a compact panel footer (`SiteFooter`), and a horizontal pill navigation below 900px. The sidebar holds the light and dark switch on `/`.
- **15 public routes plus utility surfaces**: Why work with us, Services, Brands built on strategy, Team and three member profiles, Brandvegen, Process, Who we work with, Partners, Brand Analyzer, Resources and Contact, plus noindex legal, waitlist, thanks, 404, 500 and easter-egg pages.
- **Brand Analyzer, local only**: a ten-check logo and marketing checklist that updates the covered count and lists the items still missing; nothing is uploaded, stored or sent; reset returns the count to zero.
- **Status-led proof**: the Brands page carries exact status terms (`In progress`, `Cohort in preparation`, `Completed community project`, `Open`). Further client names, logos and results appear only when publication permission is confirmed.
- **Discovery-first commercial copy**: no fixed packages or prices are published. Every engagement starts with a discovery call that identifies pain points and deliverables, followed by a scope priced to the client's budget.
- **Motion limited by rule**: `src/scripts/motion.ts` adds IntersectionObserver reveal and transform, opacity and colour transitions only, with reduced-motion and no-JS fallbacks. Astro `<ClientRouter />` adds client navigation with hover prefetch.
- **Accessible by default**: one H1 per page, skip link, 2px visible focus rings, 44px touch targets, no horizontal scroll from 320 to 1440 and at 200% text. Contrast is checked against the Final Brand Kit 2026 matrix.
- **Forms with validation and fallback**: `POST /api/contact` and `POST /api/waitlist` use Zod validation, strict same-origin checks, a signed server-rendered timing token, a five-per-minute IP rate limit, a honeypot, a streaming 32KB payload cap and content checks. Draft text persists in session storage. When `FORM_PROVIDER_URL` is unset, both endpoints return HTTP 503 with direct-contact fallback. `/.well-known/security.txt` and `robots.txt` rules are included.
- **Brand guard and release checks**: `npm run check:brand` fails on retired colours, retired fonts or banned effects. `astro check` and `astro build` pass with zero errors and zero warnings.
- **Structured metadata**: canonical, Open Graph, Twitter cards and JSON-LD (`Organization`, `Service`, `Person`, `ProfilePage`, `BreadcrumbList`). The sitemap lists the 15 public URLs; `robots.txt` disallows the utility pages; 301 redirects cover the legacy routes.
- **Performance budget**: LCP 2.0s or less, CLS 0.1 or less, JS 80KB gzip or less. The last recorded audit returned Lighthouse Performance 100 and Accessibility 100 across all audited routes, with CLS 0.00.

---

## Website Site Map

```mermaid
flowchart TD
    Home["/ (Home)"] --> Workspace["Workspace"]
    Home --> Method["Method"]
    Home --> Tools["Tools & Contact"]

    Workspace --> Why["/why-work-with-us/"]
    Workspace --> Services["/services/"]
    Workspace --> Brands["/brands-built-on-strategy/"]
    Workspace --> Team["/team/ and /team/<member>/"]
    Workspace --> Brandvegen["/brandvegen/"]

    Method --> Process["/process/"]
    Method --> Who["/who-we-work-with/"]
    Method --> Partners["/partners/"]

    Tools --> Analyzer["/brand-analyzer/"]
    Tools --> Resources["/resources/"]
    Tools --> Contact["/contact/"]
    Tools --> Utility["/terms/, /privacy/, /waitlist/, /thanks/, /404, /500, /easter-egg/ (noindex)"]
```

| Section | Live Routes | Legacy Redirects (`301`) |
| :--- | :--- | :--- |
| **Core pages** | `/`, `/why-work-with-us/`, `/services/`, `/brands-built-on-strategy/`, `/process/` | `/work/`, `/work/*` -> `/brands-built-on-strategy/`; `/services/branding/`, `/services/seo/`, `/services/content/`, `/what-we-do/` -> `/services/` |
| **Team and programmes** | `/team/`, `/team/muhammad-ali/`, `/team/tooba-sheikh/`, `/team/abdul-hadi/`, `/brandvegen/`, `/partners/`, `/who-we-work-with/` | `/about/`, `/meet-advegen/` -> `/team/`; `/meet-advegen/<member>/`, `/ali-nisar/`, `/abdul-hadi/` -> member profiles |
| **Tools and contact** | `/brand-analyzer/`, `/resources/`, `/contact/` | N/A |
| **Utility and system (noindex)** | `/terms/`, `/privacy/`, `/waitlist/`, `/thanks/`, `/404`, `/500`, `/easter-egg/`, `/admin` (HTTP 410), `/api/contact`, `/api/waitlist`, `/sitemap.xml`, `/robots.txt` | N/A |

---

## Tool Stack

- **Framework & Rendering**: Astro 5.18 with static output, strict TypeScript, `@astrojs/vercel` 9.0.5 adapter, Node.js 22 or later
- **Styling System**: Tailwind CSS v4 through `@tailwindcss/vite` plus `@theme` tokens in `src/styles/global.css`; self-hosted WOFF2 subsets for Boldonse, Plus Jakarta Sans and Playwrite US Trad
- **Content Model**: typed `src/content/*.ts` files for site, home, pages, services, process, teamProfiles, contact, brandvegen, legal, forms, system and the landing page
- **Interaction & Motion**: vanilla TypeScript modules (`brand-analyzer.ts`, `enhance-form.ts`, `motion.ts`, `theme.ts`), Astro `<ClientRouter />` and hover prefetch; reduced-motion and no-JS fallbacks
- **Forms & Validation**: Zod schemas in `src/lib/forms.ts`, signed timing tokens in `src/lib/form-token.ts`, in-memory rate limits in `src/lib/rate-limit.ts`, server routes at `/api/contact` and `/api/waitlist`, provider forwarding with `FORM_PROVIDER_URL` and optional bearer `FORM_PROVIDER_TOKEN`, and HMAC signing with `FORM_SIGNING_SECRET`
- **Brand & Quality Tooling**: `scripts/check-brand.mjs`, `scripts/check-backend.mjs`, `astro check`, `astro build`, `vercel` CLI, static SEO helpers in `src/lib/schema.ts`, `src/pages/sitemap.xml.ts` and `src/pages/robots.txt.ts`
- **Hosting Targets**: Vercel project `advegen/advegen-rebuild`; production aliases `advegen.vercel.app` and `advegen-rebuild.vercel.app`; preview alias `advegen-preview.vercel.app`; legacy GitHub Pages site at `advegen.github.io/advegen-main`

---

## What Is Planned Ahead (Strategic Plan)

- **Visual port and copy freeze**: the 15-page Decision Ledger design direction and copy deck are locked for the next build pass, pending the audit fixes and owner approval.
- **Proof permissions**: confirm publication permission for remaining proof-of-concept brands before any further name, logo or result is added; the Brands page keeps the exact status terms.
- **Brandvegen enrolment details**: publish dates, enrolment and price only after owner confirmation; status remains `Cohort in preparation`.
- **Forms and legal clearance**: set `FORM_PROVIDER_URL`, any required `FORM_PROVIDER_TOKEN` and `FORM_SIGNING_SECRET`, clear legal placeholders, and publish reviewed Terms and Privacy summaries. Select a provider and destination inbox before live delivery.
- **Logo and partner artwork**: replace the supplied raster logo with vector artwork when provided; add partner logos only with approval.
- **SEO programme**: complete the keyword map and sitemap approval, Google Business Profile eligibility check, local SEO focus, content plan, and Search Console, Bing Webmaster and analytics approvals before tracking goes live.
- **Custom domain cutover**: move `advegen.com` DNS only after production passes and the TTL has been lowered.
- **Measurement**: approve a consent-safe event set before any analytics is added. No tracking runs on the site today.

---

## Documentation

| Document | Description |
| :--- | :--- |
| [`ARCHITECTURE.md`](ARCHITECTURE.md) | Source tree, `@theme` tokens, route table, API contracts and `vercel.json` rules |
| [`HANDOFF.md`](HANDOFF.md) | Release `v2.0.0-advegen` lock, Vercel environment sync and post-launch rules |
| [`DEPLOY_RUNBOOK.md`](DEPLOY_RUNBOOK.md) | Preview gate, production gate, DNS cutover and rollback |
| [`docs/audits/`](docs/audits/) | Security, UI/UX, speed, agency and stack review, stress test, bug bounty, backend plan and backend roadmap (16 Dec 2026) |
| [`DESIGN_SPEC.md`](DESIGN_SPEC.md) | Route tree, section inventory, motion and SEO plan from the Final Brand Kit 2026 |
| [`BRAND_AUTHORITY_v2.md`](BRAND_AUTHORITY_v2.md) | Brand Personality v2.0, Final Brand Kit 2026 tokens and voice |
| [`BRAND_AND_COPY.md`](BRAND_AND_COPY.md) | Copy rails, fact base, content model and open `[NEED]` register |
| [`TYPOGRAPHY_SPEC.md`](TYPOGRAPHY_SPEC.md) | Boldonse, Plus Jakarta Sans and Playwrite US Trad rules |
| [`SEO_PLAN_v1.md`](SEO_PLAN_v1.md) | SEO programme stages, keyword map and measurement conditions |
| [`GOVERNANCE_POLICIES.md`](GOVERNANCE_POLICIES.md) | Approval, data, safety and release policies |
| [`STATE.md`](STATE.md) | Step ledger and verification evidence |
| [`CONTEXT.md`](CONTEXT.md) | Repo map, open items, routes, environment keys and Vercel state |
| [`PACKAGE_PLAN.md`](PACKAGE_PLAN.md) | Commercial scope and quote model; no fixed packages |
| [`LICENSE`](LICENSE) | GNU General Public License v3.0 |

---

## Technical Breakdown

Local development requires Node.js 22 or later.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Checks and builds:

```bash
npm run check
npm run check:brand
npm run build
npm run test:backend
```

Deployment flow:

```bash
vercel deploy
vercel --prod
```

Production is gated: run `vercel deploy` first, confirm every route returns HTTP 200, then use `vercel --prod` with owner approval.

| Layer | Technology / Mechanism | Role on the Site |
| :--- | :--- | :--- |
| **Application Core** | Astro 5.18 static output, strict TypeScript | Pre-renders 20 HTML routes plus `sitemap.xml` and `robots.txt`, renders `/contact/` and `/waitlist/` on demand with signed tokens, and bundles the Vercel server function for the form and admin routes |
| **Templates & Copy** | Typed `src/content/*.ts` files | Single source of truth for page copy, metadata, team profiles, statuses and form labels |
| **Styling System** | Tailwind CSS v4 `@theme` tokens, self-hosted WOFF2 fonts | Enforces the Final Brand Kit 2026 palette, type scale, radius scale and hairline; no gradients, shadows, glow, blur, glass or 3D |
| **Layout Shell** | `BaseLayout.astro`, `SideNav.astro`, `SiteFooter.astro` | Right sidebar navigation on desktop, horizontal pill navigation below 900px, skip link, theme switch and reduced-motion support |
| **Interactivity & Motion** | Vanilla TypeScript modules and `<ClientRouter />` | Brand Analyzer count and results, form draft and submit states, reveal motion, theme persistence and link prefetch |
| **Static Delivery** | `@astrojs/vercel` 9.0.5 and `vercel.json` | Clean URLs, 301 redirects, `/admin` rewrites, CSP and security headers, immutable asset caching |
| **SEO & Schema** | `src/lib/schema.ts`, `sitemap.xml.ts`, `robots.txt.ts` | Canonical, Open Graph, Twitter cards, JSON-LD and the 15-URL sitemap |
| **Forms & Data** | `src/lib/forms.ts`, Zod, `/api/contact`, `/api/waitlist` | Server-side validation, spam checks and provider forwarding; no database, accounts or stored profile data |

---

## Known Limitations

- **Form provider not configured**: `FORM_PROVIDER_URL` is unset in Vercel, so both form endpoints return HTTP 503 with direct-contact fallback (phone, WhatsApp, LinkedIn).
- **Signing secret configured**: `FORM_SIGNING_SECRET` is set as a hidden Secret in Vercel for Production and Preview, so deployed timing tokens are HMAC signed. Local development falls back to an unsigned timestamp unless the key is set in `.env.local`.
- **Rate limit scope**: the 5 per minute IP limit runs in memory per serverless function isolate. Add Vercel firewall rules or provider-side limits for a strict global quota.
- **Legal pages are draft-safe**: `/terms/` and `/privacy/` carry `noindex` and a notice pending legal review and placeholder clearance.
- **Raster logo only**: the supplied source logo is a 1000 x 1000 JPEG; the site serves 256 px and 64 px JPEG derivatives. Vector artwork and approved partner logos are still pending.
- **No analytics or tracking**: Google Analytics, Google Search Console, Bing Webmaster Tools and conversion tracking are not approved or installed.
- **Brandvegen details unpublished**: enrolment dates and price are not confirmed and are not published on the site.
- **Proof permissions pending**: further client names, logos and results appear only after publication permission is confirmed; the Brands page shows the approved status terms only.
- **Visual port pending**: the 15-page Decision Ledger mockups are at design stage and not yet implemented in the live build. The current Vercel build is the simplified macOS sidebar shell.
- **Custom domain unchanged**: `advegen.com` DNS still points at the legacy site pending DNS cutover approval.
- **Static content only**: there is no database; form submissions depend on the external provider.

---

## A Note from the Founder

> *(Left empty for now.)*
