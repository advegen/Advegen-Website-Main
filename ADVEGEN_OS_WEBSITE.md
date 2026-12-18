# Advegen OS Website: Complete Reference

Last updated: 16 December 2026
Release: `v2.0.0-advegen`
Repository: `/data/outputs/advegen-rebuild` (local `main` branch)

This document is the single reference for the current website: its purpose, brand rules, Advegen OS shell, routes, content model, backend endpoints, security, SEO, accessibility, performance, tooling, verification, deployment state and open approvals. It records the repository as it exists after the 16 December 2026 backend hardening pass `767bc47`, the simplified compact sidebar pass and later documentation on `main`.

*Active authority: `ADVEGEN_BRAND_KIT_AND_UI_QC_v4.7.1.md`. Superseded locks v4.1 to v4.6 are archived in `docs/archive/`.*

## 1. What the website is

Advegen is a creative marketing agency doing branding in Pakistan, working remotely. The site presents the agency's method (the Pillar Doctrine), services, team, selected work status, Brandvegen programme, partners, a local-only Brand Analyzer and contact channels.

Public tagline: "Branding built on strategy."

Primary audience: business owners and teams in Pakistan and remote markets who need branding, SEO or Content work, or who want to understand the agency's strategy-first method before making contact.

The site is a mostly static Astro 5 marketing site with five server API routes: two form handlers and three read-only JSON endpoints for OS status, navigation and design identity. There are no user accounts, dashboards, uploads, search or stored user data.

## 2. Stack and release facts

| Item | Value |
| --- | --- |
| Framework | Astro 5.18.2, strict TypeScript |
| Adapter | `@astrojs/vercel` 9.0.5 |
| Styling | Hand-written CSS in `src/styles/global.css` with Tailwind CSS 4.3.5 imported |
| Validation | Zod 3.25.76 |
| Node engine | `>=22` (sandbox Node 22.23.2, npm 10.9.8) |
| Site language | `en-GB` |
| Canonical host (intended) | `https://advegen.com` |
| Release tag | `v2.0.0-advegen` |
| Hosting | Vercel Hobby now, Pro required before commercial launch |
| Current production aliases | `https://advegen.vercel.app`, `https://advegen-rebuild.vercel.app`, `https://advegen-rebuild-advegen.vercel.app` |
| Preview alias | `https://advegen-preview.vercel.app` |
| Latest recorded production deployment | macOS sidebar pass `4696376` (later passes including `6124866` and `06fd559` are local only) |

No external runtime services are installed. Supabase is not approved and not installed. No analytics, tracking or ad scripts are present. No new dependencies were added for the Advegen OS pass.

## 3. Brand foundations

### 3.1 Voice and copy rails

- Brand Personality v2.0 voice: clear, useful, strategic, supportable, purposeful and confidence-building.
- en-GB spelling throughout.
- No em dashes, exclamation marks, emojis, clickbait, hype words or invented proof, metrics, clients, awards, guarantees, rankings or conversions.
- Approved facts only. No packages or pricing on the site. Discovery calls identify pain points and deliverables, then a scope is quoted to the client's budget.
- Status terms are exact (for example "Cohort in preparation", "In progress", "Completed community project", "Open").
- Philosophy is "The Pillar Doctrine": break the business down to its pillars, then rebuild its image before any bold claim. Five filters: strategy, memorability, longevity, future-oriented, market-based.
- Retired wording: "Understand before creating.", "strategy-first branding company" as a category label, "leading" hype phrasing, old four-pillar 16-service breakdown.

Brand guard script: `scripts/check-brand.mjs` scans `src` for retired colours, retired typefaces and banned effects (gradients, shadows, backdrop blur).

### 3.2 Colour tokens

Defined in `:root` in `src/styles/global.css`:

| Token | Hex | Role |
| --- | --- | --- |
| `--royal` | `#3d1a54` | Royal Purple, primary brand surface and dark accents |
| `--plum` | `#240e33` | Deep Plum, darkest surface |
| `--saffron` | `#f5b82e` | Saffron accent, fill and dark-surface text |
| `--ochre` | `#8a5e00` | Accessible labels on light and tinted surfaces (at least 4.5:1) |
| `--charcoal` | `#1a1622` | Charcoal body text and text on Saffron |
| `--soft` | `#f4eff8` | Soft Lilac page background |
| `--paper` | `#faf8fc` | Lilac Paper cards |
| `--violet` | `#5a2b7a` | Violet secondary accents and borders |
| `--cream` | `#fff9ec` | Cream theme surface |
| `--gray-muted` | `#5f5b66` | Muted secondary text |
| `--gray-dark` | `#322e3b` | Strong secondary text |
| `--ink-black` | `#0f0d14` | Deepest text and ink surfaces |
| `--brick` | `#b83a3a` | Brick semantic accent |
| `--white` | `#ffffff` | White surfaces |
| `--line` | `#e4e2e7` | Hairline borders |
| `--saffron-hover` | `#dda629` | Saffron button hover |
| `--saffron-pressed` | `#c49325` | Saffron button pressed |

Deep Teal is removed and banned, and `#FF9900` is banned.

Theme canvases: `light-yellow` uses `--bg: #FFFFFF` and `--surface: #FFF9EC`; `light-purple` uses `--bg: #FAF8FC` and `--surface: #FFFFFF`; `purple-dark` uses `--bg: #240E33`, `--surface: #3D1A54` and `--accent-2: #5A2B7A` with line `#5A2B7A`.

Contrast pairs follow the Final Brand Kit 2026 v2.0 matrix: Charcoal on Saffron 10.0:1, Saffron on Deep Plum 10.1:1, Royal Purple on Saffron 7.8:1, Ochre on White 5.5:1 and Ochre on tinted light surfaces at least 4.5:1. Saffron is never used as text on white.

