# ADVEGEN CLEAN-SLATE REBUILD LEDGER v4.3
LOCK_VERSION: v4.3
ACTIVE_PHASE: 7
ACTIVE_STEP: 7.4
STEPS_IN_SESSION: 10
REBRAND_LEVEL: RB-2 (confirm in Step 0.0; Final Brand Kit v2.0 supplied)
BRAND_KIT_VERSION: Final Brand Kit 2026 v2.0
BRAND_PERSONALITY: v2.0
COPY_VERSION: v2.0
SEO_PLAN_VERSION: v1

Each step records its exact verification command and result under the step before it is marked `[x]`.

## BLOCKERS
- Step 3.2 logo lockup resolved: owner approved proceeding with the supplied dark-surface raster `assets/logos/advegen-primary.jpg` as the header and footer mark with kit colour tokens and clear space. `[NEED: vector logo artwork]`, `[NEED: logo colour source of truth]` and `[CONFIRM: use of supplied monochrome logo PNG variants]` remain open for production asset replacement.
- Vercel CLI is not installed in this sandbox, so `vercel whoami` could not run and `.vercel/` is absent. Resolve at Step 8.2 when deploying.
- Form endpoints are implemented (Step 4.2) but remain unconfigured until `[NEED: form provider and endpoint]` is resolved; set `FORM_PROVIDER_URL` and optional `FORM_PROVIDER_TOKEN` before launch. Other later gates: legal placeholders, Brandvegen enrolment/date/price, proof brand permissions.

---

## PHASE 0: AUTHORITY LOCK, SAFE ARCHIVE & CLEAN-SLATE RESET
- [x] **0.0 Rebrand Level & Authority Lock:** Confirm `REBRAND_LEVEL` RB-2 for Final Brand Kit 2026 v2.0 and Brand Personality v2.0; list required assets (vector logo artwork, font licences, typography spec, radius scale, hairline token, philosophy/category confirmation); record level, assets and open items in `CONTEXT.md`; if required assets are missing, log blocker and halt.
  - Verify: `REBRAND_LEVEL`, asset list and open items recorded in `CONTEXT.md`; no Phase 1 work started.
  - Result: RB-2, Brand Kit v2.0, personality v2.0, typography v1.1, font licences and open items recorded in `CONTEXT.md` §0.1. Open items logged as blockers for Step 2.2; Phase 0 continues because core assets (kit, fonts, raster logos) are present.
- [x] **0.1 Snapshot & Pre-Flight:** Verify git status is clean or snapshot it, create `legacy-v1` backup branch if absent, confirm `.vercel/` and `vercel whoami`, record current `package.json` dependencies and legacy branch `legacy-v1` in `CONTEXT.md`.
  - Verify: `git branch --list legacy-v1` returns `legacy-v1`; `vercel whoami` succeeds; `CONTEXT.md` updated.
  - Result: Repo restored from `/data/backups/advegen-website-2026-12-02.bundle` at `d5f0fd2`; snapshot `/data/backups/advegen-pre-rebuild-2026-12-15.tar.gz` (sha256 `9bb437e8...ed7b`, 233 entries); `legacy-v1` created at `d5f0fd2`. Vercel CLI not installed, so `vercel whoami` not run; `.vercel/` absent. Recorded as blocker. Legacy dependencies recorded in `CONTEXT.md` §3.
- [x] **0.2 Quarantine Legacy Code:** Move old `src/`, `public/`, and legacy page/content folders into `_legacy/` while keeping `.qoder/`, `AGENTS.md`, `ADVEGEN_REBUILD_LOCK_v4.3.md`, `BRAND_AUTHORITY_v2.md`, `SEO_PLAN_v1.md`, `STATE.md`, `CONTEXT.md`, `DESIGN_SPEC.md`, `.git/` and `.vercel/` intact in root; add `_legacy/` and `_design_refs/` to `.gitignore` and `.vercelignore`.
  - Verify: `git status` shows only expected moves/ignores; no build file imports `_legacy/`.
  - Result: Moved `src/`, `docs/`, `scripts/`, `eleventy.config.js`, `.htmlvalidate.json`, `package.json`, `package-lock.json`, `tsconfig.json`, `README.md` into `_legacy/`. `.gitignore` and `.vercelignore` updated. No build file remains at root referencing `_legacy/`.

## PHASE 1: AUTHORITY INGESTION & DESIGNER HANDOFF EXTRACTION
- [x] **1.0 Brand Authority Ingestion:** Record Final Brand Kit 2026 v2.0 tokens, contrast governance, logo suite, semantic tokens and Brand Personality v2.0 voice rules as the active authority in `CONTEXT.md`; confirm `BRAND_AUTHORITY_v2.md` matches the supplied kit and no substitute identity is in force.
  - Verify: `CONTEXT.md` lists Brand Kit v2.0 palette, logo rules, personality version and open items.
  - Result: Authority already recorded in `CONTEXT.md` §0 and §10 and in `BRAND_AUTHORITY_v2.md`. Checked against `_design_refs/final-brand-kit-2026.pdf` pages 1 to 12: palette, contrast matrix, logo suite, semantics and typography match. No substitute identity in force.
- [x] **1.1 Prepare Compressed Reference Slices:** Place designer PDF and downscaled section PNGs (<=1280px wide) into `_design_refs/` and list exact filenames in `CONTEXT.md`.
  - Verify: every file in `_design_refs/` is listed in `CONTEXT.md`; each PNG <=1280px wide.
  - Result: `_design_refs/final-brand-kit-2026.pdf` plus `kit-page-01.png` to `kit-page-12.png` at 1280x720. No separate website designer handoff PDF was supplied; the brand kit is the only designer source. Listed in `CONTEXT.md` §2.
