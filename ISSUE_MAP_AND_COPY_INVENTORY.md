# Advegen Issue Map & Complete Copy Inventory

> **Date:** 23 December 2026
> **Live Site:** `https://advegen.vercel.app` (commit `ec0aa97`)
> **Order of Attack:** 1) Copy & Layout Issue Map → 2) PDF Export → 3) Images → 4) Technical & Non-Technical Polish

---

## Part 1 — Visual, Layout & Copy Issue Map (Issue 1 → Issue 10)

| Issue # | Severity | Screenshot Ref | Location | What Is Broken / Wrong | Planned Fix |
| :---: | :---: | :--- | :--- | :--- | :--- |
| **Issue 1** | **P0** | `623e26a5.png`, `c05e7287.png` | `src/components/Footer.astro` | Footer headline (`white-space: nowrap`) crashes directly into the WhatsApp social icon (`"Let's make your brand grow."` & `"Strategy first. Noise never."`). | Reduce max headline size / widen grid column gap (`grid-template-columns: minmax(0, 1.3fr) auto auto`) so text never touches social icons. |
| **Issue 2** | **P1** | `acbd00d5.png` | `src/pages/team/index.astro` | Team dropdown uses native OS white popup with bright blue hover highlight, clashing with Advegen's Royal Purple/Saffron theme. | Replace native `<select>` popup with a custom accessible HTML/CSS dropdown styled in `#240E33` / `#F5B82E` / `#FAF8FC`. |
| **Issue 3** | **P1** | `68909ba3.png` | `src/content/pages.ts` (`/brands-built-on-strategy/`) | `"Current status is recorded as In progress."` is robotic, redundant, and adds zero meaning for `Emplowise`. | Replace with concise, direct status copy that matches the `v4.7.1` tone without inventing proof. |
| **Issue 4** | **P1** | `eb2fb064.png` | `src/pages/brands-built-on-strategy/index.astro` | `"What Each Status Says"` cards have inconsistent pill positions (right vs below) and bureaucratic copy (`"Enrolment, dates and price are not published."`, `"A completed community project."`). | Lock uniform right/bottom pill layout and tighten copy across all four rows. |
| **Issue 5** | **P0** | `0a166492.png` | `src/styles/global.css` / `/who-we-work-with/` | `Boldonse` headings inside the 4 Fit Signal cards collide vertically (line 1 overlaps line 2). | Increase `line-height` to `1.22+` for `Boldonse` card headings so ascenders/descenders never touch. |
| **Issue 6** | **P1** | `5d5939d8.png` | `/who-we-work-with/` & `src/content/pages.ts` | `"FROM CONVERSATION TO SCOPE."` has tight `line-height`. Right card says `"Twelve checks on logo and marketing."` (stale — Brand Analyzer is now 4 pillars / 17 criteria). | Loosen `line-height` to `1.15+` and update stale `"Twelve checks"` copy to match Brand Analyzer. |
| **Issue 7** | **P1** | `8e9c8e35.jpg` | `/brand-analyzer/` (Hero) | Screenshot reflects pre-`f1f86a2` cached build showing cropped Virat Kohli + bottom purple bar. | Verify hard refresh on `ec0aa97` (`width: 100%; height: auto;`, no bottom bar). |
| **Issue 8** | **P0** | `9a5f655a.png` | `src/pages/brand-analyzer/index.astro` | `0% READINESS` overlaps horizontally and sits outside the left edge of the SVG ring; bottom half of the `210px` donut is clipped behind the 4 flip cards. | Fix `.ba-donut-wrap` flex/grid centering (`position: relative; width: 210px; height: 210px;`) and add `margin-bottom` / clean grid row separation above `.ba-weight-grid`. |
| **Issue 9** | **P0** | `9a5f655a.png` | `src/pages/brand-analyzer/index.astro` (JS `render()`) | Old JS `data-ba-filters` row renders beneath flip cards with missing spaces (`Mind-Share0%`, `Assets0%`, `Conversion0%`, `Readiness0%`) and overwrites verdict copy with `"BrandAnalyzer v2.1 rubric (35 / 25 / 25 / 15)"`. | Remove technical duplicate text from `render()` and add clean spaces + plain-English verdict copy. |
| **Issue 10** | **P2** | `9a5f655a.png` | `src/pages/brand-analyzer/index.astro` | `border-top: 4px solid ...` on `.ba-flip-front` clips awkwardly at the rounded corners. | Add `overflow: hidden;` to `.ba-flip-front` and `.ba-flip-back`. |

---

## Part 2 — Complete Website Copy Inventory (Tags, Keywords, Phrases & Paragraphs)

