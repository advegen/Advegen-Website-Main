# DESIGN_SPEC.md — Decision Ledger Design Specification v2.0

*Status: v2.0, 16 December 2026. Extracted from Final Brand Kit 2026 v2.0, Brand Personality v2.0, `TYPOGRAPHY_SPEC.md` and the approved 15-page Decision Ledger mockups in `/data/outputs/advegen-design/mockups/full/`. The Decision Ledger layout is implemented across all public routes. Owner-directed refinements on 16 December 2026 added the seven-link Advegen OS sidebar, streamlined footer, fluid scaling, the Brand Analyzer gap-check redesign, single-source design identity, service pillar list rows, transparent on-demand quote, connected process roadmap with colour bleed, flat surfaces and motion with reduced-motion fallback. A later 16 December pass removed the sidebar window controls, narrowed the sidebar and increased navigation spacing.*

*Active authority: `ADVEGEN_BRAND_KIT_AND_UI_QC_v4.7.1.md`. Superseded locks v4.1 to v4.6 are archived in `docs/archive/`.*

## 0. LOCKED BRAND BASELINE

- **Colours:** Royal Purple `#3D1A54`, Deep Plum `#240E33`, Saffron `#F5B82E`, Ochre `#8A5E00`, Charcoal `#1A1622`, Soft Lilac `#F4EFF8`, Lilac Paper `#FAF8FC`, Velvet Violet `#5A2B7A`, Cream `#FFF9EC`, Gray Muted `#5F5B66`, Gray Dark `#322E3B`, Ink Black `#0F0D14`, Brick Red `#B83A3A` (error only), White `#FFFFFF`, hairline `#E4E2E7`. Deep Teal is removed and banned, and `#FF9900` is banned.
- **Retired v1 palette:** `#43225E`, `#2D133D`, `#4F2B62`, `#C1A4D2`, `#F3F0F6`, `#1C1A1F`, `#E4DFEA`, `#5F5866` are legacy reference only; never use them.
- **Contrast:** Charcoal on Saffron 10.0:1; Saffron on Deep Plum 10.1:1; Royal Purple on Saffron 7.8:1; Ochre on White 5.5:1; Ochre on Cream, Lilac Paper and tinted paper at least 4.5:1; Saffron on White 1.8:1 is fill only, never text.
- **Type:** Boldonse 400 display and bold headings (uppercase, `overflow-wrap: normal`); Plus Jakarta Sans body, UI and labels (variable 200 to 800). Self-hosted WOFF2 subsets with `font-display: swap`. Retired typefaces League Spartan, Manrope and Playwrite US Trad are banned. The extra cursive accent face was removed from the site on 16 December 2026.
- **Logo:** supplied artwork only; 50% inner delta clear space; 16px digital / 6mm print minimum; no rotation, shadow, outline, skew, retype or recolouring. Raster only until vector artwork arrives. The supplied dark-surface raster is used in the sidebar brand and footer mark on a rounded tile.
- **Surface:** flat, editorial, hairline-ruled panels. No gradients, shadows, glow, blur, glass, 3D or bevels.
- **Motion:** `transform`, `opacity` and colour only; reduced-motion fallback; no scroll-jacking or custom cursor.
- **Mockup copy is not approved:** never publish Brand Kit sample stats, mockup services, mockup category labels or mockup CTAs.

## 1. DESIGN TOKENS

`src/styles/global.css` is the single source of truth. Tailwind v4 is imported for its reset and utility layer, while the Decision Ledger palette, type and radii are applied through CSS custom properties on `:root`.

### Colours

| Token | Value | Role |
|---|---|---|
| `--royal` | `#3D1A54` | Primary brand, links, active states, focus rings on light |
| `--plum` | `#240E33` | Dark surfaces, hero, footer, result card |
| `--saffron` | `#F5B82E` | Accent, fills, primary CTA fill |
| `--ochre` | `#8A5E00` | Accessible small text on light and tinted surfaces (at least 4.5:1) |
| `--charcoal` | `#1A1622` | Body text on light, text on Saffron |
| `--soft` | `#F4EFF8` | Quiet surfaces, page ground |
| `--paper` | `#FAF8FC` | Panel and card ground |
| `--violet` | `#5A2B7A` | Secondary text and borders where contrast passes |
| `--cream` | `#FFF9EC` | Light-yellow theme surface |
| `--gray-muted` | `#5F5B66` | Muted secondary text |
| `--gray-dark` | `#322E3B` | Strong secondary text |
| `--ink-black` | `#0F0D14` | Deepest text and ink surfaces |
| `--brick` | `#B83A3A` | Errors only |
| `--white` | `#FFFFFF` | Cards, panels, sidebar |
| `--line` | `#E4E2E7` | 1px hairline borders |
| `--saffron-hover` | `#DDA629` | Saffron button hover step |
| `--saffron-pressed` | `#C49325` | Saffron button pressed step |

