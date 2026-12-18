# Advegen Website Breakdown and Plan

Status: Current production release v2.0.0-advegen plus 18 December 2026 Fatima, team profile and four-tier squad hierarchy passes on `main`
Date: 18 December 2026
Site: https://advegen.vercel.app
Production deployment: recorded in `CONTEXT.md` section 6
Repository: https://github.com/advegen/Advegen-Website-Main
Primary domain target: https://advegen.com (DNS unchanged pending approval)

This document explains everything about the Advegen website: brand foundations, design system, routes, page content, components, content model, interactive tools, forms backend, security controls, SEO outputs, accessibility, performance, deployment, operations, open items, and the forward plan. It is written for owners, developers, designers, and future maintainers. No secrets or credential values are recorded here.

---

## 1. Executive Summary

Advegen is a creative marketing agency doing branding in Pakistan, working remotely. The website is a content-led marketing site built with Astro 5, Tailwind CSS v4, and TypeScript, served through Vercel. It has 20 public routes, seven utility routes, five API endpoints (contact, waitlist, OS status, navigation and design identity), a static sitemap, robots rules, redirects for retired routes, and a local-only Brand Analyzer tool.

Current state at a glance:

| Area | State |
| :--- | :--- |
| Framework | Astro 5.18.2, strict TypeScript 5.7.2, Tailwind CSS 4.3.5 |
| Hosting | Vercel project `advegen/advegen-rebuild` |
| Production deployment | Recorded in `CONTEXT.md` section 6 |
| Production aliases | `https://advegen.vercel.app`, `https://advegen-rebuild.vercel.app`, `https://advegen-rebuild-advegen.vercel.app` |
| Preview alias | `https://advegen-preview.vercel.app` |
| Public routes | 17 |
| Utility routes | 7, all `noindex` |
| HTML routes built | 25 prerendered plus 2 server-rendered routes, `sitemap.xml` and `robots.txt` |
| API endpoints | `POST /api/contact`, `POST /api/waitlist`, `GET /api/os`, `GET /api/nav`, `GET /api/design` |
| Forms backend | `POST /api/contact`, `POST /api/waitlist` with Zod validation and security controls |
| Form delivery provider | Not configured; endpoints return HTTP 503 with direct-contact fallback |
| Database | None, by design; no accounts or stored profile data |
| Analytics | None approved or installed |
| Legal pages | Draft-safe summaries with `noindex` pending legal review |
| Local branch | `main` with Decision Ledger port, 18 December 2026 Fatima, team profile and squad hierarchy passes |
| GitHub remote | Synced with local `main`; old remote main preserved on `archive/pre-rebuild-main-20261216` |
| Backup guardrail | Local archive and bundle verified; Google Drive remote not configured |

---

## 2. Brand Foundation

### 2.1 Business Facts

- Category: creative marketing agency doing branding.
- Location and working model: Pakistan, remote.
- Tagline: Branding built on strategy.
- Core services: Branding, SEO, Content.
- On-demand services: UI/UX, graphics, video editing, plus content creation and creative work as on-demand scope.
- Content Creation is on demand and is not covered as a core service.
- Engagements: brand intelligence and audit, brand strategy development, complete brand transformation.
- Process: Discovery, Strategy, Execution, Refinement.
- Commercial model: discovery call identifies pain points and deliverables, then a scope and quote are priced to the client budget. No fixed packages or prices are published.
- Contact: +92 316 2821983, https://wa.me/923162821983, https://www.linkedin.com/company/advegen.

### 2.2 Team and Programme Facts

- Muhammad Ali: Founder; The Visionary. Tagline "If the brief feels safe, I break it first." Biography supplied; portrait `[NEED: owner inputs]`.
- Tooba Sheikh: Team Manager and SEO Lead; The Manager. Tagline "Chaos stays on the board; work ships on time." Biography supplied; portrait `[NEED: owner inputs]`.
- Abdul Hadi: Content Strategist; The Strategist. Tagline "Clever fades; clear strategy wins." Biography supplied; portrait `[NEED: owner inputs]`.
- Fatima: UI/UX and Research; The Doer. Tagline "Ideas only count once they work." Biography supplied; portrait `[NEED: owner inputs]`.
- Kanza: UI/UX, SEO and Web Developer (pending final owner confirmation); The All-Rounder. Tagline "Pretty, fast, and discoverable." Biography supplied; portrait `[NEED: owner inputs]`.
- Awais Fahad: Brand Designer; The Disruptor. Tagline "If it looks familiar, I start over." Biography supplied; LinkedIn and Behance links; portrait `[NEED: owner inputs]`.
- Uzair Ahmad: AI Automation Expert; The Leader. Tagline "I carry the message and automate the drag." Biography supplied; portrait `[NEED: owner inputs]`.
- Syed Imad Alam: Social Media Strategist; The Scribe. Tagline "Others talk in circles; I write the verdict and deliver." Biography supplied; portrait `[NEED: owner inputs]`.
- Arsal Haider Jaffri and Saad: Co-Founders, named as honourable mentions.
- Brandvegen: education programme built by Abdul Hadi with the Advegen team, with three stages. Enrolment status, dates, and price are not confirmed and are not published.
- Partners: Arch Design, Ark Media, Abdul Hadi Lakhpatwala, Alfaaz Art.

### 2.3 Proof and Status Rules

Approved status terms are exact:

- In progress
- Cohort in preparation
- Completed community project
- Open

Brands page entries:

| Entry | Status |
| :--- | :--- |
| Emplowise | In progress |
| Brandvegen | Cohort in preparation |
| Next project | Open |

Further client names, logos, results, or testimonials are published only after permission is confirmed. No mockup statistics, invented proof, or unverified claims are used on the site.

### 2.4 Colour Tokens

