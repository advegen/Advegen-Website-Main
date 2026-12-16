# CONTEXT.md — Advegen Clean-Slate Repo Map v4.3
*Status: GROUNDED — Phase 0 complete 15 Dec 2026*

## 0. LOCK & VERSION STATE
- LOCK_VERSION: `v4.3`
- REBRAND_LEVEL: `RB-2` (Confirm in Step 0.0; default because Final Brand Kit v2.0 is supplied)
- BRAND_KIT_VERSION: `Final Brand Kit 2026 v2.0`
- BRAND_PERSONALITY: `v2.0`
- COPY_VERSION: `v2.0`
- SEO_PLAN_VERSION: `v1`
- DESIGN_SPEC_VERSION: `v1.0` (Step 1.2)
- SITE_RELEASE: `v2.0.0-advegen`

## 0.1 OPEN BRAND ITEMS (`[NEED]` / `[CONFIRM]`)
- `[CONFIRMED 15 Dec 2026: typography final, Boldonse display + Playwrite US Trad cursive + Plus Jakarta Sans body, OFL 1.1; TYPOGRAPHY_SPEC.md]`
- `[CONFIRMED 15 Dec 2026: radius scale 4/7/11/18/29px plus pill, golden-ratio steps from kit rounding; hairline #E4E2E7 sampled from kit render]`
- `[NEED: vector logo artwork]`
- `[CONFIRMED 15 Dec 2026: font licence evidence, OFL files in assets/fonts/source/]`
- `[NEED: logo colour source of truth: raster logos sample #411F5B and #FF9900 vs kit tokens #3D1A54 and #F5B82E]`
- `[CONFIRMED 15 Dec 2026: "Understand before creating." NOT approved, retired. Philosophy: break the business down to its pillars, then rebuild its image before any wild bold claim; analyse the brand into focus instead of leading with USP/MVP/tagline; five filters: strategy, memorability, longevity, future-oriented, market-based]`
- `[CONFIRMED 15 Dec 2026: category is "creative marketing agency doing branding"; "strategy-first branding company" retired]`
- `[CONFIRM: use of supplied monochrome logo PNG variants]`
- `[CONFIRMED 15 Dec 2026: 12-page public route list and sitemap in DESIGN_SPEC.md §2 from owner diagram; keyword map accepted as draft in §4]`
- `[CONFIRM: whether team detail pages are indexable or noindex; DESIGN_SPEC lists them in the 12, earlier note called member pages unlisted]`
- `[CONFIRM: layout grid values, 1200px container and 12/4 column proposal in DESIGN_SPEC.md §1]`
- `[NEED: form provider and endpoint; set FORM_PROVIDER_URL and optional FORM_PROVIDER_TOKEN before launch]`
- `[BLOCKED: publish full Terms and Privacy policies only after legal review and placeholder clearance; current `/terms/` and `/privacy/` are draft-safe summaries with notice and noindex]`

## 0.2 SEO PLAN CONDITIONS
- `[CONFIRM: Google Business Profile eligibility]`
- `[CONFIRM: local SEO focus and service areas]`
- `[APPROVAL: Google Analytics setup, consent and privacy review]`
- `[APPROVAL: Google Search Console, Bing Webmaster Tools and conversion tracking]`
- `[APPROVAL: Stage 01 sitemap, page list and keyword map]`

