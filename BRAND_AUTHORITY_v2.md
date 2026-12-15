# ADVEGEN BRAND AUTHORITY v2.0 (TEXT EXTRACT)

**Status:** LOCKED under framework v4.3
**Sources:** Advegen Final Brand Kit 2026.pdf (Version 2.0, December 2026, 12 pages), Advegen Brand Personality.pdf (Version 2.0, December 2026, 6 pages), five supplied logo PNGs.
**Authority:** Final Brand Kit 2026 v2.0 + Brand Personality v2.0 replace the prior v1 rail set. Read this instead of the raw PDFs.
**Effective:** 15 December 2026

---

## 1. PALETTE AND ROLES

| Token | Hex | RGB | Role |
|---|---|---|---|
| Royal Purple | `#3D1A54` | 61 26 84 | Primary brand; primary mark on Royal Purple; headings on light; links |
| Deep Plum | `#240E33` | 36 14 51 | Dark anchor; dark surfaces; hero backgrounds; footer |
| Saffron Yellow | `#F5B82E` | 245 184 46 | Finalised accent; emphasis, shapes, fills; primary CTA fill with Charcoal text |
| Ochre Gold | `#9A6B00` | 154 107 0 | Accessible twin; small text on light |
| Charcoal Ink | `#1A1622` | 26 22 34 | Body text on light; text on Saffron |
| Soft Lilac Tint | `#F4EFF8` | 244 239 248 | Quiet surfaces, cards, panels |
| Lilac Paper Ground | `#FAF8FC` | 250 248 252 | Page background |
| Velvet Violet | `#5A2B7A` | 90 43 122 | Secondary token; only where contrast passes |
| Deep Teal | `#1E6B6B` | 30 107 107 | Charts and success states only |
| Brick Red | `#B83A3A` | 184 58 58 | Error states only |
| White | `#FFFFFF` | 255 255 255 | Primary light surface |

Retired v1 palette, legacy reference only: `#43225E`, `#2D133D`, `#4F2B62`, `#C1A4D2`, `#F3F0F6`, `#1C1A1F`, `#E4DFEA`, `#5F5866`.

## 2. CONTRAST GOVERNANCE

| Pairing | Ratio | Approved use |
|---|---|---|
| Charcoal on Saffron Yellow | 10.0:1 | AAA PASS, primary CTA buttons |
| Saffron Yellow on Deep Plum | 10.1:1 | AAA PASS, hero kickers and KPIs |
| Royal Purple on Saffron Yellow | 7.8:1 | AAA PASS, badges and subheaders |
| Ochre Gold on White | 5.5:1 | AA PASS, small text on light |
| Saffron Yellow on White | 1.8:1 | FILL ONLY, shapes and bars only, never text |

Rules:
- No text below WCAG 2.2 AA.
- Saffron never small text on white.
- Charcoal text on Saffron for primary calls to action.
- No new hue beyond the table.

## 3. LOGO SUITE AND PROTECTION

Mark: Advegen A-delta. Three official background-matched lockups:
1. Dark Surface Lockup: primary digital mark on Royal Purple.
2. Light Surface Lockup: editorial mark on white or Lilac Paper.
3. Accent Surface Lockup: high-impact mark on Saffron Yellow.

Protection:
- Clear space: 50% inner delta margin on all four sides.
- Minimum size: 16 px digital or 6 mm print. Never scale below.
- Zero legacy recolouring: never apply old navy, shadows or rotation.
- Never type, retype, trace, stretch, skew, outline or recolour the logo.
- Use the supplied lockup for the background.
- The five supplied PNGs include monochrome variants not named in the official three-lockup suite. Use only the three official lockups unless approved.
- Brand asset delivery 15 December 2026 (Drive: Fonts, Logos/Main Logos, Logos/Supporting Logos): five raster logo files, two JPG (1000×1000) and three PNG (2000×2000), all with solid backgrounds and no transparency, no SVG. Sampled colours are #411F5B (purple) and #FF9900 (orange), which differ from the kit tokens #3D1A54 and #F5B82E. Treat kit tokens as canonical until owner confirms; do not use the raster files as production UI colour samples.

