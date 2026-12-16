# DESIGN_SPEC.md — Decision Ledger Design Specification v2.0

*Status: v2.0, 16 December 2026. Extracted from Final Brand Kit 2026 v2.0, Brand Personality v2.0, `TYPOGRAPHY_SPEC.md` and the approved 15-page Decision Ledger mockups in `/data/outputs/advegen-design/mockups/full/`. The Decision Ledger layout is implemented across all public routes. Owner-directed refinements on 16 December 2026 added the collapsible sidebar, collapsible studio status, streamlined footer, fluid scaling and the Brand Analyzer gap-check redesign.*

## 0. LOCKED BRAND BASELINE

- **Colours:** Royal Purple `#3D1A54`, Deep Plum `#240E33`, Saffron `#F5B82E`, Ochre `#9A6B00`, Charcoal `#1A1622`, Soft Lilac `#F4EFF8`, Lilac Paper `#FAF8FC`, Velvet Violet `#5A2B7A`, Deep Teal `#1E6B6B` (charts and success only), Brick Red `#B83A3A` (error only), White `#FFFFFF`, hairline `#E4E2E7`.
- **Retired v1 palette:** `#43225E`, `#2D133D`, `#4F2B62`, `#C1A4D2`, `#F3F0F6`, `#1C1A1F`, `#E4DFEA`, `#5F5866` are legacy reference only; never use them.
- **Contrast:** Charcoal on Saffron 10.0:1; Saffron on Deep Plum 10.1:1; Royal Purple on Saffron 7.8:1; Ochre on White 5.5:1; Saffron on White 1.8:1 is fill only, never text.
- **Type:** Boldonse display and bold headings (400 only); Playwrite US Trad short cursive accents (100 to 400); Plus Jakarta Sans body, UI and labels (variable 200 to 800). Self-hosted WOFF2 subsets with `font-display: swap`. No fourth typeface.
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
| `--ochre` | `#9A6B00` | Accessible small text on light |
| `--charcoal` | `#1A1622` | Body text on light, text on Saffron |
| `--soft` | `#F4EFF8` | Quiet surfaces, page ground |
| `--paper` | `#FAF8FC` | Panel and card ground |
| `--violet` | `#5A2B7A` | Secondary text and borders where contrast passes |
| `--teal` | `#1E6B6B` | Charts and success only |
| `--brick` | `#B83A3A` | Errors only |
| `--white` | `#FFFFFF` | Cards, panels, sidebar |
| `--line` | `#E4E2E7` | 1px hairline borders |
| `--saffron-hover` | `#DDA629` | Saffron button hover step |
| `--saffron-pressed` | `#C49325` | Saffron button pressed step |

### Radii and fonts

- Radii: `--radius-xs: 4px`, `--radius-sm: 7px`, `--radius-md: 11px`, `--radius-lg: 18px`, `--radius-xl: 29px`, `--radius-pill: 9999px`.
- Fonts: `--display: "Boldonse"`, `--body: "Plus Jakarta Sans"`, `--hand: "Playwrite US Trad"`.
- Display headings use Boldonse 400 with tight leading. Body copy uses Plus Jakarta Sans with a 15px base. Labels and eyebrows are uppercase with wide tracking. Playwrite US Trad is limited to short accents.

### Fluid scaling

The site scales between compact desktop and large screens without a fixed pixel ceiling on content density:

- `.shell` has `max-width: 1680px`, centres with `margin: 0 auto`, and uses fluid padding `clamp(8px, 0.85vw, 12px)` and gap `clamp(8px, 0.85vw, 12px)`.
- Desktop grid columns: `minmax(0, 1fr) clamp(228px, 17vw, 260px)`, with the sidebar on the right.
- Hero and section padding use `clamp()` between 24px and 52px horizontal and 32px and 52px vertical, capped by breakpoints at 1024px (32px sides) and 620px (16px sides).
- Type scale: `h1` `clamp(42px, 4.3vw, 68px)`, `h1.xl` `clamp(46px, 5.15vw, 78px)`, `h1.lg` `clamp(42px, 4.6vw, 70px)`, `h1.md` `clamp(38px, 3.75vw, 58px)`, section and CTA headings `clamp(26px, 2.3vw, 37px)`, ledes `clamp(16px, 1.25vw, 19px)`.
- Breakpoints: 1220px (two-column grids collapse), 1024px (sidebar becomes top bar), 820px (heading and grid compaction), 620px (mobile single column, 16px section padding).
- Responsive and 200% text requirements remain: no horizontal scroll, clipping or content outside the viewport from 320px upwards.

## 2. ROUTE MAP

15 public routes plus 7 unlisted utility routes and 2 form API endpoints. No route was added, renamed or deleted in the Decision Ledger pass.

### Public routes (15)