All colours are defined as Decision Ledger CSS custom properties (`--royal`, `--plum`, `--saffron`, `--ochre`, `--charcoal`, `--soft`, `--paper`, `--violet`, `--cream`, `--gray-muted`, `--gray-dark`, `--ink-black`, `--brick`, `--white`, `--line`) in `src/styles/global.css`. Deep Teal is removed and banned, and `#FF9900` is banned. No gradients, shadows, glow, blur, glass, or 3D effects are used.

| Token | Hex | Role |
| :--- | :--- | :--- |
| Royal Purple | `#3D1A54` | Primary brand colour and headings |
| Deep Plum | `#240E33` | Dark surfaces and landing tokens |
| Saffron | `#F5B82E` | Signal, highlight, and call to action fill |
| Ochre | `#8A5E00` | Accessible label colour on light and tinted surfaces (at least 4.5:1) |
| Charcoal | `#1A1622` | Body text on light surfaces |
| Soft Lilac | `#F4EFF8` | Soft panels and landing band |
| Lilac Paper | `#FAF8FC` | Paper surface |
| Velvet Violet | `#5A2B7A` | Secondary accent where contrast passes |
| Cream | `#FFF9EC` | Light-yellow theme surface |
| Gray Muted | `#5F5B66` | Muted secondary text |
| Gray Dark | `#322E3B` | Strong secondary text |
| Ink Black | `#0F0D14` | Deepest text and ink surfaces |
| Brick Red | `#B83A3A` | Alert colour |
| White | `#FFFFFF` | Cards and panels |
| Hairline | `#E4E2E7` | Borders and dividers |

Theme canvases: `light-yellow` uses `--bg: #FFFFFF` and `--surface: #FFF9EC`; `light-purple` uses `--bg: #FAF8FC` and `--surface: #FFFFFF` (distinct tinted canvas); `purple-dark` uses `--bg: #240E33`, `--surface: #3D1A54` and `--accent-2: #5A2B7A` with line `#5A2B7A`.

Contrast rules follow the Final Brand Kit 2026 matrix. Ochre on White, Cream and tinted light surfaces is at least 4.5:1. Saffron is used as a fill or on dark surfaces, never as small text on White.

### 2.5 Typography

| Face | Role | Licence |
| :--- | :--- | :--- |
| Boldonse | Display and bold headings | OFL 1.1 |
| Plus Jakarta Sans | Body, interface, and labels | OFL 1.1 |

Fonts are self-hosted WOFF2 subsets in `public/assets/fonts/` with `font-display: swap`. Boldonse and Plus Jakarta Sans are preloaded. Font source files and licence evidence are in `assets/fonts/`. Playwrite US Trad was retired from the site on 16 December 2026; archive files remain under `assets/fonts/` and are not shipped. Retired typefaces League Spartan, Manrope and Playwrite US Trad are banned.

### 2.6 Logo and Imagery

The supplied logo is a raster JPEG. The site serves sized derivatives:

- `public/assets/logos/advegen-primary-256.jpg` for the sidebar brand and footer mark on a rounded tile.
- `public/assets/logos/advegen-primary-64.jpg` for the favicon.
- Source artwork remains in `assets/logos/advegen-primary.jpg`.

Vector artwork is still an open item. Partner logos are not published unless approved.

### 2.7 Motion Rules

Motion is limited to transform, opacity, and colour changes. Reveal animations use a load-time CSS animation in `src/scripts/motion.ts` so desktop sections render without waiting for scroll. All motion surfaces respect `prefers-reduced-motion` and have no-JavaScript fallbacks. Astro `<ClientRouter />` provides client navigation with hover prefetch. Surfaces use flat colour fills; no textures, gradients, shadows, or blur are used.

### 2.8 Copy Rails

Destination language is en-GB. Copy avoids em dashes, en dashes, exclamation marks, emojis, clickbait, and inflated claims. Banned terms include world-class, cutting-edge, best-in-class, leading, revolutionary, game-changing, seamless, synergy, leverage, unlock, elevate, supercharge, disrupt, innovative, passionate, holistic, bespoke, storytelling, journey, ecosystem, empower, next-generation, solutions, offerings, and capabilities. Copy uses approved facts only.

---

## 3. Technical Architecture

### 3.1 Stack

- Framework: Astro 5.18.2 with static output.
- Adapter: `@astrojs/vercel` 9.0.5.
- Styling: Tailwind CSS v4 via `@tailwindcss/vite` for reset and utilities plus Decision Ledger CSS custom properties.
- Validation: Zod 3.25.76.
- Language: strict TypeScript 5.7.2.
- Runtime: Node.js 22 or later.
- Package manager: npm with `package-lock.json`.

### 3.2 Rendering Model

- Most pages are pre-rendered at build time from typed content files in `src/content/`.
- `/contact/` and `/waitlist/` render on demand with `prerender = false` so a fresh signed timing token can be included in each form and responses carry `Cache-Control: no-store`.
- `/api/contact`, `/api/waitlist`, `/api/os`, `/api/nav`, `/api/design`, `/admin`, and `/admin/[...path]` run in the Vercel server function.
- `sitemap.xml` and `robots.txt` are generated by Astro endpoints at build time.
- `public/.well-known/security.txt` is served as a static file.

### 3.3 Repository Map