## 4. SURFACE, RADIUS AND UI STATES

- Flat, editorial, structured. No gradients, shadows, glow, blur, glass, 3D or bevels.
- Rounded containers are part of the v2.0 language: logo tile, cards, inputs and buttons. The old blanket 0px radius rule is retired. Radius scale (owner direction 15 Dec 2026, kit guidance plus golden ratio): `4 / 7 / 11 / 18 / 29px` plus pill.
- Hairline or border token: 1px neutral `#E4E2E7`, sampled from the approved kit render (owner direction 15 Dec 2026).
- Button luminance: Default `#F5B82E` (10.0:1), Hover 10% darker step-down (8.0:1), Pressed 20% darker step-down (6.4:1), Focus 2px Royal Purple ring (10.0:1).
- Semantic alerts: Success Deep Teal, Warning Ochre, Error Brick Red.
- Motion animates only `transform`, `opacity` and colour; reduced-motion fallback; no custom cursor; no scroll-jacking.

## 5. TYPOGRAPHY

Typography spec v1.1 finalised 15 December 2026: Boldonse for display and bold headings (single weight 400), Playwrite US Trad for short cursive accents (variable 100 to 400), Plus Jakarta Sans for body, UI and labels (variable 200 to 800). Boldonse and Plus Jakarta Sans are final fonts per owner decision 15 December 2026. All are SIL Open Font License 1.1 with licence files saved. League Spartan and Manrope are retired. Full rules, subsets and CSS in `TYPOGRAPHY_SPEC.md`. No typography page existed in the kit; this specification is now the source of truth for type. Do not add any other typeface beyond these three.

## 6. BRAND PERSONALITY v2.0

### Foundation
- Advegen is a creative marketing agency doing branding. (Amended 15 December 2026 by owner approval; supersedes "strategy-first branding company" and "studio, not agency".)
- Brand signature: "Branding built on strategy."
- Guiding philosophy (confirmed 15 Dec 2026; replaces "Understand before creating.", which is NOT approved): The Pillar Doctrine. Break the business down to its pillars, rebuild its image around them, and make the claim only when the work can carry it. Advegen deliberately analyses the brand into focus instead of leading with a USP, MVP or tagline.
- Public short form (en-GB, copy-rail compliant): "Most brands start with a message and hope the business catches up. We work the other way. We break your business down to its pillars, find what is true and durable in it, and rebuild the image around that. Only then do we make the claim. By then the claim is not bold. It is backed."
- Terminology guard: the five filters are filters, not the business's pillars. The public word "pillars" refers only to the client's own business pillars.

### 6.1 The Pillar Doctrine: roots

Roots in philosophy and lived work (revised 15 Dec 2026; Aristotle replaced by Socrates, Berlin replaced by Bulleh Shah):