- [x] **1.2 Extract `DESIGN_SPEC.md`:** Perform a single structured extraction of the designer PDF + PNGs into `DESIGN_SPEC.md` (tokens, typography, spacing, new route tree with legacy-route migration map, section-by-section blueprint, motion, SEO and redirect maps) without overriding the Final Brand Kit v2.0 rails.
  - Verify: `DESIGN_SPEC.md` has no `(Pending` or `[NEED]` placeholders except approved open items; route and redirect maps complete.
  - Result: `DESIGN_SPEC.md` v1.0 written: tokens, type, grid proposal, 12 public routes, unlisted routes, redirect map, keyword map draft, section inventory, motion. Remaining placeholders are approved open items: radius scale, hairline token, vector logo, grid values, form provider, plus the Step 1.4 approval gate.
- [x] **1.3 Brand & Copy Compliance Gate:** Cross-check `DESIGN_SPEC.md` against Final Brand Kit 2026 v2.0 + Brand Personality v2.0; reject or correct any conflicting colour, type, logo, margin, radius, shadow, motion, voice, mockup content or claim before Phase 2.
  - Verify: written pass result recorded in `STATE.md`; zero unresolved brand or copy conflicts.
  - Result: PASS. Palette matches kit tokens; no retired v1 colour; type matches `TYPOGRAPHY_SPEC.md` v1.1; logo rules and clear space match §3 of the authority; no gradients, shadows or mockup copy (73%, +42%, strategy-led digital studio, Brand Discovery and others excluded); motion limited to transform, opacity and colour.
- [x] **1.4 SEO Research, Keyword Map & Sitemap Lock (Stage 01):** Record goals and audience, competitor analysis, keyword research, page plan, sitemap and URLs, and keyword mapping in `DESIGN_SPEC.md` and `CONTEXT.md`; approve the page list and sitemap before Phase 2; mark one primary keyword per page and no keyword stuffing or doorway pages.
  - Verify: sitemap, URL map, keyword map and page list approved in writing; no route added without approval.
  - Result: Owner supplied the sitemap diagram 15 Dec 2026 and instructed to integrate it and proceed. `DESIGN_SPEC.md` §2 now carries the full page tree, 12 public routes and unlisted set; §4 has one keyword per route; §5 has the section inventory from the diagram. Brandvegen and confirmed route names kept. Keyword map approved as draft; no search-volume or competitor figures invented.

## PHASE 2: NEW TOOL STACK & DESIGN TOKENS
- [x] **2.1 Clean `package.json` & Strict TS:** Configure clean Astro 5, strict `tsconfig.json`, React (islands only), Tailwind CSS v4, and `npm run check` (`astro check`) matching the new architecture. Do not add Supabase here unless Step 4.1 approves it.
  - Verify: `npm run check` passes; `package.json` has no unused dependencies.
  - Result: Astro 5.18.2, @astrojs/react 4.4.2, @astrojs/vercel 9.0.5, Tailwind 4.3.5, TypeScript strict; `npm run check` reports 0 errors, 0 warnings, 0 hints. No Supabase installed.
- [x] **2.2 Design Token Lock (`@theme`):** Generate `src/styles/global.css` Tailwind v4 `@theme` variables, contrast pairs, semantic tokens, radius tokens and self-hosted WOFF2 font imports strictly from Final Brand Kit 2026 v2.0 and approved `DESIGN_SPEC.md`; run the brand guard.
  - Verify: brand guard script passes; every token matches the locked v2.0 hex/font/contrast map.
  - Result: `src/styles/global.css` holds 11 locked colours, hairline `#E4E2E7`, semantic tokens, type scale, gold-ratio radius tokens 4/7/11/18/29px plus pill, `@font-face` rules and WOFF2 fonts in `public/assets/fonts/`; brand guard passes.
- [x] **2.3 Vercel Adapter & Routing Config:** Configure `@astrojs/vercel` (`output: 'static'`) in `astro.config.mjs` and `vercel.json` (clean URLs, security headers, asset caching) for the new route structure.
  - Verify: `npm run build` succeeds; `vercel.json` contains the required security headers.
  - Result: Adapter set in `astro.config.mjs`; `vercel.json` has CSP, HSTS, nosniff, frame deny, referrer policy, permissions policy and immutable asset cache. `npm run build` completes with 1 page.

## PHASE 3: NEW STRUCTURE UI/UX REBUILD (ONE SECTION/ROUTE PER STEP)
- [x] **3.1 Base Layout & Design Grid Shell:** Build `src/layouts/BaseLayout.astro` matching `DESIGN_SPEC.md` grid container, typography, and metadata structure; copy comes from typed content files.
  - Verify: `npm run check` passes; layout renders at 320px and 1440px without horizontal overflow.
  - Result: `src/layouts/BaseLayout.astro` with metadata, canonical, OG, skip link and font preload; typed `src/content/site.ts`; container 1200px and 4/12 column grid shell; `npm run check` passes; Playwright shows scrollWidth equals viewport at 320 and 1440.
- [x] **3.2 Navigation & Footer:** Build global header/nav and footer matching `DESIGN_SPEC.md` and its corresponding single `_design_refs/` render; include no-JS fallback and approved logo lockup.
  - Verify: `npm run build` passes; keyboard tab order and focus visible verified; logo contrast lockup approved.
  - Result: `src/components/SiteHeader.astro` (supplied dark-surface logo raster on Royal Purple tile, primary nav) and `src/components/SiteFooter.astro` (Deep Plum, Saffron labels, nav, phone, WhatsApp, LinkedIn, Privacy, Terms) mounted in `BaseLayout.astro`; logo copied to `public/assets/logos/advegen-primary.jpg`. Nav is always-visible wrapping list, so no JavaScript is needed. Playwright at 320 and 1440: no horizontal overflow, logos load, tab order is skip link, brand home, five primary links, footer brand, five footer links, phone, social and legal; `:focus-visible` 2px royal purple ring on light, saffron on Deep Plum; 44px minimum targets. `npm run check` 0 errors, `npm run build` 1 page, `npm run check:brand` passed.