| Path | Purpose |
| :--- | :--- |
| `src/pages/` | Route files, API endpoints, admin handlers, sitemap, robots |
| `src/layouts/BaseLayout.astro` | Shared HTML shell, metadata, sidebar, footer, router, scripts |
| `src/components/` | Shared navigation, footer, forms, profiles, legal, message, service list, on-demand block and process roadmap components |
| `src/content/` | Typed copy and data for pages, services, team, forms, legal, system, OS and design identity |
| `src/lib/forms.ts` | Form request handling, validation, spam checks, provider forwarding |
| `src/lib/form-token.ts` | Signed HMAC timing token creation and verification |
| `src/lib/rate-limit.ts` | In-memory per-IP and per-form rate limiter |
| `src/lib/schema.ts` | JSON-LD builders for Organization, Service, Person, ProfilePage, BreadcrumbList |
| `src/scripts/` | Browser modules for Brand Analyzer, forms, motion, OS boot and active nav centring |
| `src/styles/global.css` | Design tokens, typography, layout, motion, fluid scaling, responsive rules |
| `public/` | Static assets, fonts, logos, sidebar and OS boot scripts, security.txt |
| `scripts/` | Brand guard, design identity guard, backend checks, iteration backup script |
| `docs/audits/` | Security, UI/UX, speed, agency and stack, stress test, backend plan and roadmap |
| `docs/media/` | README screenshots and badges |
| `assets/` | Source logos, font source files, licences, asset manifest |
| `astro.config.mjs` | Site URL, static output, Vercel adapter, prefetch, noop image service |
| `vercel.json` | Redirects, rewrites, security headers, caching rules |
| `.env.example` | Documented environment keys with blank values |
| Root documents | README, architecture, brand, design, SEO, legal, governance, handoff, ledger |

### 3.4 Content Model

All client-facing copy is held in typed files under `src/content/`:

| File | Contents |
| :--- | :--- |
| `site.ts` | Site identity, navigation groups, contact links, social links, footer data |
| `home.ts` | Landing page hook, hero labels, and landing sections |
| `pages.ts` | Content blocks for Why us, Brands, Who we work with, Partners, Resources, and brand analyzer copy |
| `services.ts` | Service pillar list, on-demand block and quote, engagement copy, FAQ |
| `process.ts` | Four process stages: Discovery, Strategy, Execution, Refinement, plus roadmap labels and outputs |
| `teamProfiles.ts` | Eight live team profiles with roles, focus areas, archetypes, one-line taglines, supplied biographies, links and metadata; portraits `[NEED: owner inputs]` |
| `contact.ts` | Contact intro, steps, direct contact data, FAQ |
| `brandvegen.ts` | Programme intro, facts, three stages, FAQ, CTA |
| `legal.ts` | Draft-safe Terms and Privacy summaries and notices |
| `forms.ts` | Labels, errors, consent text, and status messages for contact and waitlist forms |
| `system.ts` | Message page copy for thanks, 404, 500, and admin status |
| `os.ts` | Advegen OS config: name, version, boot steps and tips |
| `design.json` | Canonical design identity: colours, fonts, radii, spacing, layout, motion, regions, controls and icons |
| `design.ts` | Generates root CSS variables from `design.json` |

Copy changes happen in these files. Components read typed data and do not hold long copy blocks.

---

## 4. Route and Page Inventory

### 4.1 Public Routes (17, indexed)

| Route | Source | Purpose and key content |
| :--- | :--- | :--- |
| `/` | `src/pages/index.astro` | Decision Ledger home: Deep Plum hero "Brands built on strategy.", proof card, three-pillar service list, transparent quote, roadmap process, brands ledger, analyzer prompt, FAQ, CTA |
| `/why-work-with-us/` | `src/pages/why-work-with-us/index.astro` | Reasons to work with Advegen, standards, and contact prompt |
| `/services/` | `src/pages/services/index.astro` | Branding, SEO, Content pillar rows, on-demand block with transparent quote, process roadmap, FAQ, CTA |
| `/brands-built-on-strategy/` | `src/pages/brands-built-on-strategy/index.astro` | Current work and status entries, publication principles, CTA |
| `/team/` | `src/pages/team/index.astro` | Team overview reimagined as a four-tier cricket squad hierarchy: Captain & Management, Top Order · Strategy, Middle Order · Brand & Voice, Finishers · Build & UX. Each of the eight cards shows a jersey number, position tag, linked full name, role, archetype and bottom tagline; two cards per centred row at 920px, two-column tablet grid, single-column mobile |
| `/team/muhammad-ali/` | `src/pages/team/muhammad-ali.astro` | Team profile: Founder; The Visionary; biography and tagline; portrait `[NEED: owner inputs]` |
| `/team/tooba-sheikh/` | `src/pages/team/tooba-sheikh.astro` | Team profile: Team Manager and SEO Lead; The Manager; biography and tagline; portrait `[NEED: owner inputs]` |
| `/team/abdul-hadi/` | `src/pages/team/abdul-hadi.astro` | Team profile: Content Strategist; The Strategist; biography and tagline; portrait `[NEED: owner inputs]` |
| `/team/fatima/` | `src/pages/team/fatima.astro` | Team profile: UI/UX and Research; The Doer; biography and tagline; portrait `[NEED: owner inputs]` |
| `/team/kanza/` | `src/pages/team/kanza.astro` | Team profile: UI/UX, SEO and Web Developer (pending final owner confirmation); The All-Rounder; biography and tagline; portrait `[NEED: owner inputs]` |
| `/team/awais-fahad/` | `src/pages/team/awais-fahad.astro` | Team profile: Brand Designer; The Disruptor; biography, tagline, LinkedIn and Behance links; portrait `[NEED: owner inputs]` |
| `/team/uzair-ahmad/` | `src/pages/team/uzair-ahmad.astro` | Team profile: AI Automation Expert; The Leader; biography and tagline; portrait `[NEED: owner inputs]` |
| `/team/syed-imad-alam/` | `src/pages/team/syed-imad-alam.astro` | Team profile: Social Media Strategist; The Scribe; biography and tagline; portrait `[NEED: owner inputs]` |
| `/brandvegen/` | `src/pages/brandvegen/index.astro` | Education programme facts, stages, FAQ, contact prompt |
| `/process/` | `src/pages/process/index.astro` | Four stages: Discovery, Strategy, Execution, Refinement with connected roadmap |
| `/who-we-work-with/` | `src/pages/who-we-work-with/index.astro` | Engagement fit and working approach |
| `/partners/` | `src/pages/partners/index.astro` | Approved partner names and collaboration context |
| `/brand-analyzer/` | `src/pages/brand-analyzer/index.astro` | Local-only 12-check gap check for links, logo and brand kit with live count, gauge, gap list and reset |
| `/resources/` | `src/pages/resources/index.astro` | Playbooks, internal tools, frameworks, and starting checklist |
| `/contact/` | `src/pages/contact/index.astro` | Server-rendered contact form, direct contact details, steps, FAQ |

