# Advegen Brand and Copy Reference

Active brand and copy authority for the rebuilt site. Governed by `ADVEGEN_REBUILD_LOCK_v4.3.md`, `BRAND_AUTHORITY_v2.md`, `CONTEXT.md`, `.qoder/rules/advegen-copy.md` and `.qoder/rules/advegen-ui.md`. Where this document and `BRAND_AUTHORITY_v2.md` differ, `BRAND_AUTHORITY_v2.md` wins and this document must be corrected.

## 1. Active brand authority

- Final Brand Kit 2026 v2.0, effective 15 December 2026
- Brand Personality v2.0, effective 15 December 2026
- Typography specification v1.1, finalised 15 December 2026
- Copywriting Playbook v1.0 and Copy System Prompt v2.0
- Website and SEO Plan v1
- Release identifier: `v2.0.0-advegen`

Brand Kit mockup content is not approved copy. Retired v1 palette and retired identity terms remain legacy reference only.

## 2. Final Brand Kit 2026 v2.0

### Palette and roles

| Token | Hex | Role |
| --- | --- | --- |
| Royal Purple | `#3D1A54` | Primary brand; primary mark on Royal Purple; headings on light; links |
| Deep Plum | `#240E33` | Dark anchor; dark surfaces; hero backgrounds; footer |
| Saffron Yellow | `#F5B82E` | Finalised accent; emphasis, shapes, fills; primary CTA fill with Charcoal text |
| Ochre Gold | `#9A6B00` | Accessible twin; small text on light |
| Charcoal Ink | `#1A1622` | Body text on light; text on Saffron |
| Soft Lilac Tint | `#F4EFF8` | Quiet surfaces, cards, panels |
| Lilac Paper Ground | `#FAF8FC` | Page background |
| Velvet Violet | `#5A2B7A` | Secondary token; only where contrast passes |
| Deep Teal | `#1E6B6B` | Charts and success states only |
| Brick Red | `#B83A3A` | Error states only |
| White | `#FFFFFF` | Primary light surface |

Supporting tokens: 1px hairline `#E4E2E7` (owner direction 15 December 2026), radius scale `4 / 7 / 11 / 18 / 29px` plus pill, and derived CTA luminance steps in `src/styles/global.css`.

Retired v1 palette, legacy reference only: `#43225E`, `#2D133D`, `#4F2B62`, `#C1A4D2`, `#F3F0F6`, `#1C1A1F`, `#E4DFEA`, `#5F5866`.

### Contrast governance

| Pairing | Ratio | Approved use |
| --- | --- | --- |
| Charcoal on Saffron Yellow | 10.0:1 | AAA, primary CTA buttons |
| Saffron Yellow on Deep Plum | 10.1:1 | AAA, hero kickers and KPIs |
| Royal Purple on Saffron Yellow | 7.8:1 | AAA, badges and subheaders |
| Ochre Gold on White | 5.5:1 | AA, small text on light |
| Saffron Yellow on White | 1.8:1 | Fill only, shapes and bars only, never text |

No text may fall below WCAG 2.2 AA contrast. Saffron is never used as small text on white. Charcoal is the text colour on Saffron primary calls to action. No new hue beyond the palette and semantic tokens.

### Logo suite and protection

Mark: Advegen A-delta. Three official background-matched lockups:

1. Dark Surface Lockup: primary digital mark on Royal Purple
2. Light Surface Lockup: editorial mark on white or Lilac Paper
3. Accent Surface Lockup: high-impact mark on Saffron Yellow

Protection rules:

- Clear space: 50% inner delta margin on all four sides
- Minimum size: 16 px digital or 6 mm print
- Never type, retype, trace, stretch, skew, outline, rotate, shadow or recolour the logo
- Use only the supplied lockup artwork for the background
- Do not use the supplied monochrome PNG variants without approval
- Never apply the retired v1 navy palette, shadows or rotation
- The logo tile may keep the rounded shape shown in the kit

Current implementation: the supplied dark-surface raster derivatives `public/assets/logos/advegen-primary-256.jpg` and `public/assets/logos/advegen-primary-64.jpg` are used in the sidebar brand and footer mark on a rounded tile with kit colour tokens and clear space. Vector artwork remains open packaging work.

