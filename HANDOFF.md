# Advegen Handoff Lock

Handoff record for the clean-slate rebuild release `v2.0.0-advegen`. Governed by `ADVEGEN_REBUILD_LOCK_v4.3.md` (lock v4.3), `BRAND_AUTHORITY_v2.md`, `DESIGN_SPEC.md`, `TYPOGRAPHY_SPEC.md`, `SEO_PLAN_v1.md`, `GOVERNANCE_POLICIES.md` and `STATE.md`. Read `STATE.md` and `CONTEXT.md` for the latest step state and open blockers before any change.

## 1. Release identity

- Release identifier: `v2.0.0-advegen`
- Lock: `ADVEGEN_REBUILD_LOCK_v4.3.md`, version `v4.3`
- Rebrand level: `RB-2`
- Active brand kit: Final Brand Kit 2026 v2.0
- Active personality: Brand Personality v2.0
- Copy authority: Copywriting Playbook v1.0 and Copy System Prompt v2.0
- SEO plan: `SEO_PLAN_v1.md`, version `v1`
- Design specification: `DESIGN_SPEC.md`, version `v1.0`
- Typography specification: `TYPOGRAPHY_SPEC.md`, version `v1.1`
- Repository root: `/data/outputs/advegen-rebuild/`

Release tag `v2.0.0-advegen` is created in Step 8.3 after production verification. It is not created during documentation steps.

## 2. Design specification compliance