### 3.3 Typography

- Active fonts: Boldonse 400 (`--display`) and Plus Jakarta Sans variable 200 to 800 (`--body`).
- Playwrite US Trad was retired from the site on 16 December 2026; archive files remain under `assets/fonts/` and are not shipped. Retired typefaces League Spartan, Manrope and Playwrite US Trad are banned. Short caption notes use Plus Jakarta Sans.
- Self-hosted WOFF2 subsets in `public/assets/fonts/` (four files: Latin and Latin Extended for each active family), with `font-display: swap`. Licence files live in `assets/fonts/source/` under SIL OFL 1.1.
- Boldonse and Plus Jakarta Sans are preloaded; no other typeface is loaded.

### 3.4 Radius, surfaces and motion

- Radius scale: `4px`, `7px`, `11px`, `18px`, `29px`, plus pill `9999px`.
- No gradients, box shadows, text shadows, backdrop blur, glass effects or 3D. Surfaces use flat colour fills with hairline rules.
- Motion is restricted to `transform`, `opacity` and colour. All animations and transitions have a `prefers-reduced-motion: reduce` fallback that disables motion and smooth scrolling. Reveal motion runs as a load-time animation rather than waiting for scroll.
- Design identity is canonical in `src/content/design.json`; `src/content/design.ts` generates the root CSS variables injected by `BaseLayout.astro`.
- Logo: supplied raster `public/assets/logos/advegen-primary.jpg` in the sidebar and footer, with sized derivatives `advegen-primary-256.jpg` and `advegen-primary-64.jpg`. Vector logo artwork remains an open need. Supplied originals remain in `assets/logos/`.

## 4. Advegen OS shell

The previous "Workspace" sidebar concept was converted into an operating-system-style shell named Advegen OS. The studio status block was removed.

### 4.1 What is in the sidebar

Component: `src/components/SideNav.astro`, styled in `src/styles/global.css`, behaviour in `src/scripts/sidebar.ts`, `src/scripts/os.ts` and `public/scripts/os-boot.js`.

- Accessible landmark: `<aside class="side" id="side-nav" aria-label="Advegen OS">`.
- Compact white sidebar: `clamp(192px, 14.5vw, 216px)` wide, with the brand block at the top above a hairline. No window controls or collapse state appear.
- Brand block: logo plus `Advegen` wordmark and small `OS` label, linked to `/`, with `aria-label="Advegen home"`.
- Simple navigation: one flat 7-link list (Home, Services, Brands, Team, Brandvegen, Brand Analyzer, Contact), each with an icon and label, and no scrollbar. Why us, Process, Who it's for, Partners and Resources use the grouped More pages directory in the footer. No group labels, cycling label, analyzer badge, Jump to menu, OS tip card or balloon tooltips remain in the sidebar. `GET /api/nav` exposes the primary and secondary navigation data.
- Sidebar tools on desktop: a service and resource quick search above the navigation (hidden at 1024px and below, where the mobile bar keeps the brand and nav), and a `ThemeToggle` button that switches inner routes between light and dark appearance. Appearance is stored in localStorage `advegen:appearance`, falls back to system preference and is applied pre-paint by `public/scripts/theme-init.js` under the strict CSP. Dark appearance uses only locked palette tokens and is wrapped in `@media screen` so print stays light and the sidebar is hidden when printing.
- Command palette: `Cmd/Ctrl+K` opens `CommandPalette.astro` for route navigation and actions (copy link, print, toggle appearance), with filtering, focus trap, Escape close and focus restore. The palette is separate from the removed sidebar Jump to menu.
- No studio status symbol, studio card or studio CSS remains in `src/`.

### 4.2 Navigation behaviour

The earlier minimize, maximize and close window controls, their `win-btn` styles, collapse state, 64px rail and `public/scripts/sidebar-init.js` pre-paint script were removed on 16 December 2026. The sidebar is now a fixed navigation panel with a 6px gap between the seven desktop rows and a 6px gap in the mobile horizontal strip.

At 1024px and below the sidebar is a sticky two-row header: brand on the first row and horizontally scrollable nav with icons and labels on the second. Anchor targets (`.hero`, `.section`, `.cta-band`, `.contact-hero`) use `scroll-margin-top: 140px` on mobile to clear the sticky header. Active nav items are centred automatically on load and resize through `src/scripts/sidebar.ts`.

### 4.3 Boot screen

- Markup lives in `src/layouts/BaseLayout.astro`: `.os-boot` overlay with logo, "Advegen OS" title, progress track and status line `[data-os-boot-status]`.
- `public/scripts/os-boot.js` runs inline in `<head>` before paint. It sets `html[data-os-boot="show"]` only when the user does not prefer reduced motion and `sessionStorage["advegen:booted"]` is not `1`; it then sets the storage flag. A 1300ms fallback removes the attribute.
- Overlay CSS is hidden by default, so without JavaScript or with reduced motion no overlay appears.
- `src/scripts/os.ts` `startBoot()` fetches `/api/os`, steps the status text through the returned boot steps (`Starting Advegen OS`, `Loading local tools`, `Ready`) about every 190ms, finishes after a 900ms cap, adds `.is-leaving`, sets `data-os-boot="done"` and removes the attribute after 160ms.
- Boot shows once per browser session and tab (sessionStorage is per tab); reload and client-side navigation do not replay it. New tabs show it again.

### 4.4 Removed sidebar extras