Source file caveat: the supplied raster logos sample `#411F5B` and `#FF9900`, which differ from kit tokens `#3D1A54` and `#F5B82E`. Kit tokens are canonical until the owner confirms the logo colour source of truth, and the raster files are not used as UI colour samples.

### Surface, motion and UI states

- Flat, editorial, structured layout
- No gradients, shadows, glow, blur, glass, 3D or bevels
- Rounded containers use the locked radius scale only
- Motion animates only `transform`, `opacity` and colour
- Reduced-motion fallback required
- No custom cursor and no scroll-jacking
- Button states: default, hover 10% darker, pressed 20% darker, 2px Royal Purple focus ring
- Semantic alerts: Success Deep Teal, Warning Ochre, Error Brick Red

### Typography

| Role | Typeface | Rules |
| --- | --- | --- |
| Display and bold headings | Boldonse | Single weight 400, `font-synthesis: none` |
| Body, UI and labels | Plus Jakarta Sans | Variable weight 200 to 800 |

Both active faces are SIL Open Font License 1.1 with licence evidence in `assets/fonts/source/` and self-hosted WOFF2 subsets in `public/assets/fonts/`. Playwrite US Trad was added on 15 December 2026 and retired from the site on 16 December 2026; archive files remain under `assets/fonts/` and are not shipped. League Spartan and Manrope are retired. No other typeface may be added. Full rules live in `TYPOGRAPHY_SPEC.md`.

## 3. Brand Personality v2.0

### Foundation

- Category: creative marketing agency doing branding. Pakistan, remote. The earlier labels "strategy-first branding company" and "studio, not agency" are retired.
- Brand signature: "Branding built on strategy."
- Guiding philosophy: The Pillar Doctrine. Break the business down to its pillars, rebuild its image around them, and make the claim only when the work can carry it. Advegen analyses the brand into focus instead of opening with a USP, MVP or tagline.
- Retired philosophy: "Understand before creating." is not approved and must not appear.
- Public short form: "Most brands start with a message and hope the business catches up. We work the other way. We break your business down to its pillars, find what is true and durable in it, and rebuild the image around that. Only then do we make the claim. By then the claim is not bold. It is backed."
- Terminology guard: the five filters are filters, not the business's pillars. In public copy, "pillars" refers only to the client's own business pillars.
- Three pillars: Break marketing down to its foundation; Build a narrative that influences perception; Redefine brands.
- Five filters: Strategy, Memorability, Longevity, Future-oriented, Market-based.
- Philosophy roots and guardrails: `BRAND_AUTHORITY_v2.md` section 6.1.

### Dimensions, traits and balance

- Dimensions: Strategic Thinker (dominant), Creative Thinker (expressive), Trusted Partner (relationship)
- Traits: Strategic, Intelligent, Insightful, Composed, Creative, Dependable
- Balance: intelligent, not academic; premium, not inaccessible; creative, not unpredictable; confident, not arrogant

### Voice and behaviour

- Qualities: Confident, Insightful, Clear, Approachable, Professional
- Explain rather than complicate
- Demonstrate rather than exaggerate
- Challenge assumptions respectfully and with reasoning
- Use evidence for factual, performance and market claims
- Make recommendations without promising outcomes outside Advegen's control
- Keep language direct, human and commercially aware
- Decision filter: clear and useful; reflects strategic thinking; claims supportable; creative purposeful; builds confidence. Revise if any answer is no.
- Behaviour: listen before pitching; separate evidence from assumptions; stay connected to strategy and audience; explain decisions and stay open to better information; set realistic expectations and own issues early; communicate delays early and agree a practical next step
- Seven-step preparation before copy: Objective, Audience, Offer, Differentiator, Message, Destination, Success

### Non-approved mockup content

Do not publish or treat as facts, services, claims or approved copy:

- Stats `73%`, `+42%`, `94%`, `52%`, `68%`
- "of buyers choose the brand they recognize first"
- "Lift in brand recall with unified visual identity"
- "Strategy-led digital studio"
- "Brand Discovery", "Digital Experience", "Acquisition Systems"
- "Start your discovery", "Book a call", "By the numbers"
- Sample charts, sample business cards, mockup navigation labels