| # | Route | Page |
|---|---|---|
| 1 | `/` | Home |
| 2 | `/why-work-with-us/` | Why work with us |
| 3 | `/services/` | Services: Branding, SEO, Content, on-demand panel |
| 4 | `/brands-built-on-strategy/` | Brands and status ledger |
| 5 | `/team/` | Team overview |
| 6 | `/team/muhammad-ali/` | Founder profile |
| 7 | `/team/tooba-sheikh/` | Team Manager, leads SEO |
| 8 | `/team/abdul-hadi/` | Content Strategist, contract |
| 9 | `/brandvegen/` | Brandvegen programme |
| 10 | `/process/` | Discovery, Strategy, Execution, Refinement |
| 11 | `/who-we-work-with/` | Engagement fit |
| 12 | `/partners/` | Partners: Arch Design, Ark Media, Abdul Hadi Lakhpatwala, Alfaaz Art |
| 13 | `/brand-analyzer/` | Local Brand Analyzer gap check |
| 14 | `/resources/` | Resources |
| 15 | `/contact/` | Contact form and direct contact details |

### Unlisted utility routes (noindex)

`/terms/`, `/privacy/`, `/waitlist/`, `/thanks/`, `/404`, `/500`, `/easter-egg/`.

### Server and generated routes

- `POST /api/contact`, `POST /api/waitlist` (server routes, `prerender = false`).
- `/contact/` and `/waitlist/` render on demand with `Cache-Control: no-store` and signed timing tokens.
- `/admin` and `/admin/*` return HTTP 410 with `no-store` and `noindex`.
- `/sitemap.xml` lists the 15 public URLs; `/robots.txt` allows `/`, disallows `/waitlist/`, `/thanks/`, `/easter-egg/` and `/api/`, and references `https://advegen.com/sitemap.xml`.
- `/.well-known/security.txt` is static.

### Legacy redirects

`vercel.json` keeps 301 redirects in trailing-slash and non-slash forms for 16 legacy paths:

| Legacy path | Destination |
|---|---|
| `/about/` | `/team/` |
| `/meet-advegen/` | `/team/` |
| `/meet-advegen/muhammad-ali/` | `/team/muhammad-ali/` |
| `/meet-advegen/tooba-sheikh/` | `/team/tooba-sheikh/` |
| `/meet-advegen/abdul-hadi/` | `/team/abdul-hadi/` |
| `/ali-nisar/` | `/team/muhammad-ali/` |
| `/abdul-hadi/` | `/team/abdul-hadi/` |
| `/work/`, `/work/brand-breakdowns/`, `/work/advegen-website/`, `/work/advegen-method/`, `/work/extreme-commerce/` | `/brands-built-on-strategy/` |
| `/services/branding/`, `/services/seo/`, `/services/content/`, `/what-we-do/` | `/services/` |

## 3. SHARED SHELL

`src/layouts/BaseLayout.astro` renders the skip link, `.shell` with `main.main#main` (page slot plus `SiteFooter`) and the right-hand `SideNav`. There is no top header. Every page uses the same shell.

### Decision Ledger panel