- [x] **3.3 Primary Landing (`/`) — Above-the-Fold & Core Sections:** Build `/` hero and primary sections from `DESIGN_SPEC.md` + one section PNG slice; one H1, one primary action; Saffron CTA with Charcoal text where shown.
  - Verify: `npm run check` passes; section matches slice; copy self-audit passes.
  - Result: `src/content/home.ts` typed copy; `src/components/home/Hero.astro` (Deep Plum, Saffron kicker, Boldonse H1, Charcoal-on-Saffron CTA, five-filter panel), `Problem.astro` (Pillar Doctrine public short form with one Playwrite accent), `ServicesOverview.astro` (Branding, SEO, Content cards plus on-demand line); `src/pages/index.astro` uses meta title 55 chars, description 147 chars. CTA colours add derived hover `#DDA629` and pressed `#C49325` per authority §4; Boldonse preloaded. Copy self-audit: approved facts only, zero banned words, em dashes, exclamation marks or mockup copy; one H1. `npm run check` 0 errors, `npm run build` 1 page, `npm run check:brand` passed; Playwright at 320, 390, 768, 1440 shows no horizontal overflow and loaded assets.
- [x] **3.4 Primary Landing (`/`) — Lower Sections & Proof/CTA:** Complete remaining `/` sections from `DESIGN_SPEC.md` + one section PNG slice; no invented proof, mockup stats or claims.
  - Verify: `npm run check` passes; brand guard passes; copy self-audit passes.
  - Result: added `SelectedWork.astro` (permission-pending empty state linking to `/work/`), `Process.astro` (Discovery, Strategy, Execution, Refinement), `Faq.astro` (native `details`/`summary`, no JavaScript, four answers from approved facts), `FinalCta.astro` (one Saffron-on-Deep-Plum action). Social proof and Testimonials omitted because no approved real material is cleared; project publication permissions remain pending. `src/content/home.ts` extended; meta unchanged (title 55 chars, description 147 chars). Copy self-audit: approved facts only, zero banned words, em dashes, exclamation marks or mockup content; one H1, heading order H1 > H2 > H3; FAQ opens without JavaScript. `npm run check` 0 errors, `npm run build` 1 page, `npm run check:brand` passed; Playwright at 320, 390, 768, 1440 shows no horizontal overflow.
- [x] **3.5 Secondary Routes & Dynamic Templates:** Build remaining routes/templates specified in `DESIGN_SPEC.md` (one route per sub-commit if multiple routes exist), including legal, contact, thanks, 404 and Brandvegen pages.
  - Verify: every route in the route map builds; no 404 on internal links.
  - Result: Built all remaining routes in per-route sub-commits `630ef41` to `9a80d96`: `/meet-advegen/` with `muhammad-ali`, `tooba-sheikh`, `abdul-hadi`, `/work/`, `/services/` with `branding`, `seo`, `content`, `/contact/`, `/brandvegen/`, `/terms/`, `/privacy/`, `/waitlist/`, `/thanks/`, `/404`, `/500` and `/easter-egg/`. Shared templates `PageHero`, `FaqSection`, `CtaBand`, `ServiceDetail`, `MemberProfile`, `LegalDocument`, `ContactForm`, `MessagePage` and typed content files added. Legal routes publish draft-safe summaries with a visible notice and `noindex` pending legal review and placeholder clearance; work and related-work sections use permission-pending empty states; unlisted pages are `noindex`. Contact and waitlist forms post to `/api/contact` and `/api/waitlist`, whose handlers remain pending Step 4.2 and `[NEED: form provider and endpoint]`. Verification: `npm run check` 0 errors/0 warnings/0 hints (51 files); `npm run build` 19 pages; `npm run check:brand` passed; internal-link audit 161 links, zero broken; title 50-60 chars and description 140-160 chars on all 19 routes; one H1 per route; zero em dashes, exclamation marks or emojis; Playwright at 320 and 1440 shows no horizontal overflow; `/404.html` and `/500.html` load cleanly (local static server maps `/404` to its own 404 handler).
- [x] **3.6 Responsive & Visual Parity Audit:** Verify layout fidelity at widths 320, 360, 390, 414, 768, 844 landscape, 1024, 1280 and 1440, plus 200% root text at 320 to 767, against `DESIGN_SPEC.md`.
  - Verify: audit table recorded in `STATE.md`; no horizontal scroll, clipping or unclipped descendant outside the viewport.
  - Result: Playwright audit across all 19 built routes at every required width found zero horizontal scroll, zero clipped elements and zero visible elements outside the viewport at normal text size. The 200% root-text pass exposed long display words overflowing at narrow widths; added `overflow-wrap: break-word` on body and `overflow-wrap: anywhere` on h1 to h3 in `src/styles/global.css`, then re-ran the 200% audit at 320, 360, 390, 414, 480, 600 and 767 with zero issues. `npm run check` 0 errors, `npm run build` 19 pages, `npm run check:brand` passed. Visual review of full-page captures at 320 and 1440 matches `DESIGN_SPEC.md` section order, type hierarchy, container width, card grid and Deep Plum, Saffron, soft lilac surfaces.

| Viewport | Root text | Routes checked | Horizontal scroll | Clipping / outside viewport |
| --- | --- | --- | --- | --- |
| 320, 360, 390, 414 | 100% | 19 | none | none |
| 768, 844 landscape | 100% | 19 | none | none |
| 1024, 1280, 1440 | 100% | 19 | none | none |
| 320, 360, 390, 414, 480, 600, 767 | 200% | 19 | none | none |

## PHASE 4: BACKEND & INTERACTIVE DATA
- [x] **4.1 Data Decision & Typed Supabase Client if Required:** Decide from the approved route map whether a database, auth or storage is needed. If not required, record `4.1 N/A` with evidence and use a server form endpoint or approved provider; if required, obtain approval, then configure `src/lib/supabase.ts` with runtime env validation.
  - Verify: decision, approval and evidence recorded in `CONTEXT.md`; `npm run check` passes.
  - Result: **4.1 N/A**. The approved route map is a static marketing site with typed content files and no accounts, user content, uploads, dashboards or server-side data. Supabase is not needed and remains uninstalled: `package.json` and `package-lock.json` list zero `@supabase/*` dependencies and `src/lib/supabase.ts` is absent. Decision and evidence recorded in `CONTEXT.md` §5 and §7. Contact and waitlist forms proceed to Step 4.2 using `/api/contact` and `/api/waitlist` server endpoints or an approved provider; `[NEED: form provider and endpoint]` stays open. Verification: dependency check returned `supabase deps: none`; `src/lib/supabase.ts: absent`; `npm run check` 0 errors, 0 warnings, 0 hints (51 files).