### Themes

| Theme | `--bg` | `--surface` | Notes |
|---|---|---|---|
| `light-yellow` | `#FFFFFF` | `#FFF9EC` | Default light canvas with cream surfaces |
| `light-purple` | `#FAF8FC` | `#FFFFFF` | Distinct tinted Lilac Paper canvas with white surfaces |
| `purple-dark` | `#240E33` | `#3D1A54` | `--accent-2: #5A2B7A`, line `#5A2B7A` |

### Radii and fonts

- Radii: `--radius-xs: 4px`, `--radius-sm: 7px`, `--radius-md: 11px`, `--radius-lg: 18px`, `--radius-xl: 29px`, `--radius-pill: 9999px`.
- Fonts: `--display: "Boldonse"`, `--body: "Plus Jakarta Sans"`.
- Display headings use Boldonse 400 with tight leading. Body copy uses Plus Jakarta Sans with a 15px base. Labels and eyebrows are uppercase with wide tracking; short caption notes use Plus Jakarta Sans.

### Fluid scaling

The site scales between compact desktop and large screens without a fixed pixel ceiling on content density:

- `.shell` has `max-width: 1680px`, centres with `margin: 0 auto`, and uses fluid padding `clamp(8px, 0.85vw, 12px)` and gap `clamp(8px, 0.85vw, 12px)`.
- Desktop grid columns: `minmax(0, 1fr) clamp(192px, 14.5vw, 216px)`, with the sidebar on the right.
- Hero and section padding use `clamp()` between 24px and 52px horizontal and 32px and 52px vertical, capped by breakpoints at 1024px (32px sides) and 620px (16px sides).
- Type scale: `h1` `clamp(42px, 4.3vw, 68px)`, `h1.xl` `clamp(46px, 5.15vw, 78px)`, `h1.lg` `clamp(42px, 4.6vw, 70px)`, `h1.md` `clamp(38px, 3.75vw, 58px)`, section and CTA headings `clamp(26px, 2.3vw, 37px)`, ledes `clamp(16px, 1.25vw, 19px)`.
- Breakpoints: 1220px (two-column grids collapse), 1024px (sidebar becomes top bar), 820px (heading and grid compaction), 620px (mobile single column, 16px section padding).
- Responsive and 200% text requirements remain: no horizontal scroll, clipping or content outside the viewport from 320px upwards.

## 2. ROUTE MAP

20 public routes plus 7 unlisted utility routes and 2 form API endpoints. No route was added, renamed or deleted in the Decision Ledger pass.

### Public routes (20)

| # | Route | Page |
|---|---|---|
| 1 | `/` | Home |
| 2 | `/why-work-with-us/` | Why work with us |
| 3 | `/services/` | Services: Branding, SEO, Content, on-demand panel |
| 4 | `/brands-built-on-strategy/` | Brands and status ledger |
| 5 | `/team/` | Team overview |
| 6 | `/team/muhammad-ali/` | Team profile |
| 7 | `/team/tooba-sheikh/` | Team profile |
| 8 | `/team/abdul-hadi/` | Team profile |
| 9 | `/team/fatima/` | Team profile |
| 10 | `/team/kanza/` | Team profile |
| 11 | `/team/awais-fahad/` | Team profile |
| 12 | `/team/uzair-ahmad/` | Team profile |
| 13 | `/team/syed-imad-alam/` | Team profile |
| 14 | `/brandvegen/` | Brandvegen programme |
| 15 | `/process/` | Discovery, Strategy, Execution, Refinement |
| 16 | `/who-we-work-with/` | Engagement fit |
| 17 | `/partners/` | Partners: Arch Design, Ark Media, Abdul Hadi Lakhpatwala, Alfaaz Art |
| 18 | `/brand-analyzer/` | Local Brand Analyzer gap check |
| 19 | `/resources/` | Resources |
| 20 | `/contact/` | Contact form and direct contact details |

