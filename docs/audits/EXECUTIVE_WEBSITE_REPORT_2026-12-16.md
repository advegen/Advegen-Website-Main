# Advegen Executive Website Report

Date: 16 December 2026

Prepared by: Qoder

Scope: current Advegen website at `/data/outputs/advegen-rebuild`, covering tool stack, backend, future roadmap, current look, future look, brand kit and the reasoning behind the design.

## 1. Executive summary

Advegen's website is a 22-route Astro site with a custom Advegen OS shell, typed content, a brand guard, a design identity guard and a small server backend for forms and read-only system data. It follows Final Brand Kit 2026 v2.0, the Pillar Doctrine and approved facts only. The current pass adds the 11 feature integrations proposed in the macOS design review: quick search, contextual service enquiries, share actions, reading aids, proof filtering, status panels, form autosave feedback, a command palette, inner-route dark appearance, print styles and Brand Analyzer export.

The site is not a general marketing template. It is built as a decision ledger: the business method, five filters, services, proof status and process are presented as evidence a visitor can inspect before making contact. Claims that are not approved are not published.

## 2. Tool stack

| Layer | Current tools and version | Role |
| --- | --- | --- |
| Site framework | Astro 5.18.2 | Static routes with server endpoints where required |
| Hosting adapter | `@astrojs/vercel` 9.0.5 | Vercel build output and server function |
| Styling | Tailwind CSS 4.3.5 with `@tailwindcss/vite` 4.3.5 and custom `src/styles/global.css` | Token-driven layout and components |
| Validation | Zod 3.25.76 | Contact and waitlist request schemas |
| Type checking | TypeScript 5.7.2 strict and `@astrojs/check` 0.9.12 | Compile and type safety |
| Hosting | Vercel Hobby project `advegen/advegen-rebuild` | Preview and production deployments through Vercel CLI 69.2.0 |
| Source control | Git with GitHub remote `advegen/Advegen-Website-Main` | Version history and remote backup |
| Fonts | Boldonse and Plus Jakarta Sans, four self-hosted WOFF2 files | Display and body typography |
| Motion and interaction | Astro `ClientRouter`, small local scripts | Navigation, reveals, OS boot, search, palette, forms and analyzer |
| Verification | `npm run check`, `npm run check:brand`, `npm run check:design`, `npm run test:backend`, `npm run build` | Type, brand, design identity, backend and build gates |

No new dependency was added for the current feature pass. React, Supabase and third-party UI libraries are not used.

## 3. Backend

The backend is deliberately small because the site has no accounts, user profiles, uploads or database. Supabase is not installed and the data decision is recorded as `4.1 N/A`.

| Endpoint | Method | Purpose |
| --- | --- | --- |
| `/api/contact` | POST | Validates and forwards contact enquiries |
| `/api/waitlist` | POST | Validates and forwards Brandvegen waitlist enquiries |
| `/api/os` | GET, HEAD | Advegen OS status payload and boot steps |
| `/api/nav` | GET, HEAD | Primary and secondary navigation data |
| `/api/design` | GET, HEAD | Design identity and generated root variables |
| `/admin`, `/admin/*` | All | Returns HTTP 410 with no-store and noindex |
| `/sitemap.xml`, `/robots.txt` | Generated | 15 public URLs and crawler rules |
| `/.well-known/security.txt` | Static | Security contact record |

Form controls in `src/lib/forms.ts`, `src/lib/form-token.ts` and `src/lib/rate-limit.ts`:

- Server-side Zod validation with explicit consent checks.
- Strict same-origin checks using `Origin` or `Referer`, cross-site fetch metadata rejection and HTTPS outside local loopback.
- Off-screen honeypot field, signed HMAC timing token with nonce, kind binding, 1.2 second minimum, 2 hour maximum and single-use reservation per isolate.
- Five requests per minute per hashed IP and form kind, applied after cheap request checks.
- Streaming 32KB payload cap, field count and duplicate field rejection, Unicode control character and link flood checks.
- Provider delivery to `FORM_PROVIDER_URL` with optional bearer token, HTTPS outside local development, redirect refusal, 6 second per-attempt timeout, one retry on network or 5xx failure, JSON acknowledgement check and `Idempotency-Key`.
- Safe structured logs without personal data, generic errors and security headers.

Open backend dependency: `FORM_PROVIDER_URL` and optional `FORM_PROVIDER_TOKEN` are not set. Until an approved provider is configured, valid submissions return HTTP 503 with direct-contact fallback. `FORM_SIGNING_SECRET` is set in Vercel for Production and Preview. Rate limiting and token replay reservation are per serverless isolate.

## 4. Current look