### 4.2 Utility and System Routes (7, noindex)

| Route | Source | Purpose |
| :--- | :--- | :--- |
| `/terms/` | `src/pages/terms/index.astro` | Draft-safe Terms summary with notice and `noindex` pending legal review |
| `/privacy/` | `src/pages/privacy/index.astro` | Draft-safe Privacy summary with notice and `noindex` pending legal review |
| `/waitlist/` | `src/pages/waitlist/index.astro` | Server-rendered waitlist form and direct contact fallback |
| `/thanks/` | `src/pages/thanks/index.astro` | Native form success confirmation page |
| `/404` | `src/pages/404.astro` | Custom not found page |
| `/500` | `src/pages/500.astro` | Custom error page |
| `/easter-egg/` | `src/pages/easter-egg/index.astro` | Unlisted page excluded from indexing |

### 4.3 Endpoints and System Handlers

| Path | Source | Behaviour |
| :--- | :--- | :--- |
| `POST /api/contact` | `src/pages/api/contact.ts` | Contact form validation and provider forwarding |
| `POST /api/waitlist` | `src/pages/api/waitlist.ts` | Waitlist validation and provider forwarding |
| `GET /api/os` | `src/pages/api/os.ts` | Advegen OS status, boot steps and tips JSON; 405 for other methods |
| `GET /api/nav` | `src/pages/api/nav.ts` | Primary and secondary navigation JSON; 405 for other methods |
| `GET /api/design` | `src/pages/api/design.ts` | Design identity and generated root variables JSON; 405 for other methods |
| `/admin` and `/admin/*` | `src/pages/admin.ts`, `src/pages/admin/[...path].ts` | Returns HTTP 410 Gone with no-store and noindex headers |
| `/sitemap.xml` | `src/pages/sitemap.xml.ts` | Lists 17 URLs; the three additional live team profiles await a separate approved SEO sitemap update |
| `/robots.txt` | `src/pages/robots.txt.ts` | Allows `/`, disallows utility routes and `/api/`, references sitemap |
| `/.well-known/security.txt` | `public/.well-known/security.txt` | Security contact and expiry metadata |

### 4.4 Legacy Redirects

`vercel.json` applies 301 redirects for retired routes, covering trailing slash and non-slash forms:

| Legacy route | Destination |
| :--- | :--- |
| `/about/`, `/meet-advegen/` | `/team/` |
| `/meet-advegen/<legacy-member>/` | `/team/` |
| Legacy member aliases | `/team/` |
| `/work/`, `/work/*` legacy paths | `/brands-built-on-strategy/` |
| `/services/branding/`, `/services/seo/`, `/services/content/`, `/what-we-do/` | `/services/` |

### 4.5 Admin Rewrites and Headers

`vercel.json` rewrites `/admin/` and `/admin/:path*` to the admin handler and applies these headers sitewide:

- Content-Security-Policy with `default-src 'self'`, `script-src 'self'`, `object-src 'none'`, `frame-ancestors 'none'`.
- Strict-Transport-Security with a two-year max age, includeSubDomains, and preload.
- X-Content-Type-Options: nosniff.
- X-Frame-Options: DENY.
- Referrer-Policy: strict-origin-when-cross-origin.
- Permissions-Policy disabling camera, microphone, geolocation, payment, and USB.
- Immutable one-year caching for `/assets/*` and `/_astro/*`.

---

## 5. Layout, Components, and Interaction

### 5.1 Shared Shell

- `src/layouts/BaseLayout.astro` provides the document shell, metadata, JSON-LD, skip link, `SideNav`, `SiteFooter`, `<ClientRouter />`, the OS boot overlay, external `/scripts/os-boot.js`, and global scripts.
- Desktop layout uses the Decision Ledger `.shell`: max width 1680px with fluid padding and gap, `main.main#main` on the left and a sticky right-hand `SideNav` column sized `clamp(192px, 14.5vw, 216px)`. Fluid `clamp()` scaling covers headings, hero, section padding, CTA bands and footer.
- Sidebar (`aria-label="Advegen OS"`): brand block at the top, followed by a flat 7-link primary navigation list (Home, Services, Brands, Team, Brandvegen, Brand Analyzer, Contact) with icon, label, 6px spacing and no scrollbar, and no window controls. Why us, Process, Who it's for, Partners and Resources use the grouped More pages directory in the footer. `GET /api/nav` returns the primary and secondary navigation data.
- The sidebar is fixed and always visible. `src/scripts/sidebar.ts` centres the active nav item in the mobile horizontal strip on load and resize and runs on load and `astro:page-load`. The previous macOS window controls, collapse state and pre-paint script were removed on 16 December 2026. On mobile at 1024px and below, the sidebar becomes a sticky top bar with brand and a horizontal nav.
- The OS boot overlay shows once per tab session via `public/scripts/os-boot.js`, `src/scripts/os.ts` and `/api/os`, with reduced-motion and no-JavaScript guards. No studio status card, Jump to menu, OS tip card or balloon tooltips remain.
- At 1024px and below, the shell becomes a single column and `SideNav` becomes a sticky top bar with brand, controls and a horizontally scrolling nav strip.
- The footer is a streamlined `.footer-main` panel: brand and tagline, a compact six-link nav, a grouped More pages directory for secondary routes, inline contact links, plus `.footer-fine` with copyright, legal links and back to top.
- A skip link targets `main#main`. Focus rings are 2px and visible. Touch targets are at least 44px where applicable.