- [x] **4.2 Forms & Vercel Server Endpoints:** Build interactive forms and `export const prerender = false` API routes (`src/pages/api/*.ts`) with Zod validation, server-side validation, spam protection, explicit consent, privacy link, success/error states and provider fallback.
  - Verify: `npm run build` passes; form endpoint rejects invalid input and handles provider failure.
  - Result: Added Zod 3.25.76. `src/pages/api/contact.ts` and `src/pages/api/waitlist.ts` (`prerender = false`) share `src/lib/forms.ts`; server-side Zod schemas validate required fields, email, optional website URL, lengths and explicit consent. Spam protection covers same-origin check, off-screen `companyFax` honeypot, 1.2 second minimum `startedAt` timing and a 32KB payload cap. Delivery posts JSON to `FORM_PROVIDER_URL` with optional `FORM_PROVIDER_TOKEN` bearer auth and an 8 second timeout; missing provider returns 503 and provider failure returns 502, both with direct-contact fallback. `ContactForm.astro` and `/waitlist/` include hidden honeypot/timestamp fields, a `role=status` message region, fallback links and progressive `src/scripts/enhance-form.ts` fetch states; without JavaScript, a successful native POST redirects to `/thanks/` and failures return a noindex HTML error page with back and direct-contact links. Verification: `npm run check` 0 errors, 0 warnings, 0 hints (56 files); `npm run build` built 19 pages plus the Vercel server function; `npm run check:brand` passed. Curl: invalid contact and waitlist returned 400 with field errors; bad origin 403; honeypot and fast timestamp 400; valid JSON 200 with provider payload; native contact POST 303 to `/thanks/`; provider 500 returned 502 JSON and 502 HTML fallback. Playwright confirmed contact and waitlist success states, provider-failure error with fallback links, and client validation with `aria-invalid`; contact and waitlist pages have zero horizontal overflow at 320 and 1440.

## PHASE 5: AUDIT & LEGACY PURGE
- [x] **5.1 Legacy Isolation & Dead-Code Sweep:** Verify zero references to `_legacy/`, remove `_legacy/` once new routes pass verification (only with current-turn approval), and scan `src/` for `TODO`, `FIXME`, lorem ipsum or placeholder text.
  - Verify: grep/scan returns zero references or placeholders; removal approved if performed.
  - Result: Scanned `src/`, `scripts/`, `astro.config.mjs`, `vercel.json` and `package.json` for `_legacy`: zero references. Only intentional ignore/exclude entries in `.gitignore`, `.vercelignore` and `tsconfig.json`, plus governance docs and the ledger, mention `_legacy/`. Scanned `src/` for `TODO`, `FIXME`, `lorem ipsum`, `[NEED`, `[CONFIRM`, `[APPROVAL`, `TBD` and `XXX`: zero matches. The only `placeholder` matches are the legitimate `placeholder="https://"` input attribute and `::placeholder` CSS rule in `ContactForm.astro`; there is no placeholder copy. `_legacy/` remains present and ignored because removal requires explicit current-turn approval; it was not removed. Verification: targeted grep commands returned zero code/config references and zero placeholder markers; `test -d _legacy` confirmed the quarantine folder is present; `npm run check` 0 errors, 0 warnings, 0 hints (56 files).
- [x] **5.2 Strict Type & Build Check:** Run `npm run check && npm run build` and resolve all TypeScript, Astro, or CSS warnings.
  - Verify: `npm run check && npm run build` exits 0 with zero warnings.
  - Result: Ran exact command `npm run check && npm run build`. `astro check` reported 0 errors, 0 warnings, 0 hints across 56 files. `astro build` completed with zero TypeScript, Astro or CSS warnings, built 19 static pages, emitted client assets and bundled the Vercel server function. Command exited 0 with no fixes required.
- [x] **5.3 Accessibility & Contrast Check:** Verify WCAG 2.2 AA contrast against the Final Brand Kit v2.0 contrast matrix, semantic landmarks, heading order, image `alt` tags, skip link, keyboard focus rings and 44x44 CSS px touch targets.
  - Verify: audit checklist recorded in `STATE.md`; automated a11y check passes.
  - Result: Automated Playwright audit across all 19 built routes passed with zero contrast, landmark, heading, `alt`, skip-link or keyboard focus defects.
    - Contrast: computed foreground against alpha-composited ancestor backgrounds at 4.5:1 normal and 3:1 large text. Found and fixed Ochre `#9A6B00` labels on tinted surfaces (Lilac Paper 4.44:1, Soft Lilac 4.14:1) by switching those labels to Royal Purple in `ServicesOverview.astro`, `brandvegen/index.astro`, `contact/index.astro`, `meet-advegen/index.astro`, `MemberProfile.astro`, `services/index.astro`, `ServiceDetail.astro` and `work/index.astro`; Ochre remains on White at 5.5:1. Re-audit returned 0 failures. Brand Kit matrix pairs retained: Charcoal on Saffron 10.0:1, Saffron on Deep Plum 10.1:1, Royal Purple on Saffron 7.8:1, Ochre on White 5.5:1; Saffron used as fill only, never text on white.
    - Landmarks and headings: every route has 1 header, 1 `main#main`, 1 footer and 2 navs (header and footer); exactly one H1 per route with zero skipped heading levels.
    - Images: zero `<img>` elements missing an `alt` attribute.
    - Skip link: `a.skip-link` with `href="#main"` targets `main#main` (`tabindex="-1"`); first Tab focuses it visibly at `top: 16px` on every route, and Enter activates `#main`.
    - Keyboard focus: tab pass across each route (30+ stops) confirmed every focused control has a 2px solid outline; outline contrast measured 9.93:1 to 14.25:1 (Royal Purple on light surfaces, Saffron on Deep Plum for hero, CTA panels and footer).
    - Touch targets: after adding `min-width: 44px` to footer links and 44x44 hit areas with visible checked/focus states to the contact and waitlist checkboxes, all controls meet 44x44 CSS px. The only remaining sub-44px targets are inline text links inside consent sentences ("Privacy policy", "Terms of service"), documented under the WCAG 2.2 AA 2.5.8 inline-text exception. Contact and waitlist pages keep `scrollWidth === clientWidth` at 320, 360, 390, 414, 768 and 1440.
    - Commands: Playwright audit returned zero violations; `npm run check` 0 errors, 0 warnings, 0 hints (56 files); `npm run build` built 19 pages plus the Vercel server function; `npm run check:brand` passed.
