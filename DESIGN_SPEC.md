# DESIGN_SPEC.md — Human UI/UX Designer Handoff Blueprint v4.3

*Status: v1.0, 15 December 2026. Extracted in Step 1.2 from Final Brand Kit 2026 v2.0, Brand Personality v2.0 and `TYPOGRAPHY_SPEC.md`. Layout grid, radius scale and hairline token are not in the kit and remain open items.*

## 0. LOCKED BRAND BASELINE (CANNOT BE OVERRIDDEN BY DESIGNER RENDER)

- **Colours:** Royal Purple `#3D1A54`, Deep Plum `#240E33`, Saffron Yellow `#F5B82E`, Ochre Gold `#9A6B00`, Charcoal Ink `#1A1622`, Soft Lilac Tint `#F4EFF8`, Lilac Paper Ground `#FAF8FC`, Velvet Violet `#5A2B7A`, Deep Teal `#1E6B6B` (charts/success only), Brick Red `#B83A3A` (error only), White `#FFFFFF`.
- **Retired v1 palette:** `#43225E`, `#2D133D`, `#4F2B62`, `#C1A4D2`, `#F3F0F6`, `#1C1A1F`, `#E4DFEA`, `#5F5866` are legacy reference only; do not use in new work.
- **Contrast:** Charcoal on Saffron 10.0:1 AAA CTA; Saffron on Deep Plum 10.1:1 AAA hero kickers/KPIs; Royal Purple on Saffron 7.8:1 AAA badges/subheaders; Ochre on White 5.5:1 AA small text on light; Saffron on White 1.8:1 fill only, never text.
- **Type:** Boldonse display and bold headings (400 only); Playwrite US Trad for short cursive accents (100 to 400); Plus Jakarta Sans body, UI and labels (variable 200 to 800). Finalised 15 Dec 2026; see `TYPOGRAPHY_SPEC.md` for files, subsets, CSS and proposed scale. Self-hosted WOFF2, subset, `font-display: swap`. League Spartan and Manrope retired.
- **Logo:** supplied artwork only; 50% inner delta clear space; 16px digital / 6mm print minimum; three official lockups (dark, light, accent); no rotation, shadow, outline, skew or recolouring. Raster only until vector artwork arrives.
- **Surface:** Rounded containers per v2.0 kit (logo tile, cards, inputs, buttons). `[NEED: radius scale]`; `[NEED: hairline token]`. No gradients, shadows, glow, blur, glass, 3D or bevels.
- **Motion:** `transform`, `opacity` and colour only; reduced-motion fallback; no scroll-jacking; no custom cursor.
- **Mockup copy is not approved:** do not use Brand Kit example stats (73%, +42%, 94%), mockup services (Brand Discovery, Digital Experience, Acquisition Systems), mockup category (strategy-led digital studio) or mockup CTAs.

## 1. DESIGN TOKENS (EXTRACTED FROM PDF, MATCHING BRAND BASELINE)

### Colours
| Token | Hex | Role |
|---|---|---|
| `--color-royal-purple` | `#3D1A54` | Primary brand; headings on light; links |
| `--color-deep-plum` | `#240E33` | Dark surfaces; hero; footer |
| `--color-saffron` | `#F5B82E` | Accent; fills; primary CTA fill |
| `--color-ochre` | `#9A6B00` | Accessible small text on light |
| `--color-charcoal` | `#1A1622` | Body text on light; text on Saffron |
| `--color-soft-lilac` | `#F4EFF8` | Quiet surfaces, cards, panels |
| `--color-lilac-paper` | `#FAF8FC` | Page background |
| `--color-velvet-violet` | `#5A2B7A` | Secondary, only where contrast passes |
| `--color-deep-teal` | `#1E6B6B` | Charts and success only |
| `--color-brick-red` | `#B83A3A` | Error only |
| `--color-white` | `#FFFFFF` | Primary light surface |

Semantic tokens: `--color-bg-primary: #FAF8FC`, `--color-bg-secondary: #F4EFF8`, `--color-bg-inverse: #240E33`, `--color-text-primary: #1A1622`, `--color-text-muted: #9A6B00` (on light only), `--color-accent: #F5B82E`, `--color-border: [NEED: hairline token]`.

