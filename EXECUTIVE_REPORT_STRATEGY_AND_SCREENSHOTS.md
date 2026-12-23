# Advegen Executive Report: Strategy, Shapes, Visuals, Copy & Page Breakdown

> **Date:** 23 December 2026
> **Repository:** `https://github.com/advegen/Advegen-Website-Main`
> **Production URL:** `https://advegen.vercel.app`
> **Audit Result:** `npm run audit:repo` → **0 findings (`{}`)** · Zero banned colours/fonts/effects · Zero em dashes in active pages · Zero sub-12px labels

---

## 1. Executive Audit Fixes Completed

| Issue | Previous State | Fixed State | File(s) |
| :--- | :--- | :--- | :--- |
| **P0 Honeypot `Fax` labels** | 2 `P0` findings (`ADV-001`, `ADV-002`) | Relabelled to `Leave this field empty` → **`0 findings`** | `src/components/ContactForm.astro`, `src/pages/waitlist/index.astro` |
| **Em dashes (`—`)** | 6 em dashes on Brand Analyzer | Replaced with colon / parentheses (0 em dashes) | `src/pages/brand-analyzer/index.astro` |
| **Sub-12px font sizes** | `11px` at lines 411 & 938 | Raised to `12px` minimum label floor | `src/pages/brand-analyzer/index.astro` |
| **Shape inconsistency** | Brandvegen used sharp `0px` corners | Unified to `9999px` pills & `18px–20px` rounded cards/frames | `src/pages/brandvegen/index.astro` |
| **Interactive donut bands** | SVG bands were visual only | Clicking or pressing Enter/Space on any band flips its matching card | `src/pages/brand-analyzer/index.astro` |
| **Unused imports** | 2 `astro check` hints | Removed `ServiceList` and `OnDemandBlock` | `src/pages/services/index.astro` |

---

## 2. Strategy Behind Every Shape

| Shape / Element | Design Spec (`v4.7.1`) | Strategic Purpose |
| :--- | :--- | :--- |
| **Pill Buttons & Status Badges** | `border-radius: 9999px`, Saffron `#F5B82E` + Charcoal `#1A1622` ink | Immediate tactile clarity; signals interactive controls and separates live status pills from static content. |
| **Editorial Cards & Frames** | `border-radius: 18px–22px`, `1px solid #E4E2E7` hairline, zero shadow | Flat editorial authority with calm hierarchy; rounded corners soften dense strategy copy and unify `/brandvegen/` with `/brand-analyzer/`. |
| **4-Band Colour Donut Chart** | `210px` SVG ring (`35%` `#3D1A54`, `25%` `#5A2B7A`, `25%` `#F5B82E`, `15%` `#8A5E00`) | Replaces intimidating rubric jargon with instant proportion recognition; clicking any band flips its plain-English explanation card. |
| **2×2 Interactive WH Flip Grid** | Four equal square-ish flip cards (`What?`, `Why?`, `Who?`, `How?`) | Progressive disclosure without overwhelming first-time visitors; hover or tap reveals the answer in Deep Plum `#240E33`. |
| **Flat Editorial Discipline** | Zero `linear-gradient`, `radial-gradient`, `box-shadow`, `text-shadow`, `backdrop-filter` | Eliminates visual noise and guarantees high contrast (`>= 4.5:1`) across all devices. |

---

## 3. Strategy Behind Every Visual

| Page / Section | Asset & Framing | Strategic Purpose |
| :--- | :--- | :--- |
| **Brand Analyzer Hero** | `public/assets/images/brand-analyzer-hero.jpg` (`width: 100%; height: auto;`) | User-approved Virat Kohli diving-catch visual with `"Let us save your Brand"` embedded cleanly in the background. Uncropped natural ratio ensures head, cap, hands, and ball stay visible on desktop and mobile. Saffron-highlighted tagline + `Try it now` button sit directly over bottom-left without extra bars. |
| **Brandvegen Hero & Split** | `hero-bokeh.jpg` (CSS `rotate(-90deg)`), `philosophy-kneel.jpg` | Untouched MS Dhoni photographs framed in `20px` / `18px` rounded containers beside copy so faces are never obstructed. |
| **Captain Cool Record Strip** | Public career stats (`07`, `3`, `10,773`, `350`) | Grounds Brandvegen in verifiable composure, longevity, and leadership without fabricating agency metrics. |
| **Scale, Impact & Pop Trio** | `alt-test-whites.jpg`, `<picture>` `impact-drive.webp` + `.jpg`, `pop-celebrate.jpg` | Visualises the three measures that distinguish brand marketers from ad operators; WebP reduces payload with zero quality edits. |
| **Three-Stage Pathway** | `stage-01-guide.jpg`, `stage-02-launch.jpg`, `stage-03-chepauk.jpg` (CSS `rotate(-90deg)`, scaled `190%`) | Guides learners visually from mentorship (`01`) to studio launch (`02`) to rebranding digital marketing (`03`) with zero letterbox bars. |
| **Media Integrity Rule** | Zero AI editing, morphing, retouching, or colour grading | Every framing, crop, and rotation adjustment runs strictly via HTML/CSS; `#10` (`RIZVI #1`) is excluded from MS Dhoni captions. |