## 4. Copy rails

### Mandatory rules

- en-GB spelling
- No em dashes, exclamation marks, emojis or clickbait
- No rhetorical questions in headlines
- One H1 per page
- One primary action per page
- Meta title 50 to 60 characters
- Meta description 140 to 160 characters
- Headlines 3 to 8 words on web
- Paragraphs 2 to 4 sentences, one idea per paragraph
- Sentence case for headings; uppercase only for labels
- Exact status terms only: In progress, Cohort in preparation, Completed community project, Open
- Missing fact: `[NEED: ...]`. Missing evidence: `[NEED: evidence]`. Never fill a gap
- Never invent proof, discounts, scarcity, customer results, quotes, awards, metrics, clients, guarantees or deadlines
- Trust content such as case studies, testimonials, reviews and results only from genuine approved material
- SEO copy: one primary keyword per page matched to search intent; no keyword stuffing, doorway pages or duplicate pages; no ranking, traffic, lead, conversion or AI mention guarantees
- GEO: short direct answers followed by detail, using approved facts only; never guarantee an AI answer mention
- Never use Brand Kit mockup stats, services, category labels or calls to action
- Never use the retired v1 palette or retired identity phrases

### Banned hype words

world-class, cutting-edge, best-in-class, leading, revolutionary, game-changing, seamless, synergy, leverage, unlock, elevate, supercharge, disrupt, innovative, passionate, holistic, bespoke, storytelling, journey, ecosystem, empower, next-generation, solutions, offerings, capabilities

### Required voice lock for copy tasks

```text
VOICE LOCK
Objective: <one line>
Audience: <one line>
Offer: <one line>
Differentiator: <one line>
Message: <one line>
Destination + success: <one line>
```

### Self-audit before marking a copy step complete

- Every fact traces to the fact base or is tagged `[NEED]`
- Zero invented proof, clients, metrics, quotes, awards, discounts, scarcity or guarantees
- Zero Brand Kit mockup content
- Brand Personality v2.0 voice and decision filter pass
- Zero banned words, em dashes, exclamation marks or emojis
- One H1, one primary action, descriptive links and image alt text
- Meta title 50 to 60 characters and meta description 140 to 160 characters
- en-GB spelling checked
- Status terms exact

## 5. Fact base

These are the only permitted facts unless the owner approves a change.

- Name: Advegen
- Tagline: "Branding built on strategy."
- Category: creative marketing agency doing branding; Pakistan, remote
- Services: Branding, SEO, Content
- On demand: UI/UX, graphics, video editing
- Content Creation is on demand and not covered; never present it as an included deliverable
- Pricing: discovery calls identify pain points and deliverables first, then quote a scope priced to the client's budget. No packages, fixed pricing or sliders on the main site.
- Engagements: brand intelligence and audit; brand strategy development; complete brand transformation
- Process: Discovery, Strategy, Execution, Refinement
- Projects: Emplowise (In progress), Brandvegen (Cohort in preparation), AWS Community Day Karachi 2026 (Completed community project), next project Open
- Team: Muhammad Ali (Founder); Tooba Sheikh (Team Manager, leads SEO); Abdul Hadi (Content Strategist, contract); Arsal Haider Jaffri and Saad (Co-Founders, honourable mentions)
- Contact: +92 316 2821983; WhatsApp `wa.me/923162821983`; LinkedIn `linkedin.com/company/advegen`; Pakistan, remote
- Email and public URL remain `[CONFIRM]` in `BRAND_AUTHORITY_v2.md` section 9 until approved

Brandvegen facts:

- Education programme built by Abdul Hadi with the Advegen team
- Three stages: (1) study and apply branding hands-on with mentor-led guidance; (2) launch a studio or personal brand; (3) become a brand marketer and join Advegen
- Status: Cohort in preparation
- Enrolment status, dates and price are not confirmed and must not be published
- Free landing page is waitlist-only with no published numbers; terms sit in Terms of Service section 17

Proof and publication restrictions:

- Proof-of-concept brands recorded in `CONTEXT.md`: Yuka Coffee, Crumble, Emplowise, Alfaaz, D I S C R E E T, Cortex AI
- Publication permission is pending per brand. Publish none of the brand names, marks, work samples or outcomes until cleared.
- Extra shots on `/brands-built-on-strategy/` publish only with cleared rights.
- Social proof, testimonials, selected work and outcomes render only from approved real material. Empty or status-led states are used at present.
- Legal pages `/terms/` and `/privacy/` are draft-safe summaries with a visible notice and `noindex` until legal review and placeholder clearance.

## 6. Content model

All page copy lives in typed content files under `src/content/`. Components consume typed props or content values. No page copy is hardcoded in components, except short UI microcopy.

| Content file | Covers |
| --- | --- |
| `src/content/site.ts` | Site identity, tagline, description, URL, locale, phone, social links, navigation, footer, team directory |
| `src/content/home.ts` | Home metadata, hero, proof card, services strip, process, brands ledger preview, analyzer prompt, FAQ, final CTA |
| `src/content/process.ts` | Four process steps |
| `src/content/services.ts` | Service cards, on-demand line, services overview metadata, engagement copy and FAQ |
| `src/content/pages.ts` | Why us, Brands, Who we work with, Partners, Resources and Brand Analyzer metadata, copy and labels |
| `src/content/teamProfiles.ts` | Three team profile records, honourable mentions and metadata |
| `src/content/contact.ts` | Contact metadata, form copy, steps, direct contact data and FAQ |
| `src/content/brandvegen.ts` | Brandvegen metadata, hero status, facts, three stages, FAQ and CTA |
| `src/content/legal.ts` | Terms and Privacy draft-safe documents and metadata |
| `src/content/system.ts` | Waitlist, thanks, 404, 500 and easter egg content and metadata |
| `src/content/forms.ts` | Form labels, errors, success messages, fallback links and native HTML error copy |

Metadata contract:

- Page records carry `meta.title`, `meta.description` and `meta.canonical`
- `src/layouts/BaseLayout.astro` derives canonical URL, Open Graph title, description and URL, and Twitter title and description from those values
- Unlisted pages pass `noindex` to the layout
- Public pages use one H1, one primary action and structured headings
- JSON-LD is generated by `src/lib/schema.ts`, not embedded in content files
- Status terms and labels are typed in content files or short component microcopy

## 7. `[NEED]` register

### Brand and assets

- `[NEED: vector logo artwork]`
- `[NEED: logo colour source of truth: raster logos sample #411F5B and #FF9900 vs kit tokens #3D1A54 and #F5B82E]`
- `[CONFIRM: use of supplied monochrome logo PNG variants]`
- `[CONFIRM: owner sign-off on the implemented Decision Ledger shell, 1680px max width and fluid scaling]`
- `[CONFIRM: whether team detail pages are indexable or noindex; current sitemap lists them in the 15 public pages]`

### Contacts and forms

- `[NEED: form provider and endpoint; set FORM_PROVIDER_URL and optional FORM_PROVIDER_TOKEN before launch]`
- `[CONFIRM: email and public URL]`

### Brandvegen, work and legal

- `[NEED: Brandvegen enrolment status, dates and price; do not publish]`
- `[NEED: proof brand publication permissions and extra shot rights]`
- `[NEED: evidence for any published proof, testimonial, result or outcome]`
- `[BLOCKED: publish full Terms and Privacy policies only after legal review and placeholder clearance]`

### SEO and analytics gates

- `[CONFIRM: Google Business Profile eligibility]`
- `[CONFIRM: local SEO focus and service areas]`
- `[APPROVAL: Google Analytics setup, consent and privacy review]`
- `[APPROVAL: Google Search Console, Bing Webmaster Tools and conversion tracking]`
- `[APPROVAL: Stage 01 sitemap, page list and keyword map]` (page list and sitemap approved 15 December 2026 from the owner diagram; keyword map accepted as draft)

No `[NEED]`, `[CONFIRM]` or `[APPROVAL]` marker is published in `src/`. Markers live in governance documents and this register until cleared.

## 8. Approval history

All entries dated 15 December 2026 unless stated otherwise.

