# Advegen Website Breakdown and Design Audit

Date: 18 December 2026

Repository: `/data/outputs/advegen-rebuild`

Scope: Full public website audit covering copy, colour, fonts, elements and animation, with a focused review of the dark appearance and the single white-and-yellow visual direction.

Authority: `ADVEGEN_REBUILD_LOCK_v4.6.md`, `.qoder/rules/advegen-ui.md`, `advegen-core.md`, `advegen-copy.md`, `src/content/design.json`

Status: Audit and recommendations. Brandvegen copy was not changed. The team roster on the site has been updated to the five names supplied by the owner. No redesign, push, deployment or DNS change was performed in this pass.

---

## 1. Executive summary

The site has a strong editorial foundation. The Fatima layout primitives, Boldonse display typography, Saffron and Plum brand palette, hairline cards and scroll reveals give Advegen a recognisable identity. The remaining weaknesses are concentrated in four areas:

1. **The three-theme system is not three visual directions yet.** `light-yellow` and `light-purple` both use a white page background and differ mainly by swapping Saffron and Royal as the accent. `purple-dark` is implemented largely as a large list of dark-theme selector overrides rather than a first-class token system.
2. **Dark mode has visible defects, not just subjective roughness.** The brightest examples are a white testimonial card with `#F4EFF8` text at 1.13:1 contrast, a light `tone-soft` brand-filter card sitting inside a dark row, low-contrast borders between Plum and Royal at 1.24:1, and a dark footer that visually merges into the page background.
3. **Typography is visually punchy but fragile.** Boldonse at large uppercase sizes, combined with `overflow-wrap: anywhere`, breaks words in headings. The Brandvegen H1 splits `PROGRAMME` across lines on desktop and mobile. Micro-labels use 10px to 11px uppercase text, and Ochre small text on light surfaces measures 4.44:1 to 4.47:1, just below the 4.5:1 WCAG AA threshold.
4. **The site is visually consistent but heavy under the surface.** `src/styles/global.css` is 8,749 lines long with 288 `html[data-theme="purple-dark"]` selectors, many legacy selectors kept for hidden shell components, and several hard-coded colours that bypass the semantic theme variables.

The current white-and-yellow direction works for a bright, editorial first impression. It is not enough on its own for a complete system. The site needs a real second light direction, a proper dark surface hierarchy and a token migration that removes hard-coded exceptions.

### 1.1 Highest-priority findings

| Priority | Finding | Evidence | Impact |
| --- | --- | --- | --- |
| P0 | Dark testimonial text is invisible on a white card | `.landing-testimonial-card` is hard-coded `background-color: var(--white)` in `src/styles/global.css:7159`; dark override `html[data-theme="purple-dark"] .main p` forces `color: var(--soft)`; measured contrast 1.13:1 | Broken-looking section in dark mode, clear accessibility failure |
| P0 | `tone-soft` brand-filter card stays pale in dark mode | `.landing-strip-card.tone-soft` uses `background-color: var(--soft)` and `color: var(--charcoal)` at `src/styles/global.css:6688`; no dark override | A bright pastel card punches through the dark page |
| P0 | Brandvegen H1 breaks mid-word | `.fatima-title` reaches 64px with uppercase Boldonse; `h1, h2, h3, h4` use `overflow-wrap: anywhere`; observed `THE BRANDVEGEN EDUCATION PRO` / `GRAMME.` on desktop and `PROGRA` / `MME.` at 390px | Damages the most visible heading on the Brandvegen page |
| P0 | Ochre micro-text is below 4.5:1 on light surfaces | Measured 4.47:1 on `#FFF9EC` and 4.44:1 on `#FAF8FC` | Repeated small-text contrast failure in eyebrows, hints and legal notes |
| P1 | Two light themes share the same white canvas | `design.json` themes `light-yellow` and `light-purple` both have `bg: #ffffff`; only accent roles swap | User cannot perceive two distinct light identities, only a colour swap |
| P1 | Dark borders and separators are almost invisible | Royal `#3D1A54` on Plum `#240E33` is 1.24:1; Violet `#5A2B7A` on Plum is 1.74:1; `line` in dark is `#5A2B7A` | Cards, dividers and footer rules lose structure in dark mode |
| P1 | Dark footer shares the page background | `.band-dark` always uses `var(--plum)` and dark body is also `#240E33` | Footer loses its role as a closing band |
| P1 | Dark surface hierarchy is flat | Dark theme compresses page, cards and footer into `#240E33` and `#3D1A54`; many legacy surfaces remap to `--charcoal` or `--royal` | Page looks either flat or muddy depending on the component |
| P1 | Duplicate and broad reveal selectors | Both global and landing-specific selectors target the same cards; `.landing-page .landing-section` wraps already targeted children | Extra observer work and double-animation risk |
| P2 | Theme toggle is an unlabelled dot visually | `.theme-icon` is a 14px circle; no text or aria-visible label, only `aria-label` changes on click | Hard to discover and unclear what the next theme is |
| P2 | Heavy CSS override architecture | 8,749 CSS lines; 288 dark selectors; hard-coded `#ffffff`, `#3d1a54`, `#1a1622`, `#f5b82e` outside token layer | Every future theme change needs many overrides and creates regressions |

---

## 2. Site map and page inventory

### 2.1 Public routes