- **Shell**: Decision Ledger layout capped at 1680px, with the Advegen OS sidebar on the right on desktop and a sticky horizontal top bar at 1024px and below.
- **Sidebar**: compact width from 192px to 216px, white flat panel with a 1px hairline and 18px radius, brand block with logo and uppercase wordmark, one flat seven-link list (Home, Services, Brands, Team, Brandvegen, Brand Analyzer, Contact) with icons, 6px gaps and no scrollbar. Secondary routes (Why us, Process, Who it's for, Partners, Resources) sit in the footer More pages directory.
- **New sidebar tools**: service and resource quick search on desktop, appearance toggle and a `Cmd/Ctrl+K` command palette for routes and actions.
- **Surfaces**: flat white, soft lilac, lilac paper, plum and royal purple bands with 1px hairlines and no gradients, shadows, glow, blur, glass, 3D or beams.
- **Home**: "Brands built on strategy." hero, proof card, three flat service pillar rows, connected process roadmap, ledger preview, analyzer prompt, FAQ and CTA.
- **Services**: three service rows with summary and three bullet points each, on-demand panel with transparent Thoreau quote, and a contextual enquiry action per service that opens contact with the service context and deliverables prefilled.
- **Proof**: Brands built on strategy lists Emplowise `In progress`, Brandvegen `Cohort in preparation`, AWS Community Day Karachi 2026 `Completed community project` and Next project `Open`, now filterable by exact status term.
- **Tools**: resources and service pages have copy-link and share actions; long pages show reading progress and a table of contents; contact and waitlist show static status panels; forms show autosave and restore notices; Brand Analyzer exports a local gap list.
- **Appearance**: inner routes have a persisted light and dark toggle using locked palette tokens only, with system preference fallback and a pre-paint script under the strict CSP. Print styles keep documents light and hide the sidebar.
- **Functional states**: contact and waitlist pages are server-rendered with no-store caching and signed tokens. The Brand Analyzer runs 12 local checks with zero network requests.

## 5. Brand kit

Source authority: Final Brand Kit 2026 v2.0, Brand Personality v2.0, `BRAND_AUTHORITY_v2.md`, `TYPOGRAPHY_SPEC.md` and `src/content/design.json`.

### Palette

| Token | Hex | Role |
| --- | --- | --- |
| Royal Purple | `#3D1A54` | Primary brand purple, headings, focus on light |
| Deep Plum | `#240E33` | Dark panels, footer, dark hero |
| Saffron | `#F5B82E` | Accent fill and key highlights |
| Ochre | `#9A6B00` | Small labels on white |
| Charcoal | `#1A1622` | Body text and dark appearance ground |
| Lilac Paper | `#F4EFF8` | Soft tinted surfaces |
| Soft Lilac | `#FAF8FC` | Page ground |
| Purple | `#5A2B7A` | Supporting purple |
| Teal | `#1E6B6B` | Supporting status tone |
| Brick | `#B83A3A` | Supporting status tone |
| White | `#FFFFFF` | Cards and panels |
| Hairline | `#E4E2E7` | 1px borders |

Derived Saffron hover and pressed tones come from the authority rules. No new hex value is introduced in the dark appearance.

### Typography

Boldonse for display headings (400), Plus Jakarta Sans for body, UI and labels (variable 200 to 800). Playwrite US Trad is retired from the site; archive files remain outside the site build.

### Logo, radii and motion

The supplied raster logo derivatives (`advegen-primary-256.jpg` and `advegen-primary-64.jpg`) are used pending `[NEED: vector logo artwork]`. Radius scale is 4, 7, 11, 18 and 29px plus pill. Motion is limited to transform, opacity and colour, with a reduced-motion fallback.

### Voice and facts

en-GB spelling, no em dashes, exclamation marks, emojis, hype or clickbait. Approved status terms are exact: `In progress`, `Cohort in preparation`, `Completed community project`, `Open`. Services are Branding, SEO and Content; on-demand work covers UI/UX, graphics, video editing and content creation and creative work. No packages or prices are published; every engagement starts with a discovery call. Brandvegen enrolment status, dates and price remain unpublished pending owner confirmation. Proof brands publish only when permission is confirmed.

## 6. Why the website looks like this

1. **Strategy before decoration**: the site is a decision ledger. It shows the pillars, five filters, method, proof status and contact path so a visitor can judge the thinking before the styling.
2. **Brand kit compliance**: every colour, radius, type face and motion rule comes from the locked kit and is enforced by `npm run check:brand` and `npm run check:design`.
3. **Honest proof**: status terms are exact and unpublished claims or permissions are omitted rather than filled with mock statistics, testimonials or client names.
4. **Clear commercial route**: discovery call first, no fixed packages or prices, one contextual enquiry path from services to contact.
5. **Access and speed**: one H1 per page, skip link, focus rings, 44px touch targets, reduced-motion support, hover prefetch, self-hosted fonts and a small JavaScript budget.
6. **Restraint**: no shadows, gradients, glass or decorative effects. Depth comes from flat bands, borders and typography, which matches the brand rails and keeps contrast predictable.
7. **Maintainable content**: typed content modules and one design identity source keep copy, routes and tokens auditable without adding a CMS or runtime dependency.

## 7. Future roadmap

Approved constraints and open items are separated from proposals.

### Requires owner input

- Choose the form provider and destination inbox, then set `FORM_PROVIDER_URL` and optional `FORM_PROVIDER_TOKEN`.
- Complete legal review of `TERMS_OF_SERVICE.md` and `PRIVACY_POLICY.md`, clear placeholders, then remove the draft notice and `noindex` from `/terms/` and `/privacy/`.
- Confirm Brandvegen enrolment status, dates and price or keep them unpublished.
- Confirm written publication permission for proof-of-concept brands and extra project shots.
- Supply vector logo artwork, decide the logo colour source of truth (`#411F5B` and `#FF9900` raster samples versus `#3D1A54` and `#F5B82E` kit tokens) and confirm use of monochrome logo variants.
- Approve DNS cutover to `advegen.com` and post-launch monitoring.
- Approve analytics, consent, Search Console and Bing Webmaster Tools setup before any tracking is installed.

### Launch and runtime items

- Configure a global form rate limit through Vercel firewall rules or provider quotas before commercial launch.
- Move to Vercel Pro before any payment, booking or commercial launch.
- Review `public/.well-known/security.txt` before its 16 December 2027 expiry and review dependency versions when the registry audit endpoint is available.
- Rerun Lighthouse mobile audits and full accessibility, reflow, keyboard, no-JavaScript and reduced-motion passes on the current build.

### SEO programme

Stages 01 to 09 in `SEO_PLAN_v1.md` remain pending launch and approval gates. No ranking, traffic, lead or AI mention outcome is guaranteed.

## 8. Future look

The future visual direction stays inside the locked brand rails rather than replacing them.

- **Proof expansion**: additional Brandvegen cohorts and cleared client projects will add richer proof rows and filters without changing the status grammar or publishing unconfirmed claims.
- **Brand assets**: approved vector logo artwork and a resolved logo colour source will replace the raster derivatives at the same lockup and clear space.
- **Launch content**: approved legal pages will lose the draft notice while keeping the restrained document layout.
- **Measurement and SEO**: once approved, analytics and search tools will be added without third-party visual clutter or new brand colours.
- **Possible later owner-approved features**: additional tools or content surfaces will follow the same pattern as this pass, meaning local typed content, no new dependency, locked palette, motion limited to transform, opacity and colour, and full reduced-motion support. Items that the owner previously declined, such as sidebar Jump to menu controls and window chrome behaviour, remain out of scope unless explicitly approved.

## 9. Verification status

- `npm run check`: 0 errors, 0 warnings, 0 hints across 86 files.
- `npm run check:brand`: passed.
- `npm run check:design`: passed.
- `npm run test:backend`: passed.
- `npm run build`: passed with 20 prerendered HTML routes, 2 server-rendered pages (`/contact/`, `/waitlist/`), sitemap, robots, security.txt and Vercel server function.
- Playwright verification on the local build: quick search, contents list, share action, contextual service CTA, contact prefill, reading progress, proof filter, command palette, dark toggle and persistence, copy feedback, autosave restore, analyzer export, dark contrast scan across 17 routes, zero mobile overflow at 320 in light and dark and zero page errors.

### Release status

- Source commit: `8dfb8e2` on `github/main`.
- Local backup: `/data/backups/iterations/advegen-rebuild-20261216T074910Z-8dfb8e2.tar.gz` and `.bundle`, checksums verified.
- Preview: `https://advegen-preview.vercel.app` (`https://advegen-rebuild-6mduypmc5-advegen.vercel.app`).
- Production: `https://advegen.vercel.app`, `https://advegen-rebuild.vercel.app` and `https://advegen-rebuild-advegen.vercel.app` (`https://advegen-rebuild-qjw13hqwc-advegen.vercel.app`).
- Live verification: HTTP 200 on all public, utility, generated and API routes checked, expected 404, 301 and 410 responses, no-store and noindex headers and new feature markup present on all production hosts.

## 10. Related documents

- `CONTEXT.md`: authority record, routes, environment keys, deployment state and approvals log.
- `STATE.md`: phase ledger and verification evidence.
- `ARCHITECTURE.md`: directory layout, tokens, routes, scripts and API contracts.
- `DESIGN_SPEC.md`: Decision Ledger design specification v2.0.
- `HANDOFF.md`: release and handoff lock.
- `WEBSITE_BREAKDOWN.md` and `ADVEGEN_OS_WEBSITE.md`: platform and OS reference.
- `docs/NEXT_STEPS.md`: prioritised forward plan.
- `docs/audits/MACOS_DESIGN_AND_FEATURE_REVIEW_2026-12-16.md`: review and implementation status for the 11 feature integrations.
