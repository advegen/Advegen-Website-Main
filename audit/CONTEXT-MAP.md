# Advegen Website — Context Map (`audit/CONTEXT-MAP.md`)

Generated during **Layer 0 (read-only reconnaissance)** on `2026-12-23`.

---

## 1. Repository Context & Authority Files

| File | Purpose | Phases Using It |
| --- | --- | --- |
| `AGENTS.md` | Agent governance, locks, banned fonts/colours, workflow rules | All |
| `BRAND_AUTHORITY_v2.md` | Final Brand Kit 2026 v2.0 + Brand Personality v2.0 | Phases 1, 4, 10 |
| `BRAND_AND_COPY.md` | Copywriting Playbook v1.0 + Copy System v2.0 | Phases 1, 4, 6 |
| `DESIGN_SPEC.md` | Visual authority and component/spacing spec | Phases 2, 4, 7, 8 |
| `TYPOGRAPHY_SPEC.md` | Boldonse 400 + Plus Jakarta Sans 200–800 rules | Phases 4, 7, 8 |
| `SEO_PLAN_v1.md` | Nine-stage SEO plan (sequencing only) | Phase 5 |
| `GOVERNANCE_POLICIES.md` | Approval gates and no-fabricated-proof rules | Phases 1, 6, 10 |
| `CONTEXT.md` / `STATE.md` | Grounded map and execution ledger | All |
| `README.md` | Repo overview and recent changelog | Phase 11 |
| `PRIVACY_POLICY.md` / `TERMS_OF_SERVICE.md` | Legal text sources | Phase 6 |
| `documents/misc/redundant/*.md` | Archived former `.qoder/rules/` (`advegen-copy`, `advegen-core`, `advegen-ui`) | Reference only |
| `src/content/design.json` | Single source of truth for colour/font/spacing/theme tokens | Phases 7, 8 |
| `src/styles/global.css` | Monolithic stylesheet (~8,240 lines) | Phases 2, 4, 7, 8 |
| `astro.config.mjs` | Astro 5 config (`site: 'https://advegen.com'`, `output: 'static'`, `@astrojs/vercel`) | Phase 1, 5, 8 |
| `vercel.json` | Vercel routing / headers configuration | Phase 9 |
| `scripts/check-brand.mjs` | Brand token & copy guard (currently fails on Windows due to double drive path) | Layer 1 |
| `scripts/check-design.mjs` | Design token & import guard | Layer 1 |
| `scripts/check-backend.mjs` | API/backend assertion suite (updated to 6 nav links) | Layer 1, Phase 6 |
| `scripts/qa-smoke.mjs` | Existing QA smoke test | Layer 1 |

---

## 2. Brand Identity & Content Pillars (`v4.7.1`)

- **Brand Name:** Advegen
- **Category:** Creative marketing agency doing branding (Pakistan, remote)
- **Sole Brand Signature:** `"Branding built on strategy."`
- **Guiding Philosophy:** **The Pillar Doctrine** (break the business down to its pillars, rebuild its image around them, and make the claim only when the work can carry it). Internal 5 filters (do not label as "pillars" in public copy): `Strategy`, `Memorability`, `Longevity`, `Future-oriented`, `Market-based`.
- **Retired Phrases:** `"Understand before creating."`, `"strategy-first branding company"`, `"studio, not agency"`.
- **Content Pillars:**
  1. `01 · Strategy & Positioning` (*Deconstruct before designing*)
  2. `02 · Creativity & Brand Disruption` (*Refuse to blend in*)
  3. `03 · Execution, Systems & Craft` (*Ship what works*)
  4. `04 · Status, Proof & Culture` (*Nothing before permission*)
- **Exact Status Terms:** `Emplowise` (`In progress`), `Brandvegen` (`Cohort in preparation`), `Open opportunity` (`Open`).
- **Spelling & Tone:** `en-GB` (`optimisation`, `colour`, `programme`, `enquiries`), sentence case headings (uppercase labels only), zero em dashes, zero exclamation marks, zero emojis.
- **Banned Visuals & Fonts:** Deep Teal `#1E6B6B`, orange `#FF9900`, old Ochre `#9A6B00`, `League Spartan`, `Manrope`, `Playwrite US Trad`, `linear-gradient`, `radial-gradient`, `box-shadow`, `text-shadow`, `backdrop-filter`, blur, glassmorphism.

