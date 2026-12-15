# DESIGN_SPEC.md — Human UI/UX Designer Handoff Blueprint v4.3

*Status: v1.0, 15 December 2026. Extracted in Step 1.2 from Final Brand Kit 2026 v2.0, Brand Personality v2.0 and `TYPOGRAPHY_SPEC.md`. Layout grid, radius scale and hairline token are not in the kit and remain open items.*

## 0. LOCKED BRAND BASELINE (CANNOT BE OVERRIDDEN BY DESIGNER RENDER)

- **Colours:** Royal Purple `#3D1A54`, Deep Plum `#240E33`, Saffron Yellow `#F5B82E`, Ochre Gold `#9A6B00`, Charcoal Ink `#1A1622`, Soft Lilac Tint `#F4EFF8`, Lilac Paper Ground `#FAF8FC`, Velvet Violet `#5A2B7A`, Deep Teal `#1E6B6B` (charts/success only), Brick Red `#B83A3A` (error only), White `#FFFFFF`.
- **Retired v1 palette:** `#43225E`, `#2D133D`, `#4F2B62`, `#C1A4D2`, `#F3F0F6`, `#1C1A1F`, `#E4DFEA`, `#5F5866` are legacy reference only; do not use in new work.
- **Contrast:** Charcoal on Saffron 10.0:1 AAA CTA; Saffron on Deep Plum 10.1:1 AAA hero kickers/KPIs; Royal Purple on Saffron 7.8:1 AAA badges/subheaders; Ochre on White 5.5:1 AA small text on light; Saffron on White 1.8:1 fill only, never text.
- **Type:** Boldonse display and bold headings (400 only); Playwrite US Trad for short cursive accents (100 to 400); Plus Jakarta Sans body, UI and labels (variable 200 to 800). Finalised 15 Dec 2026; see `TYPOGRAPHY_SPEC.md` for files, subsets, CSS and proposed scale. Self-hosted WOFF2, subset, `font-display: swap`. League Spartan and Manrope retired.
- **Logo:** supplied artwork only; 50% inner delta clear space; 16px digital / 6mm print minimum; three official lockups (dark, light, accent); no rotation, shadow, outline, skew or recolouring. Raster only until vector artwork arrives.
- **Surface:** Rounded containers per v2.0 kit (logo tile, cards, inputs, buttons). Radius scale: 4 / 7 / 11 / 18 / 29px plus pill, golden-ratio steps derived from the kit's subtle rounding. Hairline: 1px neutral `#E4E2E7` sampled from the approved kit render. No gradients, shadows, glow, blur, glass, 3D or bevels.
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
| `--color-hairline` | `#E4E2E7` | 1px neutral divider, sampled from kit render |

Semantic tokens: `--color-bg-primary: #FAF8FC`, `--color-bg-secondary: #F4EFF8`, `--color-bg-inverse: #240E33`, `--color-text-primary: #1A1622`, `--color-text-muted: #9A6B00` (on light only), `--color-accent: #F5B82E`, `--color-border: #E4E2E7`.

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
- Radius: golden-ratio scale `4 / 7 / 11 / 18 / 29px` plus `pill`. Use xs for badges, sm for inputs, md for buttons and cards, lg for panels, xl for large surfaces.
- Hairline: 1px `#E4E2E7`, recorded in the token set.

## 2. NEW SITE ARCHITECTURE & ROUTE MAP

Owner-supplied sitemap diagram integrated 15 December 2026. Public count is 12: six top-level routes, three service detail pages and three team detail pages. Confirmed route names are kept (About is `/meet-advegen/`, Team detail is `/meet-advegen/<member>/`).

```
Landing page (/)
├─ Hero Section
├─ Social proof
├─ Problem statement
├─ Solution aka Services
├─ Selected works
├─ Process
├─ Testimonials
├─ FAQ's
├─ Final CTA
└─ Footer
├─ About (/meet-advegen/)
│  ├─ Hero Section · Story · Team · Our values · Why choose us · Footer
│  └─ Team Detail page (/meet-advegen/<member>/)
│     ├─ Hero Section · About · What I Bring to the Table · Selected Work · Connect with me · Footer
├─ Works (/work/)
│  ├─ Hero Section · Featured Projects · Extra shots · Footer
├─ Services (/services/)
│  ├─ Hero Section · Services · Footer
│  └─ Services detail page (/services/<service>/)
│     ├─ Hero Section · Problem · Approach · What customer receives · Process · Outcome · Related work · FAQ's · Footer
└─ Contact (/contact/)
   ├─ Hero Section · Contact Form · Social links · FAQ's · Footer
```

Brandvegen (`/brandvegen/`) is retained from the confirmed decisions and is not shown in the diagram.

### Public pages (12)