### 5.2 Component Inventory

| Component | Role |
| :--- | :--- |
| `CommandPalette.astro` | `Cmd/Ctrl+K` route and action palette |
| `ContactForm.astro` | Contact form markup, fields, honeypot, signed token, consent, status region |
| `LegalDocument.astro` | Shared layout for draft legal pages with notice |
| `MemberProfile.astro` | Team member profile layout with facts and links |
| `MessagePage.astro` | Layout for thanks, error, and status pages |
| `NavIcon.astro` | Inline icons for sidebar entries |
| `OnDemandBlock.astro` | Dark on-demand panel with transparent Thoreau quote |
| `ProcessRoadmap.astro` | Connected four-stage roadmap with arrows, colour bleed and compact variant |
| `QuickSearch.astro` | Sidebar quick search for services and resources |
| `ReadingProgress.astro` | Reading progress bar and table of contents on long pages |
| `ServiceList.astro` | Three flat service pillar rows with summary and three bullet points each |
| `ShareActions.astro` | Copy-link and native share actions on resources and service pages |
| `StatusPanel.astro` | Static contact and waitlist status panel for common questions |
| `ThemeToggle.astro` | Light and dark appearance toggle for inner routes |
| `SideNav.astro` | Right sidebar brand, flat primary nav and mobile top bar |
| `SiteFooter.astro` | Streamlined footer panel with brand, compact nav, More pages directory and contact details |

### 5.3 Client Scripts

| Script | Role |
| :--- | :--- |
| `src/scripts/appearance.ts` | Persisted dark appearance for inner routes with system fallback |
| `src/scripts/brand-analyzer.ts` | Local gap check for links, logo and brand kit; live count, gauge, progress, gap list, text export and reset; zero network calls |
| `src/scripts/command.ts` | Command palette for routes and actions with `Cmd/Ctrl+K`, Esc and focus restore |
| `src/scripts/enhance-form.ts` | Fetch submission states, inline errors, draft persistence in sessionStorage with autosave indicator and restore notice |
| `src/scripts/filters.ts` | Status filters and live count on Brands built on strategy |
| `src/scripts/motion.ts` | Load-time reveal animation with reduced-motion and no-JS fallbacks |
| `src/scripts/os.ts` | Advegen OS boot progression and `/api/os` fetch with fallback |
| `src/scripts/reading.ts` | Reading progress bar and active table of contents state |
| `src/scripts/search.ts` | Sidebar quick search from typed local content |
| `src/scripts/share.ts` | Native share with clipboard fallback and status feedback |
| `src/scripts/sidebar.ts` | Active nav centring in the mobile horizontal strip on load and resize |
| `public/scripts/os-boot.js` | External pre-paint boot flag and sessionStorage guard |
| `public/scripts/theme-init.js` | Pre-paint appearance flag under strict CSP |

### 5.4 Brand Analyzer

- Route: `/brand-analyzer/`. When a logo file is present the gap list can be exported locally as `advegen-brand-gap-check.txt` with a status confirmation.
- 12 checks run entirely in the browser: links 4 (website link, valid https URL, one social link, all social links valid), logo 3 (file present, SVG viewBox or raster at least 512px short side, transparent background), brand kit 5 category checks by file name and extension heuristics (guidelines, logo file, colour reference, font or typography, templates or social files).
- Count starts at 0 of 12 and updates live with the progress bar, percentage, hero gauge and per-group labels. Gaps are listed with a Saffron tag and reset clears fields, metadata, list and results.
- Nothing is uploaded, stored, transmitted, or sent to a server. Zero API or network requests occur during the check.
- Works without a database or external service.

### 5.5 Progressive Form UX

- With JavaScript, forms submit by fetch, show inline status messages, and keep draft values in sessionStorage under `advegen:draft:contact` or `advegen:draft:waitlist`.
- Drafts exclude consent state, honeypot, and timing token fields.
- Without JavaScript, native POST submissions work. Success redirects to `/thanks/` with HTTP 303. Failures render a noindex HTML error page with back and direct-contact links.
- Client-side validation adds `aria-invalid` and error text while server validation remains authoritative.
- A visible autosave indicator and restore notice report draft state without changing the sessionStorage keys; contact and waitlist pages show a static status panel of approved answers.
- Service pages link to `/contact/?service=<service>` which prefills deliverables and shows the service context; brands projects can be filtered by exact status term.

---

## 6. Forms Backend and Security Controls

### 6.1 Endpoint Contract

Both endpoints share `src/lib/forms.ts`:

- `POST /api/contact` accepts name, email, optional website, pain points, deliverables, budget, consent, honeypot `companyFax`, and hidden signed `startedAt`.
- `POST /api/waitlist` accepts name, email, business, consent, honeypot `companyFax`, and hidden signed `startedAt`.
- Responses: JSON for fetch requests, HTML error pages or 303 redirects to `/thanks/` for native form posts.
- Provider delivery posts JSON to `FORM_PROVIDER_URL` with optional `Authorization: Bearer FORM_PROVIDER_TOKEN`, an `Idempotency-Key`, HTTPS outside local development, redirects refused, a 6 second per-attempt timeout and one retry for network or 5xx failures. The acknowledgement must be JSON with `ok: true`.
- Provider unset returns HTTP 503 with direct-contact fallback. Provider failure returns HTTP 502. Unsupported form methods return HTTP 405 with `Allow: POST`. The read APIs `/api/os`, `/api/nav` and `/api/design` support `GET` and bodyless `HEAD`; other methods return HTTP 405 with `Allow: GET, HEAD`.

### 6.2 Validation and Abuse Controls