| Route | Type | Primary role | Main source |
| --- | --- | --- | --- |
| `/` | Static | Landing page: hero, brand filters, manifesto, services, selected works, process, testimonials empty state, FAQ, footer | `src/pages/index.astro`, `src/content/home.ts`, `src/content/services.ts` |
| `/why-work-with-us/` | Static | Reasons to choose Advegen, publication rule | `src/content/pages.ts` |
| `/services/` | Static | Branding, SEO and Content services plus on-demand work | `src/content/services.ts`, `src/pages/services/index.astro` |
| `/brands-built-on-strategy/` | Static | Project status list with client-side status filter | `src/content/pages.ts` |
| `/team/` | Static | Team overview and five profiles | `src/content/site.ts`, `src/content/pages.ts` |
| `/team/fatima/` | Static | Team profile | `src/content/teamProfiles.ts` |
| `/team/kanza/` | Static | Team profile | `src/content/teamProfiles.ts` |
| `/team/awais-fahad/` | Static | Team profile | `src/content/teamProfiles.ts` |
| `/team/uzair-ahmad/` | Static | Team profile | `src/content/teamProfiles.ts` |
| `/team/syed-imad-alam/` | Static | Team profile | `src/content/teamProfiles.ts` |
| `/brandvegen/` | Static | Brandvegen education programme page | `src/content/brandvegen.ts`, `src/pages/brandvegen/index.astro` |
| `/process/` | Static | Four-stage process | `src/content/pages.ts`, `src/content/process.ts` |
| `/who-we-work-with/` | Static | Client fit and best-fit criteria | `src/content/pages.ts` |
| `/partners/` | Static | Partner names and relationship copy | `src/content/pages.ts`, `src/content/site.ts` |
| `/brand-analyzer/` | Static | Local-only brand gap check with links, logo and brand kit inputs | `src/pages/brand-analyzer/index.astro`, `src/scripts/brand-analyzer.ts` |
| `/resources/` | Static | Resource index and links | `src/content/pages.ts` |
| `/contact/` | Server-rendered | Contact form, direct channels and status panel | `src/content/contact.ts`, `src/pages/contact/index.astro` |
| `/waitlist/` | Server-rendered | Free landing page waitlist form | `src/content/system.ts`, `src/pages/waitlist/index.astro` |
| `/terms/` | Static, `noindex` | Draft-safe terms summary | `src/content/legal.ts` |
| `/privacy/` | Static, `noindex` | Draft-safe privacy summary | `src/content/legal.ts` |
| `/thanks/` | Static | Post-submit confirmation page | `src/content/system.ts` |
| `/404` | Static | Not-found utility page | `src/content/system.ts` |
| `/500` | Static | Server error utility page | `src/content/system.ts` |
| `/easter-egg/` | Static | Side-door utility page | `src/content/system.ts` |

Utility endpoints: `/sitemap.xml`, `/robots.txt`, `/.well-known/security.txt`, `/api/design`, `/api/nav`, `/api/os`, `/api/contact`, `/api/waitlist`. `/admin` paths return HTTP 410. `/work/` redirects 301 to `/brands-built-on-strategy/`.

### 2.2 Shared layout pattern

Most content pages use:

- `BaseLayout.astro` for metadata, fonts, tokens, theme init and global scripts.
- `FatimaPage.astro` with `FatimaHeader` and `FatimaFooter`.
- `FatimaHero.astro` for label, H1 with optional `landing-hl` highlight, lede, tags and hero strip.
- `landing-section` sections with `FatimaCta`, `FatimaFaq`, `FatimaCard`, `fatima-rows` and `fatima-split` blocks.
- `MemberProfile.astro` for individual team profiles.
- `LegalDocument.astro` for terms and privacy.
- `StatusPanel.astro` for contact and waitlist side panels.
- `ProcessRoadmap.astro` for process rows.

The legacy shell (`SideNav`, `SiteFooter`, `CommandPalette`) still exists in `BaseLayout` and remains hidden on Fatima pages through CSS. This keeps backward compatibility but adds dead DOM and override complexity.

---

## 3. Copy breakdown

### 3.1 Voice and content principles

The visible copy follows a consistent editorial voice:

- Strategy first: discovery, pain points, deliverables, scope and quote before work.
- Evidence-bound: no invented proof, numbers, results or client names.
- Plain and direct: short sentences, no corporate filler.
- Honest about limits: no pricing packages, no guarantees, no fake urgency.
- British English: `organisation`, `enquiry`, `colour`, `programme` where used.
- Publication rule: client work and testimonials appear only after publication permission is confirmed.
- Calls to action are consistently `Start a conversation`, `Get in Touch`, `Check your brand`, `View brands` and `Read the stages`.

### 3.2 Brandvegen copy lock

Owner instruction for this pass:

- Do not change the copy for Brandvegen.
- Brandvegen is Brandvegen: "advegen's way of studying, creating and managing brands".
- "If branding has a strategy so does the study of brands."

Current `src/content/brandvegen.ts` and `src/pages/brandvegen/index.astro` copy was therefore left unchanged. The existing page frames Brandvegen as an education programme built by Abdul Hadi with the Advegen team, with three stages and cohort status in preparation. The owner definition above should be treated as the canonical positioning language for any future approved copy update, but no copy edit was made here.

### 3.3 Team roster

The site team roster is now:

| Name | Slug | Current role label | Profile route |
| --- | --- | --- | --- |
| Fatima | `fatima` | Team member | `/team/fatima/` |
| Kanza | `kanza` | Team member | `/team/kanza/` |
| Awais Fahad | `awais-fahad` | Team member | `/team/awais-fahad/` |
| Uzair Ahmad | `uzair-ahmad` | Team member | `/team/uzair-ahmad/` |
| Syed Imad Alam | `syed-imad-alam` | Team member | `/team/syed-imad-alam/` |

Roles, responsibilities, biographies, portraits and individual links were not supplied. The profiles therefore use neutral, factual team membership copy and the shared agency facts already on the site. These should be replaced with approved role and biography copy when supplied; no credentials or specialisms have been invented.

Old team profile routes were removed: `/team/muhammad-ali/`, `/team/tooba-sheikh/` and `/team/abdul-hadi/`. The sitemap and QA smoke route list were updated to the five new profiles. `src/lib/schema.ts` no longer publishes a founder URL pointing at a removed route.

### 3.4 Page-by-page copy map

