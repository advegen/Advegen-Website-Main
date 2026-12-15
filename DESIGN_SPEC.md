# DESIGN_SPEC.md — Human UI/UX Designer Handoff Blueprint v4.3
*Status: AWAITING DESIGNER PDF + PNG INGESTION (Populated once in Step 1.2)*

## 0. LOCKED BRAND BASELINE (CANNOT BE OVERRIDDEN BY DESIGNER RENDER)
- **Colours:** Royal Purple `#3D1A54`, Deep Plum `#240E33`, Saffron Yellow `#F5B82E`, Ochre Gold `#9A6B00`, Charcoal Ink `#1A1622`, Soft Lilac Tint `#F4EFF8`, Lilac Paper Ground `#FAF8FC`, Velvet Violet `#5A2B7A`, Deep Teal `#1E6B6B` (charts/success only), Brick Red `#B83A3A` (error only), White `#FFFFFF`.
- **Retired v1 palette:** `#43225E`, `#2D133D`, `#4F2B62`, `#C1A4D2`, `#F3F0F6`, `#1C1A1F`, `#E4DFEA`, `#5F5866` are legacy reference only; do not use in new work.
- **Contrast:** Charcoal on Saffron 10.0:1 AAA CTA; Saffron on Deep Plum 10.1:1 AAA hero kickers/KPIs; Royal Purple on Saffron 7.8:1 AAA badges/subheaders; Ochre on White 5.5:1 AA small text on light; Saffron on White 1.8:1 fill only, never text.
- **Type:** Boldonse display and bold headings (400 only); Playwrite US Trad for short cursive accents (100 to 400); Plus Jakarta Sans body, UI and labels (variable 200 to 800). Finalised 15 Dec 2026; see `TYPOGRAPHY_SPEC.md` for files, subsets, CSS and proposed scale. Self-hosted WOFF2, subset, `font-display: swap`. League Spartan and Manrope retired.
- **Logo:** supplied artwork only; 50% inner delta clear space; 16px digital / 6mm print minimum; three official lockups (dark, light, accent); no rotation, shadow, outline, skew or recolouring.
- **Surface:** Rounded containers per v2.0 kit (logo tile, cards, inputs, buttons). `[NEED: radius scale]`; `[NEED: hairline token]`. No gradients, shadows, glow, blur, glass, 3D or bevels.
- **Motion:** `transform`, `opacity` and colour only; reduced-motion fallback; no scroll-jacking; no custom cursor.
- **Mockup copy is not approved:** do not use Brand Kit example stats (73%, +42%, 94%), mockup services (Brand Discovery, Digital Experience, Acquisition Systems), mockup category (strategy-led digital studio) or mockup CTAs.

## 1. DESIGN TOKENS (EXTRACTED FROM PDF, MATCHING BRAND BASELINE)
- **Colors:**
  - `--color-bg-primary`: `(Pending Step 1.2)`
  - `--color-bg-secondary`: `(Pending Step 1.2)`
  - `--color-text-primary`: `(Pending Step 1.2)`
  - `--color-text-muted`: `(Pending Step 1.2)`
  - `--color-accent`: `(Pending Step 1.2)`
  - `--color-border`: `(Pending Step 1.2)`
- **Typography:**
  - Display / Headings: `(Sizes, weights, line-heights, tracking)`
  - Body Copy: `(Sizes, weights, line-heights)`
  - Labels / Meta: `(Sizes, weights, casing)`
- **Grid & Spacing Scale:**
  - Max Container Width: `(Pending Step 1.2)`
  - Desktop Columns / Gutter: `(Pending Step 1.2)`
  - Mobile Columns / Gutter: `(Pending Step 1.2)`
  - Radius & Border Rules: `(Radius scale and hairline token pending confirmation)`

## 2. NEW SITE ARCHITECTURE & ROUTE MAP
- `/` — `(List exact sections top-to-bottom from designer PNGs)`
- `(Add remaining routes from designer PDF: legal, contact, thanks, 404, Brandvegen, services, work, about)`

## 3. LEGACY ROUTE MIGRATION & REDIRECT MAP
- `| Legacy URL | New URL | Action (200 / 301 / replacement) | Reason |`
- `(Populated in Step 1.2; every legacy route must have a 301 or documented replacement)`

## 4. SEO & METADATA MAP
- **SEO plan:** `SEO_PLAN_v1.md` Stage 01 outputs (goals and audience, competitor analysis, keyword research, page plan, sitemap and URLs, keyword mapping) must be recorded here before build. One primary keyword per page. No keyword stuffing, doorway pages or duplicate pages.
- `| Route | Title (50–60 chars) | Description (140–160 chars) | Canonical | OG title | OG description | JSON-LD |`
- `(Populated in Step 1.2, Step 1.4 and content model)`
- `| Route | Primary keyword | Intent | Related pages |`
- `(Populated in Step 1.4 from Stage 01 research; approved before build)`

## 5. SECTION-BY-SECTION COMPONENT & INTERACTION INVENTORY
- `(Populated in Step 1.2: Section ID | Reference PNG Slice | Static Astro vs React Island | Exact Copy & CTA Labels | Content Record)`

## 6. MOTION & ASSET NOTES
- `(Icons, illustrations, hover transitions, reduced-motion behavior from PDF)`
- Images: AVIF or WebP with width and height, lazy below fold, LCP image preloaded.