## 1. LEGACY ARCHIVE & WORKSPACE STATUS
- Legacy Git Branch: `legacy-v1` at `d5f0fd2` (verified Step 0.1)
- Pre-rebuild snapshot: `/data/backups/advegen-pre-rebuild-2026-12-15.tar.gz` (sha256 `9bb437e8f5e13971966cf5ec90680917daf17a69a54b1efe2526d6126f26ed7b`, 233 entries); originals `advegen-website-2026-12-02.bundle`, `-source.zip`, `-build.zip` remain in `/data/backups/`
- Legacy Quarantine Folder: `_legacy/` removed 16 Dec 2026 after backup and `legacy-v1` branch verification and owner cleanup request. `_design_refs/` remains ignored and out of deploys.
- Active Rebuild Root: `./` — keeps `.qoder/`, `AGENTS.md`, lock docs, `BRAND_AUTHORITY_v2.md`, `SEO_PLAN_v1.md`, `STATE.md`, `CONTEXT.md`, `DESIGN_SPEC.md`, `TYPOGRAPHY_SPEC.md`, legal drafts, `assets/`, `.git/`; `.vercel/` linked at Step 8.2 and ignored by git
- Repo restore source: `/data/backups/advegen-website-2026-12-02.bundle` cloned 15 Dec 2026; HEAD `main` at `d5f0fd2`
- Git remote: `origin` points to the local backup bundle `/data/backups/advegen-website-2026-12-02.bundle`; it is not pushable (`git push --dry-run origin main` exits 1). A `github` remote was added 16 Dec 2026 at `https://github.com/advegen/Advegen-Website-Main.git`; pushing needs GitHub credentials. Local commits and release tag `v2.0.0-advegen` exist on `main`.
- Iteration backup guardrail: `scripts/backup-iteration.sh` creates a working tree archive, `git bundle --all` and SHA-256 checksums and uploads them through rclone remote `gdrive:` to Google Drive folder ID `17C6dMD40HMuCplEeCMBsgMVhI8EvbYMI`. rclone is installed but `/root/.config/rclone/rclone.conf` is absent and `rclone listremotes` shows no configured remote, so upload to Google Drive is blocked; local backups are written to `/data/backups/iterations/` with first verified archive `advegen-rebuild-20261216T002644Z-b7e848d.tar.gz` and bundle. The rule is recorded in `.qoder/rules/advegen-core.md` §5 and `AGENTS.md`.

## 2. VERIFIED DIRECTORY TREE (NEW STRUCTURE)
- `_legacy/src/`, `_legacy/docs/`, `_legacy/scripts/`, `_legacy/eleventy.config.js`, `_legacy/.htmlvalidate.json`, `_legacy/package.json`, `_legacy/package-lock.json`, `_legacy/tsconfig.json`, `_legacy/README.md` (quarantined legacy v1, Step 0.2)
- `assets/fonts/` (WOFF2 subsets + `source/`), `assets/logos/` (five raster files), `assets/ASSET_MANIFEST.md`
- Root authority: `BRAND_AUTHORITY_v2.md`, `DESIGN_SPEC.md`, `TYPOGRAPHY_SPEC.md`, `SEO_PLAN_v1.md`, `CONTEXT.md`, `STATE.md`, `GOVERNANCE_POLICIES.md`, `PACKAGE_PLAN.md`, `TERMS_OF_SERVICE.md`, `PRIVACY_POLICY.md`, `ARCHITECTURE.md` (Step 7.2), `BRAND_AND_COPY.md` (Step 7.3), `DEPLOY_RUNBOOK.md` (Step 7.4), `HANDOFF.md` (Step 7.5.2)
- New app tree (updated 15 Dec 2026 simplified pass): `src/pages/` routes (`index.astro`, `why-work-with-us/`, `services/`, `brands-built-on-strategy/`, `team/` with `muhammad-ali`, `tooba-sheikh`, `abdul-hadi`, `brandvegen/`, `process/`, `who-we-work-with/`, `partners/`, `brand-analyzer/`, `resources/`, `contact/`, `terms/`, `privacy/`, `waitlist/`, `thanks/`, `404.astro`, `500.astro`, `easter-egg/`) plus `src/pages/api/contact.ts` and `src/pages/api/waitlist.ts`, `src/layouts/BaseLayout.astro`, `src/components/` (`landing/LandingHero`, `SideNav`, `NavIcon`, `SiteFooter`, `PageHero`, `FaqSection`, `CtaBand`, `MemberProfile`, `LegalDocument`, `ContactForm`, `MessagePage`), `src/content/` (`site`, `home`, `process`, `services`, `pages`, `teamProfiles`, `contact`, `brandvegen`, `legal`, `system`, `forms`), `src/lib/forms.ts`, `src/lib/form-token.ts`, `src/lib/rate-limit.ts`, `src/lib/schema.ts`, `src/scripts/enhance-form.ts`, `src/scripts/motion.ts`, `src/scripts/theme.ts`, `src/scripts/brand-analyzer.ts`, `public/scripts/theme-init.js`, `public/.well-known/security.txt`, `src/pages/sitemap.xml.ts`, `src/pages/robots.txt.ts`, `src/pages/admin.ts`, `src/pages/admin/[...path].ts`, `src/styles/global.css`, `public/assets/fonts/` (six WOFF2), `public/assets/logos/advegen-primary-256.jpg` and `public/assets/logos/advegen-primary-64.jpg` (sized derivatives of the supplied raster logo; original remains in `assets/logos/advegen-primary.jpg`), `docs/audits/` (16 Dec 2026 audit, backend plan and backend roadmap reports), `scripts/check-brand.mjs`, `scripts/check-backend.mjs`, `astro.config.mjs`, `vercel.json`, `tsconfig.json`, root `.env.example` and `README.md`
- `_design_refs/`: `final-brand-kit-2026.pdf`; `kit-page-01.png` to `kit-page-12.png` (1280x720 each; pages 1 cover, 2 strategic evolution, 3 logo suite, 4 logo integrity, 5 colour system, 6 supporting tokens, 7 contrast matrix, 8 hero architecture mockup, 9 stationery/social mockup, 10 chart order, 11 buttons and alerts, 12 back cover)
- Design source limit: brand kit only; no separate website designer handoff PDF supplied, so the layout grid in `DESIGN_SPEC.md` is a proposal awaiting confirmation