| Route | H1 / main heading | Supporting copy theme | CTA / notes |
| --- | --- | --- | --- |
| `/` | `Where strategy meets creativity to build brands that grow` | Discovery first, scope to budget, Branding/SEO/Content, five brand filters, manifesto, selected works, process, testimonials empty state, FAQ | Get in Touch, Learn more, View brands |
| `/why-work-with-us/` | `Reasons that hold up.` | Discovery first, scope fits budget, strategy leads work, small direct team; publication rule list | Start a conversation, See the process |
| `/services/` | `What we do.` | Core Branding, SEO and Content; on-demand content creation and creative work; quote from Thoreau | Start a conversation |
| `/brands-built-on-strategy/` | `Brands built on strategy.` | Emplowise in progress, Brandvegen cohort in preparation, next project open; filter copy | View Brandvegen; no client names without permission |
| `/team/` | `Small team, named roles.` | Five core team members; profile cards; honourable mentions note | View profile, Start a conversation |
| `/team/*` | `Meet [name].` | Neutral team membership, core services, discovery-led scope, Pakistan remote | Contact Advegen |
| `/brandvegen/` | `The Brandvegen education programme.` | Education programme built by Abdul Hadi with Advegen; three stages; cohort in preparation; FAQ | Start a conversation, Read the stages |
| `/process/` | `How the work moves.` | Four stages: Discovery, Strategy, Execution, Refinement | Start a conversation |
| `/who-we-work-with/` | `Who we want to work with.` | Businesses building a brand, teams ready for discovery, brands needing a core service, education partners | Start a conversation |
| `/partners/` | Partner names | Arch Design, Ark Media, Abdul Hadi Lakhpatwala, Alfaaz Art | Current names listed without invented claims |
| `/brand-analyzer/` | `Brand gap check.` | Local-only check for links, logo and brand kit; 0 of 12 checks covered; nothing uploaded or stored | Check the gaps |
| `/resources/` | Resources index | Links and source material | Varies by resource |
| `/contact/` | `Tell us about the business.` | Phone, WhatsApp, LinkedIn, contact status, social panel, form intro | Send message |
| `/waitlist/` | `Free landing page.` | Waitlist only, free to join, no numbers or fixed frequency published | Join the waitlist |
| `/terms/` | `Terms of service` | Draft-safe summary with legal review notice; sections: who we are, what Advegen does, discovery calls, waitlist, contact | Noindex |
| `/privacy/` | `Privacy policy` | Draft-safe summary with legal review notice | Noindex |
| `/thanks/` | `Your message has been sent.` | Confirmation and next-step links | Home, contact |
| `/404` | `Page not found.` | Utility link list | Home, Services, Brands, Contact |
| `/500` | `Something went wrong.` | Utility recovery copy | Home |
| `/easter-egg/` | `The side door.` | Quiet corner utility copy | Home, Brands |

### 3.5 Copy findings

1. **Repetition of the agency descriptor.** The sentence "a creative marketing agency doing branding in Pakistan and working remotely" appears across metadata, team profiles, page ledes and footer content. It is accurate and consistent for SEO, but repeated verbatim in visible body copy reduces editorial freshness.
2. **Repeated CTA endings.** Many pages close with the same discovery call and quote sentence. The consistency is good for clarity but creates a flat rhythm across long reading sessions. Consider a small set of approved variants per page type while keeping the same meaning.
3. **Team profile copy is intentionally minimal.** Because roles and biographies were not supplied, profiles use `Team member` and shared agency facts. This is not final personal copy and should be replaced with owner-approved role, focus and biography text.
4. **Brandvegen copy is frozen.** Do not rewrite `src/content/brandvegen.ts` or the Brandvegen page lede until the owner explicitly approves a copy change. The owner's definition should guide any future rewrite.
5. **Draft legal copy is visibly marked.** Terms and privacy are intentionally draft-safe, carry `noindex` and are excluded from the sitemap. They are not launch-ready until legal review.
6. **Uppercase display headings need copy-length care.** Boldonse uppercase makes long words and long H1 lines expensive horizontally. The Brandvegen H1 is the clearest example; other pages with long uppercase headings should be checked at 320px and 390px after any copy edit.
7. **Micro-labels are terse.** Eyebrows such as `At a glance`, `Before you write`, `Next step`, `Programme` are clear, but at 10px to 11px uppercase they carry a lot of accessibility risk when colour contrast is only 4.44:1.
8. **Strong content rules are a brand asset.** The publication rule, no invented proof, no pricing sliders and no ranking or conversion guarantees are distinctive and should remain visible in copy and UI.

---

## 4. Colour breakdown

### 4.1 Colour tokens today

Source of truth: `src/content/design.json`. Root variables are generated into `BaseLayout.astro` by `designRootCss()`.

| Token | Hex | Role |
| --- | --- | --- |
| `royal` | `#3D1A54` | Primary deep purple, dark text on light, accent bar, card visuals |
| `plum` | `#240E33` | Dark band, footer, splash, dark page base |
| `saffron` | `#F5B82E` | Primary accent, badges, highlight bars, CTA arrows |
| `saffron-hover` | `#DDA629` | Hover state |
| `saffron-pressed` | `#C49325` | Pressed state |
| `ochre` | `#9A6B00` | Small emphasis text on light surfaces |
| `charcoal` | `#1A1622` | Ink, dark buttons, Saffron ink |
| `soft` | `#F4EFF8` | Lightest purple-tinted surface and soft text on dark |
| `paper` | `#FAF8FC` | Paper surface |
| `violet` | `#5A2B7A` | Secondary purple surface and accents |
| `teal` | `#1E6B6B` | Secondary brand accent |
| `brick` | `#B83A3A` | Error or alert accent |
| `white` | `#FFFFFF` | Cards, reversed text, page base |
| `line` | `#E4E2E7` | Hairline borders |
| `saffron-hover` | `#DDA629` | Saffron hover |
| `saffron-pressed` | `#C49325` | Saffron pressed |

### 4.2 Theme definitions today

| Theme | Background | Surface | Ink | Muted | Accent | Accent ink | Accent 2 | Line |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `light-yellow` | `#FFFFFF` | `#FFF9EC` | `#1A1622` | `#3D1A54` | `#F5B82E` | `#1A1622` | `#3D1A54` | `#E4E2E7` |
| `light-purple` | `#FFFFFF` | `#FAF8FC` | `#1A1622` | `#5A2B7A` | `#3D1A54` | `#FFFFFF` | `#F5B82E` | `#E4E2E7` |
| `purple-dark` | `#240E33` | `#3D1A54` | `#FFFFFF` | `#E4E2E7` | `#F5B82E` | `#1A1622` | `#1E6B6B` | `#5A2B7A` |

### 4.3 Measured contrast ratios

Calculated with WCAG relative luminance:

| Pair | Ratio | Assessment |
| --- | --- | --- |
| Charcoal on white | 17.77:1 | Strong |
| Charcoal on Saffron | 9.97:1 | Strong |
| White on Royal | 14.25:1 | Strong |
| White on Plum | 17.71:1 | Strong |
| Soft on Plum | 15.64:1 | Strong |
| Saffron on Plum | 9.93:1 | Strong |
| Saffron on Royal | 7.99:1 | Strong |
| Ochre on white | 4.69:1 | Passes for normal text but close to limit |
| Ochre on `#FFF9EC` | 4.47:1 | Fails 4.5:1 AA |
| Ochre on `#FAF8FC` | 4.44:1 | Fails 4.5:1 AA |
| Saffron on white | 1.78:1 | Fails; never use as small text on white |
| Saffron on `#FFF9EC` | 1.70:1 | Fails |
| Royal on Plum | 1.24:1 | Fails as a visible border or rule |
| Violet on Plum | 1.74:1 | Fails as a visible border or rule |
| Teal on Plum | 2.84:1 | Weak for text or icon detail |
| Line on white | 1.29:1 | Decorative only, not a control boundary |
| Line on Plum (`#5A2B7A`) | 1.74:1 | Weak for structure in dark |
| Soft on white | 1.13:1 | Broken combination in dark testimonial |