The earlier Jump to menu, OS tip card, balloon tooltips, `/` shortcut, analyzer badge and navigation group labels were removed from the sidebar and their CSS and script code deleted. `src/scripts/os.ts` now runs only the boot screen and `/api/os` boot fetch; `/api/os` still returns its status payload for compatibility.

### 4.5 Advegen OS source files

| File | Responsibility |
| --- | --- |
| `src/content/os.ts` | `osConfig`: name `Advegen OS`, version `v2.0.0-advegen`, boot steps and three tips |
| `src/pages/api/os.ts` | Read-only JSON status endpoint |
| `src/pages/api/nav.ts` | Read-only navigation JSON endpoint |
| `src/pages/api/design.ts` | Read-only design identity and generated variables endpoint |
| `public/scripts/os-boot.js` | Pre-paint boot flag and sessionStorage guard |
| `src/scripts/os.ts` | `initOs()`, boot progression and backend fetch with fallback |
| `src/scripts/sidebar.ts` | `initSidebar()` and active nav centring |
| `public/scripts/theme-init.js` | Pre-paint appearance flag from localStorage or system preference |
| `src/components/SideNav.astro` | Compact sidebar markup, brand, quick search, flat nav and appearance toggle |
| `src/layouts/BaseLayout.astro` | Boot overlay markup, boot script tag, `initOs()` and `initSidebar()` calls |
| `src/styles/global.css` | Shell, control, boot animation and responsive rules |
| `scripts/check-backend.mjs` | Automated checks for `/api/os`, `/api/nav`, `/api/design` and other backend routes |

## 5. Route map

### 5.1 Public routes in sitemap (17)

| Route | Purpose |
| --- | --- |
| `/` | Decision Ledger home: hero "Brands built on strategy.", proof card, three-pillar service list, transparent quote, roadmap process, ledger preview, analyzer prompt, FAQ, CTA |
| `/why-work-with-us/` | Reasons to work with Advegen, twelve checks, FAQ and CTA |
| `/services/` | Services overview: Branding, SEO, Content pillar rows, on-demand block with transparent quote, process roadmap, FAQ, CTA |
| `/brands-built-on-strategy/` | Brand status list: Emplowise In progress, Brandvegen Cohort in preparation, Next project Open; publication principles |
| `/team/` | Team index with eight profile cards in a balanced 4x2 desktop, 2x4 tablet and single-column mobile grid showing role, archetype, focus tags and one-line tagline |
| `/team/muhammad-ali/` | Team profile: Founder; The Visionary; supplied biography and tagline; portrait `[NEED: owner inputs]` |
| `/team/tooba-sheikh/` | Team profile: Team Manager and SEO Lead; The Manager; supplied biography and tagline; portrait `[NEED: owner inputs]` |
| `/team/abdul-hadi/` | Team profile: Content Strategist; The Strategist; supplied biography and tagline; portrait `[NEED: owner inputs]` |
| `/team/fatima/` | Team profile: UI/UX and Research; The Doer; supplied biography and tagline; portrait `[NEED: owner inputs]` |
| `/team/kanza/` | Team profile: UI/UX, SEO and Web Developer (pending final owner confirmation); The All-Rounder; supplied biography and tagline; portrait `[NEED: owner inputs]` |
| `/team/awais-fahad/` | Team profile: Brand Designer; The Disruptor; supplied biography and tagline; LinkedIn and Behance links; portrait `[NEED: owner inputs]` |
| `/team/uzair-ahmad/` | Team profile: AI Automation Expert; The Leader; supplied biography and tagline; portrait `[NEED: owner inputs]` |
| `/team/syed-imad-alam/` | Team profile: Social Media Strategist; The Scribe; supplied biography and tagline; portrait `[NEED: owner inputs]` |
| `/brandvegen/` | Brandvegen education programme: three stages, confirmed facts, FAQ, waitlist action. Enrolment, dates and price are not published |
| `/process/` | Four-step process: Discovery, Strategy, Execution, Refinement with connected roadmap |
| `/who-we-work-with/` | Client fit and working relationship guidance |
| `/partners/` | Partners: Arch Design, Ark Media, Abdul Hadi Lakhpatwala, Alfaaz Art |
| `/brand-analyzer/` | Local-only gap check for links, logo and brand kit: 12 checks, zero network, Copy gaps action |
| `/resources/` | Resources and checks |
| `/contact/` | Contact details and contact form |

### 5.2 Unlisted utility routes (7)

| Route | Notes |
| --- | --- |
| `/terms/` | Draft-safe terms summary with visible notice, `noindex`; full policy awaits legal review |
| `/privacy/` | Draft-safe privacy summary with visible notice, `noindex`; full policy awaits legal review |
| `/waitlist/` | Brandvegen waitlist form, `noindex` |
| `/thanks/` | Post-submission confirmation page, `noindex` |
| `/404` | Custom not found page, `noindex` |
| `/500` | Custom error page, `noindex` |
| `/easter-egg/` | Unlisted easter egg page, `noindex` |

### 5.3 Generated and server routes

| Route | Type | Notes |
| --- | --- | --- |
| `/sitemap.xml` | Static generated | Lists the 17 public routes |
| `/robots.txt` | Static generated | Allows `/`, disallows `/waitlist/`, `/thanks/`, `/easter-egg/`, `/api/`; points to `https://advegen.com/sitemap.xml` |
| `/.well-known/security.txt` | Static | Contact page URL, preferred language `en`, canonical URL, expiry 2027-12-16 |
| `/api/contact` | Server (`prerender = false`) | POST form handler |
| `/api/waitlist` | Server (`prerender = false`) | POST form handler |
| `/api/os` | Server (`prerender = false`) | GET status JSON |
| `/api/nav` | Server (`prerender = false`) | GET navigation JSON |
| `/api/design` | Server (`prerender = false`) | GET design identity and root variables JSON |
| `/admin`, `/admin/`, `/admin/...` | Server | Returns HTTP 410 with `no-store` and `noindex` |