### Typography
- Display/H1/H2: Boldonse 400, `font-synthesis: none`.
- H3/subheads, body, labels: Plus Jakarta Sans 400/600/700 per `TYPOGRAPHY_SPEC.md` §5.
- Cursive accent: Playwrite US Trad 100–400, max 8–12 words per use, never below 18px.
- Scale tokens are the proposed values in `TYPOGRAPHY_SPEC.md` §5: `--type-display`, `--type-h1`, `--type-h2`, `--type-h3`, `--type-body`, `--type-small`, `--type-label`.

### Grid and spacing
- Max container width: `1200px` (proposed; `[CONFIRM: grid values]`).
- Desktop: 12 columns, `24px` gutter. Mobile: 4 columns, `16px` gutter.
- Section vertical padding: `clamp(4rem, 8vw, 7rem)`.
- Stack spacing: 4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 px.
- Radius: `[NEED: radius scale]` (kit approves rounded tile, cards, inputs, buttons).
- Hairline: `[NEED: hairline token]`; use 1px neutral divider from approved render until confirmed.

## 2. NEW SITE ARCHITECTURE & ROUTE MAP

Draft for the Step 1.4 owner gate. Public count is 12: six core routes plus six `/work/` proof pages. The proof pages publish only after per-brand permission (see `GOVERNANCE_POLICIES.md`).

### Public pages (12)

| # | Route | Page | Notes |
|---|---|---|---|
| 1 | `/` | Home | One H1, one primary action |
| 2 | `/services/` | Services | Branding, SEO, Content; on-demand UI/UX, graphics, video editing; Content Creation not covered |
| 3 | `/work/` | Work | Proof of Concept merged here; publish no proof brand until cleared |
| 4 | `/brandvegen/` | Brandvegen | Education programme; no enrolment, date or price |
| 5 | `/meet-advegen/` | Meet Advegen | Team overview; replaces `/about/` |
| 6 | `/contact/` | Contact | Discovery call; pain points then quote |
| 7 | `/work/yuka-coffee/` | Yuka Coffee | Pending publication permission |
| 8 | `/work/crumble/` | Crumble | Pending publication permission |
| 9 | `/work/emplowise/` | Emplowise | Pending publication permission |
| 10 | `/work/alfaaz/` | Alfaaz | Pending publication permission |
| 11 | `/work/discreet/` | D I S C R E E T | Pending publication permission |
| 12 | `/work/cortex-ai/` | Cortex AI | Pending publication permission |

### Unlisted pages (not in sitemap)

`/terms/`, `/privacy/`, `/waitlist/` (free landing page, waitlist only), `/meet-advegen/muhammad-ali/`, `/meet-advegen/tooba-sheikh/`, `/meet-advegen/abdul-hadi/`, `/thanks/`, `/404`, `/500`, `/easter-egg/`.

## 3. LEGACY ROUTE MIGRATION & REDIRECT MAP

| Legacy URL | New URL | Action | Reason |
|---|---|---|---|
| `/about/` | `/meet-advegen/` | 301 | About replaced by Meet Advegen |
| `/team/` | `/meet-advegen/` | 301 | Team folded into Meet Advegen |
| `/ali-nisar/` | `/meet-advegen/muhammad-ali/` | 301 | Founder landing moved under Meet Advegen |
| `/abdul-hadi/` | `/meet-advegen/abdul-hadi/` | 301 | Team member page moved under Meet Advegen |
| `/work/brand-breakdowns/` | `/work/` | 301 | Legacy project folded into Work |
| `/work/advegen-website/` | `/work/` | 301 | Legacy project folded into Work |
| `/work/advegen-method/` | `/work/` | 301 | Legacy project folded into Work |
| `/work/extreme-commerce/` | `/work/` | 301 | Legacy project folded into Work |
| `/admin/` | none | 410 | CMS removed from the new build |
| `/`, `/services/`, `/work/`, `/contact/`, `/privacy/`, `/terms/`, `/thanks/` | same | 200 | Retained |
| `/sitemap.xml`, `/robots.txt` | same | 200 | Regenerated |

## 4. SEO & METADATA MAP

Draft keyword map for the Step 1.4 owner gate. One primary keyword per page. Search volumes are not recorded; no fabricated metrics.