### 4.4 The white-and-yellow problem

The request identifies a real issue: the site only has one clear visual variation, white with yellow.

- `light-yellow` and `light-purple` both set `bg: #FFFFFF`.
- Their difference is mostly accent role swapping: Saffron and Royal trade places.
- Most landing sections, cards and form surfaces are white or near-white in both light themes.
- Yellow appears as Saffron highlight bars, badges, arrows and cards, but rarely as a full section background or a distinct material system.
- The dark theme is a third mode, but it reads as an inverse of the same white/yellow layout rather than a designed dark brand world.
- There is no tinted neutral theme, no cream paper theme, no mid-tone theme and no high-contrast editorial theme.

This makes the three-theme toggle feel like a light/dark switch with a subtle accent variation rather than three deliberate art directions.

### 4.5 Dark mode defects in detail

| Defect | Location | What happens | Fix direction |
| --- | --- | --- | --- |
| White testimonial card in dark | `.landing-testimonial-card` at `src/styles/global.css:7159`; dark blanket `.main p` rule around `src/styles/global.css:5540` | White card background + `#F4EFF8` text = 1.13:1; empty-state text is unreadable and the card glows as a white slab | Give the card a semantic `--surface` token and remove blanket paragraph colour overrides in dark |
| Bright `tone-soft` filter card | `.landing-strip-card.tone-soft` at `src/styles/global.css:6688` | Light `#F4EFF8` card with charcoal text remains in a row of dark Royal, Saffron, Violet and Charcoal cards | Map `tone-soft` to a dark surface role or redesign the five tones as a controlled palette for each theme |
| Dark surface hierarchy collapses | `design.json` dark tokens and 288 `purple-dark` overrides | Page `#240E33`, cards `#3D1A54`, cards/inputs sometimes `#1A1622`; footer also `#240E33` | Introduce explicit elevation tokens: page, surface 1, surface 2, inset/control, overlay |
| Dark borders disappear | `--line` in dark is `#5A2B7A`; many borders use `--royal` on `--plum` | Royal on Plum is 1.24:1; card borders and footer top rule are almost invisible | Add `--border-subtle`, `--border-strong`, `--border-accent` roles with verified contrast |
| Footer blends into page | `.band-dark` at `src/styles/global.css:6153` uses `var(--plum)`; dark page background is also `#240E33` | Footer has no distinct material or divider in dark mode | Give dark footer a distinct surface, top rule, or inset treatment |
| Saffron highlight blocks are the only dark rhythm | `.landing-hl` uses fixed Saffron with charcoal ink | Works for contrast, but every dark heading uses the same high-energy block | Add a secondary highlight treatment using `--accent-2` or underline-only variant |
| Theme toggle lacks feedback | `.theme-icon` at `src/styles/global.css:4953` and `6494` | 14px circular dot with no visible label; switching theme has no transition | Add a visible three-state control or labelled appearance menu, with clear focus and pressed state |
| Footer wordmark can disappear | `.landing-wordmark` uses `opacity: 0.36` and white; dark background is Plum | Still visible but low-contrast and competes with footer background | Tune opacity per theme or use a token for wordmark opacity |

### 4.6 Recommended colour architecture

Build the system around semantic roles rather than per-theme selector overrides:

- `--bg`: page base
- `--surface-1`: raised cards and panels
- `--surface-2`: nested card, inset panel or secondary band
- `--surface-3`: interactive or highlighted surface
- `--ink`: primary text
- `--ink-muted`: secondary text
- `--ink-subtle`: metadata and captions
- `--border-subtle`: hairline separators
- `--border-strong`: interactive control boundaries
- `--accent`: primary accent fill
- `--accent-ink`: text/icon on accent fill
- `--accent-2`: secondary accent
- `--focus`: focus ring colour

Suggested theme directions, using the existing brand palette first and adding new values only with owner approval:

| Direction | Background | Surface 1 | Surface 2 | Ink | Accent | Character |
| --- | --- | --- | --- | --- | --- | --- |
| Light Cream / Yellow | `#FFFFFF` or warm cream `#FFF9EC` | `#FFF9EC` | `#F4EFF8` | `#1A1622` | `#F5B82E` with charcoal ink | Bright, editorial, Saffron-led |
| Light Lilac / Royal | `#FAF8FC` or `#F4EFF8` | `#FFFFFF` | `#F4EFF8` | `#1A1622` | `#3D1A54` with white ink, Saffron as secondary accent | Softer, design-studio feel, not another white theme |
| Dark Plum | `#1A0B26` or `#240E33` | `#2E1642` | `#3D1A54` | `#FFFFFF` | `#F5B82E` with charcoal ink | Premium, low-light reading mode |
| Dark Ink (optional future) | `#1A1622` | `#240E33` | `#3D1A54` | `#F4EFF8` | `#F5B82E` | High-contrast editorial alternative to Purple Dark |

Rules for the system:

- Keep Saffron as a fill, bar, badge or large graphic, with Charcoal ink on top. Do not set Saffron as small text on light surfaces.
- Use Ochre `#9A6B00` only for small text on light surfaces and raise its contrast by darkening the light surface under it or moving eyebrows to `--ink` / `--accent` roles where possible.
- Never use a hard-coded `#FFFFFF`, `#F4EFF8`, `#3D1A54` or `#1A1622` in a component that appears in more than one theme.
- Replace the blanket `html[data-theme="purple-dark"] .main p` rule with role-specific text classes.
- Keep `--line` for decorative hairlines, but introduce a stronger interactive border token for inputs, buttons and cards that need edge definition.
- In dark mode, use three surface levels rather than two. The page background should be the darkest, cards lighter, inputs and inset panels distinct, and the footer should either echo the darkest band with a clear top rule or use a slightly elevated surface.

---

## 5. Fonts and typography

### 5.1 Current setup