- Route map matches `DESIGN_SPEC.md` section 2: 12 public routes and seven unlisted utility routes, 19 HTML routes in total.
- Public routes: `/`, `/meet-advegen/`, `/meet-advegen/muhammad-ali/`, `/meet-advegen/tooba-sheikh/`, `/meet-advegen/abdul-hadi/`, `/work/`, `/services/`, `/services/branding/`, `/services/seo/`, `/services/content/`, `/contact/`, `/brandvegen/`.
- Unlisted routes: `/terms/`, `/privacy/`, `/waitlist/`, `/thanks/`, `/404`, `/500`, `/easter-egg/`. All carry `noindex`.
- Server routes: `POST /api/contact`, `POST /api/waitlist`, and `/admin` returning HTTP 410.
- Generated endpoints: `/sitemap.xml` lists the 12 public URLs; `/robots.txt` allows `/` and disallows `/waitlist/`, `/thanks/` and `/easter-egg/`.
- Shared layout `src/layouts/BaseLayout.astro` renders metadata, canonical URL, Open Graph and Twitter tags, `Organization` JSON-LD, `<ClientRouter />`, font preloads, skip link, `SiteHeader`, `main#main` and `SiteFooter`.
- Typed content files under `src/content/` hold page copy and metadata. `src/lib/schema.ts` builds page structured data.
- Legal routes show draft-safe summaries with a visible notice and `noindex` until legal review and placeholder clearance.
- Social proof, testimonials and selected work render only from approved real material. Empty states are used because publication permissions and proof evidence remain open.
- Legacy redirect map matches `vercel.json`: eight legacy paths in trailing-slash and non-slash forms return HTTP 301, with `/admin` rewrites returning HTTP 410.
- `vercel.json` sets clean URLs, redirects, rewrites, CSP, HSTS, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy` and immutable `/assets/*` caching.
- Verified phases: responsive reflow at all required widths and 200% text, accessibility and contrast WCAG 2.2 AA, keyboard and no-JS fallbacks, Lighthouse budgets, SEO and metadata audit, redirect map and schema, form validation and provider fallback. Evidence is recorded in `STATE.md`.

## 3. Final Brand Kit v2.0 compliance

- Palette tokens in `src/styles/global.css` match `BRAND_AUTHORITY_v2.md`: Royal Purple `#3D1A54`, Deep Plum `#240E33`, Saffron Yellow `#F5B82E`, Ochre Gold `#9A6B00`, Charcoal Ink `#1A1622`, Soft Lilac Tint `#F4EFF8`, Lilac Paper Ground `#FAF8FC`, Velvet Violet `#5A2B7A`, Deep Teal `#1E6B6B`, Brick Red `#B83A3A`, White `#FFFFFF`, plus hairline `#E4E2E7`.
- Contrast pairs follow the kit matrix: Charcoal on Saffron 10.0:1, Saffron on Deep Plum 10.1:1, Royal Purple on Saffron 7.8:1, Ochre on White 5.5:1, Saffron on White fill only.
- Radius scale is `4 / 7 / 11 / 18 / 29px` plus pill.
- Typography uses self-hosted WOFF2 subsets with `font-display: swap`: Boldonse display and bold headings, Playwrite US Trad short cursive accents, Plus Jakarta Sans body, UI and labels. No other typeface is used.
- Surface rules: flat editorial layout with no gradients, shadows, glow, blur, glass, 3D or bevels. Motion animates only `transform`, `opacity` and colour and has a reduced-motion fallback.
- Logo: supplied artwork only. The owner approved the supplied dark-surface raster `public/assets/logos/advegen-primary.jpg` in header and footer on a Royal Purple tile with kit colour tokens and clear space. Vector artwork remains open as `[NEED: vector logo artwork]`. Monochrome PNG variants are not used without confirmation. The logo is never retyped, traced, stretched, skewed, outlined, rotated, shadowed or recoloured.
- The supplied raster logos sample `#411F5B` and `#FF9900`; kit tokens `#3D1A54` and `#F5B82E` remain canonical until the owner confirms the logo colour source of truth.
- Brand Kit mockup stats, services, category labels, calls to action and illustrative layouts are not published.

## 4. Brand Personality v2.0 and copy compliance

- Category: creative marketing agency doing branding. Pakistan, remote.
- Signature: "Branding built on strategy."
- Guiding philosophy: The Pillar Doctrine. The five filters are filters, not business pillars in public copy. "Understand before creating." is retired and must not appear.
- Voice: Confident, Insightful, Clear, Approachable, Professional. Decision filter applied to all published copy.
- Copy rails: en-GB spelling, no em dashes, no exclamation marks, no emojis, no clickbait, no rhetorical question headlines, one H1 per page, one primary action per page, meta title 50 to 60 characters, meta description 140 to 160 characters, exact status terms, banned hype words excluded.
- Fact base is fixed in `BRAND_AUTHORITY_v2.md` and `BRAND_AND_COPY.md`. No invented proof, clients, metrics, quotes, awards, discounts, scarcity, guarantees or deadlines.
- Content model uses typed files in `src/content/`; components consume typed values except short UI microcopy.
- Status terms: In progress, Cohort in preparation, Completed, Open.
- Brandvegen enrolment status, dates and price are not published.
- Legal publication is blocked until placeholders are cleared and legal review is complete.

Full detail, content file map, `[NEED]` register and approval history are in `BRAND_AND_COPY.md` and `CONTEXT.md` section 8.

## 5. Vercel environment sync steps

Environment keys are documented in `.env.example` and `CONTEXT.md` with blank values only. Values exist only in Vercel and must never appear in the repo, docs or client bundle.

| Key | Required | Notes |
| --- | --- | --- |
| `FORM_PROVIDER_URL` | Yes for live form delivery | Missing returns HTTP 503 with direct-contact fallback |
| `FORM_PROVIDER_TOKEN` | Optional | Bearer token only when the approved provider requires authentication |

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
npm run build
```

Preview and production:

```bash
vercel deploy
vercel --prod
```

Rules:

- Preview must return HTTP 200 on all public and utility routes, with special route statuses checked, before production.
- Production requires Phases 0 to 8.2 marked `[x]` in `STATE.md`, a passing preview, and explicit current-turn approval for `deploy-prod`. Record the preview URL and production URL in `CONTEXT.md`.
- Production deploy is not DNS cutover. DNS cutover is Step 8.4 with separate explicit current-turn approval, TTL lowering, legacy site still reachable, and full redirect and HTTPS verification.
- Commercial launch requires Vercel Pro. Hobby is for build and pre-launch only.
- Form provider remains open as `[NEED: form provider and endpoint]`. Do not invent a URL or commit a token.
- Vercel CLI 69.2.0 is installed and authenticated as `advegen`; `.vercel/` is linked to `advegen/advegen-rebuild`; preview smoke test passed. Production release, tag and DNS cutover remain pending explicit approval.

## 6. Post-launch rules

Operational rules from lock v4.3 section 14, section 14A and `SEO_PLAN_v1.md`:

- Monitor core routes for a 24-hour post-launch window after DNS cutover.
- Rollback rule: if any core route returns 5xx or fails for more than 15 minutes after cutover, restore the previous DNS target and redeploy the last known good tag. Record the incident in `STATE.md` and `CONTEXT.md`.
- Do not delete `_legacy/`, branches, backups or tags without explicit current-turn approval.
- No analytics, tracking, cookies, Google Analytics, conversion tracking, Search Console, Bing Webmaster Tools or third-party scripts without explicit current-turn approval and consent and privacy review. GoatCounter remains disabled unless explicitly enabled with privacy review.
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

## 7. Documentation map

- `README.md`: structure, setup, package scripts, env keys and Vercel CLI flow
- `ARCHITECTURE.md`: directory layout, tokens, route tree, API contracts and `vercel.json` rules
- `BRAND_AND_COPY.md`: active brand kit, personality, copy rails, fact base, content model, open register and approval history
- `DEPLOY_RUNBOOK.md`: preview, production, DNS cutover and rollback procedure
- `STATE.md`: phase and step ledger with verification evidence
- `CONTEXT.md`: authority record, open items, routes, env keys, deployment state and approvals log
- `DESIGN_SPEC.md`: approved route, section, token and interaction blueprint
- `BRAND_AUTHORITY_v2.md`: locked brand and personality authority
- `TYPOGRAPHY_SPEC.md`: type specification and font rules
- `SEO_PLAN_v1.md`: nine-stage SEO programme
- `GOVERNANCE_POLICIES.md`, `PACKAGE_PLAN.md`, `TERMS_OF_SERVICE.md`, `PRIVACY_POLICY.md`: governance and legal drafts
- `.env.example`: blank env template
- `ADVEGEN_REBUILD_LOCK_v4.3.md`: governing lock v4.3

## 8. Handoff status

- Steps 0.0 to 7.5.1 complete with evidence in `STATE.md`.
- Step 7.5.2 is this handoff lock.
- Step 8.1 clean compile runs next.
- Step 8.2 preview, Step 8.3 production and tag, Step 8.4 DNS cutover and Step 8.5 watch remain pending Vercel CLI, project link, explicit approvals and provider configuration.
- Phase 9 post-launch SEO remains pending launch and the recorded approval gates.
- Open items remain listed in `BRAND_AND_COPY.md` section 7 and `CONTEXT.md` section 0.1. No blocker has been bypassed or silently resolved.