---

## 4. Strategy Behind Every Written Word

- **Sole Brand Signature:** `"Branding built on strategy."`
- **Guiding Philosophy:** The Pillar Doctrine — break the business down to its pillars, rebuild its image around them, and make the claim only when the work can carry it.
- **Typography Lock:** `Boldonse` (400 display only) + `Plus Jakarta Sans` (variable 200–800 body/UI, `>= 12px` floor).
- **Editorial Rules:** `en-GB` spelling (`optimisation`, `colour`, `programme`, `enquiries`), sentence-case headings, zero em dashes, zero exclamation marks, zero emojis, zero banned hype words.
- **Honest Status Ledger:** `Emplowise` (`In progress`), `Brandvegen` (`Cohort in preparation`), `Open opportunity` (`Open`). No fabricated client names, testimonials, awards, or metrics.

---

## 5. Desktop (`1440×900`) & Mobile (`375×812`) Page-by-Page Breakdown

> **Note:** Automated headless Chromium capture is not attached in this CLI session. Below is the complete structural breakdown of every live route and its responsive desktop/mobile behaviour. To generate PNG captures into `screenshots/`, run Playwright against `https://advegen.vercel.app` (or ask to launch the browser inspector).

| Route | Desktop (`1440×900`) Layout | Mobile (`375×812`) Layout | Key Interactive Elements |
| :--- | :--- | :--- | :--- |
| **`/`** (Home) | Top sticky single-line nav (7 links) → Hero with `Start a discovery call` CTA → Services preview → Rotating purple-on-white Founder's message → Footer with single-line rotating headline | Stacked single-column hero, collapsible mobile menu matching desktop links, vertical service cards, clean wrapped footer headline | Rotating Founder's quote, footer CTA slider |
| **`/services/`** | Full-width core services (`Branding`, `SEO`, `Content`, `On demand`) with discovery call CTAs | Stacked full-width cards with `Book discovery call` links | `/contact/?service=...` pre-fill links |
| **`/team/`** | Unified 13-member ICC-style numbered roster grid (`01`–`13`) + Royal Purple filter dropdown | 1-column / 2-column compact numbered cards + full-width dropdown | CSP-safe bundled dropdown filter |
| **`/team/<slug>/`** (13 profiles) | Hero fact/headline + image → cricket-style scorecard → social donut chart + direct CTA → 16:9 video resume frame | Single-column stacked landing profile preserving readable scale | Direct `Request our expert team` CTA |
| **`/brands-built-on-strategy/`** | Clean two-bar layout (`Emplowise` + `Your Brand`) with contained status pills | Stacked full-width rows with wrapped pill alignment | `Your Brand` → `/contact/` |
| **`/brandvegen/`** | 2-col Hero (`hero-bokeh.jpg`) → 4-col Captain Cool record strip → 2-col Philosophy split → 3-col Scale/Impact/Pop → 3-col Stages → FAQ → 2-col Closing CTA (`cta-bat-raise.jpg`) | 1-col stacked sections, 2×2 record strip, rounded `18px–20px` frames, `9999px` pill CTAs | Entrance fade-up + card/image hover lifts + FAQ accordions |
| **`/brand-analyzer/`** | Full-width uncropped Virat Kohli hero + bottom-left Saffron-highlight tagline → Drag/drop zone → Enlarged `210px` 4-band clickable donut + 4-col flip cards → Simplified `Keep your report` form → 2×2 WH flip grid → 2 square About cards → FAQ → Footer + `BRAND BREAKDOWN` link | Single-column hero (uncropped), stacked dropzone, centered `210px` donut, 1-col flip cards, 1-col WH cards & About squares | Zero-network file inspector, clickable donut bands, hover/tap flip cards, `localStorage` persistence |
| **`/partners/`** | Clean numbered partner list (4 listed partners, zero unapproved claims) | Stacked rows with legible status tags | Static factual directory |
| **`/process/`** | Step-by-step linear agency workflow | Vertical stepped cards | Anchor navigation |
| **`/resources/`** | Minimal resource hub routing to Brand Analyzer | Single-column card | `/brand-analyzer/` link |
| **`/who-we-work-with/`** | Fit & non-fit breakdown cards | Stacked cards | CTA to `/contact/` |
| **`/why-work-with-us/`** | Agency positioning & working principles | Stacked editorial blocks | CTA to `/contact/` |
| **`/contact/`** | Discovery call form with `?service=` pre-fill + WhatsApp link | Single-column full-width form inputs | Server-validated POST, honeypot (`Leave this field empty`) |
| **`/waitlist/`** | Waitlist signup form | Single-column form | Server-validated POST, honeypot |
| **`/privacy/` & `/terms/`** | Footer-only legal document layout with `Full Document` / `TLDR` (12 bullets) / `Advegen's Take` (6 sections + Non-Negotiable Terms) tabs (`noindex`) | Responsive tab bar, readable single-column legal prose | Zero-LLM client tab switcher |
| **`/thanks/`** | Clean post-submission confirmation (`noindex`) | Centered single-column confirmation | Return links |
| **`/404` & `/500`** | Branded error pages with recovery links | Centered error layout | Home/Contact recovery links |