Source: `src/content/design.json`, `src/styles/global.css`, `src/layouts/BaseLayout.astro`.

| Family | Role | Weights | Files | Preload |
| --- | --- | --- | --- | --- |
| Boldonse | Display, headings, numbers, wordmark, uppercase statements | 400 | `boldonse-latin.woff2`, `boldonse-latin-ext.woff2` | Latin preloaded |
| Plus Jakarta Sans | Body, UI, labels, forms | 200 to 800 variable | `plus-jakarta-sans-latin.woff2`, `plus-jakarta-sans-latin-ext.woff2` | Latin preloaded |

Both fonts are self-hosted WOFF2 with `font-display: swap` and are covered by the design guard. Retired fonts are absent from the active site.

### 5.2 Typographic system in use

- Body base: 15px, line-height 1.55, Plus Jakarta Sans.
- Display headings: Boldonse 400, uppercase, tight tracking between `-0.01em` and `-0.02em`.
- Hero and title scales:
  - `.landing-hero-title`: `clamp(30px, 2.95vw, 42px)`, line-height 1.3.
  - `.fatima-title`: `clamp(34px, 4.4vw, 64px)`, line-height 1.22.
  - Mobile `.landing-hero-title`: `clamp(30px, 8.6vw, 46px)`.
  - Mobile `.fatima-title`: `clamp(30px, 8.4vw, 46px)`.
  - Section heads: `clamp(30px, 4.4vw, 56px)` on landing, smaller Fatima card headings `clamp(19px, 1.9vw, 26px)`.
- Eyebrows: 10px to 11px, 700 weight, letter-spacing 0.12em, uppercase, Ochre on light, soft on dark.
- Buttons and nav: 12px to 14px, semibold to medium.
- There are 301 `font-size:` declarations and 55 `letter-spacing` declarations in `global.css`, showing that many components still carry local scale decisions rather than a small type-token set.

### 5.3 Typography findings

1. **Word splitting in display headings.** Base `h1, h2, h3, h4` uses `overflow-wrap: anywhere`. Combined with Boldonse uppercase at 64px, `PROGRAMME.` breaks into `PRO` + `GRAMME.` on desktop and `PROGRA` + `MME.` on mobile on `/brandvegen/`. This is a visual bug, not only a line-wrap preference.
2. **Boldonse is very wide.** Uppercase Boldonse at 64px needs more horizontal room than a typical grotesque. Page headings with long single words need either a smaller max size, manual line break opportunities, or a `font-size` clamp based on content length.
3. **Inconsistent heading line heights.** `.landing-hero-title` uses 1.3, `.fatima-title` uses 1.22, section headings use 1.3, card headings 1.18, footer heading 1.2. Small differences are visible when mixed in one section.
4. **Small uppercase labels are below comfortable minimum.** 10px and 11px labels used for eyebrows, tags and metadata are hard to read at 1440px and especially on mobile. The Ochre-on-surface contrast failure compounds this.
5. **Eyebrow contrast fails on light surfaces.** Measured 4.47:1 on `#FFF9EC` and 4.44:1 on `#FAF8FC`. Fix with a darker Ochre token, darker surfaces, or using `--ink-muted` for this label role.
6. **Display/body pairing is strong.** Boldonse headings with Plus Jakarta Sans body is distinctive and appropriate. The problem is scale control, not the typeface choice.
7. **Body copy is generally readable.** 15px to 17px body with 1.55 to 1.65 line-height works. Some cards use 14px to 15px copy with tight spacing; check 390px width for line length.
8. **Nav and footer type is dense.** Footer links are 12px uppercase with 0.06em tracking; at five-column density they become small. Consider 13px sentence case or increase line height.

### 5.4 Typography recommendations

- Set `overflow-wrap: normal` for display headings and reserve `anywhere` for inline links or user-generated content. Add explicit controllable line breaks in page copy where needed.
- Create a small type scale with named tokens: display XL, display L, display M, heading, card heading, body L, body, label, micro-label.
- Raise the minimum label size from 10px to 12px for eyebrows and metadata.
- Normalise heading line-height: display 1.18 to 1.22, section 1.25, card 1.2, body 1.6.
- Add a heading length guideline: Bentonse uppercase headings should stay under roughly 34 characters per line at desktop and 22 characters per line at 390px.
- Replace the Ochre eyebrow on light surfaces with a token that meets 4.5:1, or use `--ink-muted`.
- Consider a slightly smaller `fatima-title` max at 56px and a mobile clamp with a hard cap of 42px for long titles.
- Keep Boldonse for display, section headings, numbers and the footer wordmark; keep navigation, buttons, form labels and body text on Plus Jakarta Sans.

---

## 6. Elements and components breakdown

### 6.1 Global structure

- `BaseLayout`: HTML head, metadata, canonical, JSON-LD, inline design tokens, theme init, landing splash script, font preloads, optional boot overlay, skip link, `.shell`, `<main>`, `SiteFooter`, `SideNav`, `CommandPalette`, global scripts.
- `FatimaPage`: `.landing-page.fatima-page` wrapper, `FatimaHeader`, `<slot />`, `FatimaFooter`.
- `FatimaHeader`: brand logo, desktop navigation from `sideNav`, theme toggle, `Get in Touch` CTA, mobile `<details>` menu with drawer.
- `FatimaFooter`: `.band-dark` footer with heading, CTA, social links, phone, footer nav, large `Advegen` wordmark and legal fine print.
- `FatimaHero`: label with accent bar, H1 with optional highlight, lede, tags/actions/strip.
- `FatimaCta`: section with eyebrow, heading, body, primary and optional secondary actions.
- `FatimaFaq`: outline-style FAQ accordion using native `<details>`.
- `MemberProfile`: hero with initials visual, facts strip, about card, focus cards, connect links.
- `LegalDocument`: hero, reading progress, TOC and legal sections with contact card.
- `StatusPanel`: side panel for form status and next-step items.
- `ProcessRoadmap`: numbered process rows with tags.

### 6.2 Header and navigation

Strengths:
- Sticky header with clear brand mark, active page state underline and strong CTA pill.
- 44px theme toggle target; 48px CTA target; accessible labels exist.
- Mobile uses `<details>` for a no-JS-friendly drawer; desktop nav hidden below 900px.
- Focus-visible rules exist for links and buttons.