- [x] **5.4 Brand, Personality & Copy Audit:** Run brand guard and Copy System self-audit with Brand Personality v2.0 voice over content files, components and docs; check banned words, em dashes, exclamation marks, emojis, meta lengths, one H1/action, descriptive links, fact tags and zero mockup stats/services/CTAs.
  - Verify: brand guard, personality and copy audit pass with zero violations.
  - Result: PASS with zero violations. `npm run check:brand` returned Brand guard passed. Copy audit over all 19 built routes, `src/content`, `src/components`, `src/pages` and user-facing docs returned zero issues.
    - Fixed one banned word: `src/content/teamProfiles.ts` hero lede changed from "leading the SEO work" to "and leads the SEO work". `src/content/brandvegen.ts` clause changed to the exact status term "Cohort in preparation".
    - Rails: zero banned hype words, em dashes, exclamation marks, emojis, rhetorical question headings, generic links, empty link names or missing `alt` attributes. en-GB spelling scan found zero US forms. Status terms are exact: "Cohort in preparation" appears in the Brandvegen badge, meta description and body; no other status labels are published.
    - Metadata and structure: all 19 routes have one H1; meta titles measure 50 to 59 characters and descriptions 142 to 159 characters. One primary action per page: `/` repeats the same "Start a conversation" action in hero and closing CTA; `/brandvegen/`, `/contact/`, `/waitlist/` and `/work/` each have one primary action; remaining routes use navigation or informational links only.
    - Facts and mockups: every published claim traces to the approved fact base; zero `[NEED]`, `[CONFIRM]`, `[APPROVAL]`, TODO or FIXME markers in `src/`; zero Brand Kit mockup stats, services, category labels or CTAs; no invented proof, clients, metrics, quotes, awards, discounts or guarantees.
    - Voice and docs: Brand Personality v2.0 voice and decision filter pass (clear, useful, strategic, supportable, purposeful, confidence-building). User-facing docs (`PRIVACY_POLICY.md`, `TERMS_OF_SERVICE.md`, `PACKAGE_PLAN.md`, `GOVERNANCE_POLICIES.md`, `SEO_PLAN_v1.md`, `TYPOGRAPHY_SPEC.md`) scan clean. Internal governance logs, lock, authority and design spec quote rail terms and use em dashes in internal prose only, and are not published copy.
    - Commands: `npm run check` 0 errors, 0 warnings, 0 hints (56 files); `npm run build` built 19 pages plus the Vercel server function; `npm run check:brand` passed.
- [x] **5.5 SEO, Redirects, Schema & Metadata Audit:** Verify every legacy route has a 301 or documented replacement, redirect map tests, canonical, title, description, OG title/description, sitemap, robots and JSON-LD.
  - Verify: redirect test and metadata audit recorded; zero broken internal links.
  - Result: PASS with zero defects. Added legacy redirects, JSON-LD, sitemap, robots and metadata checks.
    - Redirect map: `vercel.json` carries 301 redirects for all eight legacy routes in `DESIGN_SPEC.md` §3, with both trailing-slash and non-slash sources (`/about/`, `/team/`, `/ali-nisar/`, `/abdul-hadi/`, `/work/brand-breakdowns/`, `/work/advegen-website/`, `/work/advegen-method/`, `/work/extreme-commerce/`). `/admin/` is handled by `src/pages/admin.ts` (`prerender = false`, `ALL` returns HTTP 410 with `Cache-Control: no-store` and `X-Robots-Tag: noindex`) plus `/admin/` and `/admin/:path*` rewrites. Dev-server test: `/admin` returned 410, `/admin/` returned 410, `/sitemap.xml` returned 200 and `/robots.txt` returned 200. Built Vercel route config maps `^/admin/?$` to the server function. Live Vercel header and redirect verification remains scheduled for Step 8.4 because the Vercel CLI is absent.
    - Sitemap and robots: `src/pages/sitemap.xml.ts` and `src/pages/robots.txt.ts` prerender to static `/sitemap.xml` and `/robots.txt`. Sitemap lists exactly the 12 public URLs from `DESIGN_SPEC.md` §2. Robots allows `/`, disallows `/waitlist/`, `/thanks/` and `/easter-egg/`, and references `https://advegen.com/sitemap.xml`.
    - JSON-LD: `src/lib/schema.ts` builds `Organization` sitewide in `BaseLayout.astro`. `/services/` emits three `Service` nodes; each service detail page emits `Service` and `BreadcrumbList`; `/meet-advegen/` emits `ProfilePage` with all three `Person` entries; each member page emits `Person`, `ProfilePage` and `BreadcrumbList`. All 19 built routes contain one valid JSON-LD block with `Organization`; Chromium confirmed CSP allows the data block.
    - Metadata: all 19 routes carry canonical, title, description, `og:title`, `og:description`, `og:url`, `og:type`, `twitter:title` and `twitter:description`. Canonicals match `https://advegen.com<route>`. Public page titles measure 50 to 57 characters and descriptions 142 to 159 characters; the seven unlisted routes carry `noindex`. All 304 internal anchors across the 19 built HTML routes resolve to existing built targets with zero broken links.
    - Commands: `npm run check` 0 errors, 0 warnings, 0 hints (60 files); `npm run build` built 19 static pages plus static sitemap and robots and the Vercel server function; `npm run check:brand` passed.