---

## 3. Canonical Data & Config Locations

| Area | File(s) | Current State |
| --- | --- | --- |
| **Site URL** | `astro.config.mjs:6`, `src/content/site.ts:18` | Hard-coded `https://advegen.com` (must become env-configurable `SITE_URL`, default `https://advegen.vercel.app`) |
| **Navigation (Header)** | `src/content/site.ts:50-62` (`sideNavGroups`) | 6 items: `Home`, `Team`, `Brands`, `Future`, `Partners`, `Contact` (`Brandvegen` & `Brand Analyzer` removed) |
| **Navigation (Footer)** | `src/components/LandingFooter.astro:6-14` | 7 items: `HOME`, `ABOUT`, `SERVICES`, `WORKS`, `BRANDVEGEN`, `BLOGS`, `CONTACT` (inconsistent with header) |
| **Secondary Nav** | `src/content/site.ts:67-83` | `Method` (`Why us`, `Process`, `Who it's for`), `Studio` (`Partners`, `Resources`) |
| **Services** | `src/content/services.ts` | 3 core cards (`Branding`, `SEO`, `Content`) + `onDemand` |
| **Team Data** | `src/content/teamProfiles.ts` | 8 profiles (`muhammad-ali`, `tooba-sheikh`, `abdul-hadi`, `fatima`, `kanza`, `awais-fahad`, `uzair-ahmad`, `syed-imad-alam`) |
| **Team Roster Export** | `src/content/site.ts:125-131` | Only 5 members listed (missing `muhammad-ali`, `tooba-sheikh`, `abdul-hadi`) |
| **Home / Landing Copy** | `src/content/home.ts`, `src/pages/index.astro` | Contains `testimonials.empty` placeholder and `ongoingProjects` |
| **Contact & FAQ** | `src/content/contact.ts` | Form labels, status panel, steps, social links, 5-item FAQ |
| **Legal** | `src/content/legal.ts` | Privacy policy & Terms of service sources |
| **Brandvegen** | `src/content/brandvegen.ts`, `src/pages/brandvegen/index.astro` | Education programme page (protected, do not delete) |
| **Brand Analyzer** | `src/scripts/brand-analyzer.ts`, `src/pages/brand-analyzer/index.astro` | Client-side tool (must maintain zero-network invariant) |
| **Theme Switcher** | `src/scripts/appearance.ts`, `src/content/design.json` | 3 themes: `light-yellow`, `light-purple`, `purple-dark` |
| **Forms & API** | `src/components/ContactForm.astro`, `src/lib/*`, `src/pages/api/*` | `/api/contact`, `/api/waitlist`, `/api/design`, `/api/nav`, `/api/os` |
| **SEO Endpoints** | `src/pages/robots.txt.ts`, `src/pages/sitemap.xml.ts` | Dynamic robots.txt and sitemap.xml |

---

## 4. Known Route Inventory (`src/pages/`)

- Core: `/`, `/services/`, `/brands-built-on-strategy/`, `/process/`, `/who-we-work-with/`, `/why-work-with-us/`, `/partners/`, `/resources/`, `/contact/`, `/waitlist/`, `/thanks/`, `/privacy/`, `/terms/`, `/easter-egg/`, `/404`, `/500`
- Team (index + 8): `/team/`, `/team/muhammad-ali/`, `/team/tooba-sheikh/`, `/team/abdul-hadi/`, `/team/fatima/`, `/team/kanza/`, `/team/awais-fahad/`, `/team/uzair-ahmad/`, `/team/syed-imad-alam/`
- Standalone spin-offs (currently inside repo): `/brandvegen/`, `/brand-analyzer/`
- Admin redirects: `/admin`, `/admin/[...path]`
- API: `/api/contact`, `/api/waitlist`, `/api/design`, `/api/nav`, `/api/os`
- SEO: `/robots.txt`, `/sitemap.xml`