- Zod schemas validate required fields, email format, optional URL format, field lengths, and explicit consent.
- Strict same-origin check requires `Origin` or `Referer`, rejects cross-site fetch metadata (`sec-fetch-site`), requires HTTPS outside loopback development and validates the parsed media type as `application/x-www-form-urlencoded` or `multipart/form-data`.
- Request bodies are read through a streaming reader with a 32KB cap and a 32 field cap. File entries and duplicate field names are rejected.
- Hidden honeypot `companyFax` must remain empty.
- Signed timing token uses HMAC-SHA256 through Web Crypto with a random nonce, bound to the form kind, with a 1.2 second minimum fill time, 2 hour maximum age and single-use reservation per serverless isolate. Production fails closed when `FORM_SIGNING_SECRET` is unset; local development uses a dev-only fallback signer. Production and Preview have `FORM_SIGNING_SECRET` set in Vercel. Successful JSON responses rotate the token for the next submission.
- Rate limit: 5 requests per 60 seconds per SHA-256-hashed IP and form kind, returning HTTP 429 with `Retry-After`. The check runs after content-type, origin and declared-size checks so rejected probes do not consume quota. The IP uses the rightmost valid `X-Forwarded-For` entry, then a valid `X-Real-IP`. Store is in memory per serverless isolate, bounded to 5000 buckets with expiry pruning and least-recently-used eviction.
- Control character checks including zero-width and bidirectional marks, single-line line-break rejection, duplicate-field rejection and link flood checks (more than 5 links in text fields) reject spam patterns.
- API responses set `Cache-Control: no-store`, `X-Content-Type-Options: nosniff`, `X-Robots-Tag: noindex`, and `Referrer-Policy: no-referrer`.
- Structured JSON logs include only event, form, status, and code, never personal data.
- Unexpected errors return a generic 500 response. HTML error pages escape values and apply a restrictive CSP.
- `/contact/` and `/waitlist/` responses set `Cache-Control: no-store`.
- `robots.txt` disallows `/api/`.

### 6.3 Environment Variables

Values are never stored in the repository. Names only:

| Key | Scope | Status |
| :--- | :--- | :--- |
| `FORM_PROVIDER_URL` | Server | Unset; endpoints return 503 fallback |
| `FORM_PROVIDER_TOKEN` | Server | Unset; optional bearer token |
| `FORM_SIGNING_SECRET` | Server | Set as a hidden Secret in Vercel for Production and Preview |
| `PUBLIC_SUPABASE_URL` | Not used | Supabase not approved or installed |
| `PUBLIC_SUPABASE_ANON_KEY` | Not used | Supabase not approved or installed |

### 6.4 Residual Security Notes

- In-memory rate limiting and the single-use token replay guard are best effort per isolate. For a strict global quota, add Vercel firewall rules or provider limits.
- The form provider is required before live submissions can be delivered.
- Legal pages require review before removing the draft notice or `noindex`.
- `security.txt` currently uses the contact page as the contact channel and carries an expiry date of 2027-12-16 that must be reviewed before then.

---

## 7. SEO, Metadata, and Structured Data

- Canonical base URL in `astro.config.mjs`: `https://advegen.com`.
- Every route outputs canonical, title, description, Open Graph title and description, Open Graph URL and type, and Twitter title and description.
- Titles for public pages measure roughly 50 to 60 characters and descriptions roughly 140 to 160 characters.
- One H1 per page. Utility pages carry `noindex`.
- JSON-LD is generated by `src/lib/schema.ts`:
  - Organization sitewide.
  - Service on `/services/`.
  - Person and ProfilePage on `/team/` and member pages.
  - BreadcrumbList on team detail and service pages where applicable.
- `sitemap.xml` lists the 17 public URLs.
- `robots.txt` allows crawling, disallows `/waitlist/`, `/thanks/`, `/easter-egg/`, and `/api/`, and references `https://advegen.com/sitemap.xml`.
- Legacy paths use 301 redirects in `vercel.json`.
- No analytics, tracking pixels, Search Console, Bing Webmaster Tools, or Google Business Profile setup is active. Each requires approval before launch.

---

## 8. Accessibility and Performance

- WCAG 2.2 AA checks were completed on the earlier 19-route build, with findings fixed: Ochre labels moved to Royal Purple on tinted surfaces, consent links underlined, touch target sizes increased, focus rings verified, landmarks and heading order verified.
- Current verification: Playwright checks the 17 public routes at widths 320, 390, 768, 1024, 1440 and 1920 with exactly one H1 and zero horizontal overflow, compact sidebar width and spacing, keyboard and copy flow in the Brand Analyzer with zero API requests and zero console errors. The 16 December 2026 service list, quote, roadmap and texture pass was checked at 320, 390, 768, 1024 and 1440 across `/`, `/services/` and `/process/` with zero overflow or console errors, three service rows with three pillars each, one transparent quote block, three or six roadmap arrows, single-line stage names and no removed scroll classes.
- A Lighthouse and 200% text re-audit on the current Decision Ledger build is tracked in `docs/NEXT_STEPS.md`. The last recorded Lighthouse audit on the earlier build returned Performance 100, Accessibility 100, Best Practices 96 and SEO 100 on public routes, with CLS 0.00 and LCP around 0.90s to 1.11s.
- Performance budgets: LCP 2.0s or less, CLS 0.1 or less, JS 80KB gzip or less, CSS 40KB gzip or less.
- JS on static routes covers the shell, boot, sidebar and reveal scripts within the 80KB budget; contact and waitlist also include the form enhancement module. Fonts are self-hosted WOFF2 subsets.

---

## 9. Quality Gate and Verification

| Command | Purpose |
| :--- | :--- |
| `npm run check` | Astro and TypeScript checks with zero errors, warnings, and hints |
| `npm run check:brand` | Brand guard for retired colours, fonts, and banned effects |
| `npm run check:design` | Design identity guard for tokens, fonts, motion, controls, regions, icons and assets |
| `npm run test:backend` | Integration checks for forms, security controls, API endpoints, rate limits, navigation and design identity |
| `npm run build` | Production build of static routes, endpoints, and Vercel server function |
| `npm run dev` | Local development server |
| `npm run preview` | Local preview of built output |