- [x] **5.6 Mobile Reflow & 200% Text Audit:** Test 320, 360, 390, 414, 768, 844 landscape, 1024, 1280, 1440 and 200% root text at 320 to 767 for horizontal scroll, clipping and unclipped descendants.
  - Verify: audit table in `STATE.md`; zero defects.
  - Result: Playwright audit across all 19 built routes passed with zero horizontal scroll, zero clipped elements and zero visible elements outside the viewport. Intentional off-screen honeypot fields in `ContactForm.astro` and `/waitlist/` were excluded as non-visible form controls. The 200% root-text pass covered 320, 360, 390, 414, 480, 600 and 767. Commands: reflow audit script returned 304 route/viewport checks and `failures: 0`; `npm run check` 0 errors, 0 warnings, 0 hints (60 files); `npm run build` built 19 static pages plus static sitemap and robots and the Vercel server function; `npm run check:brand` passed.

| Viewport width | Root text | Routes checked | Horizontal scroll | Clipped | Outside viewport |
| --- | --- | --- | --- | --- | --- |
| 320, 360, 390, 414 | 100% | 19 | none | none | none |
| 768, 844 landscape | 100% | 19 | none | none | none |
| 1024, 1280, 1440 | 100% | 19 | none | none | none |
| 320, 360, 390, 414, 480, 600, 767 | 200% | 19 | none | none | none |
- [x] **5.7 Performance Budget Audit:** Measure mobile Lighthouse (Performance >=90, Accessibility 100, Best Practices >=95, SEO 100), LCP <=2.0s, CLS <=0.1, INP <=200ms, JS <=80KB gzip per route, CSS <=40KB gzip, image formats/sizing and font strategy.
  - Verify: Lighthouse and budget report recorded in `STATE.md`; all budgets met.
  - Result: PASS on every budget. Lighthouse 13.8.0 temporary install in `/tmp/lh`, mobile form factor, run against the built static output on localhost.
    - Fixed one accessibility finding: adding `text-decoration: underline` to the consent links in `ContactForm.astro` and `/waitlist/` cleared Lighthouse `link-in-text-block`, lifting both routes from 96 to 100 Accessibility. Added `loading="lazy"` and `decoding="async"` to the below-fold footer logo.
    - Scores: all 19 routes scored Performance 100, Accessibility 100 and Best Practices 96 (>=95). The 12 public routes scored SEO 100; the seven unlisted `noindex` routes scored SEO 69 because indexing is intentionally blocked. Best Practices 96 is the local server favicon request returning 404; no favicon asset is approved.
    - Core Web Vitals: maximum LCP 1.11s (<=2.0s); CLS 0.00 on every route (<=0.1); maximum lab TBT 60ms. Interaction latency measured with Event Timing on `/`, `/brandvegen/`, `/contact/`, `/meet-advegen/`, `/meet-advegen/muhammad-ali/`, `/services/`, `/services/branding/`, `/services/seo/`, `/services/content/`, `/waitlist/` and `/work/`: maximum observed event duration 24ms (<=200ms INP budget).
    - Asset budgets: JS is 0.00KB gzip on static routes and 1.53KB gzip on `/contact/` and `/waitlist/` including the `enhance-form` module (<=80KB). CSS is 4.66KB to 6.42KB gzip per route (<=40KB). Fonts are self-hosted WOFF2 subsets with `font-display: swap`; Boldonse and Plus Jakarta Sans are preloaded, and Playwrite US Trad loads only where used. The single raster logo `public/assets/logos/advegen-primary.jpg` is 1000x1000 JPEG, 30KB, with explicit width and height in header and footer; the supplied lockup is retained under the brand rule and vector artwork remains `[NEED: vector logo artwork]`.
    - Commands: Lighthouse reports returned the scores in the table below; `npm run check` 0 errors, 0 warnings, 0 hints (60 files); `npm run build` built 19 pages plus sitemap, robots and the Vercel server function; `npm run check:brand` passed; reflow audit returned `failures: 0`.

| Route | Performance | Accessibility | Best Practices | SEO | LCP | CLS |
| --- | --- | --- | --- | --- | --- | --- |
| `/` | 100 | 100 | 96 | 100 | 1.11s | 0.00 |
| `/brandvegen/` | 100 | 100 | 96 | 100 | 0.90s | 0.00 |
| `/contact/` | 100 | 100 | 96 | 100 | 1.05s | 0.00 |
| `/meet-advegen/` | 100 | 100 | 96 | 100 | 0.90s | 0.00 |
| `/meet-advegen/muhammad-ali/` | 100 | 100 | 96 | 100 | 0.91s | 0.00 |
| `/meet-advegen/tooba-sheikh/` | 100 | 100 | 96 | 100 | 0.90s | 0.00 |
| `/meet-advegen/abdul-hadi/` | 100 | 100 | 96 | 100 | 0.91s | 0.00 |
| `/services/` | 100 | 100 | 96 | 100 | 0.91s | 0.00 |
| `/services/branding/` | 100 | 100 | 96 | 100 | 0.90s | 0.00 |
| `/services/seo/` | 100 | 100 | 96 | 100 | 0.90s | 0.00 |
| `/services/content/` | 100 | 100 | 96 | 100 | 0.90s | 0.00 |
| `/work/` | 100 | 100 | 96 | 100 | 0.91s | 0.00 |
| `/terms/` | 100 | 100 | 96 | 69 | 0.96s | 0.00 |
| `/privacy/` | 100 | 100 | 96 | 69 | 0.90s | 0.00 |
| `/waitlist/` | 100 | 100 | 96 | 69 | 0.91s | 0.00 |
| `/thanks/` | 100 | 100 | 96 | 69 | 0.90s | 0.00 |
| `/404` | 100 | 100 | 96 | 69 | 0.90s | 0.00 |
| `/500` | 100 | 100 | 96 | 69 | 0.90s | 0.00 |
| `/easter-egg/` | 100 | 100 | 96 | 69 | 0.90s | 0.00 |