Doers who left a record in action:
- Socrates (through Plato's Apology): "The unexamined life is not worth living." Audit first. Ask the uncomfortable question.
- Marcus Aurelius, emperor and writer of Meditations: "The impediment to action advances action. What stands in the way becomes the way." The obstacle is the material, not the excuse.
- Fyodor Dostoevsky, novelist: "Above all, do not lie to yourself." No claim before an honest audit.
- Albert Camus, author of The Myth of Sisyphus: "One must imagine Sisyphus happy." The climb repeats; the discipline is to return to it.
- Michelangelo, sculptor: "Every block of stone has a statue inside it and it is the task of the sculptor to discover it." (Traditional attribution, not found in his writings.) The block already holds the figure; the chisel removes what is not it. The block for David had been rejected by other sculptors.

Sufi root (replaces Isaiah Berlin):
- Bulleh Shah, Punjabi Sufi poet: "Bulleh ki jaana main kaun" (commonly rendered: "Bulleh, who am I?"). Identity is not the label you are given; it is found by looking at what is actually there. Ground the doctrine in the place and tradition we come from.

Feminine identity and modern philosophy:
- Hannah Arendt, The Human Condition: "The new beginning inherent in birth can make itself felt in the world only because the newcomer possesses the capacity of beginning something anew, that is, of acting." Rebuilding is an act, not a given. Identity begins when someone acts.
- bell hooks, All About Love: "Love is an action, never simply a feeling." A brand is what is done, not what is claimed.
- Byung-Chul Han, Saving Beauty: "The smooth is the signature of the present time." A surface polished smooth hides structure. Expose the pillars instead of smoothing them.

Guardrails kept:
- Wittgenstein: meaning is use. A brand means what the market does with it, not what it was intended to mean.
- Popper: a claim must be testable. No bold claim before the evidence exists.
- Heraclitus: character is destiny. What a brand is made of early decides what it can become later.

Studied and removed (no operating value):
- Aristotle: essence and function. Replaced by Socrates 15 Dec 2026. Essence describes what a thing is; it does not tell you what to test or do.
- Isaiah Berlin: the hedgehog and the fox. Replaced by Bulleh Shah 15 Dec 2026. A memorable metaphor that adds no test the five filters do not already make.
- "Understand before creating." Retired 15 Dec 2026.

Pillar audit (old pillars studied, not rejected; renamed 15 Dec 2026):

| Old pillar | New pillar | Verdict | Where it now lives |
|---|---|---|---|
| Understand people | Break marketing down to its foundation | Keep, renamed | Strategy and market-based filters; discovery call |
| Shape perception | Build a narrative that influences perception | Keep, renamed | Memorability and future-oriented filters; proof first, narrative second |
| Build brands | Redefine brands | Keep, renamed | Longevity filter; the brand is an asset redefined over time, not a one-off identity |
| Four service pillars (Branding, Brand Visibility, Brand Management, Brand Marketing) | - | Retired | Services are Branding, SEO, Content |
| 16-service breakdown | - | Retired | No service breakdown on the site |

### 6.3 The three pillars (renamed 15 Dec 2026)

1. Break marketing down to its foundation. Audit the business, the market and the evidence before proposing any message or image.
2. Build a narrative that influences perception. Perception follows evidence and repetition, not slogans. The narrative carries the position.
3. Redefine brands. A brand is not a name or a logo. Redefine what the business is and what it can become, then prove it.

Roots in brand practice:
- Ogilvy: research first; every piece of work contributes to one brand image held over time.
- Ries and Trout: positioning is done in the mind of the buyer, not to the product.
- Neumeier: a brand is a gut feeling held by the customer.
- Sharp and Ehrenberg-Bass: growth comes from mental and physical availability, built through distinctive assets.
- Binet and Field: brand building is a long-run investment; activation converts it.
- Porter and Martin: strategy is trade-offs and integrated choices.
- Drucker: know the business and the customer well enough that the offer fits.

### 6.2 The five filters (every position must pass all five)

1. Strategy: makes a trade-off. If nothing is given up, it is not strategy.
2. Memorability: recalled without the logo, through distinctive assets and mental availability.
3. Longevity: still true in five years, and still worth saying.
4. Future-oriented: holds as the category moves and leaves room to grow.
5. Market-based: confirmed by buyer behaviour, not by the brief.

Wording refined 15 Dec 2026; meaning locked, phrasing open to owner edits.
- Dimensions: Strategic Thinker (dominant), Creative Thinker (expressive), Trusted Partner (relationship).
- Traits: Strategic, Intelligent, Insightful, Composed, Creative, Dependable.
- Balance: intelligent, not academic; premium, not inaccessible; creative, not unpredictable; confident, not arrogant.

### Voice
- Qualities: Confident, Insightful, Clear, Approachable, Professional.
- Explain rather than complicate.
- Demonstrate rather than exaggerate.
- Challenge assumptions respectfully and with reasoning.
- Use evidence for factual, performance and market claims.
- Make recommendations without promising outcomes outside Advegen's control.
- Keep language direct, human and commercially aware.
- Decision filter: clear and useful; reflects strategic thinking; claims supportable; creative purposeful; builds confidence. If any answer is no, revise.

### Behaviour
- First conversation: listen, ask relevant questions, understand the business before pitching.
- Research and strategy: separate evidence from assumptions and explain reasoning.
- Creative development: explore original ideas while staying connected to strategy and audience.
- Feedback or disagreement: respond respectfully, explain decisions, stay open to better information.
- Delivery: set realistic expectations, provide updates, take responsibility.
- Mistakes or delays: communicate early, own the issue, agree a practical next step.

## 7. NON-APPROVED MOCKUP CONTENT

The Final Brand Kit contains illustrative layouts. Do not publish or treat as facts, services, claims or approved copy:
- `73%`, `+42%`, `94%`, `52%`, `68%`;
- "of buyers choose the brand they recognize first";
- "Lift in brand recall with unified visual identity";
- "Strategy-led digital studio";
- "Brand Discovery", "Digital Experience", "Acquisition Systems";
- "Start your discovery", "Book a call", "By the numbers";
- sample charts, sample business cards, mockup navigation labels.

## 8. OPEN CONFIRMATIONS AND MISSING ASSETS

- `[CONFIRMED 15 Dec 2026: typography, Boldonse display + Playwrite US Trad cursive + Plus Jakarta Sans body, OFL 1.1; see TYPOGRAPHY_SPEC.md]`
- `[CONFIRMED 15 Dec 2026: body font, Plus Jakarta Sans final; Geist, Inter and Instrument Sans not adopted]`
- `[CONFIRMED 15 Dec 2026: radius scale 4/7/11/18/29px plus pill; hairline #E4E2E7 from kit render]`
- `[NEED: vector logo artwork]`
- `[CONFIRMED 15 Dec 2026: font licence evidence, OFL files in assets/fonts/source/]`
- `[NEED: logo colour source of truth: supplied raster logos sample #411F5B and #FF9900; kit tokens are #3D1A54 and #F5B82E]`
- `[CONFIRMED 15 Dec 2026: "Understand before creating." is NOT approved; retired. Standing philosophy is break the business down to its pillars, then rebuild its image before any wild bold claim; five filters: strategy, memorability, longevity, future-oriented, market-based]`
- `[CONFIRMED 15 Dec 2026: category noun is "creative marketing agency doing branding"; "strategy-first branding company" and "studio, not agency" are retired]`
- `[CONFIRM: whether the five supplied PNG logo variants include approved monochrome lockups]`

## 9. FIXED BRAND FACTS (UNCHANGED UNLESS APPROVED)

- Name: Advegen.
- Tagline: "Branding built on strategy."
- Category: creative marketing agency doing branding; Pakistan, remote.
- Tagline unchanged by the 15 Dec 2026 amendment: "Branding built on strategy."
- Philosophy changed 15 Dec 2026: "Understand before creating." retired; see §6 Foundation.
- Services (amended 15 Dec 2026; old four-pillar service breakdown retired): Branding, SEO, Content. On demand: UI/UX, graphics, video editing. Content Creation is on-demand and not covered; never present it as an included deliverable.
- Discovery calls identify pain points and deliverables first, then quote. Pricing is scoped and set to the client's budget, never a fixed package price. No packages, pricing or sliders on the main site.
- Engagements: brand intelligence and audit; brand strategy development; complete brand transformation.
- Process: Discovery, Strategy, Execution, Refinement.
- Projects: Emplowise (in progress), Brandvegen (cohort in preparation), AWS Community Day Karachi 2026 (completed community project), next project open.
- Team: Muhammad Ali (Founder), Tooba Sheikh (Team Manager, leads SEO), Abdul Hadi (Content Strategist, contract), Arsal Haider Jaffri and Saad (Co-Founders, honorable mentions).
- Contact: +92 316 2821983, WhatsApp `wa.me/923162821983`, LinkedIn `linkedin.com/company/advegen`, Pakistan, remote.
- Email and public URL remain `[CONFIRM]` until approved.
- Never invent proof, clients, results, metrics, quotes, awards, discounts, scarcity or guarantees.