### Unlisted utility routes (noindex)

`/terms/`, `/privacy/`, `/waitlist/`, `/thanks/`, `/404`, `/500`, `/easter-egg/`.

### Server and generated routes

- `POST /api/contact`, `POST /api/waitlist` (server routes, `prerender = false`).
- `/contact/` and `/waitlist/` render on demand with `Cache-Control: no-store` and signed timing tokens.
- `/admin` and `/admin/*` return HTTP 410 with `no-store` and `noindex`.
- `/sitemap.xml` currently lists 17 URLs (the earlier public set including five team profiles; the three additional live profiles await a separate approved SEO sitemap update); `/robots.txt` allows `/`, disallows `/waitlist/`, `/thanks/`, `/easter-egg/` and `/api/`, and references `https://advegen.com/sitemap.xml`.
- `/.well-known/security.txt` is static.

### Legacy redirects

`vercel.json` keeps 301 redirects in trailing-slash and non-slash forms for 16 legacy paths:

| Legacy path | Destination |
|---|---|
| `/about/` | `/team/` |
| `/meet-advegen/` | `/team/` |
| `/meet-advegen/<legacy-member>/` | `/team/` |
| `/ali-nisar/` | `/team/` |
| Legacy member aliases | `/team/` |
| `/work/`, `/work/brand-breakdowns/`, `/work/advegen-website/`, `/work/advegen-method/`, `/work/extreme-commerce/` | `/brands-built-on-strategy/` |
| `/services/branding/`, `/services/seo/`, `/services/content/`, `/what-we-do/` | `/services/` |

## 3. SHARED SHELL

`src/layouts/BaseLayout.astro` renders the skip link, `.shell` with `main.main#main` (page slot plus `SiteFooter`) and the right-hand `SideNav`. There is no top header. Every page uses the same shell.

### Decision Ledger panel