Additional verification performed in audits:

- Playwright route, responsive, shell and analyzer checks on the Decision Ledger build.
- Earlier keyboard and no-JavaScript checks, including native form submission and redirect to `/thanks/`.
- Earlier Lighthouse mobile audit and stress test and bug bounty checks recorded in `docs/audits/STRESS_TEST_AND_BUG_BOUNTY_2026-12-16.md`.
- Live preview checks for status codes, headers, redirects, API methods, rate limits, and security.txt.

---

## 10. Deployment and Operations

### 10.1 Vercel Setup

- Project: `advegen/advegen-rebuild`.
- Current production deployment: `https://advegen-rebuild-3ag6pxp19-advegen.vercel.app` (footer compliance fix, commit `e99fac0`), aliased to `https://advegen.vercel.app` on 18 December 2026.
- Production aliases: `https://advegen.vercel.app`, `https://advegen-rebuild.vercel.app` and `https://advegen-rebuild-advegen.vercel.app`.
- Last preview alias: `https://advegen-preview.vercel.app` (alias of `https://advegen-rebuild-9q9huhq0c-advegen.vercel.app`, footer compliance fix, commit `e99fac0`).
- Custom domain `advegen.com` remains on the legacy target until DNS cutover is approved.
- Environment: `FORM_SIGNING_SECRET` set for Production and Preview as a hidden Secret. `FORM_PROVIDER_URL` and `FORM_PROVIDER_TOKEN` remain unset.
- Local `main` is clean at `e99fac0`, pushed to `github/main`; preview and production hosts were verified on 18 December 2026. No DNS change has been made.

### 10.2 Deployment Flow

1. Run `npm run check`, `npm run check:brand`, `npm run check:design`, `npm run test:qa`, and `npm run build`.
2. Deploy a preview with `vercel deploy` and verify routes, forms, headers, and redirects.
3. Production release requires explicit owner approval for that turn: `vercel --prod`.
4. Verify production HTTP 200 on all 17 public routes, utility pages, sitemap, robots, and `security.txt`.
5. Confirm 404 on an unknown route, 410 on `/admin/`, 301 on legacy redirects, 405 on unsupported API methods, and `Cache-Control: no-store` on contact and waitlist pages.
6. Record deployment URL and build commit in `CONTEXT.md` and `STATE.md`.

### 10.3 Rollback

Previous production deployments remain in Vercel and can be promoted again. Local git history holds release commits and tag `v2.0.0-advegen`. The rollback runbook is in `DEPLOY_RUNBOOK.md`.

### 10.4 Git and Backups

- Local git remote `origin` points at the local backup bundle and is not pushable.
- Remote `github` points at `https://github.com/advegen/Advegen-Website-Main.git`.
- GitHub sync completed 16 December 2026: local `main` is pushed to `github/main`; old remote main `0dff297` was preserved on branch `archive/pre-rebuild-main-20261216`, tag `v2.0.0-advegen` was pushed, and existing remote branches `feat/mobile-content-readme` and `feat/vision-completion` were left untouched.
- Iteration backup script: `scripts/backup-iteration.sh` creates a working tree archive, `git bundle --all`, and SHA-256 checksums, then uploads to Google Drive folder `17C6dMD40HMuCplEeCMBsgMVhI8EvbYMI` through rclone remote `gdrive:` when configured.
- Current backup status: latest verified local backup is `/data/backups/iterations/advegen-rebuild-20261216T061148Z-06fd559.tar.gz` with its `.bundle` and `.sha256`; Google Drive remote is not configured.

---

## 11. Known Limitations and Open Items

| Item | Status | Impact |
| :--- | :--- | :--- |
| Form provider and destination inbox | Open | Form submissions return HTTP 503 fallback |
| Legal review and placeholder clearance | Blocked | Terms and Privacy stay draft-safe and `noindex` |
| Vector logo artwork | Open | Raster JPEG derivatives are used |
| Logo colour source decision | Open | Kit tokens in use; raster samples differ |
| Partner and proof permissions | Pending | No extra names, logos, or results published |
| Brandvegen enrolment, date, and price | Unconfirmed | Not published |
| Latest local passes | Committed locally, not deployed | Production serves the macOS sidebar pass `4696376` until deploy approval |
| Lighthouse and 200% text re-audit | Pending on current Decision Ledger build | Tracked in `docs/NEXT_STEPS.md` |
| GitHub push | Completed 16 December 2026 | Local `main`, archive branch and release tag synced |
| Google Drive backup remote | Blocked on authorization | Backups stay local |
| Custom domain cutover | Pending approval | `advegen.com` still points at legacy site |
| Analytics and Search Console | Not approved | No tracking or measurement installed |
| Dependency audit endpoint | Unavailable on current registry mirror | Full `npm audit` check pending network or registry change |
| Rate limit scope | Per serverless isolate | Best effort; global limit needs firewall or provider rules |
| `security.txt` expiry | 2027-12-16 | Update before expiry |

---

## 12. Website Plan

The plan below sequences work from immediate release operations through launch and steady improvement. Each phase has clear exit checks. No phase starts work that violates the approval gates in section 13.

### Phase 0: Release Alignment (Immediate)

Actions:

1. Deploy local `main` with the backend hardening and later 16 December 2026 passes to Vercel production after explicit current-turn approval. Verify all routes, headers, forms, redirects, `security.txt`, `no-store` behaviour, compact sidebar, boot screen, footer and analyzer flow live.
2. GitHub sync is complete: local `main`, archive branch `archive/pre-rebuild-main-20261216` and tag `v2.0.0-advegen` are on `advegen/Advegen-Website-Main`.
3. Configure rclone Google Drive remote and upload existing iteration backups to folder `17C6dMD40HMuCplEeCMBsgMVhI8EvbYMI`.
4. Keep README, CONTEXT, STATE and `docs/NEXT_STEPS.md` aligned with the live deployment URL and verified checks.

