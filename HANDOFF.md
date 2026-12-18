# Advegen Handoff Lock

Handoff record for the clean-slate rebuild release `v2.0.0-advegen` plus the 16 December 2026 Decision Ledger refinements, design identity, macOS sidebar, service list, quote, roadmap and later UI passes. Governed by `ADVEGEN_BRAND_KIT_AND_UI_QC_v4.7.1.md` (lock v4.7.1; superseded locks v4.1 to v4.6 archived in `docs/archive/`), `BRAND_AUTHORITY_v2.md`, `DESIGN_SPEC.md`, `TYPOGRAPHY_SPEC.md`, `SEO_PLAN_v1.md`, `GOVERNANCE_POLICIES.md` and `STATE.md`. Read `STATE.md`, `CONTEXT.md` and `docs/NEXT_STEPS.md` for the latest step state, open blockers and forward plan before any change.

## 1. Release identity

- Release identifier: `v2.0.0-advegen`
- Lock: `ADVEGEN_BRAND_KIT_AND_UI_QC_v4.7.1.md`, version `v4.7.1`
- Rebrand level: `RB-2`
- Active brand kit: Final Brand Kit 2026 v2.0
- Active personality: Brand Personality v2.0
- Copy authority: Copywriting Playbook v1.0 and Copy System Prompt v2.0
- SEO plan: `SEO_PLAN_v1.md`, version `v1`
- Design specification: `DESIGN_SPEC.md`, version `v2.0`
- Typography specification: `TYPOGRAPHY_SPEC.md`, version `v1.1`
- Repository root: `/data/outputs/advegen-rebuild/`

Release tag `v2.0.0-advegen` exists on `main`. Production has been redeployed since the tag under explicit owner approval; each deployment is recorded in `STATE.md` section 8.3 and `CONTEXT.md` section 6.

## 2. Design specification compliance