Issues:
- Theme toggle is visually only a small dot. Users cannot see the three-theme order or current state.
- `landing-header-cta:hover` changes Royal to Plum. In purple-dark, Royal and Plum both sit in the same dark family; contrast change is barely visible.
- `landing-theme:hover` uses `border-color: var(--royal)`. In purple-dark Royal is close to Plum, so hover state disappears.
- Header background uses `var(--bg)`. In dark mode it is the same as page background; the bottom border uses `var(--line)` which is 1.74:1 against Plum. The header separation is weak.
- Navigation uses 12px to 14px semibold; with longer labels such as `Brand Analyzer`, the row is wide and relies on horizontal scrolling below 1024px.
- Active state is only underline colour, 2px Saffron, with 5px offset; good on light, visible on dark, but not reinforced by weight or background.

### 6.3 Hero and section heads

Strengths:
- Clear label + H1 + lede hierarchy.
- Saffron highlight bar is a strong signature.
- Hero strips present facts in framed cards and are easy to scan.
- `FatimaHero` is reusable and keeps H1 count at one.

Issues:
- `.landing-hl` uses a repeating background image with fixed Saffron and `color: var(--charcoal)`. It is visible in all themes but visually heavy when every highlight uses the same full block.
- Long uppercase titles break mid-word as noted above.
- `.landing-hero-title` and `.fatima-title` are two overlapping systems with different sizes and line heights; pages can drift visually depending on which component rendered the H1.
- Hero strip frames have thin borders and small 10px metadata; in dark mode the border difference is weak.
- Mobile hero strip stacks vertically and repeats `Stage 01`, `Stage 02`; redundant meta text adds visual noise.

### 6.4 Cards, rows and surfaces

Strengths:
- Hairline card system is calm and avoids shadows, gradients and glass effects, consistent with the brand guard.
- `.fatima-card`, `.fatima-row`, `.offer-card`, `.offer-strip`, `.landing-timeline-card` share a restrained border-radius and padding rhythm.
- Hover translateY(-2px) and border colour change give tactile feedback without heavy motion.

Issues:
- `.fatima-card` uses `background-color: var(--surface)` and `--line` border. In dark mode surface is Royal and page is Plum; cards are visible but nested cards and panels sometimes remap to `--charcoal`, creating a third dark value without an obvious hierarchy.
- `.offer-card` and `.offer-strip` use `var(--bg)` as background, so on white pages they are white on white with only the hairline border. This makes the card grid depend heavily on 1.29:1 borders.
- Cards mix display headings with body copy at 15px and labels at 10px. Long card copy in `.offer-card` uses `min-height` 280px to 360px, which can leave uneven empty space on desktop.
- `.fatima-row` hover translateY(-2px) on list-like rows can feel like a card rather than a link row.
- `.status-panel` and form cards use surface and border variables but do not have a dedicated dark inset style beyond input overrides.

### 6.5 Buttons, links and controls

- `.fatima-action` is a rounded pill, Saffron fill with Charcoal text, 44px minimum height. Good contrast 9.97:1.
- `.fatima-action-ghost` uses border and transparent background. On dark it depends on border visibility, which is weak when the border uses `--royal`.
- `.landing-card-link` uses text underline on hover with Saffron decoration; good, but 13px link text with 44px minimum height is tight.
- Form controls and analyzer inputs use `.input` / `.textarea` with borders, 44px targets and inline `.field-error` support.
- Icon-only buttons use `aria-label` and 44px targets. Inline SVG icons use 1.75px strokes.
- `details` summary markers are removed and replaced with custom hamburger and FAQ plus/minus visuals, with open states. Ensure focus-visible is visible on summary elements in all themes.

### 6.6 Forms and Brand Analyzer

- Contact and waitlist use visible labels, hints, consent checkbox, required indicators and inline error messaging. `aria-invalid` and `aria-describedby` are wired in `enhance-form.ts`.
- Server routes remain `prerender = false` with `Cache-Control: no-store`; form token, honeypot and same-origin checks are preserved.
- Brand Analyzer is local-only, does not upload files, uses local checks and displays a 0 of 12 gauge.
- Visual issues: in dark mode, inputs use `#1A1622` on Royal `#3D1A54` surfaces with thin borders. The input edge is visible but the overall form can look like stacked black boxes. A dedicated control surface token and stronger focus ring would improve clarity.
- Error and status panels rely on colour plus text; keep text explicit and verify error colour contrast in both light and dark themes. Brick `#B83A3A` on white is 5.67:1; check its dark-theme mapped value.
- The contact page has a dense left column of three status cards plus a form card; at narrower desktop widths the cards become tall. Check 768px and 900px breakpoints after any card changes.

### 6.7 Footer

- Strong wordmark, clear `Let's make your brand grow.` heading, direct contact channels, social text marks `WA` and `in`, two-column nav and legal links.
- Compacted spacing works; footer height observed around 569px desktop and 731px mobile in earlier QA.
- Issues: in purple-dark, `.band-dark` background is Plum and page is Plum, so footer merges into the previous section. Wordmark opacity 0.36 with white on Plum is decorative but can look washed out. Footer nav uses 12px uppercase at dense spacing. Social links use text initials rather than icon marks.

### 6.8 Iconography and imagery

- Inline SVG arrows at 1.75px stroke, 16px to 24px sizes; no icon font.
- Logo is a raster JPG (`advegen-primary-64.jpg`, `advegen-primary-256.jpg`), not vector. The owner brand item `[NEED: vector logo artwork]` remains open. Raster logo is acceptable for current use but can look softer at 256px splash and footer contexts.
- The site has no photography or client imagery on public pages. Visual interest comes from colour blocks, type, cards, numbers and abstract circles in work visuals. This is coherent but means dark mode and empty states carry more visual weight.

### 6.9 Layout and responsiveness

- Landing inner max width is 1280px plus gutter; shell max is 1680px for legacy shell. Fatima pages live inside `.landing-page` with `.landing-inner`.
- Typography and cards use fluid clamps, grids collapse at 1024px, 900px, 820px, 620px.
- Prior browser QA found zero horizontal overflow on 22 routes at 320, 390, 768, 1440 and 1920px after the Fatima pass. Keep this check after any dark or typography fix.
- Horizontal brand-filter strip intentionally scrolls horizontally; on desktop the fifth card is clipped at the right edge. This is a deliberate scroll pattern but lacks a visible scroll cue or fade-free affordance. Consider arrow controls, a subtle progress indicator or wrapping the five filters into a responsive grid on wide screens.
- `overflow-x: clip` on `.main` prevents page-level horizontal overflow; ensure interactive focus rings are not clipped at edges.