- Page ground: `--soft`. `.main` is a `--paper` panel with a 1px `--line` border, 18px radius and hidden overflow.
- `.side` is a sticky white panel 1px `--line` bordered, 18px radius, height `calc(100vh - gutters)`. It sits in the right grid column and stops at the viewport gutter on scroll.
- Sidebar contents, top to bottom:
  1. `.side-top` holds the brand link (40px rounded logo tile, Advegen display name and "OS" micro-label) above a hairline. No window controls appear.
  2. Primary `<nav class="nav" aria-label="Primary">` as one flat 7-link list with the main `NavIcon` icons only: Home, Services, Brands, Team, Brandvegen, Brand Analyzer and Contact, with no scrollbar. Active link is Royal Purple with Saffron icon and `aria-current="page"`. Secondary routes (Why us, Process, Who it's for, Partners, Resources) live in the grouped More pages footer directory.
  3. Desktop sidebar tools hold a service and resource quick search and a light/dark appearance toggle. No Jump to menu, OS tip card, group labels, analyzer badge, cycling label or balloon tooltips in the sidebar.
  4. `Cmd/Ctrl+K` opens a command palette for routes and actions with keyboard focus handling.

### Sidebar behaviour

- The sidebar is fixed and always visible. The earlier window controls, collapse state, 64px rail and `public/scripts/sidebar-init.js` pre-paint script were removed on 16 December 2026.
- Desktop navigation rows are 36px tall with 6px vertical gaps. Mobile navigation rows are 44px tall with 6px horizontal gaps in a scrolling strip.
- `src/scripts/sidebar.ts` exports `initSidebar()`, called on initial load and on `astro:page-load`, to centre the active nav item in the mobile horizontal strip on load and resize.

### Streamlined footer

`src/components/SiteFooter.astro` uses `.footer-main`, a compact three-column Plum panel:

1. `.footer-brand`: footer logo link and tagline "Branding built on strategy.".
2. `.footer-nav`: a single `<nav aria-label="Footer">` with one `.footer-links` inline wrapping list: What we do, Brands, Team, Brandvegen, Brand Analyzer, Contact.
3. `.footer-contact`: inline phone, WhatsApp and LinkedIn links.

A `.footer-fine` row below shows copyright, Privacy policy and Terms of service links, and Back to top. Footer links use 44px minimum touch height and Saffron focus rings; at 1024px and below the grid becomes two columns and at 620px one column.

### Mobile shell

At 1024px and below the shell switches to a single column; `SideNav` moves to a sticky top bar (order -1) with brand and a horizontally scrolling nav strip with icons, labels and hidden scrollbar. Links remain 44px tall. At 620px the brand name text hides, shell padding drops to 6px and main panel radius becomes 11px.

## 4. PAGE INVENTORY

All pages follow the Decision Ledger pattern: a role-tinted hero with kicker, Boldonse headline, lede, actions and, where used, a hero visual (proof stack, ledger card, gauge, profile card or stacked documents); hairline-ruled sections with section head (eyebrow, H2, sub, note chip or section link); cards on `--white` with `--line` borders and 18px radii; and a Saffron CTA band with one primary action.

| Route | Key sections and components |
|---|---|
| `/` | Deep Plum hero ("Brands built on strategy."), Decision Ledger proof card with Discovery basis, services strip; core service pillar list rows (summary, "Three pillars" label, three bullets); dark on-demand block with transparent quote; connected four-stage roadmap with arrows and colour bleed; on-going projects rectangle; compact checklist CTA band; footer |
| `/why-work-with-us/` | Paper hero "Reasons that hold up."; reason cards; standards/decision ledger; process context; CTA |
| `/services/` | Hero; core service pillar list rows (Branding, SEO, Content) with "Three pillars" bullets; dark on-demand block with transparent quote (content creation, creative work, UI/UX, graphics, video editing); engagement bands; compact connected roadmap; FAQ; CTA |
| `/brands-built-on-strategy/` | Hero; status ledger with exact terms In progress (Emplowise), Cohort in preparation (Brandvegen), Open (Next project); publication rules; CTA |
| `/team/` | Hero; eight team cards for Muhammad Ali, Tooba Sheikh, Abdul Hadi, Fatima, Kanza, Awais Fahad, Uzair Ahmad and Syed Imad Alam with role, archetype chip, focus tags and one-line tagline in a balanced 4x2 desktop, 2x4 tablet and single-column mobile grid; profile links; CTA |
| `/team/<member>/` | Profile hero; facts (role, archetype, team); supplied biography; focus cards; connect links; CTA. Member pages are indexable and live; portraits remain `[NEED: owner inputs]` and Kanza's role is pending final owner confirmation |
| `/brandvegen/` | Hero with Cohort in preparation chip; programme facts; three-stage visual and step cards; enrolment/date/price not published; FAQ; CTA |
| `/process/` | Dark hero with compact vertical connected roadmap; full connected roadmap with arrows and colour bleed; four stage block rows (Discovery, Strategy, Execution, Refinement); deliverable notes; CTA |
| `/who-we-work-with/` | Hero; fit cards; what a discovery call covers; CTA |
| `/partners/` | Hero; partner rows for Arch Design, Ark Media, Abdul Hadi Lakhpatwala, Alfaaz Art; collaboration context; CTA |
| `/brand-analyzer/` | Hero "Brand gap check." with three-group gauge (12 checks); analyzer form and sticky result card; how it works steps; CTA (see section 5) |
| `/resources/` | Hero; resource categories and cards; privacy note; CTA |
| `/contact/` | Soft hero with dark contact panel (phone, WhatsApp, LinkedIn, location) beside the contact form card; three steps; FAQ; footer |
| `/terms/`, `/privacy/` | `LegalDocument` layout with draft-safe summary, visible notice and `noindex` |
| `/waitlist/` | On-demand page with waitlist form, direct contact fallback, `noindex` |
| `/thanks/`, `/404`, `/500`, `/easter-egg/` | `MessagePage` layouts with matching metadata and `noindex` |

## 5. BRAND ANALYZER

Route `/brand-analyzer/`. Local-only gap check, no uploads, storage, server calls or network requests.

### Structure

- Hero: kicker "13 / Brand Analyzer / Local tool", H1 "Brand gap check." with Royal Purple accent, lede explaining that links, logo and brand kit files are read on the device, primary action "Start the check" linking to `#analyzer`, note chip "Nothing uploaded or stored", and meta chips per group.
- Hero visual `.hero-gauge`: shows `Your check` count out of 12, "Checks covered" chip, three gauge bars (links, logo, brand kit) with "x of n" labels and a privacy note.
- Section `#analyzer`: section head "Links, logo and brand kit." with intro and "Runs on your device" chip.
- Form `form.analyzer-grid[data-analyzer][novalidate]` with `data-analyzer` and no `action` or `method`. Two columns at desktop: tool card left, sticky dark result card right; single column at 1220px and below.
- Tool card: heading "Add your brand materials.", live count (`0 of 12 checks covered.`), progress track/percentage, then three `check-group` blocks:
  1. **Links** (`total: 4`): website URL input and social profile links textarea (one per line).
  2. **Logo** (`total: 3`): single file input accepting SVG, PNG, JPG, JPEG or WebP with hint "Read on this device only.", plus a live file meta line.
  3. **Brand kit** (`total: 5`): multiple file input accepting documents, images, vector design files and font files, with hint and a pill list of selected file names and sizes.
  - `.analyzer-actions` holds the submit button "Check for gaps" and the limit note: links are checked for format and presence, linked pages are not opened, files are read on the device only.
- Result card: "Your gaps" label, heading "What is missing.", intro line when gaps exist, initial prompt "Add links, a logo or brand kit files to see gaps." or success state "No gaps found in the supplied materials. Review the details with care before the next step.", a hidden gap list and the "Clear materials" reset button, plus privacy note.

### Evaluation rules

Implemented in `src/scripts/brand-analyzer.ts`:

- **Links (4)**:
  1. Website link added.
  2. Website is valid https URL (flags http or invalid format).
  3. At least one social link added.
  4. Every social link line parses as a valid http/https URL.
- **Logo (3)**:
  1. Logo file present.
  2. Vector quality: SVG has a viewBox or width/height; raster short side is at least 512px. Unreadable files fail this check with a message.
  3. Transparent background: SVG is treated as transparent; raster alpha is sampled on a 64x64 canvas.
- **Brand kit (5)**: category coverage by file name and extension heuristics: guidelines document (PDF/DOC/DOCX/PPT/PPTX/MD/TXT or guideline/brand book/manual/style guide name); logo file (logo/wordmark/mark/icon name or AI/EPS/FIG/SKETCH); colour reference (colour/color/palette/swatch name); font or typography file (TTF/OTF/WOFF/WOFF2 or font/typeface/typography/specimen name); templates or social files (template/social/post/banner/story/stationery/deck/preset name).
- Gaps are listed with a Saffron `.gap-tag` group label. Counts, progress bar, percentage, gauge total, per-group labels and gauge fills update live. Async logo inspection is guarded by a sequence counter so stale reads cannot overwrite newer selections. Reset clears fields, logo metadata, kit list and results.
- The check is a practical baseline gap list, not a scored certification or a substitute for a human audit.

## 5.1 SITE TOOLS (16 DEC 2026)

- Quick search covers services and resources from typed local content; command palette covers routes and copy, print and appearance actions.
- Service routes link to contact with the service context and prefilled deliverables; contact and waitlist show static status panels.
- Resources and service pages carry copy-link and native share actions; long pages show reading progress and table of contents.
- Brands built on strategy filters projects by exact status term; Brand Analyzer exports the gap list locally as a text file.
- Inner routes support a persisted dark appearance using locked palette tokens only, with system preference fallback and print unaffected.

## 6. MOTION AND ASSET NOTES

- Motion: `transform`, `opacity` and colour only. `src/scripts/motion.ts` applies a load-time reveal animation with reduced-motion and no-JS fallbacks and never leaves content hidden. Chevrons rotate on open; no scroll-jacking, parallax, custom cursor or autoplay video.
- Focus: 2px visible outline; Royal Purple on light surfaces, Saffron on Deep Plum/Royal Purple surfaces, footer, result card and dark panels.
- Logo: supplied raster derivatives only (`public/assets/logos/advegen-primary-256.jpg`, `-64.jpg`); no vector yet.
- Fonts: self-hosted WOFF2 subsets; Boldonse and Plus Jakarta Sans preloaded.
- Design references: `_design_refs/final-brand-kit-2026.pdf`, kit PNGs, and Decision Ledger mockups at `/data/outputs/advegen-design/mockups/full/`.

## 7. OPEN DESIGN ITEMS

- `[NEED: vector logo artwork]`
- `[NEED: logo colour source of truth: raster logos sample #411F5B and #FF9900 vs kit tokens #3D1A54 and #F5B82E]`
- `[NEED: owner inputs for team portraits and final confirmation of Kanza's role for the five active team routes]`
- `[CONFIRM: use of supplied monochrome logo PNG variants]`
- Screenshot and Lighthouse audits for the Decision Ledger build are scheduled in `docs/NEXT_STEPS.md`.
