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
  <a href="https://advegen-preview.vercel.app/">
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
| **Advegen Website (Main)** | Public site: 15 routes, Advegen OS sidebar shell, Brand Analyzer, contact and waitlist forms | [advegen.vercel.app](https://advegen.vercel.app/) ([advegen-rebuild.vercel.app](https://advegen-rebuild.vercel.app/)) | [`advegen/Advegen-Website-Main`](https://github.com/advegen/Advegen-Website-Main) |
| **Advegen Current Version** | Pre-production build in progress, available for review | [advegen-preview.vercel.app](https://advegen-preview.vercel.app/) | Same repository |
| **Advegen GitHub Pages (Legacy)** | Earlier static site hosted on GitHub Pages | [advegen.github.io/advegen-main](https://advegen.github.io/advegen-main/) | [`advegen/advegen-main`](https://github.com/advegen/advegen-main) |
| **Advegen Documentation Mirror** | Public documentation mirror | N/A | [`advegen/advegen-documentation`](https://github.com/advegen/advegen-documentation) |
| **Primary Backup** | Private backup of site history | N/A | [`advegen/advegen-main-backup`](https://github.com/advegen/advegen-main-backup) *(private)* |
| **Shadow Mirror** | Private secondary mirror of the site repository | N/A | [`advegen/advegen-main-shadow`](https://github.com/advegen/advegen-main-shadow) *(private)* |

### Current Build Sync (18 Dec 2026)

- **Build**: local `main` adds the cricket squad hierarchy on `/team/` on top of the footer compliance fix `e99fac0`, the Pass 7 team profiles release `ea185a7` and the Pass 8 eight-member team hotfix `9223640`. `/team/` now renders four tiers of two cards — Captain & Management, Top Order · Strategy, Middle Order · Brand & Voice, Finishers · Build & UX — each with a jersey number, position tag, linked full name, role, archetype and bottom tagline, one name per line and no overlap. The flat `Advegen` wordmark still uses an 8% white fill with no gradient or fade, the footer CTA arrow still uses Saffron with Charcoal ink, and the footer stack stays `HOME`, `ABOUT`, `SERVICES`, `WORKS`, `BLOGS`, `CONTACT`.
- **Production**: [advegen.vercel.app](https://advegen.vercel.app/), [advegen-rebuild.vercel.app](https://advegen-rebuild.vercel.app/) and [advegen-rebuild-advegen.vercel.app](https://advegen-rebuild-advegen.vercel.app/) all follow production deployment `https://advegen-rebuild-61znngj6o-advegen.vercel.app` for commit `0d01da4`. All hosts verified HTTP 200 on `/team/`, all eight team profiles, the 20 public routes, footer destinations, sitemap, robots and APIs.
- **Preview**: [advegen-preview.vercel.app](https://advegen-preview.vercel.app/) follows preview deployment `https://advegen-rebuild-j6fvxniwk-advegen.vercel.app` for commit `0d01da4`.
- **Verified**: `npm run check` passes with 0 errors, 0 warnings and 2 pre-existing hints in `src/pages/services/index.astro`; `npm run check:brand`, `npm run check:design`, `npm run test:qa` (25 prerendered routes, 2 server routes, 3 APIs) and `npm run build` pass. All four hosts verified 200 on the 20 public routes, `404` on `/does-not-exist/`, `301` on `/work/` and `/about/`, `410` on `/admin/`, `noindex` on `/terms/` and `/privacy/`, HSTS, contact `no-store`, admin `X-Robots-Tag: noindex`, 17 sitemap URLs and clean HTTP 503 form fallback.
- **Website breakdown**: see [`WEBSITE_BREAKDOWN.md`](WEBSITE_BREAKDOWN.md) for the full platform document and phased plan.
- **Next steps**: see [`docs/NEXT_STEPS.md`](docs/NEXT_STEPS.md) for the prioritised forward plan.
- **GitHub sync**: `advegen/Advegen-Website-Main` `main` is synced with local `main` through `0d01da4`; the previous remote main was preserved on `archive/pre-rebuild-main-20261216` and tag `v2.0.0-advegen` is pushed.
- **Backup**: local iteration backups `/data/backups/iterations/advegen-rebuild-20261218T200615Z-e1fa0d2.tar.gz` (team hotfix pre-release), `/data/backups/iterations/advegen-rebuild-20261218T200931Z-9223640.tar.gz`, `/data/backups/iterations/advegen-rebuild-20261218T205139Z-7e43810.tar.gz` (footer fix pre-release) and `/data/backups/iterations/advegen-rebuild-20261218T210106Z-1a4af6a.tar.gz` (squad hierarchy pre-release) with `.bundle` and `.sha256` verified with `sha256sum -c`; Google Drive upload skipped because the `gdrive:` rclone remote is not configured.

---

## Website Preview (Desktop & Mobile)

### Desktop (`1440 × 900`)

![Advegen home on desktop](docs/media/v4.6/home-desktop.jpg)

### Mobile (`390 × 844`)

<img src="docs/media/v4.6/home-mobile.jpg" width="280" alt="Advegen mobile home">

Full-site desktop and mobile screenshots are compiled in [`docs/media/ADVEGEN_WEBSITE_FULL_SCREENSHOTS_v4.6.pdf`](docs/media/ADVEGEN_WEBSITE_FULL_SCREENSHOTS_v4.6.pdf).

---

## Website Features

- **Advegen OS shell with the Decision Ledger**: every route uses the right-hand `SideNav` with the brand mark, a compact 192px to 216px width, and one flat seven-link navigation list (Home, Services, Brands, Team, Brandvegen, Brand Analyzer, Contact) with 6px spacing and no sidebar scrollbar. Secondary pages sit in the grouped More pages footer directory. A first-visit boot screen runs once per tab session with reduced-motion and no-JS fallbacks. Fluid scaling spans 320px to 1920px with a 1680px shell cap.
- **20 public routes plus utility surfaces**: Why work with us, Services, Brands built on strategy, Team and eight member profiles, Brandvegen, Process, Who we work with, Partners, Brand Analyzer, Resources and Contact, plus noindex legal, waitlist, thanks, 404, 500 and easter-egg pages.
- **Design identity from one source**: `src/content/design.json` and `src/content/design.ts` define the colour, font, radius, spacing, layout, motion and control tokens, generate the root CSS variables injected by `BaseLayout`, and power `GET /api/design` and `npm run check:design`.
- **Service pillars, quote and roadmap**: core services are three flat list rows, each with summary, a visible "Three pillars" label and three bullets. The on-demand panel pairs a dark block with a transparent quote block. The process uses a connected roadmap with arrows, dots and colour bleed blobs on home, services and process.
- **Brand Analyzer, local only**: a 12-check gap check covering links (4), logo (3) and brand kit categories (5) that updates the covered count, progress, gauge and gap list; files are read on the device only and nothing is uploaded, stored or sent; reset clears the materials.
- **Status-led proof**: the Brands page carries exact status terms (`In progress`, `Cohort in preparation`, `Completed community project`, `Open`). Further client names, logos and results appear only when publication permission is confirmed.
- **Discovery-first commercial copy**: no fixed packages or prices are published. Every engagement starts with a discovery call that identifies pain points and deliverables, followed by a scope priced to the client's budget.
- **Motion limited by rule**: `src/scripts/motion.ts` applies a load-time reveal animation, and transitions cover transform, opacity and colour only, with reduced-motion and no-JS fallbacks. Astro `<ClientRouter />` adds client navigation with hover prefetch.
- **Quick search and command palette**: the sidebar includes a client-side service and resource quick search with a keyboard shortcut, and `Cmd/Ctrl+K` opens a command palette for routes and actions such as copy link, print and appearance toggle. Both use typed local content with no new dependency.
- **Contextual enquiry path**: each service route carries an enquiry action that opens `/contact/?service=<service>` with the service preselected and deliverables prefilled. Contact and waitlist pages show a static status panel for common questions.
- **Share, reading and proof tools**: resources and service pages carry copy-link and native share actions; long pages show reading progress and a table of contents; Brands built on strategy can filter projects by status; Brand Analyzer exports the 12-check gap list as a text file locally.
- **Appearance and print**: the 3-theme system cycles `light-yellow` (default), `light-purple` and `purple-dark` using locked palette tokens only, persisted in `localStorage` key `advegen:appearance` with a pre-paint restore script under the strict CSP, per-button binding and no flash across ClientRouter navigation. Print styles keep pages light and hide the sidebar.
- **Accessible by default**: one H1 per page, skip link, 2px visible focus rings, 44px touch targets, no horizontal scroll from 320 to 1440 and at 200% text. Contrast is checked against the Final Brand Kit 2026 matrix.
- **Forms with validation and fallback**: `POST /api/contact` and `POST /api/waitlist` use Zod validation, strict same-origin checks, a signed single-use server-rendered timing token, a five-per-minute IP rate limit applied after cheap request checks, a honeypot, a streaming 32KB payload cap, duplicate-field rejection and content checks. Draft text persists in session storage. Provider delivery requires HTTPS outside local development, refuses redirects, retries once on network or 5xx failure, validates the JSON acknowledgement and sends an idempotency key. When `FORM_PROVIDER_URL` is unset, both endpoints return HTTP 503 with direct-contact fallback. `/.well-known/security.txt` and `robots.txt` rules are included.
- **Brand guard and release checks**: `npm run check:brand` fails on retired colours, retired fonts or banned effects. `astro check` and `astro build` pass with zero errors and zero warnings.
- **Structured metadata**: canonical, Open Graph, Twitter cards and JSON-LD (`Organization`, `Service`, `Person`, `ProfilePage`, `BreadcrumbList`). The sitemap currently lists 17 URLs; `robots.txt` disallows the utility pages; 301 redirects cover the legacy routes.
- **Performance budget**: LCP 2.0s or less, CLS 0.1 or less, JS 80KB gzip or less. The last recorded audit returned Lighthouse Performance 100 and Accessibility 100 across all audited routes, with CLS 0.00.

---

## Website Site Map

```mermaid
flowchart TD
    Home["/ (Home)"] --> Core["Core pages"]
    Home --> Method["Method"]
    Home --> Tools["Tools & Contact"]

    Core --> Why["/why-work-with-us/"]
    Core --> Services["/services/"]
    Core --> Brands["/brands-built-on-strategy/"]
    Core --> Team["/team/ and /team/<member>/"]
    Core --> Brandvegen["/brandvegen/"]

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
| **Team and programmes** | `/team/`, `/team/muhammad-ali/`, `/team/tooba-sheikh/`, `/team/abdul-hadi/`, `/team/fatima/`, `/team/kanza/`, `/team/awais-fahad/`, `/team/uzair-ahmad/`, `/team/syed-imad-alam/`, `/brandvegen/`, `/partners/`, `/who-we-work-with/` | `/about/`, `/meet-advegen/` -> `/team/`; `/meet-advegen/<member>/`, `/ali-nisar/`, `/abdul-hadi/` -> `/team/` |
| **Tools and contact** | `/brand-analyzer/`, `/resources/`, `/contact/` | N/A |
| **Utility and system (noindex)** | `/terms/`, `/privacy/`, `/waitlist/`, `/thanks/`, `/404`, `/500`, `/easter-egg/`, `/admin` (HTTP 410), `/api/contact`, `/api/waitlist`, `/sitemap.xml`, `/robots.txt` | N/A |

---

## Tool Stack

- **Framework & Rendering**: Astro 5.18 with static output, strict TypeScript, `@astrojs/vercel` 9.0.5 adapter, Node.js 22 or later
- **Styling System**: Tailwind CSS v4 through `@tailwindcss/vite` for reset and utility layers plus Decision Ledger CSS custom properties in `src/styles/global.css`; root tokens come from `src/content/design.json` and `src/content/design.ts`; self-hosted WOFF2 subsets for Boldonse and Plus Jakarta Sans
- **Content Model**: typed `src/content/*.ts` files and `src/content/design.json` for site, home, pages, services, process, teamProfiles, contact, brandvegen, legal, forms, system, os and design identity
- **Interaction & Motion**: vanilla TypeScript modules (`brand-analyzer.ts`, `enhance-form.ts`, `motion.ts`, `sidebar.ts`, `os.ts`) plus external `public/scripts/os-boot.js`, Astro `<ClientRouter />` and hover prefetch; reduced-motion and no-JS fallbacks
- **Forms & Validation**: Zod schemas in `src/lib/forms.ts`, signed single-use timing tokens in `src/lib/form-token.ts`, server-only environment reading in `src/lib/env.ts`, in-memory rate limits in `src/lib/rate-limit.ts`, server routes at `/api/contact` and `/api/waitlist`, provider forwarding with `FORM_PROVIDER_URL` and optional bearer `FORM_PROVIDER_TOKEN`, and HMAC signing with `FORM_SIGNING_SECRET`
- **Brand & Quality Tooling**: `scripts/check-brand.mjs`, `scripts/check-design.mjs`, `scripts/check-backend.mjs`, `astro check`, `astro build`, `vercel` CLI, static SEO helpers in `src/lib/schema.ts`, `src/pages/sitemap.xml.ts` and `src/pages/robots.txt.ts`
- **Hosting Targets**: Vercel project `advegen/advegen-rebuild`; production aliases `advegen.vercel.app`, `advegen-rebuild.vercel.app` and `advegen-rebuild-advegen.vercel.app`; preview alias `advegen-preview.vercel.app`; legacy GitHub Pages site at `advegen.github.io/advegen-main`

---

## Why This Build Holds

- **Decision Ledger design live**: the 15-page Decision Ledger layout from `/data/outputs/advegen-design/mockups/full/` is implemented across all public routes, with the Advegen OS sidebar, service pillar list, transparent quote, connected roadmap, design identity source and fluid scaling added on 16 Dec 2026. `DESIGN_SPEC.md` v2.0 records the current design.
- **Proof permissions**: confirm publication permission for remaining proof-of-concept brands before any further name, logo or result is added; the Brands page keeps the exact status terms (`In progress`, `Cohort in preparation`, `Completed community project`, `Open`).
- **Brandvegen enrolment details**: publish dates, enrolment and price only after owner confirmation; status remains `Cohort in preparation`.
- **Forms and legal clearance**: set `FORM_PROVIDER_URL` and any required `FORM_PROVIDER_TOKEN`, clear legal placeholders, and publish reviewed Terms and Privacy summaries. Select a provider and destination inbox before live delivery. `FORM_SIGNING_SECRET` is already set in Vercel for Production and Preview.
- **Logo and partner artwork**: replace the supplied raster logo with vector artwork when provided; add partner logos only with approval.
- **SEO programme**: complete the keyword map and sitemap approval, Google Business Profile eligibility check, local SEO focus, content plan, and Search Console, Bing Webmaster and analytics approvals before tracking goes live.
- **Custom domain cutover**: move `advegen.com` DNS only after production passes and the TTL has been lowered.
- **Measurement**: approve a consent-safe event set before any analytics is added. No tracking runs on the site today.

Full prioritised detail lives in [`docs/NEXT_STEPS.md`](docs/NEXT_STEPS.md).

---

## Documentation

| Document | Description |
| :--- | :--- |
| [`ARCHITECTURE.md`](ARCHITECTURE.md) | Source tree, Decision Ledger tokens and shell, route table, client scripts, API contracts and `vercel.json` rules |
| [`HANDOFF.md`](HANDOFF.md) | Release `v2.0.0-advegen` lock, Vercel environment sync and post-launch rules |
| [`DEPLOY_RUNBOOK.md`](DEPLOY_RUNBOOK.md) | Preview gate, production gate, DNS cutover and rollback |
| [`docs/NEXT_STEPS.md`](docs/NEXT_STEPS.md) | Prioritised forward plan from the current build |
| [`WEBSITE_BREAKDOWN.md`](WEBSITE_BREAKDOWN.md) | Full platform reference and phased plan |
| [`ADVEGEN_OS_WEBSITE.md`](ADVEGEN_OS_WEBSITE.md) | Complete reference for the Advegen OS shell, routes, content model and backend |
| [`docs/audits/`](docs/audits/) | Security, UI/UX, speed, agency and stack review, stress test, bug bounty, backend plan, backend roadmap and design identity audit (16 Dec 2026) |
| [`DESIGN_SPEC.md`](DESIGN_SPEC.md) | Decision Ledger design specification v2.0: routes, shell, pages, analyzer and scaling |
| [`BRAND_AUTHORITY_v2.md`](BRAND_AUTHORITY_v2.md) | Brand Personality v2.0, Final Brand Kit 2026 tokens and voice |
| [`BRAND_AND_COPY.md`](BRAND_AND_COPY.md) | Copy rails, fact base, content model and open `[NEED]` register |
| [`TYPOGRAPHY_SPEC.md`](TYPOGRAPHY_SPEC.md) | Boldonse and Plus Jakarta Sans site type rules; Playwrite US Trad archive record |
| [`SEO_PLAN_v1.md`](SEO_PLAN_v1.md) | SEO programme stages, keyword map and measurement conditions |
| [`GOVERNANCE_POLICIES.md`](GOVERNANCE_POLICIES.md) | Approval, data, safety and release policies |
| [`STATE.md`](STATE.md) | Step ledger and verification evidence |
| [`CONTEXT.md`](CONTEXT.md) | Repo map, open items, routes, environment keys and Vercel state |
| [`PACKAGE_PLAN.md`](PACKAGE_PLAN.md) | Commercial scope and quote model; no fixed packages |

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
npm run check:design
npm run test:backend
npm run build
```

Deployment flow:

```bash
vercel deploy
vercel --prod
```

Production is gated: run `vercel deploy` first, confirm every route returns HTTP 200, then use `vercel --prod` with owner approval.

| Layer | Technology / Mechanism | Role on the Site |
| :--- | :--- | :--- |
| **Application Core** | Astro 5.18 static output, strict TypeScript | Pre-renders 25 HTML routes plus `sitemap.xml` and `robots.txt`, renders `/contact/` and `/waitlist/` on demand with signed tokens, and bundles the Vercel server function for the form and admin routes |
| **Templates & Copy** | Typed `src/content/*.ts` files | Single source of truth for page copy, metadata, team profiles, statuses and form labels |
| **Styling System** | Tailwind CSS v4 reset and utilities, Decision Ledger CSS custom properties from `src/content/design.json`, self-hosted WOFF2 fonts, flat surfaces | Enforces the Final Brand Kit 2026 palette, fluid type scale, radius scale and hairline; no gradients, shadows, glow, blur, glass or 3D |
| **Layout Shell** | `BaseLayout.astro`, `SideNav.astro`, `SiteFooter.astro`, `sidebar.ts`, `os.ts`, `os-boot.js` | Compact right-hand Advegen OS sidebar with seven flat nav links, first-visit boot screen, streamlined footer, skip link and reduced-motion support |
| **Page Components** | `ServiceList.astro`, `OnDemandBlock.astro`, `ProcessRoadmap.astro` | Service pillar rows, dark on-demand block with transparent quote and connected process roadmap with colour bleed |
| **Interactivity & Motion** | Vanilla TypeScript modules and `<ClientRouter />` | Brand Analyzer counts, gauge and gap list, form draft and submit states, load-time reveal motion, active nav centring and link prefetch |
| **Static Delivery** | `@astrojs/vercel` 9.0.5 and `vercel.json` | Clean URLs, 301 redirects, `/admin` rewrites, CSP and security headers, immutable asset caching |
| **SEO & Schema** | `src/lib/schema.ts`, `sitemap.xml.ts`, `robots.txt.ts` | Canonical, Open Graph, Twitter cards, JSON-LD and the 17-URL sitemap |
| **Forms & Data** | `src/lib/forms.ts`, Zod, `/api/contact`, `/api/waitlist` | Server-side validation, spam checks and provider forwarding; no database, accounts or stored profile data |

---

## Known Limitations

- **Form provider not configured**: `FORM_PROVIDER_URL` is unset in Vercel, so both form endpoints return HTTP 503 with direct-contact fallback (phone, WhatsApp, LinkedIn).
- **Signing secret configured**: `FORM_SIGNING_SECRET` is set as a hidden Secret in Vercel for Production and Preview, so deployed timing tokens are HMAC signed. Local development uses a dev-only fallback signer when the key is unset; production fails closed and rejects submissions rather than accepting unsigned tokens.
- **Rate limit scope**: the 5 per minute IP limit and single-use token replay guard run in memory per serverless function isolate. Add Vercel firewall rules or provider-side limits for a strict global quota.
- **Legal pages are draft-safe**: `/terms/` and `/privacy/` carry `noindex` and a notice pending legal review and placeholder clearance.
- **Raster logo only**: the supplied source logo is a 1000 x 1000 JPEG; the site serves 256 px and 64 px JPEG derivatives. Vector artwork and approved partner logos are still pending.
- **No analytics or tracking**: Google Analytics, Google Search Console, Bing Webmaster Tools and conversion tracking are not approved or installed.
- **Brandvegen details unpublished**: enrolment dates and price are not confirmed and are not published on the site.
- **Proof permissions pending**: further client names, logos and results appear only after publication permission is confirmed; the Brands page shows the approved status terms only.
- **Latest commits await deploy**: the 16 Dec 2026 backend hardening, simplified seven-link Advegen OS sidebar, service pillar list, transparent quote, roadmap, design identity and Brand Analyzer refinements are committed and synced to GitHub `main`; production follows the latest deployment recorded in `CONTEXT.md` section 6 until explicit deploy approval is given.
- **Custom domain unchanged**: `advegen.com` DNS still points at the legacy site pending DNS cutover approval.
- **Static content only**: there is no database; form submissions depend on the external provider.

---

## A Note from the Founder

> *(Left empty for now.)*


## Recent Updates (2026-12-20)
- **Navbar:** Streamlined to 6 links (`Home`, `Team`, `Brands`, `Future`, `Partners`, `Contact`); moved `BRANDVEGEN` to the footer.
- **Footer:** Renamed `FatimaFooter.astro` to `LandingFooter.astro`; placed legal bar above the centered gradient `Advegen` wordmark.
- **Dark theme:** Deepened `purple-dark` palette contrast and synced `src/content/design.json` with `src/styles/global.css`.
- **Services & QA:** Replaced duplicate `SEO`/`Content` bullets in `src/content/services.ts`, matched mobile drawer CTA to desktop, and updated `scripts/check-backend.mjs` nav assertion to 6.
- **Archive:** Moved `.qoder/rules/*.md` into `documents/misc/redundant/`.


## Changelog (2026-12-23)

- **`c8cd6a2`** — Added Layer 0 `audit/CONTEXT-MAP.md` and `scripts/audit/repo.mjs` (`npm run audit:repo`); made `SITE_URL` env-configurable (defaulting to `https://advegen.vercel.app`); removed `Advegen OS` boot preloader overlay; flattened banned footer wordmark gradient (`v4.7.1`); synced all 8 squad members into `src/content/site.ts`.
- **`e340db0`** — Removed internal policy copy across content and page files (`29 → 2` honeypot-only static scan matches); added `public/.well-known/security.txt`, `AUDIT-FIXES.md`, and `CONTENT-NEEDED.md`.
- **`6ec09b3`** — Upgraded stack with `gsap` (`ScrollTrigger`) and `lenis` smooth scroll (synced and `prefers-reduced-motion` safe); enabled built-in Astro `sharp` image service; added `TECH_ROADMAP.md`.
- **`74e3061`** — Renamed `FatimaHeader.astro` → `Header.astro` and `LandingFooter.astro` → `Footer.astro`; removed theme switcher button (theming system kept dormant); added `Start a discovery call` hero and service CTAs; added Fatima's website maker and keeper credit in `src/content/teamProfiles.ts`; synced `STATE.md`.
- **`adb02c9`** — Removed footer link arrows; added Instagram, TikTok, and Pinterest SVG icons; updated footer links (`HOME`, `ABOUT`, `GET TO KNOW US`, `PROOF OF CONCEPT`, `BRANDVEGEN`, `BRAND ANALYZER`, `FREE BRAND AUDIT`); updated copyright to `© 2027 Advegen. All rights reserved`; added slider hover animation on footer CTA.
- **`bae7e78`** — Added `What we do` (`/services/`) to top navbar; removed hero `01 / 02 / 03` rail; added rotating purple-on-white Founder's message with Saffron `#F5B82E` highlights; added smooth card hover lifts; hid decorative yellow eyebrow bar; rebuilt `/team/` as unified ICC-style roster with dropdown.
- **`a908644`** — Fixed Vercel CSP blocking issue by converting inline scripts (`/team/` dropdown and Founder's message) to bundled `/_astro/*.js` modules; styled custom Saffron SVG chevron on `/team/` dropdown; fixed `/brands-built-on-strategy/` (`Brandvegen` removed, `Your Brand` → `/contact/`, overflowing status pills fixed); fixed `import.meta.env.SITE_URL` TS errors.
- **`c772dda`** — Added 5 missing individual team profile pages (`/team/syed-hassan-askari/`, `/team/junaid-iqbal-siddiqui/`, `/team/waqas-jillani/`, `/team/saad/`, `/team/arsal-haider-jaffri/`); added CSP-safe rotating footer headline; synced `STATE.md`.
- **`eee333a`** — Renamed remaining `Fatima*` components (`PageCta.astro`, `PageFaq.astro`, `PageHero.astro`, `PageShell.astro`) and updated all 24 importing files.
- **`9f6c368`** — Replaced off-white yellow surface tint (`#fff9ec`) with clean Lilac Paper (`#faf8fc`); rebuilt `/team/` cards as numbered (`01`–`13`) fully clickable links (removed circle badge and `TEAM PROFILE` button); simplified `/brands-built-on-strategy/` to `Emplowise` + `Your Brand`; enforced single-line navbar links.

### Verification
- `astro check` (107 files): `0 errors, 0 warnings`
- `npm run audit:repo`: `2` findings (both intentional hidden `Fax` anti-spam honeypot fields)
- `https://advegen.vercel.app/brand-analyzer/`: `HTTP 200`, `0` network calls in `brand-analyzer.ts`