### 6.10 Accessibility and semantic checks

Passing today:
- One H1 per page; skip link present; landmark regions present.
- Buttons have `type`; links have `href`; forms have actions; images have alt attributes.
- Reduced-motion media query stops animations and transitions.
- 44px minimum target sizes for header, footer and mobile nav actions.
- Theme preference persists; server pages are no-store and not cached.

Attention needed:
- Contrast failures: Ochre micro-text on light surfaces; soft text on white testimonial card; Saffron if ever used as small text on white; Royal borders on Plum.
- Dark theme toggle clarity and label.
- Focus-visible ring visibility on dark backgrounds and on summary elements.
- `overflow-wrap: anywhere` can split words; screen readers may still read correctly, but visual readability suffers.
- Native `<details>` FAQ and mobile menu rely on custom marker removal; ensure keyboard and focus states remain explicit.

---

## 7. Animation and motion breakdown

### 7.1 Motion inventory

| Motion | Trigger | Properties | Duration / easing | Reduced motion |
| --- | --- | --- | --- | --- |
| `reveal-in` | IntersectionObserver adds `data-reveal-visible` | `opacity`, `translate3d(0, 18px, 0)` | 360ms, `cubic-bezier(0.22, 0.61, 0.36, 1)`, stagger `--reveal-order` x 60ms | Observer skipped and CSS media query sets durations to 0.01ms |
| Landing splash in | First landing visit of session, 1000ms auto finish, click finish | `opacity`, `scale(0.94)` to `scale(1)` | 620ms, same cubic-bezier | Script skips splash when reduced motion or seen; CSS media query also stops animation |
| `os-boot-pulse` | Legacy boot overlay when `boot` is true | `opacity` | 600ms ease-in-out infinite alternate | CSS media query stops |
| `os-boot-progress` | Legacy boot overlay | `transform` | 650ms ease forwards | CSS media query stops |
| `shape-float` | Legacy decorative shapes | `transform` and opacity | 5s / 6s ease-in-out infinite | CSS media query stops |
| Card hover lift | `.offer-card`, `.fatima-card`, `.fatima-row`, `.fatima-hero-frame`, `.landing-timeline-card` hover | `transform: translateY(-2px)`, border and background colour | `--motion-hover` 180ms ease, `--motion-fast` 160ms ease | CSS media query stops |
| FAQ icon | `details[open]` toggle | `transform: rotate(45deg)` on horizontal bar | `--motion-fast` 160ms ease | CSS media query stops |
| Theme switch | Button click | Sets `data-theme` immediately | No motion token | Immediate |
| Link hover | Text links and nav | `text-decoration`, colour | Instant or fast transition | CSS media query stops |
| Reading progress | Scroll on legal pages | Sets width transform or scale? | Runtime script | Reduced motion safe |

Motion is limited to `transform`, `opacity` and colour, which aligns with the brand guard. No gradients, shadows, glow, blur or glass effects are allowed in active source.

### 7.2 Motion findings

1. **Reveal targets are duplicated.** `src/scripts/motion.ts` includes both global selectors such as `.offer-card`, `.timeline-step` and landing-scoped selectors such as `.landing-page .offer-card`, `.landing-page .landing-timeline-step`. It also observes `.landing-page .landing-section` while observing cards inside that same section. Result: duplicate matching elements in the query set, unnecessary observer work and possible nested reveal timing conflicts.
2. **Nested reveal of sections and children can double delay.** A section animates in while its child cards animate separately. When a card was already inside a hidden parent, the child reveal can fire late or appear to flash on fast scroll.
3. **Splash duration is just over one second.** The image animates in for 620ms and auto-finishes at 1000ms, leaving around 380ms of static display. Click-to-finish and session storage are good, but the extra hold can feel slower than the rest of the site. Consider 700ms to 800ms total or remove the hold entirely.
4. **Theme changes are abrupt.** Colour changes have no transition; the body snaps from white to Plum. That is fast and avoids flash, but the switch feels mechanical. A short colour transition on background, border and text tokens could smooth it, while respecting reduced motion.
5. **Hover feedback is subtle.** A 2px lift and border colour change is appropriate, but on white cards the border change to Royal is more visible than the background change. In dark mode the hover border uses Saffron, which is strong; check hover consistency across both.
6. **Legacy boot animation remains in the codebase.** `os-boot` markup and keyframes still exist for pages with `boot` default true, but current Fatima pages pass `boot={false}`. This is dead weight and a source of CSS complexity. Keep the script only if a future page needs it, or archive it explicitly.
7. **Shape-float is legacy.** Decorative shape floats remain in CSS for legacy hero markup, not part of the Fatima landing flow. Confirm whether any live page still uses them; if not, remove or isolate to archived styles.
8. **Reduced motion handling is strong.** The observer early-return plus CSS media query and splash script guard cover the main motion paths. Preserve this in any refactor.
9. **Motion tokens are minimal.** `design.json` defines reveal, hover, fast, float and boot, with only one easing curve for reveal and default ease for hover. A small motion scale (fast 160ms, base 200ms, reveal 360ms, ease-out standard and ease-in-out for loops) would reduce one-off values.
10. **Focus visibility and motion.** Ensure focus-visible outlines do not animate in a way that hides them; keep focus states instant and high contrast.

### 7.3 Motion recommendations

- De-duplicate the reveal target list to one canonical per element, and avoid observing both a section and its direct children unless the stagger is intentional.
- Cap stagger to 4 items and 60ms; reduce to 30ms on mobile.
- Keep reveal distance between 12px and 18px; avoid horizontal or scale reveals on text.
- Use `opacity` and `transform` only, as today.
- Set landing splash total duration to 750ms or 800ms; keep sessionStorage, click cancel, reduced-motion skip and no-JS skip.
- Add a subtle transition for theme changes on `background-color`, `border-color` and `color` using the existing fast token, disabled under reduced motion.
- Audit hover states for consistent border and colour roles across all themes.
- Remove or archive unused boot and shape-float CSS/scripts if no live route uses them.

---

## 8. Dark mode and theme redesign plan

### 8.1 What makes the current dark mode feel unrefined