Exit check: production serves current build; GitHub commit matches local `main`; backup files are present in Google Drive.

### Phase 1: Launch Readiness

Actions:

1. Choose the form provider and destination inbox, then set `FORM_PROVIDER_URL` and optional `FORM_PROVIDER_TOKEN` in Vercel for Production and Preview.
2. Run end-to-end form tests for contact and waitlist, including native POST, fetch POST, error states, and rate limit behaviour.
3. Complete legal review for Terms and Privacy, clear placeholders, and remove draft notices and `noindex` only after approval.
4. Confirm Brandvegen enrolment details or keep them unpublished.
5. Confirm proof brand permissions and decide which names, logos, or outcomes can be published.
6. Obtain vector logo artwork and confirm logo colour source of truth.

Exit check: live forms deliver to an approved inbox; legal pages are approved; open content questions are either resolved or explicitly deferred.

### Phase 2: Design Follow-through

Actions:

1. Review the implemented Decision Ledger layout, macOS sidebar, service pillar list, transparent quote, roadmap process, flat surfaces, streamlined footer and fluid scaling against the 15-page mockups and record accepted differences.
2. Rerun Lighthouse, 200% text, contrast, keyboard, no-JavaScript and reduced-motion audits on the current build across all 17 public routes.
3. Fix any regressions found and keep accessibility, performance and copy rails intact.
4. Refresh media and docs after any further owner-directed design change.

Exit check: owner signs off the implemented design and audits pass.

### Phase 3: SEO Programme

Actions from `SEO_PLAN_v1.md`:

1. Finish keyword map and sitemap approval.
2. Check Google Business Profile eligibility and record evidence.
3. Confirm local SEO focus and service areas.
4. Approve analytics, consent, Search Console, Bing Webmaster Tools, and conversion tracking before installing any measurement.
5. Build a blog content calendar around approved content themes and publish helpful pages that link to service pages.
6. Add generative search checks, monitor queries, and improve content using real data only.

Exit check: approved tracking installed with consent; baseline measurements recorded; monthly reporting cadence agreed.

### Phase 4: Domain Cutover and Monitoring

Actions:

1. Lower DNS TTL for `advegen.com` ahead of cutover.
2. Point DNS to the Vercel production target only after production acceptance.
3. Verify HTTPS, apex and www canonical redirects, legacy redirects, sitemap, robots, and search console property.
4. Run a 24 hour watch on core routes. Roll back to the previous DNS target if a core route fails for more than 15 minutes.
5. Record results in CONTEXT and STATE.

Exit check: `advegen.com` serves the production build with valid certificates and no route regressions.

### Phase 5: Continuous Improvement

Actions:

1. Review `security.txt` expiry before 2027-12-16.
2. Review dependency versions and CVEs when registry audit becomes available; approve major upgrades before applying.
3. Add Vercel firewall or provider quotas for strict global form rate limits.
4. Refresh content and proof only with approved facts and permissions.
5. Keep backups running to Google Drive after every committed iteration.
6. Maintain automated checks in the release routine.

Exit check: monthly review completed; open risks tracked; documentation matches code.

---

## 13. Governance and Approval Gates

Explicit current-turn approval is required before:

- Changing the technology stack or adding a dependency or package manager.
- Adding, deleting, or renaming routes.
- Adding a database, authentication, or storage.
- Adding new personal data fields.
- Adding analytics or tracking.
- Running a production deploy command.
- DNS cutover.
- Force pushing or rewriting shared git history.

Copy and content rules:

- Use en-GB spelling.
- Use approved facts only.
- No mockup statistics, invented proof, dates, prices, partner names, testimonials, metrics, or guarantees.
- No banned hype words, em dashes, en dashes, exclamation marks, or emojis.
- Status labels must match the approved terms exactly.

Security and data rules:

- Never commit secrets or real environment values.
- Never log personal data.
- Keep `no-store` on form pages and API responses.
- Keep the form provider server-side only.
- Keep admin routes at 410 with noindex and no-store.

---

## 14. Operations Quick Reference

Local setup:

```bash
npm install
cp .env.example .env.local
npm run dev
```

Quality checks:

```bash
npm run check
npm run check:brand
npm run test:backend
npm run build
```

Preview and production:

```bash
vercel deploy
vercel --prod
```

Key paths:

- Home: `/` with `src/pages/index.astro`.
- Content edits: `src/content/`.
- Styling and tokens: `src/styles/global.css`.
- Form handling: `src/lib/forms.ts`, `src/lib/form-token.ts`, `src/lib/rate-limit.ts`.
- SEO schema: `src/lib/schema.ts`.
- Redirects and headers: `vercel.json`.
- Deployment history: `CONTEXT.md`, `STATE.md`.
- Runbook: `DEPLOY_RUNBOOK.md`.
- Handover: `HANDOFF.md`.

Support contacts shown on site:

- Phone: +92 316 2821983.
- WhatsApp: https://wa.me/923162821983.
- LinkedIn: https://www.linkedin.com/company/advegen.

---

## 15. Document Control

| Field | Value |
| :--- | :--- |
| Document | Website Breakdown and Plan |
| Version | 1.2 |
| Date | 16 December 2026 |
| Release base | v2.0.0-advegen plus Decision Ledger port, 16 December 2026 UI passes and documentation refresh |
| Sources | `README.md`, `ARCHITECTURE.md`, `DESIGN_SPEC.md`, `BRAND_AUTHORITY_v2.md`, `BRAND_AND_COPY.md`, `SEO_PLAN_v1.md`, `HANDOFF.md`, `CONTEXT.md`, `STATE.md`, `docs/audits/*`, source tree |
| Licence | GNU General Public License v3.0, see `LICENSE` |

End of document.