| Route | Primary keyword (draft) | Intent |
|---|---|---|
| `/` | branding agency Pakistan | Commercial |
| `/services/` | branding, SEO and content services | Commercial |
| `/work/` | branding portfolio | Commercial |
| `/brandvegen/` | branding course in Pakistan | Commercial |
| `/meet-advegen/` | branding agency team | Informational |
| `/contact/` | contact Advegen | Transactional |
| `/work/<brand>/` | `<brand name>` | Informational |

- Title 50–60 characters, description 140–160 characters, written in the copy step and checked against the copy rails.
- Canonical: `https://advegen.com<route>`; OG title and description per page.
- JSON-LD: `Organization` sitewide; `Service` on `/services/`; `Person` and `ProfilePage` on Meet Advegen and member pages; `CreativeWork` and `BreadcrumbList` on `/work/` proof pages.
- `sitemap.xml` lists the 12 public pages only; `robots.txt` disallows `/waitlist/`, `/thanks/`, `/meet-advegen/*/` member paths and the easter egg.
- `[APPROVAL: Stage 01 sitemap, page list and keyword map]`

## 5. SECTION-BY-SECTION COMPONENT & INTERACTION INVENTORY

### `/` Home
1. Header/nav (shared), no-JS fallback.
2. Hero: H1 brand statement, lede, one primary CTA, one quiet secondary link. Deep Plum surface.
3. The Pillar Doctrine short block.
4. Three pillars: Break marketing down to its foundation; Build a narrative that influences perception; Redefine brands.
5. Services overview: Branding, SEO, Content; on-demand line.
6. Work preview: only approved real work; if none is cleared, show no cards and link to `/work/`.
7. Process: Discovery, Strategy, Execution, Refinement.
8. Closing CTA: one action.
9. Footer (shared) with legal links.

### `/services/`
1. Hero and intro.
2. Branding block. 3. SEO block. 4. Content block. Each covers problem, what we do, deliverables.
5. On-demand line: UI/UX, graphics, video editing. State that Content Creation is on-demand and not covered.
6. How a quote works: discovery call, pain points, deliverables, quote set to budget.
7. Closing CTA.

### `/work/`
1. Intro.
2. Proof cards, only for brands with permission.
3. Empty state without permission: no invented logos, metrics or case studies.
4. Closing CTA.

### `/work/<brand>/`
1. Brand summary and the three pillars applied.
2. What was built. 3. Outcome only where verified.
4. Next proof link and CTA. Publication blocked until per-brand permission.

### `/brandvegen/`
1. Intro: education programme by Abdul Hadi with the Advegen team.
2. Three stages: study and apply branding hands-on (mentor-led); launch own studio or personal brand; become a brand marketer and join Advegen.
3. Enrolment, date and price: do not publish; `[NEED]`.
4. Closing CTA to `/contact/`.

### `/meet-advegen/`
1. Intro. 2. Team list: Muhammad Ali (Founder), Tooba Sheikh (Team Manager, leads SEO), Abdul Hadi (Content Strategist, contract), Arsal Haider Jaffri and Saad (Co-Founders, honorable mentions). 3. Links to member pages. 4. CTA.

### `/contact/`
1. Intro and expectation of a discovery call.
2. Contact methods: phone, WhatsApp, LinkedIn.
3. Form: name, email, business, website, pain points, deliverables, budget; consent, privacy link; success and error states.
4. `[NEED: form provider and endpoint]`

### `/waitlist/` (unlisted)
1. Free landing page offer; waitlist only; no numbers; terms in Terms of Service section 17.

### Legal and system
- `/terms/`, `/privacy/` from markdown drafts; legal review required.
- `/thanks/`, `/404`, `/500`, `/easter-egg/`.

## 6. MOTION & ASSET NOTES

- Motion only on `transform`, `opacity` and colour; reduced motion disables all non-essential motion.
- No scroll-jacking, no custom cursor, no parallax, no autoplay video.
- Hover states: button hover 10% darker step-down, pressed 20% darker, focus 2px Royal Purple ring.
- Images: AVIF or WebP with explicit width and height, lazy below the fold, LCP image preloaded.
- Logo: three lockups only; raster sources in `assets/logos/` until vector `[NEED: vector logo artwork]`.
- Fonts: self-hosted WOFF2 subsets from `assets/fonts/`; preload body on all pages, display only where first paint has a display heading.
- Design reference: `_design_refs/final-brand-kit-2026.pdf` and `_design_refs/kit-page-01.png` to `kit-page-12.png`.