- Owner approved amending the Brand Personality v2.0 category noun to "creative marketing agency doing branding"; tagline "Branding built on strategy." unchanged. The retired labels "strategy-first branding company" and "studio, not agency" were removed.
- Owner rejected "Understand before creating." and confirmed the replacement philosophy: break the business down to its pillars, rebuild its image before any wild bold claim, analyse into focus instead of opening with a USP, MVP or tagline; five filters are strategy, memorability, longevity, future-oriented, market-based.
- Philosophy refined as The Pillar Doctrine. Roots revised to Socrates, Marcus Aurelius, Dostoevsky, Camus, Michelangelo, Bulleh Shah, Hannah Arendt, bell hooks and Byung-Chul Han, with Wittgenstein, Popper and Heraclitus kept as guardrails. Old pillars renamed to Break marketing down to its foundation, Build a narrative that influences perception, Redefine brands. Wording remains open to owner edits.
- Owner set hosting to Vercel Hobby (`$0`) now, Pro when commercial launch begins. No deploy was authorised at that point.
- Owner confirmed path-based routes, no subdomains: `/brandvegen/`, `/meet-advegen/`, `/meet-advegen/<member>/`.
- Owner confirmed 12 public pages, with Proof of Concept merged into `/work/` and other pages unlisted. Old live routes require 301 redirects.
- Owner confirmed the free landing page is waitlist-only with no published numbers; its terms sit in Terms of Service section 17.
- Owner confirmed Brandvegen is an education programme built by Abdul Hadi with the Advegen team, with three stages. Enrolment status, dates and price remain unconfirmed and unpublished.
- Owner confirmed the six proof-of-concept brands exist and that publication permission is pending per brand. Publish none until cleared.
- Owner retired the four-pillar, 16-service breakdown. Services are Branding, SEO, Content; on-demand services are UI/UX, graphics, video editing; Content Creation is on demand and not covered. No packages or pricing on the main site.
- Owner supplied the sitemap diagram and approved integration into `DESIGN_SPEC.md`: page list and sitemap approved; keyword map accepted as draft.
- Owner supplied font and logo assets. Boldonse and Plus Jakarta Sans confirmed final; Playwrite US Trad was confirmed as cursive accent on 15 December 2026 and retired from the site on 16 December 2026. League Spartan and Manrope retired. Font licence evidence in `assets/fonts/source/`. Five raster logo files ingested with opaque backgrounds and no SVG; sampled colours differ from kit tokens and kit tokens remain canonical.
- Owner directed token resolution from the brand kit plus golden ratio. Radius scale set to `4 / 7 / 11 / 18 / 29px` plus pill; hairline set to `#E4E2E7` sampled from the approved kit render.
- Owner approved the supplied dark-surface raster `advegen-primary.jpg` as the header and footer mark on a Royal Purple tile with kit colour tokens and clear space for Step 3.2, pending vector artwork.
- Legal and policy drafts created: `TERMS_OF_SERVICE.md`, `PRIVACY_POLICY.md`, `PACKAGE_PLAN.md`, `GOVERNANCE_POLICIES.md`. All drafts remain unpublished for legal review and placeholder clearance; site legal pages show draft-safe summaries with notice and `noindex`.
- Step 5.1 confirmed `_legacy/` is isolated and ignored. Removal requires explicit current-turn approval and has not been given.
- Vercel CLI 69.2.0 is installed and authenticated as `advegen`; project `advegen/advegen-rebuild` is linked; preview smoke test passed. Production release and DNS remain gated for Phase 8.
- 16 December 2026: Owner directed the Decision Ledger redesign port across all public routes and components, preserving routes, approved facts, SEO and form security. The port was committed as `d27d922` and deployed to production `https://advegen-rebuild-p43kr561z-advegen.vercel.app` aliased to `https://advegen.vercel.app`. No copy facts, team data, status terms or claim boundaries changed.
- 16 December 2026: Owner directed the collapsible sidebar, collapsible studio status, streamlined footer, fluid scaling and Brand Analyzer gap-check redesign (links, logo and brand kit with 12 checks, local only). Implemented and verified locally; production deploy pending explicit approval. `DESIGN_SPEC.md` updated to v2.0.