### 5.4 Redirects

`vercel.json` defines 32 permanent 301 redirects, covering both trailing and non-trailing forms:

- `/about`, `/meet-advegen` to `/team/`; legacy member paths and aliases to `/team/`.
- `/work` and old work subpaths to `/brands-built-on-strategy/`.
- `/services/branding`, `/services/seo`, `/services/content` and `/what-we-do` to `/services/`.

Rewrites map `/admin/` and `/admin/:path*` to the `/admin` server handler.

## 6. Backend and API contracts

### 6.1 `GET /api/os`

File: `src/pages/api/os.ts`.

- `prerender = false`.
- GET returns HTTP 200 with `cache-control: no-store`, `content-type: application/json; charset=utf-8`, `x-content-type-options: nosniff`, `x-robots-tag: noindex`, `referrer-policy: no-referrer`.
- Body:

```json
{
  "ok": true,
  "name": "Advegen OS",
  "version": "v2.0.0-advegen",
  "boot": ["Starting Advegen OS", "Loading local tools", "Ready"],
  "tips": [
    "Process, partners and resources live in the footer.",
    "The Brand Analyzer runs on this device.",
    "Window controls resize the sidebar."
  ]
}
```

- `HEAD` returns HTTP 200 with the same headers and no body. POST, PUT, PATCH, DELETE and OPTIONS handlers return HTTP 405 with `allow: GET, HEAD` and the same security headers (the backend test accepts the framework's automatic 204 for OPTIONS if present).
- The client fetches this route with `cache: no-store` and falls back silently to bundled `osConfig` data if the request fails.

### 6.2 `GET /api/nav` and `GET /api/design`

Files: `src/pages/api/nav.ts` and `src/pages/api/design.ts`.

- Both set `prerender = false` and return HTTP 200 with `cache-control: no-store`, `content-type: application/json; charset=utf-8`, `x-content-type-options: nosniff`, `x-robots-tag: noindex` and `referrer-policy: no-referrer`.
- `/api/nav` returns `ok`, `primary` (the seven sidebar links) and `secondary` (grouped Method and Studio footer links). `HEAD` returns HTTP 200 with no body. Other methods return HTTP 405 with `allow: GET, HEAD`.
- `/api/design` returns `ok`, `identity` (the full `design.json` object) and `variables` (the generated root CSS custom properties). `HEAD` returns HTTP 200 with no body. Other methods return HTTP 405 with `allow: GET, HEAD`.
- `npm run test:backend` checks status, headers, method handling and payload shape for both routes.

### 6.3 Form endpoints

Files: `src/pages/api/contact.ts`, `src/pages/api/waitlist.ts`, shared logic in `src/lib/forms.ts`, `src/lib/form-token.ts`, `src/lib/rate-limit.ts`.

Contact fields: `name`, `email`, `business`, `website` (optional, must start with `http://` or `https://`), `painPoints`, `deliverables`, `budget`, `consent` (`"yes"`).

Waitlist fields: `name`, `email`, `business`, `consent` (`"yes"`).

Hidden security fields on both forms: off-screen honeypot `companyFax` and signed `startedAt` timing token.

Shared controls:

- Zod validation with field-level errors and explicit consent.
- Same-origin enforcement requiring `Origin` or `Referer`, rejecting cross-site fetch metadata and requiring HTTPS outside loopback development.
- Honeypot rejection, duplicate-field rejection, control-character checks including zero-width and bidirectional marks, and link flood limit (maximum five links).
- Signed HMAC-SHA256 timing token with a random nonce, bound to form kind; minimum age 1.2 seconds, maximum age 2 hours, single-use reservation per isolate and rotation in the success JSON. Production fails closed when `FORM_SIGNING_SECRET` is unset; local development uses a dev-only fallback signer.
- Per-IP rate limit: 5 submissions per minute per form, checked after content-type, origin and declared-size checks. Client IP uses the rightmost valid `X-Forwarded-For` entry then a valid `X-Real-IP`, hashed with SHA-256.
- Streaming payload cap 32KB and maximum 32 fields.
- Safe structured logs without personal data.
- Delivery by JSON POST to `FORM_PROVIDER_URL` with optional `FORM_PROVIDER_TOKEN` bearer auth, an `Idempotency-Key`, HTTPS outside local loopback development, redirects refused, a 6 second per-attempt timeout, one retry for network or 5xx failures and a required JSON `ok: true` acknowledgement.
- Native form posts redirect to `/thanks/` on success. Fetch submissions show inline success or error states with direct-contact fallback links.
- `/contact/` and `/waitlist/` are server-rendered with `Cache-Control: no-store` so tokens are fresh.
- Form drafts persist in `sessionStorage` under `advegen:draft:contact` and `advegen:draft:waitlist` (text fields only, never consent or security fields) and clear on successful submit.

Response statuses: 200 success, 400 validation or spam, 403 origin, 405 method, 429 rate limit, 503 provider not configured, 502 provider failure, 500 unexpected server error.

Current environment state: `FORM_SIGNING_SECRET` is set as a hidden Vercel Secret for Production and Preview. `FORM_PROVIDER_URL` and `FORM_PROVIDER_TOKEN` are not set, so valid submissions return the 503 fallback state with direct-contact options.

### 6.4 Admin and security.txt

- `src/pages/admin.ts` and `src/pages/admin/[...path].ts` respond 410 Gone with `Cache-Control: no-store` and `X-Robots-Tag: noindex`.
- `public/.well-known/security.txt` is static and lists the contact page and expiry 2027-12-16.

## 7. Security headers and caching

`vercel.json` applies to every path:

- Content-Security-Policy: `default-src 'self'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'; img-src 'self' data:; font-src 'self'; style-src 'self' 'unsafe-inline'; script-src 'self'; object-src 'none'; upgrade-insecure-requests`.
- Strict-Transport-Security: `max-age=63072000; includeSubDomains; preload`.
- X-Content-Type-Options: `nosniff`.
- X-Frame-Options: `DENY`.
- Cross-Origin-Opener-Policy: `same-origin`.
- Cross-Origin-Resource-Policy: `same-origin`.
- X-Permitted-Cross-Domain-Policies: `none`.
- Referrer-Policy: `strict-origin-when-cross-origin`.
- Permissions-Policy: `camera=(), microphone=(), geolocation=(), payment=(), usb=()`.

Immutable one-year caching applies to `/assets/*` and `/_astro/*`. Astro scripts are externalized (`assetsInlineLimit: 0`) and the boot script is a same-origin file so `script-src 'self'` stays clean. `security.checkOrigin` is disabled in `astro.config.mjs` because the application-level origin guard in `src/lib/forms.ts` is authoritative.

## 8. SEO and structured data

- `src/lib/schema.ts` builds JSON-LD: `Organization` sitewide (name, URL, description, slogan, telephone, Pakistan address, LinkedIn), `Service` on services pages, `Person` and `ProfilePage` for team pages, `BreadcrumbList` on team detail pages.
- `BaseLayout.astro` outputs one JSON-LD block per page, canonical URL, title, meta description, Open Graph and Twitter title/description, theme colour and favicon from the 64px logo derivative.
- `src/pages/sitemap.xml.ts` currently lists 17 URLs (the earlier public set including five team profiles; the three additional live profiles await a separate approved SEO sitemap update).
- `src/pages/robots.txt.ts` sets crawl rules and sitemap URL.
- Unlisted utility routes and API/admin responses are `noindex`.
- Metadata lengths were audited at 50 to 57 character titles and 142 to 159 character descriptions on public pages (pre-OS audit); the OS pass did not change route metadata.

## 9. Content model and components

### 9.1 Typed content files (`src/content/`)

| File | Contents |
| --- | --- |
| `site.ts` | Site identity, tagline, description, URL, locale, contact channels, sidebar groups with icons, footer links, partners, team list |
| `home.ts` | Home page sections: hero, doctrine, services overview, process, FAQ, CTA copy |
| `pages.ts` | Shared secondary page copy, including Brand Analyzer groups and checks |
| `services.ts` | Branding, SEO and Content pillar rows, on-demand block and quote, process and FAQ |
| `teamProfiles.ts` | Eight live team profiles with meta, roles, focus areas, archetypes, one-line taglines, supplied biographies, links and sections; portraits `[NEED: owner inputs]` |
| `process.ts` | Shared four-step process content plus roadmap labels and outputs |
| `brandvegen.ts` | Programme stages, facts panel, FAQ and waitlist copy |
| `contact.ts` | Contact page copy and steps |
| `legal.ts` | Draft-safe terms and privacy summaries |
| `system.ts` | Shared system and message page copy |
| `forms.ts` | Form error messages, success messages, fallback contact links and HTML error copy |
| `os.ts` | Advegen OS config: name, version, boot steps, tips |
| `design.json` | Canonical design identity: colours, fonts, radii, spacing, layout, motion, regions, controls, icons |
| `design.ts` | Generates root CSS variables from `design.json` |
| `search.ts` | Typed service and resource search index plus command palette entries |
| `tools.ts` | Shared labels and messages for search, share, reading, filters, status panels and appearance |

### 9.2 Components (`src/components/`)

| Component | Role |
| --- | --- |
| `SideNav.astro` | Compact sidebar: brand and flat navigation |
| `NavIcon.astro` | Inline SVG icon set for navigation |
| `SiteFooter.astro` | Streamlined footer: brand tagline, six links, inline contact, legal links and Back to top |
| `MemberProfile.astro` | Team member profile layout |
| `LegalDocument.astro` | Legal summary layout with draft notice |
| `ContactForm.astro` | Contact form with honeypot, signed timestamp, consent and status region |
| `MessagePage.astro` | Reusable message layout for 404, 500, thanks, easter egg and admin responses |
| `OnDemandBlock.astro` | Dark on-demand panel with transparent quote |
| `ProcessRoadmap.astro` | Connected roadmap with arrows, colour bleed and compact variant |
| `ServiceList.astro` | Three flat service pillar rows with summary and bullet points |
| `QuickSearch.astro` | Sidebar quick search for services and resources |
| `CommandPalette.astro` | `Cmd/Ctrl+K` route and action palette |
| `ThemeToggle.astro` | Light and dark appearance toggle for inner routes |
| `ShareActions.astro` | Copy-link and native share actions |
| `ReadingProgress.astro` | Reading progress bar and table of contents |
| `StatusPanel.astro` | Static contact and waitlist status panel |

### 9.3 Client scripts (`src/scripts/` and `public/scripts/`)

| Script | Role |
| --- | --- |
| `sidebar.ts` | Active nav centring on load and resize |
| `os.ts` | Boot progression and `/api/os` fetch with fallback |
| `brand-analyzer.ts` | Local 12-check gap analysis for links, logo and brand kit; no network calls |
| `enhance-form.ts` | Progressive form submission, inline states, draft persistence |
| `motion.ts` | Load-time reveal animation with reduced-motion and no-JS fallbacks |
| `appearance.ts` | Persisted light and dark appearance with system fallback |
| `command.ts` | Command palette filtering, shortcuts, focus trap and restore |
| `filters.ts` | Proof project status filter and count |
| `reading.ts` | Reading progress and active table of contents |
| `search.ts` | Sidebar quick search |
| `share.ts` | Native share with clipboard fallback and status |
| `public/scripts/os-boot.js` | Pre-paint boot screen flag and sessionStorage guard |
| `public/scripts/theme-init.js` | Pre-paint appearance flag |

### 9.4 Layout

`src/layouts/BaseLayout.astro` wraps every route:

- `<head>`: charset, viewport, title, description, canonical, Open Graph, Twitter, theme colour, favicon, font preloads, generated design root variables, boot script.
- `<body>`: skip link, boot overlay, `.shell` containing `SideNav`, `<main id="main" tabindex="-1">` with page slot, and `SiteFooter`.
- Client router (Astro `ClientRouter`) with hover prefetch runs client-side navigation; `astro:page-load` reinitializes sidebar, OS UI, search, command palette, appearance, reading, share, filters and motion bindings.
- Print styles under `@media print` keep pages light, hide the sidebar and print long reference pages cleanly.
- `initOs()` and `initSidebar()` are invoked on page load.

## 10. Responsive and accessibility system

- Shell max width 1680px with fluid padding and gap. Every route uses the same Decision Ledger shell, right-hand sidebar on desktop and sticky top nav at 1024px and below.
- Breakpoints include 1024px for layout switch and further narrow-width rules down to 320px.
- Touch targets are at least 44x44 CSS px for navigation links, form controls, FAQ summaries, footer links, analyzer buttons, contact lines and reset buttons. Inline links inside consent sentences are the documented WCAG 2.2 AA 2.5.8 exception.
- Form inputs use 16px font at 1024px and below to prevent mobile zoom.
- Skip link to `#main` is the first tab stop; focus outlines are 2px (Royal Purple on light, Saffron on Deep Plum).
- One H1 per route, ordered headings, landmarks (`main`, `aside` nav, footer), `aria-label` on sidebar brand link and `aria-current="page"` on active nav.
- `prefers-reduced-motion` disables animations, transitions, smooth scrolling, boot screen and root view transitions.
- No-JS behaviour: boot overlay stays hidden; sidebar navigation and forms work natively; FAQ uses native `details`/`summary`.
- Audits recorded before the mobile fixes found zero overflow at 320 to 1440 and at 200% root text. The mobile audit fixes added auto-scroll of active nav, 44px targets and label contrast; the OS and later UI passes were rechecked at 320, 390, 768, 1024 and 1440 with zero horizontal overflow, 44px controls, anchor offset 140px and no console errors. The 16 December 2026 service list, quote, roadmap and texture pass confirmed three service rows with three pillars each, one transparent quote block, three or six roadmap arrows and single-line stage names across `/`, `/services/` and `/process/`.

## 11. Performance

Recorded Lighthouse mobile audit (before the mobile fixes and OS pass, on the built static output): all 19 routes scored Performance 100, Accessibility 100, Best Practices 96, public pages SEO 100, unlisted noindex pages SEO 69 (intentional). Maximum LCP 1.11s, CLS 0.00, lab TBT 60ms, maximum observed interaction event duration 24ms. JS was 0 to 1.53KB gzip per route before the shell scripts; CSS 4.66 to 6.42KB gzip. Fonts are self-hosted WOFF2 with `font-display: swap`. The latest build reported the main `BaseLayout` bundle at 19.89KB (6.94KB gzip).

## 12. Project structure

```
/data/outputs/advegen-rebuild
  astro.config.mjs          Astro config, Vercel adapter, prefetch, assetsInlineLimit 0, checkOrigin false
  vercel.json               Clean URLs, 32 redirects, admin rewrites, security headers, immutable cache
  tsconfig.json             Strict TypeScript config
  package.json              Scripts and dependencies
  .env.example              Blank env keys for forms
  scripts/                  check-brand.mjs, check-design.mjs, check-backend.mjs, backup-iteration.sh
  public/
    .well-known/security.txt
    scripts/                os-boot.js
    assets/fonts/           Four WOFF2 subsets
    assets/logos/           advegen-primary-64.jpg, advegen-primary-256.jpg
  src/
    components/             Ten Astro components
    content/                Fourteen content files and folders including design.json and design.ts
    layouts/BaseLayout.astro
    lib/                    forms.ts, form-token.ts, rate-limit.ts, schema.ts
    pages/                  Route pages plus api/, admin, sitemap.xml.ts, robots.txt.ts, 404, 500
    scripts/                sidebar.ts, os.ts, brand-analyzer.ts, enhance-form.ts, motion.ts
    styles/global.css       Tokens, fonts, layout, OS shell, components, responsive, reduced motion
  assets/                   Original fonts (including retired Playwrite archive) and logos, ASSET_MANIFEST.md
  docs/                     audits/ reports, media screenshots, NEXT_STEPS.md
  Authority and state docs  BRAND_AUTHORITY_v2.md, DESIGN_SPEC.md, TYPOGRAPHY_SPEC.md,
                            SEO_PLAN_v1.md, CONTEXT.md, STATE.md, ARCHITECTURE.md,
                            BRAND_AND_COPY.md, DEPLOY_RUNBOOK.md, HANDOFF.md,
                            WEBSITE_BREAKDOWN.md, ADVEGEN_OS_WEBSITE.md
```

Ignored and excluded from deploy: `_legacy/` (removed after backup), `_design_refs/`, `node_modules/`, `.git/`, `dist/`, `.astro/`, `.vercel/`, lockfiles in doc audits, local env files.

## 13. Commands and tooling

| Command | Action |
| --- | --- |
| `npm run dev` | Start Astro dev server |
| `npm run build` | Build 25 prerendered HTML routes plus 2 server-rendered routes, sitemap, robots, security.txt and the Vercel server function |
| `npm run preview` | Preview the build |
| `npm run check` | `astro check`, strict diagnostics |
| `npm run check:brand` | Brand guard for retired colours, typefaces and banned effects |
| `npm run check:design` | Design identity guard for tokens, fonts, motion, controls, regions, icons and assets |
| `npm run test:backend` | Backend checks: forms, security, OS status, navigation, design identity and rate limits |
| `scripts/backup-iteration.sh --local` | Create local iteration tar.gz, git bundle and SHA-256 checksums (Google Drive upload requires an unconfigured rclone remote) |

## 14. Verification state

Latest checks after the 16 December 2026 UI passes:

- `npm run check`: 0 errors, 0 warnings, 0 hints across 71 files.
- `npm run check:brand`: Brand guard passed.
- `npm run check:design`: Design identity guard passed.
- `npm run test:backend`: Backend checks passed: forms, security, OS status, navigation, design identity and rate limits.
- `npm run build`: 25 HTML routes plus sitemap, robots and server function.
- Playwright on Chromium against the local dev server:
  - At 320, 390, 768, 1024 and 1440 across `/`, `/services/` and `/process/`: zero horizontal overflow, zero console errors, three service rows with three pillars each, one transparent quote block, three or six roadmap arrows, single-line stage names and no removed scroll classes.
  - First visit shows the boot overlay with "Starting Advegen OS", then removes it. Reload in the same tab and client-side navigation to `/services/` skip it. Reduced motion shows no overlay. No-JS shows no overlay and all seven primary nav links remain usable.
  - No window controls, collapse state or `sidebar-init.js` script remain. The compact sidebar is about 209px wide at 1440px with seven links and a 6px gap.
  - At 320, 390, 768 and 1024: no horizontal overflow, sticky header height about 114 to 116px, controls 44x44, anchor target top lands at 140px below the header, zero console or page errors.
- Prior mobile audit pass (`969e898`) verified 320, 390, 768, 1024 with no overflow, 44px targets, 16px inputs, gauge overlap resolved and active nav visible. The current pass verified the compact sidebar, 6px spacing and absence of window controls at 1440 and 390.

## 15. Environment variables

Never store values in the repository.

| Key | Scope | Current state |
| --- | --- | --- |
| `FORM_PROVIDER_URL` | Server only | Unset, awaiting form provider approval; endpoints return 503 fallback |
| `FORM_PROVIDER_TOKEN` | Server only | Unset, optional bearer token for provider |
| `FORM_SIGNING_SECRET` | Server only | Required in production; set as hidden Secret in Vercel Production and Preview; production fails closed when unset; never recorded |
| `PUBLIC_SUPABASE_URL` | Not used | Supabase not approved |
| `PUBLIC_SUPABASE_ANON_KEY` | Not used | Supabase not approved |

`.env.example` contains only blank keys. Local backup archives contain only `.env.example` and exclude real env files.

## 16. Git, backup and deployment state

- Branch `main`. Commit history locally includes `2085276` (Phase 0), `d27d922` (Decision Ledger port), `3997fba` (backend hardening), `1bf8342` (website breakdown), `e2e9ee1` (framework cleanup and QoL), `969e898` (mobile audit fixes), `275d05f` (mobile docs), `2b17c50` (Advegen OS pass), `59b8b29` (landing scroll and motion pass), `6124866` (design identity pass), `06fd559` (service list, quote, roadmap and texture pass), `58fe292` (UI docs pass), `c1115e8` (GitHub sync docs) and the documentation refresh commit.
- Release tag `v2.0.0-advegen` exists on `main` and on `github`.
- GitHub sync completed 16 December 2026: `gh auth status` reports logged in as `advegen`; local `main` is pushed to `github/main` at `https://github.com/advegen/Advegen-Website-Main.git`; old remote main `0dff297` is preserved on branch `archive/pre-rebuild-main-20261216`; existing remote branches `feat/mobile-content-readme` and `feat/vision-completion` were left untouched. Remote `origin` points to the local backup bundle and is not pushable.
- Local iteration backups in `/data/backups/iterations/`. Latest verified backup is `advegen-rebuild-20261216T061148Z-06fd559.tar.gz` with `.bundle` and `.sha256`, verified with `sha256sum -c`. Google Drive upload is blocked because rclone has no configured remote.
- Production deployment: `https://advegen.vercel.app`, `https://advegen-rebuild.vercel.app` and `https://advegen-rebuild-advegen.vercel.app`; latest recorded production release is the macOS sidebar pass `4696376` at `https://advegen-rebuild-1hva4gdpr-advegen.vercel.app`. Later passes including `59b8b29`, `6124866` and `06fd559` are committed locally but not deployed. Preview alias `https://advegen-preview.vercel.app` also predates those commits.
- Deployment rule: preview or production deployment requires an explicit current-turn `deploy-preview` or `deploy-prod` trigger or owner approval. After each preview deploy, reassign `advegen-preview.vercel.app` with `vercel alias set`. Vercel Hobby is acceptable for preview; Pro is required before commercial launch.
- DNS: `advegen.com` DNS is untouched pending Step 8.4 approval. Step 8.4 and 8.5 remain open.

## 17. Open approvals and needs

- `[NEED: vector logo artwork]` and `[NEED: logo colour source of truth]` (raster logos sample `#411F5B` and `#FF9900` versus kit tokens `#3D1A54` and `#F5B82E`).
- `[CONFIRM: use of supplied monochrome logo PNG variants]`.
- `[CONFIRM: owner sign-off on the implemented Decision Ledger shell, 1680px max width, fluid scaling, compact seven-link sidebar, boot screen and footer More pages directory]`.
- `[NEED: form provider and endpoint]`; set `FORM_PROVIDER_URL` and optional `FORM_PROVIDER_TOKEN` before launch.
- `[BLOCKED: full Terms and Privacy policies pending legal review]`; current pages are draft-safe summaries with notice and `noindex`.
- Brandvegen enrolment status, dates and price are not confirmed and must not be published.
- Proof brand publication permissions remain pending (Yuka Coffee, Crumble, Emplowise, Alfaaz, D I S C R E E T, Cortex AI); publish none until cleared.
- SEO programme: Stage 01 planning and all later stages pending; Google Business Profile eligibility, local SEO focus, analytics/consent/privacy review, Search Console and Bing Webmaster Tools approvals pending.

## 18. Recent change history

- 16 Dec 2026: Compact sidebar pass: removed the minimize, maximize and close window controls, collapse state and `sidebar-init.js`; narrowed the sidebar to `clamp(192px, 14.5vw, 216px)`; added 6px spacing between navigation links; added `docs/audits/MACOS_DESIGN_AND_FEATURE_REVIEW_2026-12-16.md` with the macOS review and feature suggestions.
- 16 Dec 2026: Service list, quote, roadmap and texture pass (`06fd559`): replaced service card grids and scroll-snap panels with `ServiceList.astro`, added `OnDemandBlock.astro` with transparent quote, added `ProcessRoadmap.astro` with arrows and colour bleed, added SVG data-URI textures, widened step-block columns, verified and backed up locally.
- 16 Dec 2026: Design identity and backend allocation pass (`6124866`): added `src/content/design.json` and `design.ts`, `/api/design`, `scripts/check-design.mjs` and audit report; Playwright and backend tests passed.
- 16 Dec 2026: Landing scroll, footer and motion pass (`59b8b29`) and macOS sidebar, secondary navigation and reveal fix passes: flat seven-link sidebar, footer More pages directory, load-time reveal motion, boot delay cap, Playwrite retired from the site; verified locally.
- 16 Dec 2026: GitHub sync: `main`, tag `v2.0.0-advegen` and archive branch `archive/pre-rebuild-main-20261216` pushed to `https://github.com/advegen/Advegen-Website-Main.git`; documentation updated to `c1115e8`.
- 16 Dec 2026: Advegen OS pass (`2b17c50`): renamed sidebar group from Workspace to OS, removed studio status block and CSS, added three window controls (minimize, restore square, maximize fullscreen) with persistence and ARIA state, added first-visit boot screen with backend-driven steps and reduced-motion and no-JS guards, added floating information balloons and an OS tip card with cycling tips (both later removed), added `/api/os` endpoint and backend tests, added mobile scroll margin and control sizing, verified and backed up locally.
- 16 Dec 2026: Mobile audit fixes (`969e898`): accessible brand link name, active nav auto-scroll, contact label contrast on light cards, external link safety attributes, 44px touch targets, 16px inputs at 1024px and below, gauge label overlap fix, "Twelve checks" copy alignment in seven places.
- 16 Dec 2026: Framework cleanup and QoL pass (`e2e9ee1`): corrected stale framework docs, added `/` Jump shortcut, footer Back to top, Brand Analyzer Copy gaps with status feedback; deployed to preview and production.
- 16 Dec 2026: Decision Ledger port (`d27d922`) then owner refinements: collapsible sidebar and studio status (now replaced by Advegen OS), streamlined footer, fluid scaling to 1680px, Brand Analyzer gap-check redesign, DESIGN_SPEC v2.0; production release `eaa4955`.
- 16 Dec 2026: Backend hardening (`3997fba`) and `WEBSITE_BREAKDOWN.md` (`1bf8342`): signed HMAC timing tokens, rate limits, payload caps, origin checks, safe logs; production backend release.
- 15 Dec 2026: Brand authority lock and Phase 0 to Phase 3 build; initial Astro 5 stack, tokens, typed content, shared layout and 22 routes.
- 15 Dec 2026: Local iteration backup guardrail added; GitHub push blocked; Google Drive upload blocked.

## 19. Document map

| Document | Purpose |
| --- | --- |
| `ADVEGEN_OS_WEBSITE.md` | This complete website and Advegen OS reference |
| `CONTEXT.md` | Locked decisions, repo map, routes, env keys, deployment state, approvals log |
| `STATE.md` | Phase ledger, verification evidence, backups and deployment releases |
| `DESIGN_SPEC.md` | v2.0 route map, Decision Ledger shell, tokens, sections, motion and SEO plan |
| `ARCHITECTURE.md` | Directory layout, API contracts, `vercel.json` rules |
| `BRAND_AND_COPY.md` | Brand pillars, voice, copy rails, fact base, content model |
| `BRAND_AUTHORITY_v2.md` | Primary brand authority |
| `TYPOGRAPHY_SPEC.md` | Font families, scales and licences |
| `DEPLOY_RUNBOOK.md` | Preview, production, DNS and rollback procedure |
| `HANDOFF.md` | Release handoff and compliance lock |
| `WEBSITE_BREAKDOWN.md` | Full platform reference and phased plan, kept aligned with current state |
| `docs/NEXT_STEPS.md` | Forward maintenance plan |
| `docs/audits/` | Dated backend, security, speed, UI/UX and stress audit reports |