- Route map matches `DESIGN_SPEC.md` v2.0 section 2: 20 public routes and seven unlisted utility routes, 25 prerendered HTML routes plus 2 server-rendered routes.
- Public routes: `/`, `/why-work-with-us/`, `/services/`, `/brands-built-on-strategy/`, `/team/`, `/team/muhammad-ali/`, `/team/tooba-sheikh/`, `/team/abdul-hadi/`, `/team/fatima/`, `/team/kanza/`, `/team/awais-fahad/`, `/team/uzair-ahmad/`, `/team/syed-imad-alam/`, `/brandvegen/`, `/process/`, `/who-we-work-with/`, `/partners/`, `/brand-analyzer/`, `/resources/`, `/contact/`. Team detail pages are indexable.
- Team roster: eight live profiles at `/team/muhammad-ali/` (Founder, The Visionary), `/team/tooba-sheikh/` (Team Manager and SEO Lead, The Manager), `/team/abdul-hadi/` (Content Strategist, The Strategist), `/team/fatima/` (UI/UX and Research, The Doer), `/team/kanza/` (UI/UX, SEO and Web Developer, The All-Rounder), `/team/awais-fahad/` (Brand Designer, The Disruptor), `/team/uzair-ahmad/` (AI Automation Expert, The Leader) and `/team/syed-imad-alam/` (Social Media Strategist, The Scribe). Each profile carries an owner-supplied role, archetype, one-line tagline and biography; Awais Fahad links to LinkedIn and Behance. Portraits remain `[NEED: owner inputs]` and Kanza's role is pending final owner confirmation. The `/team/` grid renders all eight cards in a balanced 4x2 desktop, 2x4 tablet and single-column mobile layout with bottom-aligned Ochre taglines and Saffron under `purple-dark`.
- Unlisted routes: `/terms/`, `/privacy/`, `/waitlist/`, `/thanks/`, `/404`, `/500`, `/easter-egg/`. All carry `noindex`.
- Server routes: `POST /api/contact`, `POST /api/waitlist`, `GET /api/os`, `GET /api/nav`, `GET /api/design`, and `/admin` returning HTTP 410.
- Generated endpoints: `/sitemap.xml` currently lists 17 URLs (the earlier public set including five team profiles; the three additional live profiles await a separate approved SEO sitemap update); `/robots.txt` allows `/` and disallows `/waitlist/`, `/thanks/`, `/easter-egg/` and `/api/`.
- Shared layout `src/layouts/BaseLayout.astro` renders metadata, canonical URL, Open Graph and Twitter tags, `Organization` JSON-LD, `<ClientRouter />`, font preloads, generated design root variables, skip link, the external `/scripts/os-boot.js` script, boot overlay, `SideNav`, `main#main` and `SiteFooter`.
- Shell: Decision Ledger `.shell` with right-hand compact `SideNav` on desktop and sticky top bar at 1024px and below. The sidebar has a brand link, a flat 7-link primary navigation list with 6px spacing, no window controls and no studio status card. An OS boot overlay shows once per tab session with reduced-motion and no-JavaScript guards.
- Footer: streamlined `.footer-main` with brand tagline, compact six-link nav, grouped More pages directory for secondary routes and inline contact links, plus `.footer-fine` with copyright, legal links and back to top.
- Fluid scaling: `.shell` max width 1680px, fluid padding and gap, fluid heading scale and compaction at 1220px, 1024px, 820px and 620px.
- Typed content files under `src/content/` hold page copy, metadata and the canonical design identity in `design.json` / `design.ts`. `src/lib/schema.ts` builds page structured data.
- Legal routes show draft-safe summaries with a visible notice and `noindex` until legal review and placeholder clearance.
- Social proof, testimonials and selected work render only from approved real material. Publication permissions and proof evidence remain open.
- Legacy redirect map matches `vercel.json`: 16 legacy paths in trailing-slash and non-slash forms return HTTP 301, with `/admin` rewrites returning HTTP 410.
- Brand Analyzer is local-only: links 4 checks, logo 3 checks, brand kit 5 checks, 12 total; no uploads, storage, server calls or network requests.
- `vercel.json` sets clean URLs, redirects, rewrites, CSP, HSTS, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy` and immutable `/assets/*` and `/_astro/*` caching.
- Verified: responsive checks at widths 320, 390, 768, 1024, 1440 and 1920 show one H1 and zero horizontal overflow; the compact sidebar renders seven links with no window controls; analyzer 12/12 flow produces zero `/api/` requests; `npm run check`, `npm run check:brand`, `npm run check:design`, `npm run test:qa` (25 prerendered routes) and `npm run build` pass. Evidence is recorded in `STATE.md`.

## 3. Final Brand Kit v2.0 compliance

- Palette tokens in `src/styles/global.css` and `src/content/design.json` follow `ADVEGEN_BRAND_KIT_AND_UI_QC_v4.7.1.md`: Royal Purple `#3D1A54`, Deep Plum `#240E33`, Saffron Yellow `#F5B82E`, Ochre `#8A5E00`, Cream `#FFF9EC`, Charcoal Ink `#1A1622`, Ink Black `#0F0D14`, Soft Lilac Tint `#F4EFF8`, Lilac Paper `#FAF8FC`, Velvet Violet `#5A2B7A`, Gray Muted `#5F5B66`, Gray Dark `#322E3B`, Brick Red `#B83A3A`, White `#FFFFFF`, plus hairline `#E4E2E7`. Deep Teal is removed and banned; `#FF9900` is banned; no v1 hex values.
- CSS custom properties are `--royal`, `--plum`, `--saffron`, `--ochre`, `--cream`, `--charcoal`, `--ink-black`, `--soft`, `--paper`, `--violet`, `--gray-muted`, `--gray-dark`, `--brick`, `--white`, `--line`, plus `--saffron-hover` and `--saffron-pressed`.
- Theme canvases: `light-yellow` default uses `--bg: #FFFFFF` and `--surface: #FFF9EC`; `light-purple` uses `--bg: #FAF8FC` and `--surface: #FFFFFF` (distinct tinted paper canvas); `purple-dark` uses `--bg: #240E33`, `--surface: #3D1A54` and `--accent-2: #5A2B7A`.
- Contrast pairs follow the v4.7.1 matrix: Charcoal on Saffron 10.0:1, Saffron on Deep Plum 10.1:1, Royal Purple on Saffron 7.8:1, Ochre `#8A5E00` on White, Cream `#FFF9EC` and Paper `#FAF8FC` >=4.5:1, Saffron on White fill only.
- Radius scale is `4 / 7 / 11 / 18 / 29px` plus pill.
- Typography uses self-hosted WOFF2 subsets with `font-display: swap`: Boldonse display and bold headings, Plus Jakarta Sans body, UI and labels. No other typeface is shipped. Playwrite US Trad was retired from the site on 16 December 2026; archive files remain under `assets/fonts/`. League Spartan, Manrope and Playwrite US Trad are explicitly banned.
- Surface rules: flat editorial layout with no gradients, shadows, glow, blur, glass, 3D or bevels. Motion animates only `transform`, `opacity` and colour and has a reduced-motion fallback.
- Logo: supplied artwork only. The supplied dark-surface raster derivatives `public/assets/logos/advegen-primary-256.jpg` and `-64.jpg` are used in the sidebar brand and footer mark on a rounded tile with kit colour tokens and clear space. Vector artwork remains open as `[NEED: vector logo artwork]`. Monochrome PNG variants are not used without confirmation. The logo is never retyped, traced, stretched, skewed, outlined, rotated, shadowed or recoloured.
- The supplied raster logos sample `#411F5B` and `#FF9900`; `#FF9900` is banned as a UI colour. Kit tokens `#3D1A54` and `#F5B82E` remain canonical until the owner confirms the logo colour source of truth.
- Brand Kit mockup stats, services, category labels, calls to action and illustrative layouts are not published.

## 4. Brand Personality v2.0 and copy compliance

- Category: creative marketing agency doing branding. Pakistan, remote. "strategy-first branding company" and "studio, not agency" are retired.
- Signature: "Branding built on strategy." is the sole permanent signature.
- Guiding philosophy: The Pillar Doctrine. The five filters are filters, not business pillars in public copy. "Understand before creating." is retired and must not appear.
- Voice: Confident, Insightful, Clear, Approachable, Professional. Decision filter applied to all published copy.
- Copy rails: en-GB spelling, no em dashes, no exclamation marks, no emojis, no clickbait, no rhetorical question headlines, one H1 per page, one primary action per page, meta title 50 to 60 characters, meta description 140 to 160 characters, exact status terms, banned hype words excluded.
- Fact base is fixed in `BRAND_AUTHORITY_v2.md` and `BRAND_AND_COPY.md`. No invented proof, clients, metrics, quotes, awards, discounts, scarcity, guarantees or deadlines.
- Content model uses typed files in `src/content/`; components consume typed values except short UI microcopy.
- Status terms: In progress, Cohort in preparation, Completed community project, Open.
- Brandvegen enrolment status, dates and price are not published.
- Legal publication is blocked until placeholders are cleared and legal review is complete.

Full detail, content file map, `[NEED]` register and approval history are in `BRAND_AND_COPY.md` and `CONTEXT.md` section 8.

## 5. Vercel environment sync steps

Environment keys are documented in `.env.example` and `CONTEXT.md` with blank values only. Values exist only in Vercel and must never appear in the repo, docs or client bundle.

| Key | Required | Notes |
| --- | --- | --- |
| `FORM_PROVIDER_URL` | Yes for live form delivery | Missing returns HTTP 503 with direct-contact fallback |
| `FORM_PROVIDER_TOKEN` | Optional | Bearer token only when the approved provider requires authentication |
| `FORM_SIGNING_SECRET` | Required in production | Signs single-use timing tokens with HMAC-SHA256; production fails closed when unset; set as a hidden Secret in Vercel for Production and Preview |

Sync procedure, also recorded in `DEPLOY_RUNBOOK.md`:

```bash
npm install -g vercel
vercel login
vercel link
vercel whoami
vercel env add FORM_PROVIDER_URL
vercel env add FORM_PROVIDER_TOKEN
vercel env ls
vercel env pull .env.local
```

Before preview deployment:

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

Rules:

- Preview must return HTTP 200 on all public and utility routes, with special route statuses checked, before production.
- Production requires a passing preview, clean checks and explicit current-turn approval for `deploy-prod`. Record the preview URL and production URL in `CONTEXT.md` section 6.
- Production deploy is not DNS cutover. DNS cutover is Step 8.4 with separate explicit current-turn approval, TTL lowering, legacy site still reachable, and full redirect and HTTPS verification.
- Commercial launch requires Vercel Pro. Hobby is for build and pre-launch only.
- Form provider remains open as RG-01 (`[NEED: form provider and endpoint]`, `FORM_PROVIDER_URL` and optional `FORM_PROVIDER_TOKEN`). Do not invent a URL or commit a token.
- Vercel CLI 69.2.0 is installed and authenticated as `advegen`; `.vercel/` is linked to `advegen/advegen-rebuild`. Current preview and production deployments and verified host checks are recorded in `CONTEXT.md` section 6. No DNS change has been made.

## 6. Post-launch rules

Operational rules from lock v4.7.1 and `SEO_PLAN_v1.md`:

- Monitor core routes for a 24-hour post-launch window after DNS cutover.
- Rollback rule: if any core route returns 5xx or fails for more than 15 minutes after cutover, restore the previous DNS target and redeploy the last known good tag. Record the incident in `STATE.md` and `CONTEXT.md`.
- Do not delete `_legacy/`, branches, backups or tags without explicit current-turn approval.
- No analytics, tracking, cookies, Google Analytics, conversion tracking, Search Console, Bing Webmaster Tools or third-party scripts without explicit current-turn approval and consent and privacy review.
- No new third-party script or font without approval.
- No ranking, traffic, lead, conversion or AI mention guarantees. Reports use real measured data and a recorded baseline. Never fabricate metrics or trends.
- SEO programme follows `SEO_PLAN_v1.md` nine stages. Phase 9 Steps 9.1 to 9.5 cover Google Business Profile eligibility, local SEO, blogs and on-page and off-page SEO, GEO and monthly monitoring.
- Google Business Profile: check eligibility first. Online-only businesses do not qualify. Advegen is remote, so record `9.1 N/A` with evidence unless eligibility is confirmed. Never use a false address, fake premises or invented reviews.
- Local SEO: create location pages only for areas actually served and approved. Default to light local SEO until focus and service areas are confirmed.
- Blogs: use the five locked content pillars: Brand Breakdown, Marketing Breakdown, Founder Spotlight, Strategy Cheat Sheet, Poll. One pillar and one service per piece. No keyword stuffing, doorway pages, duplicate pages, bought links or spam links.
- GEO: short direct answers and original knowledge from approved facts, consistent entity description, no guarantees of AI mention or ranking.
- Monthly reporting: traffic, rankings, enquiries and conversions against the recorded starting figures, using real data only.
- Trust content: case studies, testimonials, reviews and results only from genuine approved material. Proof brand permissions and extra shot rights remain open as `[NEED: proof brand publication permissions and extra shot rights]`.
- Legal pages remain draft-safe summaries with `noindex` until legal review and placeholder clearance.
- Any change to routes, facts, claims, team data, service architecture, copy voice, tagline, logo, stack, dependencies, analytics, personal data fields, lock, production deployment or DNS requires explicit current-turn approval.
- After every committed iteration run `scripts/backup-iteration.sh` and record the outcome in `STATE.md`. Google Drive upload requires the unconfigured `gdrive:` rclone remote. GitHub push is configured: `gh auth status` reports logged in as `advegen`, and local `main` is synced to `github/main`.

## 7. Documentation map

- `README.md`: structure, setup, screenshots, package scripts, env keys and Vercel CLI flow
- `ARCHITECTURE.md`: directory layout, Decision Ledger tokens and shell, route tree, client scripts, API contracts and `vercel.json` rules
- `BRAND_AND_COPY.md`: active brand kit, personality, copy rails, fact base, content model, open register and approval history
- `DEPLOY_RUNBOOK.md`: preview, production, DNS cutover and rollback procedure
- `docs/NEXT_STEPS.md`: prioritised forward plan from the current build
- `WEBSITE_BREAKDOWN.md`: full platform reference and phased plan
- `STATE.md`: phase and step ledger with verification evidence
- `CONTEXT.md`: authority record, open items, routes, env keys, deployment state and approvals log
- `DESIGN_SPEC.md`: Decision Ledger design specification v2.0
- `BRAND_AUTHORITY_v2.md`: locked brand and personality authority
- `TYPOGRAPHY_SPEC.md`: type specification and font rules
- `SEO_PLAN_v1.md`: nine-stage SEO programme
- `GOVERNANCE_POLICIES.md`, `PACKAGE_PLAN.md`, `TERMS_OF_SERVICE.md`, `PRIVACY_POLICY.md`: governance and legal drafts
- `.env.example`: blank env template
- `ADVEGEN_BRAND_KIT_AND_UI_QC_v4.7.1.md`: active brand kit, theme, UI specification and QC authority v4.7.1; superseded locks v4.1 to v4.6 archived in `docs/archive/`

## 8. Handoff status

- Steps 0.0 to 8.3 are complete with evidence in `STATE.md`, including production release, Decision Ledger port and subsequent owner refinements. The 16 December 2026 macOS review integrations pass (`5fb702c`) adds quick search, contextual service enquiries, share actions, reading progress and contents lists, proof filters, status panels, autosave notices, command palette, inner-route dark appearance, print styles and Brand Analyzer export; the executive report is `docs/audits/EXECUTIVE_WEBSITE_REPORT_2026-12-16.md`.
- Step 8.4 DNS cutover and Step 8.5 post-launch watch remain pending explicit approval.
- Phase 9 post-launch SEO remains pending launch and the recorded approval gates.
- Open items remain listed in `BRAND_AND_COPY.md` section 7, `CONTEXT.md` section 0.1 and `docs/NEXT_STEPS.md`. No blocker has been bypassed or silently resolved.