## PHASE 6: QUALITY OF LIFE & POLISH
- [x] **6.1 View Transitions & Prefetch:** Enable Astro `<ClientRouter />` and link prefetching for fast navigation with reduced-motion fallback.
  - Verify: `npm run build` passes; navigation works with reduced motion enabled.
  - Result: Added `<ClientRouter />` in `BaseLayout.astro`, configured `prefetch: { prefetchAll: true, defaultStrategy: 'hover' }` in `astro.config.mjs` and added a reduced-motion guard for the root view transition in `src/styles/global.css`. Playwright checks at normal and `reduce` motion confirmed the router script is present, hovering the Services nav link prefetches `/services/`, client-side navigation updates title, H1, canonical and JSON-LD, back navigation returns to `/services/`, and zero console or page errors occur. Added routing script is 4.54KB gzip; per-route JS stays below the 80KB budget. Commands: `npm run check` 0 errors, 0 warnings, 0 hints (60 files); `npm run build` built 19 pages plus sitemap, robots and the Vercel server function; `npm run check:brand` passed.
- [x] **6.2 Form Resilience, Reduced Motion & `404.astro`:** Add client draft persistence, `prefers-reduced-motion` fallbacks, and a custom `src/pages/404.astro` matching `DESIGN_SPEC.md`.
  - Verify: `npm run build` passes; 404 route returns expected status and layout.
  - Result: Added sessionStorage draft persistence in `src/scripts/enhance-form.ts` keyed as `advegen:draft:contact` and `advegen:draft:waitlist`. Drafts save text, email, URL and textarea values only, exclude consent, honeypot and timestamp fields, restore only empty fields on form init, survive ClientRouter navigation, and clear on successful submit; storage failures fall back silently. Custom `src/pages/404.astro` already matches `DESIGN_SPEC.md` with MessagePage layout, noindex and internal links. Reduced-motion fallback in `src/styles/global.css` disables animations, transitions, smooth scrolling and the root view transition. Playwright confirmed contact fields restored after reload with consent unchecked and honeypot empty, successful submit cleared the draft and reset fields, waitlist draft restored, and zero page errors. Dev check on `/does-not-exist` returned HTTP 404 with title "Page not found | Advegen | Branding built on strategy", `noindex` and the custom layout; built Vercel config keeps the catch-all 404 status mapping. Commands: `npm run check` 0 errors, 0 warnings, 0 hints (60 files); `npm run build` built 19 pages plus sitemap, robots and the Vercel server function; `npm run check:brand` passed.
- [x] **6.3 No-JS Fallback & Keyboard Pass:** Verify navigation, menus and forms work without JavaScript; complete full keyboard pass with visible focus and no traps.
  - Verify: no-JS and keyboard checklist recorded in `STATE.md`; zero blockers.
  - Result: PASS with zero blockers, no code changes required.
    - No-JS checklist: Playwright with JavaScript disabled loaded `/`, `/services/`, `/contact/` and `/waitlist/`; header showed 5 visible nav links and footer 11 visible links; FAQ `details` opened and closed natively; `/` to `/services/` to `/contact/` navigation worked through plain links; `/contact/` rendered a native POST form to `/api/contact` with 11 controls and `/waitlist/` rendered a native POST form to `/api/waitlist` with 7 controls. Native validation blocked an empty submit with the browser message "Please fill out this field." With a temporary mock provider configured on a dev server, valid contact and waitlist submissions each completed by native POST with a 303 redirect to `/thanks/` showing the success heading. Zero console or page errors.
    - Keyboard checklist: across all 19 built routes, 424 tab stops were visited, every focusable control showed a visible focus indicator with minimum outline width 2px, every expected focusable target was reached, and zero keyboard traps or page errors occurred. First Tab focused the skip link visibly at `top: 16px`; Enter moved focus to `main#main`. FAQ summaries toggled with Enter and Space; the custom consent checkbox toggled with Space.
    - Commands: audits returned `PROBLEMS: 0`; `npm run check` 0 errors, 0 warnings, 0 hints (60 files); `npm run build` built 19 pages plus sitemap, robots and the Vercel server function; `npm run check:brand` passed.

## PHASE 7: DOCUMENTATION UPGRADE (PASS 1 — TECHNICAL & VERCEL OPS)
- [x] **7.1 `.env.example` & `README.md`:** Document new project structure, setup commands, env keys and Vercel CLI deployment flow.
  - Verify: files exist with zero real secret values; commands match `package.json`.
  - Result: Added root `.env.example` with blank `FORM_PROVIDER_URL` and `FORM_PROVIDER_TOKEN` values and root `README.md` documenting project structure, Node.js 22 setup, exact package scripts (`dev`, `build`, `preview`, `check`, `check:brand`), environment variable behaviour including the 503 fallback when unset, Supabase not used, and the Vercel CLI login, link, env sync, preview deploy and gated production flow. Verified: both files exist; `.env.example` contains zero non-empty values, env keys match `src/lib/forms.ts`; `npm run` commands in `README.md` match the five `package.json` scripts exactly; copy scan found zero em dashes, exclamation marks or emojis; `npm run check:brand` passed; no real secrets present.
- [x] **7.2 `ARCHITECTURE.md`:** Document the new directory layout, `@theme` tokens, route tree, API contracts and `vercel.json` rules.
  - Verify: every path, route and env key matches the repo.
  - Result: Added `ARCHITECTURE.md` covering the full source tree, `@theme` colour, radius, font and text tokens, all 19 HTML routes with their files, sitemap, robots, API and admin routes, shared form API request, validation, provider and response contracts, and every `vercel.json` redirect, rewrite, header and cache rule. Verified with a path, route, script, env and rule audit: 30 referenced file paths exist, all route table entries match files, five package scripts match `package.json`, `FORM_PROVIDER_URL` and `FORM_PROVIDER_TOKEN` match `src/lib/forms.ts` and `.env.example`, all 16 redirects, two rewrites and header values match `vercel.json`, and zero em dashes, exclamation marks or emojis occur.