| # | Route | Page | Notes |
|---|---|---|---|
| 1 | `/` | Landing page | Hero, social proof, problem statement, solution, selected works, process, testimonials, FAQ, final CTA |
| 2 | `/meet-advegen/` | About | Hero, story, team, our values, why choose us |
| 3 | `/meet-advegen/muhammad-ali/` | Team detail | Founder |
| 4 | `/meet-advegen/tooba-sheikh/` | Team detail | Team Manager, leads SEO |
| 5 | `/meet-advegen/abdul-hadi/` | Team detail | Content Strategist, contract |
| 6 | `/work/` | Works | Hero, featured projects, extra shots |
| 7 | `/services/` | Services | Branding, SEO, Content overview |
| 8 | `/services/branding/` | Service detail | Branding |
| 9 | `/services/seo/` | Service detail | SEO |
| 10 | `/services/content/` | Service detail | Content |
| 11 | `/contact/` | Contact | Hero, contact form, social links, FAQ |
| 12 | `/brandvegen/` | Brandvegen | Retained; no enrolment, date or price |

Notes:
- Social proof and Testimonials render only with approved real material. Never placeholders, invented logos, quotes or metrics.
- Extra shots on `/work/` render only images with cleared rights.
- Member pages stay out of the main navigation. Earlier decision called member pages unlisted; sitemap inclusion is confirmed here per the supplied diagram. If owner prefers noindex, `sitemap.xml` lists 9 URLs.

### Unlisted pages (not in sitemap)

`/terms/`, `/privacy/`, `/waitlist/` (free landing page, waitlist only), `/thanks/`, `/404`, `/500`, `/easter-egg/`.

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

| Route | Primary keyword | Intent |
|---|---|---|
| `/` | branding agency Pakistan | Commercial |
| `/services/` | branding, SEO and content services | Commercial |
| `/services/branding/` | branding services Pakistan | Commercial |
| `/services/seo/` | SEO services Pakistan | Commercial |
| `/services/content/` | content services Pakistan | Commercial |
| `/work/` | branding portfolio | Commercial |
| `/brandvegen/` | branding course in Pakistan | Commercial |
| `/meet-advegen/` | branding agency team | Informational |
| `/meet-advegen/muhammad-ali/` | Muhammad Ali Advegen | Informational |
| `/meet-advegen/tooba-sheikh/` | Tooba Sheikh Advegen | Informational |
| `/meet-advegen/abdul-hadi/` | Abdul Hadi Advegen | Informational |
| `/contact/` | contact Advegen | Transactional |

- Title 50–60 characters, description 140–160 characters, written in the copy step and checked against the copy rails.
- Canonical: `https://advegen.com<route>`; OG title and description per page.
- JSON-LD: `Organization` sitewide; `Service` on `/services/` and each service detail page; `Person` and `ProfilePage` on Meet Advegen and member pages; `BreadcrumbList` on service and team detail pages.
- `sitemap.xml` lists the public pages; `robots.txt` disallows `/waitlist/`, `/thanks/` and the easter egg.
- `[APPROVED 15 Dec 2026: Stage 01 page list and sitemap from owner diagram; keyword map approved as draft]`

## 5. SECTION-BY-SECTION COMPONENT & INTERACTION INVENTORY

### `/` Landing page (sections per owner diagram)
1. Header/nav (shared), no-JS fallback.
2. Hero: H1 brand statement, lede, one primary CTA, one quiet secondary link. Deep Plum surface.
3. Social proof: only approved real proof; omit when none cleared.
4. Problem statement: the Pillar Doctrine short form.
5. Solution aka Services: Branding, SEO, Content; on-demand line.
6. Selected works: only approved real work; empty state links to `/work/`.
7. Process: Discovery, Strategy, Execution, Refinement.
8. Testimonials: only approved real quotes; omit when none cleared.
9. FAQ's: answers from approved facts only.
10. Final CTA: one action.
11. Footer (shared) with legal links.

### `/meet-advegen/` (About)
1. Hero. 2. Story. 3. Team: Muhammad Ali (Founder), Tooba Sheikh (Team Manager, leads SEO), Abdul Hadi (Content Strategist, contract) with links to team detail; Arsal Haider Jaffri and Saad (Co-Founders, honorable mentions). 4. Our values. 5. Why choose us. 6. Footer.

### `/meet-advegen/<member>/` (Team detail)
1. Hero. 2. About. 3. What I Bring to the Table. 4. Selected Work only with cleared rights. 5. Connect with me. 6. Footer.

### `/work/`
1. Hero. 2. Featured Projects only with publication permission. 3. Extra shots only with cleared rights. 4. Footer. Empty state: no invented logos, metrics or case studies.

### `/services/`
1. Hero. 2. Services overview: Branding, SEO, Content, each linking to its detail page. 3. On-demand line: UI/UX, graphics, video editing; Content Creation is on-demand and not covered. 4. Footer.

### `/services/<service>/` (Service detail: branding, seo, content)
1. Hero. 2. Problem. 3. Approach. 4. What customer receives. 5. Process. 6. Outcome only where verified. 7. Related work only with permission. 8. FAQ's. 9. Footer.

### `/contact/`
1. Hero. 2. Contact form: name, email, business, website, pain points, deliverables, budget; consent, privacy link; success and error states. 3. Social links: WhatsApp, LinkedIn. 4. FAQ's. 5. Footer. `[NEED: form provider and endpoint]`

### `/brandvegen/`
1. Intro: education programme by Abdul Hadi with the Advegen team.
2. Three stages: study and apply branding hands-on (mentor-led); launch own studio or personal brand; become a brand marketer and join Advegen.
3. Enrolment, date and price: do not publish; `[NEED]`.
4. Closing CTA to `/contact/`.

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