1. **It is an override layer, not a theme.** The dark stylesheet is a long list of `html[data-theme="purple-dark"]` exceptions. When a component is missed, it falls back to light colours.
2. **Hard-coded light surfaces remain.** `.landing-testimonial-card` is the clearest, but `tone-soft` and any component with `#FFFFFF`, `#F4EFF8` or `#FAF8FC` will behave the same way.
3. **Too many near-black purples with no elevation logic.** Page `#240E33`, surface `#3D1A54`, inset `#1A1622`, borders `#5A2B7A` and decorative `#3D1A54` are mixed without a rule for which is higher or lower.
4. **Borders and rules disappear.** `--line` in dark is `#5A2B7A`; many borders use `--royal` `#3D1A54` on `--plum` `#240E33`, which is 1.24:1.
5. **Footer merges into the page.** Both use Plum. The footer only has a border-top on the wordmark, which is Royal on Plum and almost invisible.
6. **The brand strip stays mixed-light.** One of five cards is `#F4EFF8` in dark.
7. **Input surfaces feel heavy.** `#1A1622` inputs in `#3D1A54` cards create a high-contrast dark box rhythm that looks more like a separate app than the editorial page.
8. **No theme-specific accent strategy.** Saffron is used everywhere in dark. No secondary dark accent (for example Teal or a lighter lilac) is used thoughtfully; Teal on Plum is only 2.84:1 anyway.

### 8.2 Recommended dark system

Use a deliberate three-level dark hierarchy:

| Role | Suggested relationship | Example from existing palette | Usage |
| --- | --- | --- | --- |
| Page | Darkest base | `#240E33` | Body, page background |
| Surface 1 | One step lighter | `#3D1A54` or an approved `#2E1642` | Cards, FAQ items, form card |
| Surface 2 | Two steps lighter | `#5A2B7A` only for elevated or hovered panels | Nested panels, active states |
| Inset / control | Darker than surface | `#1A1622` | Inputs, code-like fields, analyzer drop zones |
| Border subtle | Visible on page and surface | lightened Violet or approved token | Card edges, dividers |
| Border strong | Clear control boundary | Saffron or lighter neutral | Inputs, focus, primary controls |
| Footer | Distinct from page | Darkest Plum or slightly lighter band with top rule | Closing band |
| Accent | Saffron fill with Charcoal ink | `#F5B82E` / `#1A1622` | Buttons, badges, highlight blocks |

Specific fixes:

- Replace `.landing-testimonial-card` background with `var(--surface)` and text with `var(--ink)`, `var(--ink-muted)`.
- Map `.tone-soft` to a theme-aware surface token. In dark, either remove the special light card or convert all five filter cards into a consistent dark semantic set.
- Remove blanket dark paragraph colour overrides; use role classes so testimonial, legal, FAQ and card text each resolve correctly.
- Add a visible footer top border and use a footer surface distinct from page background.
- Make `.landing-faq-toggle` collapse circle use a visible border token in dark; keep icon contrast readable.
- Define `--focus` and use it consistently on all interactive elements; check on both `#240E33` and `#FFFFFF`.
- Raise dark border contrast; a 1.24:1 border is not enough to define a card.
- Add a real second light theme: tinted paper background `#FAF8FC` or `#F4EFF8` with white cards, Royal primary accent and Saffron as the secondary accent. That gives the user a visible choice between warm yellow-white and cool lilac-paper, not just swapped accent chips.
- Keep Saffron blocks for hero highlights, step badges, CTA arrows and timeline badges. Do not flood dark with Saffron fills; use it as a controlled accent against Plum.

### 8.3 Acceptance targets for theme work

- [ ] All three themes have distinct page backgrounds.
- [ ] No hard-coded light surface appears in dark mode.
- [ ] All visible text meets WCAG AA 4.5:1 for normal text and 3:1 for large text in all themes.
- [ ] Borders on cards, inputs and footer rules are visibly distinct from their background, target at least 1.5:1 to 3:1 depending on role, with interactive controls at least 3:1.
- [ ] Theme toggle has a visible label or clear three-state control and clear focus state.
- [ ] Dark footer has a clear boundary or contrasting surface.
- [ ] Brand filter strip has a harmonious five-card palette in every theme.
- [ ] No heading splits inside a word at 320px, 390px, 768px, 1440px or 1920px.
- [ ] Reduced motion, no-JS and keyboard paths still pass.

---

## 9. Prioritised roadmap

### Phase 1: P0 fixes

1. Fix dark testimonial text and white card.
2. Fix `tone-soft` filter card in dark.
3. Fix Brandvegen H1 word break and audit all display headings at 320px and 390px.
4. Fix Ochre micro-text contrast on light surfaces.
5. Replace placeholder team role copy with owner-approved roles and biographies when supplied.

### Phase 2: Theme system and colour

1. Add semantic tokens for page, surfaces, text, borders, accent and focus.
2. Rebuild `light-yellow`, `light-purple` and `purple-dark` as distinct themes.
3. Migrate hard-coded component colours to tokens.
4. Reduce `purple-dark` selector count by moving component theming into tokens.
5. Add visual regression screenshots for all three themes at 390px and 1440px.

### Phase 3: Typography and elements

1. Normalise type scale and heading line heights.
2. Raise minimum label size to 12px.
3. Improve header theme control and header boundary.
4. Add input and focus token polish for dark and light.
5. Improve footer distinction and brand-filter strip affordance.
6. Remove or isolate dead legacy components and CSS.

### Phase 4: Motion and polish

1. De-duplicate reveal targets and reduce nested reveals.
2. Tune splash timing and theme transition.
3. Archive or remove unused boot and float animations.
4. Run full accessibility and reduced-motion QA.

---

## 10. Verification baseline for this pass

Checks run after the team update on 18 December 2026 (see `STATE.md` for the recorded run):

- `npm run check`: TypeScript and Astro checks.
- `npm run check:brand`: retired colours, fonts and banned effects.
- `npm run check:design`: tokens, fonts, motion, controls, regions, imports and assets.
- `npm run test:qa`: route, metadata, links, security header and asset checks, updated for 22 prerendered routes and five team profiles.
- `npm run build`: static routes, server routes and server function.
- Playwright Chromium screenshots and measurements in `light-yellow`, `light-purple` and `purple-dark` at 1440px and 390px, including contrast scan, horizontal overflow, dark surface inspection and team route checks.

The audit is intentionally exhaustive in the areas requested: Copy, Color, Fonts, Elements and Animation. The recommended next implementation pass should follow the P0 list first, then establish semantic tokens before changing any individual component appearance.