## 3. INSTALLED PACKAGES
- Root `package.json` (updated 15 Dec 2026): Astro 5.18.2, `@astrojs/vercel` 9.0.5, Tailwind CSS 4.3.5, `@tailwindcss/vite` 4.3.5, Zod 3.25.76, `@astrojs/check` 0.9.12, TypeScript 5.7.2. React integration and React packages removed because no React islands are used. Node engine >=22; sandbox Node 22.23.2, npm 10.9.8.
- Legacy v1 devDependencies recorded for reference: `@11ty/eleventy ^3.1.8`, `esbuild ^0.24.0`, `lightningcss ^1.28.0`, `typescript ^5.7.2`, `html-validate ^9.2.0` (Node engine >=20)
- `npm run check` passes with 0 errors (65 files); `npm run build` builds 19 pages; `npm run check:brand` passes.

## 4. ACTIVE ROUTES & LAYOUTS
- Shared layout (updated 15 Dec 2026 simplified pass): every route including `/` uses the unified macOS-style right sidebar `SideNav` plus `SiteFooter`; landing gets `body.is-landing` with light/dark switch in the sidebar, other routes stay light. Groups: Workspace (Home, Why us, Services cycling with What we do, Brands, Team, Brandvegen), Method (Process, Who it's for, Partners), Tools (Brand Analyzer with live badge in footer, Resources), Contact. Mobile under 900px uses a sticky horizontal pill nav. Footer holds Explore/More columns, Privacy, Terms, contact and social links. `[NEED: vector logo artwork]` remains open.
- Routes built (updated 15 Dec 2026 simplified pass): 15 public routes plus unlisted utility pages. Public: `/` (simple H1 hook "Is your brand working?" with split background and Saffron bar, one primary action to Brand Analyzer), `/why-work-with-us/`, `/services/` (Branding, SEO, Content cards, on-demand panel), `/brands-built-on-strategy/` (Emplowise In progress, Brandvegen Cohort in preparation, AWS Community Day Karachi 2026 Completed community project, Next project Open), `/team/` and `/team/<member>/` (ODI-style profile card, no pillar copy), `/brandvegen/`, `/process/`, `/who-we-work-with/`, `/partners/` (Arch Design, Ark Media, Abdul Hadi Lakhpatwala, Alfaaz Art), `/brand-analyzer/` (local-only logo and marketing checklist), `/resources/` (playbooks, internal documents, tools, frameworks), `/contact/`. Unlisted: `/terms/`, `/privacy/`, `/waitlist/`, `/thanks/`, `/404`, `/500`, `/easter-egg/`. Philosophy, Pillar Doctrine and five-filter copy removed from client-facing pages; old `/meet-advegen/`, `/work/` and `/services/<service>/` routes removed and 301 redirected. Unlisted pages are `noindex`.
- UI enrichment pass (15 Dec 2026): Added `BurningQuestion` (Saffron band; statement H2 with Playwrite question in a non-heading paragraph), `Marquee` five-filter ticker, `TeamStrip`, shared `ProcessSection` and `src/scripts/motion.ts` IntersectionObserver reveal with reduced-motion and no-JS fallbacks. Service detail pages gained glance strip, five-filter chips, receive cards, lead panel, process, FAQ and CTA; service cards gained bullet points and the services overview gained an on-demand panel. Copy uses approved facts only; no routes added.
- Landing hook and side navigation pass (15 Dec 2026): Landing `/` uses `LandingHeader` and `MinimalFooter` and the `Hero` shows the animated Pillar Doctrine quote hook alongside the core site sections; every other route uses the right icon `SideNav` and `SiteFooter`. No routes added; copy unchanged from approved content.
- Landing doctrine pass (15 Dec 2026): `/` is rebuilt as a focused method page: centred logo hero with the rhetorical H1 "What is the business actually built on?" and no visible tagline, animated doctrine band with a load-bearing claim plate on five pillars, five filter cards with exact definitions, four process steps, Saffron closing CTA and a sleek footer with primary and legal links. Light and dark modes toggle in `LandingHeader` via `src/scripts/theme.ts` with localStorage `advegen:theme` and system preference fallback; theme tokens are scoped to `body.is-landing` so inner routes stay light. No routes added; new landing copy is held in the typed `home.landing` block and uses approved facts only.
- Form endpoints (Step 4.2, hardened 16 Dec 2026): `POST /api/contact` and `POST /api/waitlist` are server routes (`prerender = false`) with Zod validation, explicit consent checks, strict same-origin checks requiring `Origin` or `Referer` and rejecting cross-site fetch metadata, off-screen honeypot, server-rendered signed `startedAt` token (HMAC-SHA256, kind-bound, 1.2 second minimum and 24 hour maximum age), 5 per minute per-IP per-form rate limit, streaming 32KB payload cap, field count cap, control character and link flood checks, safe structured logs without personal data, generic error handling and security headers. Delivery forwards JSON to `FORM_PROVIDER_URL` with optional `FORM_PROVIDER_TOKEN` bearer auth and an 8 second timeout. Native form posts redirect to `/thanks/` on success; fetch submissions show inline success or error states with direct-contact fallback. `/contact/` and `/waitlist/` render on demand with `Cache-Control: no-store` so tokens are fresh. `/.well-known/security.txt` is served and `robots.txt` disallows `/api/`. Verification is automated with `npm run test:backend`. No provider is configured yet, so live submissions return a fallback error until `[NEED: form provider and endpoint]` is resolved; set `FORM_SIGNING_SECRET` in Vercel to enforce HMAC signatures.
- SEO outputs (updated 15 Dec 2026): `src/lib/schema.ts` supplies JSON-LD `Organization` sitewide (founder URL `/team/muhammad-ali/`), `Service` on `/services/`, `Person` and `ProfilePage` on `/team/` and member pages, and `BreadcrumbList` on team detail pages. `src/pages/sitemap.xml.ts` emits the 15 public URLs; `/robots.txt` unchanged. `vercel.json` now 301 redirects `/about/`, `/meet-advegen/` and member paths to `/team/` equivalents, `/ali-nisar/` and `/abdul-hadi/` to team profiles, `/work/` and legacy work paths to `/brands-built-on-strategy/`, `/services/<service>/` and `/what-we-do/` to `/services/`; admin rewrites and security headers retained with `script-src 'self'` and no inline executable scripts (theme boot moved to `/scripts/theme-init.js`, Astro scripts externalized with `assetsInlineLimit: 0`).

## 5. ENVIRONMENT VARIABLE KEYS (NEVER STORE VALUES)
- `FORM_PROVIDER_URL` — server-only endpoint of the approved form provider or webhook; unset pending `[NEED: form provider and endpoint]`. When unset, form endpoints return a 503 error state with direct-contact fallback.
- `FORM_PROVIDER_TOKEN` — optional server-only bearer token if the approved provider requires authentication; unset.
- `FORM_SIGNING_SECRET` - server-only HMAC secret for signing form timing tokens; set as a hidden Secret in Vercel for Production and Preview. Without it, timing checks use an unsigned numeric timestamp fallback. Use a long random value in preview and production.
- `PUBLIC_SUPABASE_URL` — not used; Supabase not approved (Step 4.1 N/A)
- `PUBLIC_SUPABASE_ANON_KEY` — not used; Supabase not approved (Step 4.1 N/A)

## 6. VERCEL DEPLOYMENT STATE
- CLI Authenticated: `yes` — Vercel CLI 69.2.0 as `advegen` (global agent setup 15 Dec 2026)
- Project Linked (`.vercel/project.json`): `yes` — `advegen/advegen-rebuild` (ignored by git; do not read internals)
- Adapter: `@astrojs/vercel`
- Last Preview URL: `https://advegen-preview.vercel.app` (alias of `https://advegen-rebuild-g672uiuvm-advegen.vercel.app`, 16 Dec 2026 backend hardening pass; deployment URL returned HTTP 200 on `/`, `/services/`, `/contact/`, `/waitlist/`, `/thanks/`, sitemap, robots and `/.well-known/security.txt`; `/does-not-exist` returned 404, `/admin/` returned 410; `/contact/` and `/waitlist/` returned `cache-control: no-store` with signed `v1` timing tokens; GET `/api/contact` returned 405 with `Allow: POST`; cross-origin 403, wrong content type 415, honeypot 400, valid posts reached 503 provider fallback, repeated POSTs returned 429 with `Retry-After`; the preview alias was reassigned). After each preview deploy, reassign the alias with `vercel alias set <deployment-url> advegen-preview.vercel.app`.
- Production URL: `https://advegen.vercel.app` (project domain, follows production; 16 Dec 2026 deployment `https://advegen-rebuild-huvhk0ii3-advegen.vercel.app`) and `https://advegen-rebuild.vercel.app` (follows production; all 15 public routes, utility pages, 15-URL sitemap and robots verified HTTP 200 via plain `curl`; API unsupported methods 405; `/_astro` CSS immutable cache; `/does-not-exist` 404, `/admin/` 410, legacy redirects 301; tag `v2.0.0-advegen`; `advegen.com` DNS unchanged pending Step 8.4 approval)
- Environment: `FORM_SIGNING_SECRET` set as a hidden Secret in Vercel for Production and Preview; no `FORM_PROVIDER_URL` or `FORM_PROVIDER_TOKEN` set; `/api/contact` and `/api/waitlist` return HTTP 503 fallback after validation
- GitHub sync: blocked 16 Dec 2026 — sandbox has no GitHub credentials and `gh auth status` reports no login; `git push --dry-run` fails with terminal prompts disabled. `advegen/Advegen-Website-Main`, `advegen/advegen-main` and `advegen/advegen-documentation` are reachable read-only. README, media, light-band fix, audit optimization, production sync and docs sync commits `21989c7`, `c461a6e`, `4c8e4f6`, `20f69da`, `7d1d2aa` and the final remote note commit remain local on `main`.

## 7. DATA ROUTE DECISION (`4.1`)
- Status: `4.1 N/A` recorded 15 December 2026.
- Evidence: The approved route map in `DESIGN_SPEC.md` §2 is a static marketing site: 12 public pages plus five unlisted utility pages, with typed content in `src/content/*.ts` compiled to 19 static pages. There are no user accounts, login, profiles, dashboards, user-generated content, uploads, dynamic listings, search, or server-side data to store or retrieve. Supabase is conditional under LOCK v4.3 §G-13; it is not installed (`package.json` and `package-lock.json` list no `@supabase/*` dependency) and `src/lib/supabase.ts` is absent. Contact and waitlist submissions will use the `/api/contact` and `/api/waitlist` server endpoints or an approved provider in Step 4.2; `[NEED: form provider and endpoint]` remains open. No environment keys are approved at this step.

## 8. APPROVALS LOG
- 15 Dec 2026 — Owner approved amendment of Brand Personality v2.0 category noun to "creative marketing agency doing branding"; tagline "Branding built on strategy." unchanged. Applied to `BRAND_AUTHORITY_v2.md`, `.qoder/rules/advegen-copy.md`, `ADVEGEN_REBUILD_LOCK_v4.3.md`, this file. No site build or deploy authorised.
- 15 Dec 2026 — Owner rejected "Understand before creating." as the philosophy and confirmed the replacement: break the business down to its pillars, then rebuild its image before any wild bold claim; deliberately analyse the brand into focus instead of leading with a USP, MVP or tagline; five filters: strategy, memorability, longevity, future-oriented, market-based. Applied to the same four files.
- 15 Dec 2026 — Philosophy refined and written up as "The Pillar Doctrine" in `BRAND_AUTHORITY_v2.md` §6.1 to §6.2: rooted in Aristotle, Heraclitus, Wittgenstein, Popper and Berlin, and in Ogilvy, Ries and Trout, Neumeier, Sharp/Ehrenberg-Bass, Binet and Field, Porter and Martin, and Drucker. Five filters defined as pass/fail tests. Public short form drafted. Wording open to owner edits.
- 15 Dec 2026 — Owner set hosting to Vercel: Hobby ($0) now, Pro when commercial launch begins. No deploy authorised.
- 15 Dec 2026 — Owner confirmed path-based routes, no subdomains: `/brandvegen/`, `/meet-advegen/`, `/meet-advegen/<member>/`.
- 15 Dec 2026 — Owner confirmed 12 public pages (Proof of Concept merged into `/work/`), other pages unlisted. Old live routes need 301s.
- 15 Dec 2026 — Owner confirmed free landing page is waitlist-only, no published numbers; terms sit in Terms of Service.
- 15 Dec 2026 — Owner confirmed Brandvegen is an education programme built by Abdul Hadi with the Advegen team; three stages: 1 study then apply branding hands-on (mentor-led), 2 launch own studio or become a personal brand, 3 become a brand marketer and join Advegen. Enrolment status, dates and price NOT confirmed — do not publish.
- 15 Dec 2026 — Owner confirmed `/work/` proof-of-concept brands exist: Yuka Coffee, Crumble, Emplowise, Alfaaz, D I S C R E E T, Cortex AI. Publication permission PENDING per brand; publish none until cleared.
- 15 Dec 2026 — Owner retired the four-pillar, 16-service breakdown. Services are Branding, SEO, Content; on demand are UI/UX, graphics, video editing; Content Creation is on-demand and not covered. Discovery calls identify pain points and deliverables, then quote a scope priced to the client's budget. No packages or pricing on site. Applied to brand fact lines in the authority files.

## 9. SEO PROGRAMME STATE
- Stage 01 Research & planning: `PENDING`
- Stage 02 Website creation: `PENDING`
- Stage 03 Content: `PENDING`
- Stage 04 Launch & tracking: `PENDING`
- Stage 05 Google Business Profile: `PENDING`
- Stage 06 Local SEO: `PENDING`
- Stage 07 Blogs, on-page and off-page SEO: `PENDING`
- Stage 08 GEO: `PENDING`
- Stage 09 Monitor & improve: `PENDING`
- Analytics / tracking approval: `PENDING`
- Keyword map and sitemap approval: `PENDING`

## 10. WEBSITE DIRECTION DECISIONS (15 DEC 2026)
- Hosting: Vercel Hobby ($0) now, Pro at commercial launch (launch gate). No subdomains: path-based routes `/brandvegen/`, `/meet-advegen/`, `/meet-advegen/<member>/`.
- 12 public pages; Proof of Concept merged into `/work/`; Terms, Privacy, waitlist and member pages unlisted.
- Services: Branding, SEO, Content. On demand: UI/UX, graphics, video editing. Content Creation on-demand and not covered. Quotes follow discovery call, pain points, deliverables, budget-fit quote.
- Free landing page: waitlist only, no numbers, terms in Terms of Service section 17.
- Brandvegen: three stages, built by Abdul Hadi with the Advegen team; enrolment, dates and price not confirmed.
- Proof brands pending permission: Yuka Coffee, Crumble, Emplowise, Alfaaz, D I S C R E E T, Cortex AI.
- Legal/policy drafts created: `TERMS_OF_SERVICE.md`, `PRIVACY_POLICY.md`, `PACKAGE_PLAN.md`, `GOVERNANCE_POLICIES.md`. All draft status; placeholders `[NEED]` must be cleared; legal review required before publish.
- 15 Dec 2026 — Philosophy roots revised at owner request (`BRAND_AUTHORITY_v2.md` §6.1): Aristotle and Berlin removed as having no operating value; roots now name Marcus Aurelius, Dostoevsky, Camus, Michelangelo, Simone de Beauvoir (feminine identity), bell hooks and Byung-Chul Han (modern philosophy), with Wittgenstein, Popper and Heraclitus kept as guardrails. Old pillars studied in a pillar audit and kept where they still hold value; four service pillars and 16-service breakdown retired.
- 15 Dec 2026 — Philosophy roots revised again at owner request (`BRAND_AUTHORITY_v2.md` §6.1, §6.3): Socrates replaces Aristotle; Bulleh Shah replaces Isaiah Berlin as the Sufi root; Hannah Arendt replaces Simone de Beauvoir as the feminine identity; old three pillars renamed: "Break marketing down to its foundation", "Build a narrative that influences perception", "Redefine brands".
- 15 Dec 2026 — Brand assets ingested from owner's Google Drive (Fonts, Logos/Main Logos, Logos/Supporting Logos). Fonts: Boldonse (display, 400 only) and Plus Jakarta Sans (variable 200-800), both OFL 1.1; subsets converted to WOFF2 in `assets/fonts/`, licences in `assets/fonts/source/`. Typography spec v1.0 written to `TYPOGRAPHY_SPEC.md`; League Spartan and Manrope retired. Logo files: five raster images, no SVG, opaque backgrounds; sampled colours #411F5B / #FF9900 differ from kit tokens #3D1A54 / #F5B82E (owner decision open). Asset manifest at `assets/ASSET_MANIFEST.md`.
- 15 Dec 2026 — Playwrite US Trad added as the cursive accent face (variable 100-400, SIL OFL 1.1); subsets saved to `assets/fonts/`, licence in `assets/fonts/source/OFL-PlaywriteUSTrad.txt`. Boldonse confirmed for display and bold headings. Body font: Plus Jakarta Sans marked interim; owner asked for a better suggestion. Recommended Geist, alternatives Inter and Instrument Sans; owner pick resolved the next entry.
- 15 Dec 2026 — Owner finalised Boldonse and Plus Jakarta Sans as the fonts. Plus Jakarta Sans stays body, UI and labels; the Geist, Inter and Instrument Sans options were not adopted. Typography spec bumped to v1.1 and §9 closed; updated BRAND_AUTHORITY_v2, DESIGN_SPEC, LOCK v4.3, UI rule, ASSET_MANIFEST and GOVERNANCE_POLICIES to match.
- 15 Dec 2026 — Phase 0 executed with owner instruction to start the build. Repo restored from backup bundle, pre-rebuild snapshot archived, `legacy-v1` branch created, legacy v1 source and build files quarantined in `_legacy/`, `.gitignore`/`.vercelignore` updated. No site build, install, commit or deploy yet.
- 15 Dec 2026 — Phase 0 committed as `2085276` on `main`. Phase 1 executed: `_design_refs/` holds the brand kit PDF and 12 page PNGs; `DESIGN_SPEC.md` v1.0 written; authority ingestion and brand compliance gate passed. Step 1.4 awaiting owner approval of the 12-page list and keyword map. No install, build or deploy.
- 15 Dec 2026 — Owner supplied the sitemap diagram (Landing with hero, social proof, problem statement, solution, selected works, process, testimonials, FAQ, final CTA; About with team detail; Works with featured projects and extra shots; Services with service detail; Contact with form, social links and FAQ) and approved it. Integrated into `DESIGN_SPEC.md` §2, §4 and §5 without changing confirmed route names: About `/meet-advegen/`, Team detail `/meet-advegen/<member>/`, Service detail `/services/<service>/`, Brandvegen retained. Phase 1 complete.
- 15 Dec 2026 — Phase 2 started. Committed `aa6d815` for sitemap. Installed Astro 5 + React + Tailwind v4; strict TS; `src/styles/global.css` tokens and fonts; `scripts/check-brand.mjs`; `astro.config.mjs`; `vercel.json`. Steps 2.1 and 2.3 done. Step 2.2 partial, waiting on radius scale and hairline token.
- 15 Dec 2026 — Owner directed token resolution from the brand kit plus golden ratio. Radius scale set as 4/7/11/18/29px plus pill, derived from kit rounding; hairline set as #E4E2E7 sampled from the kit render. Step 2.2 closed. Phase 3 Step 3.1 executed: `BaseLayout.astro`, typed `site.ts`, container and grid shell; check and width tests passed. Step 3.2 expects an approved logo lockup.