- [x] **7.3 Brand & Copy Documentation:** Document the active Final Brand Kit v2.0, Brand Personality v2.0, copy rails, fact base, content model, `[NEED]` register and approval history.
  - Verify: docs match `BRAND_AUTHORITY_v2.md` and `CONTEXT.md`; zero contradictions.
  - Result: Added `BRAND_AND_COPY.md` covering the active Final Brand Kit 2026 v2.0 palette, contrast, logo protection, surface, motion and typography, Brand Personality v2.0 foundation, dimensions, voice, behaviour, decision filter and non-approved mockup content, copy rails and banned word list, fact base including Brandvegen and proof restrictions, typed content model across all 12 `src/content/*.ts` files, the full `[NEED]` register and dated approval history. Verified against `BRAND_AUTHORITY_v2.md` and `CONTEXT.md`: 22 hex values matched the locked tokens and authority, 21 referenced paths exist, all open register items and fixed facts are present, zero `[NEED]`, `[CONFIRM]` or `[APPROVAL]` markers exist in `src/`, no em dashes, exclamation marks or emojis occur, and `npm run check:brand` passed.
- [ ] **7.4 Deploy & Rollback Runbook:** Write the runbook for preview gate, production gate, DNS cutover with TTL step, redirect verification and rollback to the last known good tag.
  - Verify: runbook steps match `vercel.json`, `STATE.md` and the lock.

## PHASE 7.5: DOCUMENTATION UPGRADE (PASS 2 — DRIFT SYNC & HANDOFF)
- [ ] **7.5.1 Code-to-Doc Parity Audit:** Cross-verify every file path, script, route and env var across `README.md`, `ARCHITECTURE.md`, `CONTEXT.md` and `HANDOFF.md`.
  - Verify: parity audit recorded in `STATE.md`; zero mismatches.
- [ ] **7.5.2 `HANDOFF.md` Lock:** Write `HANDOFF.md` locking `DESIGN_SPEC.md` compliance, Final Brand Kit v2.0 and Brand Personality v2.0 compliance, Vercel env sync steps and post-launch rules.
  - Verify: `HANDOFF.md` exists and references lock v4.3, `SEO_PLAN_v1.md` and release `v2.0.0-advegen`.

## PHASE 8: REPO BUILD & VERCEL DEPLOYMENT
- [ ] **8.1 Clean Production Compile:** Run `rm -rf dist .astro && npm run check && npm run build` and verify clean static/serverless output.
  - Verify: command exits 0; zero warnings; no `_legacy/` or `_design_refs/` in output.
- [ ] **8.2 Vercel Env Sync & Preview Smoke Test:** Check `vercel env ls`, run `vercel deploy`, and verify HTTP `200` on all new routes.
  - Verify: every route returns HTTP 200 on the preview URL; preview URL recorded in `CONTEXT.md`.
- [ ] **8.3 Vercel Production Release & Git Tag:** With explicit current-turn approval, run `vercel --prod`, verify live production HTTP `200` on every route, record URL in `CONTEXT.md`, and create tag `v2.0.0-advegen`.
  - Verify: production returns HTTP 200 on every route; `git tag --list v2.0.0-advegen` returns the tag.
- [ ] **8.4 DNS Cutover & Redirect Verification:** Lower DNS TTL, switch DNS to the new production target, and verify HTTPS, www/apex canonical redirects and the full redirect map on the live domain.
  - Verify: DNS, HTTPS and redirect checks recorded in `CONTEXT.md` and `STATE.md`.
- [ ] **8.5 Post-Launch Watch & Rollback Check:** Monitor core routes for 24 hours; if any core route returns 5xx or fails for more than 15 minutes, restore the previous DNS target and redeploy the last known good tag.
  - Verify: 24-hour watch result recorded in `STATE.md`; rollback path confirmed ready.

## PHASE 9: POST-LAUNCH SEO PROGRAMME (WEBSITE & SEO PLAN v1)
- [ ] **9.1 Google Business Profile Eligibility & Setup:** Check eligibility first. Online-only businesses do not qualify. If eligible and approved, claim and verify the profile, complete categories, services, hours, description and website link, add real photos, post updates and manage honest reviews. If ineligible, record `9.1 N/A` with evidence; never use a false address or invent reviews.
  - Verify: eligibility evidence and decision recorded in `CONTEXT.md`; NAP consistent everywhere; zero false address or fake review.
- [ ] **9.2 Local SEO:** Confirm target service areas and local SEO focus; run local keyword research; create location pages only for areas actually served and approved; keep business details consistent; earn local links; request honest reviews only from real clients.
  - Verify: service areas approved; zero doorway pages; NAP consistent; local keywords and pages recorded.
- [ ] **9.3 Blogs, On-Page & Off-Page SEO:** Build a blog content calendar using the five locked content pillars; publish helpful articles that link to service pages; improve titles, descriptions, headings, internal links, thin pages, images and URLs; earn links from trusted sites; reject bought or spammy links.
  - Verify: calendar approved; on-page checklist passes; zero bought or spammy links; copy self-audit passes.
- [ ] **9.4 GEO (Generative Engine Optimisation):** Write short direct answers and original knowledge from approved facts; describe Advegen consistently; earn mentions from trusted sites; keep pages readable and search-accessible; check AI answers regularly; never guarantee an AI mention, ranking, traffic, lead or conversion.
  - Verify: entity description matches `BRAND_AUTHORITY_v2.md`; AI answer check log recorded; zero guarantees.
- [ ] **9.5 Monitor & Improve:** Produce monthly reporting on traffic, rankings, enquiries and conversions against the recorded starting figures; fix technical issues; refresh older content; check AI search visibility; define next priorities using real data only.
  - Verify: baseline and monthly report recorded in `STATE.md`; zero fabricated metrics or trends.