| Page / Component | Tag | Keywords | Exact Phrase / Paragraph | Audit Note |
| :--- | :--- | :--- | :--- | :--- |
| **Global Signature** | Brand | branding, strategy | `Branding built on strategy.` | Sole approved signature (`v4.7.1`). |
| **Header Nav** | Nav | home, services, team, brands, future, partners, contact | `Home`, `What we do`, `Team`, `Brands`, `Future`, `Partners`, `Contact` | Clean single-line 7-link lock. |
| **Footer Headline** | `h2` | brand, grow, strategy, noise | `Let's make your brand grow.` / `Build a brand people remember.` / `Strategy first. Noise never.` / `Ready to sharpen your brand?` | **Issue 1:** Collides with WhatsApp icon. |
| **Footer CTA** | `a` | discovery call | `Start a discovery call` | Clean slider CTA. |
| **Footer Nav** | Nav | home, about, proof, brandvegen, analyzer, audit | `HOME`, `ABOUT`, `GET TO KNOW US`, `PROOF OF CONCEPT`, `BRANDVEGEN`, `BRAND ANALYZER`, `FREE BRAND AUDIT`, `BRAND BREAKDOWN` (Analyzer only) | Keep aligned. |
| **Footer Legal** | Fine | terms, privacy, copyright | `Terms & Conditions \| Privacy Policy` · `© 2027 Advegen. All rights reserved` | Clean. |
| **Brands · Row 01** | `h3` / `p` | Emplowise, in progress | `Emplowise` — `Current status is recorded as In progress.` | **Issue 3:** Robotic copy. |
| **Brands · Row 02** | `h3` / `p` | Your Brand, open, discovery call | `Your Brand` — `The next project slot is open for a discovery call. Start a discovery call` | Minor repetition (`call`). |
| **Brands · Status Box** | `h2` / `p` | client work, approved, status | `Published once approved.` · `What each status says.` · `Work is ongoing.` · `The cohort is being prepared. Enrolment, dates and price are not published.` · `A completed community project.` · `The next project slot is open for a discovery call.` | **Issue 4:** Bureaucratic/defensive phrasing. |
| **Who We Work With · Fit Signals** | `h3` | evidence, pain points, deliverables, budget | `01 A brand to build on evidence` · `02 Pain points you can name` · `03 Deliverables you need` · `04 A budget range to work with` | **Issue 5:** Crushed `line-height` overlap. |
| **Who We Work With · Scope** | `h2` / `h3` / `p` | discovery call, scope, quote, checklist | `From conversation to scope.` · `01 Discovery call. Pain points and deliverables are identified first.` · `02 Scope and quote. A scope is quoted and priced to your budget.` · `03 Work begins. Discovery, Strategy, Execution, Refinement.` · `Start with the checklist. Twelve checks on logo and marketing.` | **Issue 6:** Stale `"Twelve checks"` copy + tight `line-height`. |
| **Brandvegen · Hero** | `h1` / `p` | master stroke, branding, scale, impact, pop | `Master stroke of branding.` · `Why only set the shot. Set the scale, impact and pop.` · `Brandvegen reflects two things at Advegen: our branding prowess and our strategic mindset. Cohort in preparation.` | Strong, aligned. |
| **Brandvegen · Records** | Stat | Captain Cool, 07, ICC, ODI | `07` (`Jersey · Calm under pressure`) · `3` (`ICC white-ball trophies as captain`) · `10,773` (`ODI runs · 50.57 average`) · `350` (`ODIs · Longevity at the crease`) | Public career records. |
| **Brandvegen · Intro** | `h2` / `p` | MS Dhoni, Mahi, Thala, field, wicket | `Read the field first.` · `Known as Captain Cool, Mahi, and Thala, MS Dhoni never rushed a finish...` · `Built by Abdul Hadi with the Advegen team, Brandvegen teaches you branding one brand at a time.` | Clean, honest status. |
| **Brandvegen · Standards** | `h2` / `h3` | scale, impact, pop | `Scale, impact and pop.` · `01 Scale` · `02 Impact` · `03 Pop` | Clean. |
| **Brandvegen · Stages** | `h2` / `h3` | study, launch, brand marketer | `One brand at a time.` · `01 Study and apply.` · `02 Launch a studio or brand.` · `03 Become a brand marketer.` | Clean. |
| **Brand Analyzer · Hero** | `h1` / `p` | save your brand, strategy, snapshot | `Let us save your Brand` · `Drop a logo, creative or brand kit for an instant rubric snapshot built on Advegen's strategy system.` | **Issue 7:** Verify hard refresh. |
| **Brand Analyzer · Result** | `p` / `h3` | readiness, strategy, visuals, creative | `0% READINESS` · `Strategy (35%)` · `Visuals (25%)` · `Creative (25%)` · `Readiness (15%)` | **Issue 8 & 9:** Donut overlap + stale JS row (`Mind-Share0%`). |
| **Brand Analyzer · WH Grid** | `h3` / `p` | what, why, who, how | `What?` · `Why?` · `Who?` · `How?` (hover/tap flips to plain-English answers) | Clean. |
| **Brand Analyzer · About** | `h3` / `p` | pilot, breakdown, sync | `Working local pilot` · `Brand Breakdown & sync` | Clean. |