- Page ground: `--soft`. `.main` is a `--paper` panel with a 1px `--line` border, 18px radius and hidden overflow.
- `.side` is a sticky white panel 1px `--line` bordered, 18px radius, height `calc(100vh - gutters)`. It sits in the right grid column and stops at the viewport gutter on scroll.
- Sidebar contents, top to bottom:
  1. `.side-top` with the brand link (40px rounded logo tile, Advegen display name and "Workspace" micro-label) and the sidebar toggle button.
  2. Jump to menu: native `<details class="jump">` with a search icon, "Jump to", kbd hint and a dropdown list of all nav links.
  3. Primary `<nav class="nav" aria-label="Primary">` grouped as Workspace (Home, Why us, Services cycling with "What we do" on the current route, Brands, Team, Brandvegen), Method (Process, Who it's for, Partners), Tools (Brand Analyzer with a 12-item badge, Resources) and Contact (Contact). Each link has a `NavIcon`. Active link is Royal Purple with Saffron icon and `aria-current="page"`.
  4. `.side-foot` with a collapsible `<details class="studio-card">` studio status. The summary shows the "Studio status" label, an "Open" chip and a chevron; the body shows "Next project" and "Pakistan, remote". It is closed by default and opens with native details keyboard support.

### Collapsible sidebar

- `public/scripts/sidebar-init.js` runs in the document head (external file so CSP `script-src 'self'` allows it) and applies `document.documentElement.dataset.side = 'collapsed'` from localStorage key `advegen:sidebar` before first paint.
- `src/scripts/sidebar.ts` exports `initSidebar()`, called on initial load and on `astro:page-load` so state persists across ClientRouter navigation. It unhides the toggle button (hidden in server HTML so no-JS users do not see a dead control), syncs `aria-expanded` and the label "Collapse sidebar" / "Expand sidebar", toggles `html[data-side]`, and persists the choice.
- Desktop (1025px and up), collapsed: the shell sidebar column becomes 64px; the sidebar centres its contents; brand text becomes visually hidden; Jump to and studio status hide; nav group labels and link text become visually hidden while icons remain as 17px targets with `aria-label` reaching assistive tech through the link text; the analyzer badge sits on the icon; the toggle arrow rotates 180 degrees. The rail remains keyboard operable and all link names remain accessible.
- Mobile (1024px and below), collapsed: the sticky top bar keeps the brand and toggle, and the horizontal nav is hidden. Expanded, the nav scrolls horizontally as before. Studio status and Jump to are hidden on mobile; sidebar groups and links remain reachable through the horizontal nav.

### Streamlined footer

`src/components/SiteFooter.astro` replaces the old four-column grid with `.footer-main`, a three-column Plum panel:

1. `.footer-brand`: footer logo link, tagline "Branding built on strategy." and one-line business description.
2. `.footer-nav`: a single `<nav aria-label="Footer">` with one `.footer-links` inline wrapping list combining `footerMain` and `footerItems`: Why us, What we do, Brands, Team, Brandvegen, Process, Who it's for, Partners, Contact, Brand Analyzer (with Live tag), Resources, Privacy policy, Terms of service.
3. `.footer-contact`: phone, WhatsApp and LinkedIn links.

A `.footer-fine` row below shows copyright and "Pakistan, remote". Desktop links have 30px hit height with 2px wrapping gap; at 1024px and below footer links use 44px minimum touch height, the grid becomes two columns with the brand spanning both, and at 620px it becomes one column. Focus rings on the footer use Saffron.

### Mobile shell

At 1024px and below the shell switches to a single column; `SideNav` moves to a sticky top bar (order -1) with brand, toggle and a horizontally scrolling nav strip with hidden scrollbar. Jump to and studio status are hidden; group labels are hidden; links remain 38px tall. At 620px the brand name text hides, shell padding drops to 6px and main panel radius becomes 11px.

## 4. PAGE INVENTORY

All pages follow the Decision Ledger pattern: a role-tinted hero with kicker, Boldonse headline, lede, actions and, where used, a hero visual (proof stack, ledger card, gauge, profile card or stacked documents); hairline-ruled sections with section head (eyebrow, H2, sub, note chip or section link); cards on `--white` with `--line` borders and 18px radii; and a Saffron CTA band with one primary action.

| Route | Key sections and components |
|---|---|
| `/` | Deep Plum hero ("Brands built on strategy."), Decision Ledger proof card with Discovery basis, services strip; core services cards with point lists; process rail; status/brands ledger preview; analyzer prompt; FAQ; CTA band; footer |
| `/why-work-with-us/` | Paper hero "Reasons that hold up."; reason cards; standards/decision ledger; process context; CTA |
| `/services/` | Hero; core service cards (Branding, SEO, Content); on-demand panel (UI/UX, graphics, video editing; Content Creation on demand not covered); engagement bands; process; FAQ; CTA |
| `/brands-built-on-strategy/` | Hero; status ledger with exact terms In progress (Emplowise), Cohort in preparation (Brandvegen), Completed community project (AWS Community Day Karachi 2026), Open (Next project); publication rules; CTA |
| `/team/` | Hero; team cards for Muhammad Ali, Tooba Sheikh, Abdul Hadi, with honourable mentions Arsal Haider Jaffri and Saad; profile links; CTA |
| `/team/<member>/` | Profile hero; facts and role; strengths; connect links; CTA. Member pages are indexable and listed in the sitemap |
| `/brandvegen/` | Hero with Cohort in preparation chip; programme facts; three-stage visual and step cards; enrolment/date/price not published; FAQ; CTA |
| `/process/` | Hero; four stage block rows (Discovery, Strategy, Execution, Refinement); deliverable notes; CTA |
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

## 6. MOTION AND ASSET NOTES

- Motion: `transform`, `opacity` and colour only. `src/scripts/motion.ts` uses IntersectionObserver reveal with reduced-motion and no-JS fallbacks. Chevrons rotate on open; no scroll-jacking, parallax, custom cursor or autoplay video.
- Focus: 2px visible outline; Royal Purple on light surfaces, Saffron on Deep Plum/Royal Purple surfaces, footer, result card and dark panels.
- Logo: supplied raster derivatives only (`public/assets/logos/advegen-primary-256.jpg`, `-64.jpg`); no vector yet.
- Fonts: self-hosted WOFF2 subsets; Boldonse and Plus Jakarta Sans preloaded.
- Design references: `_design_refs/final-brand-kit-2026.pdf`, kit PNGs, and Decision Ledger mockups at `/data/outputs/advegen-design/mockups/full/`.

## 7. OPEN DESIGN ITEMS

- `[NEED: vector logo artwork]`
- `[NEED: logo colour source of truth: raster logos sample #411F5B and #FF9900 vs kit tokens #3D1A54 and #F5B82E]`
- `[CONFIRM: use of supplied monochrome logo PNG variants]`
- Screenshot and Lighthouse audits for the Decision Ledger build are scheduled in `docs/NEXT_STEPS.md`.
