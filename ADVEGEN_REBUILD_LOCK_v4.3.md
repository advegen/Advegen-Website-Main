# ADVEGEN REBUILD FRAMEWORK LOCK v4.3

**Status:** LOCKED
**Base:** `advegen-qoder-rebuild-v4.zip`
**Brand authority:** Advegen Final Brand Kit 2026 v2.0 + Advegen Brand Personality v2.0 (supplied 15 December 2026)
**SEO authority:** Advegen Website and SEO Plan v1 (December 2026)
**Effective:** 15 December 2026
**Scope:** every AI prompt, every agent, every rebrand, rebuild and SEO action on `advegen.com`
**Precedence:** this file overrides the v4 files, the v4.1 lock and the v4.2 lock where they conflict
**Change basis:** the user supplied Final Brand Kit 2026 v2.0 and Brand Personality v2.0, then the Website and SEO Plan v1. This is an RB-2 identity rebrand change under section 9 plus the nine-stage SEO delivery programme.

---

# PART I: ANALYSIS OF v4

## 1. What the zip contains

Nine files. Seven carry the framework; two install it.

| File | Role | State |
|---|---|---|
| `BOOTSTRAP_PROMPT.txt` | Starts the run and points the agent at the rules | Points at Step 0.1, not a rebrand gate |
| `AGENTS.md` | System card: stack, commands, context boundaries | Strong, but no brand or copy authority |
| `.qoder/rules/advegen-core.md` | State machine, 90-token gate, rollback, Vercel safety | Strong execution rule |
| `.qoder/rules/advegen-ui.md` | Designer handoff lock, Astro/React/Tailwind discipline | Strong visual rule, narrow globs |
| `CONTEXT.md` | Repo map, env keys, Vercel state | Legacy branch says `pending` |
| `DESIGN_SPEC.md` | Pending extraction of tokens, routes, sections, motion | Empty template, by design |
| `STATE.md` | 10 phases, 27 atomic steps, session checkpoint | Solid ledger, no phase evidence |
| `install.sh` | Base64 writes the seven files | No backup, no checksum, overwrites |
| `install.ps1` | Windows equivalent | Same behavior |

The installers embed the same seven files as base64. They are convenient, not safe to run over an existing root without a snapshot.

## 2. The execution engine

- One active step only. No bundling, no skipping.
- A 90-token Ideation Block before any edit: Step, Files, Plan, Verify.
- Execute the single atomic step.
- Run the step's verification command.
- Mark `[x]`, advance `ACTIVE_STEP` and `ACTIVE_PHASE`.
- Update `CONTEXT.md` if structure changed.
- Atomic git commit.
- Stop. Fresh chat after 3 steps.
- Two-strike rollback: fix only the reported error; after two failures, `git checkout -- .`, log a blocker, halt.
- One downscaled section image per UI step. Zero images in non-UI phases.
- Never read or import `_legacy/`, `node_modules/`, `.git/`, lockfiles, `.astro/`, `dist/`, `.vercel/`.
- No `TODO`, `FIXME`, lorem ipsum or stubbed handlers.
- Preview must return HTTP 200 before `vercel --prod`.

This is a strong token-control and execution-control skeleton. It is the part worth keeping.

## 3. The stack lock

- Astro 5, `output: 'static'`, per-route `prerender = false`.
- TypeScript strict.
- React islands only.
- Tailwind CSS v4.
- Supabase.
- Vercel with `@astrojs/vercel`.

This is a clear, modern stack. It replaces the legacy Eleventy build. It must be treated as the new stack authority, not blended with the old one.

## 4. The design pipeline

Designer PDF and PNG renders are placed in `_design_refs/`, extracted once into `DESIGN_SPEC.md`, then the heavy assets are never read again. Phase 3 builds one section or route per step, using one downscaled slice at a time.

This is the right pattern for a ground-up rebuild. It protects context and keeps visual fidelity.

## 5. What v4 gets right

1. Clean-slate isolation with legacy quarantine.
2. Atomic, verifiable execution instead of one giant generation.
3. Strong context protection and token discipline.
4. A one-time design extraction pipeline.
5. A concrete stack and deploy target.
6. Rollback and blocker discipline.
7. Cross-platform installers.
8. A real state ledger instead of a vague plan.

## 6. What v4 is missing or conflicts with

| # | Gap | Risk |
|---|---|---|
| G-01 | No precedence between `DESIGN_SPEC.md` and the Brand Kit | A designer render could silently replace locked colours, type or logo |
| G-02 | No rebrand scope | "Rebrand" could mean new UI, new identity, or new business. Each needs different gates |
| G-03 | No voice or copy system | Rebuild could rewrite the site in generic agency English and invent claims |
| G-04 | No claim or evidence rule in the execution layer | The advertising playbook's one rule is not carried into website copy |
| G-05 | No content model | Copy could be hardcoded in components, blocking migration, SEO and audit |
| G-06 | No SEO or route migration plan | New route tree could drop rankings, legal pages, redirects, schema or OG data |
| G-07 | No mobile reflow or 200% text gate | The exact defects just fixed on the current site could return |
| G-08 | No performance budget | Astro and Tailwind can still ship heavy fonts, images or islands |
| G-09 | No phase exit evidence | A step can be marked `[x]` on a weak or partial verify |
| G-10 | No post-launch, DNS or cutover step | `vercel --prod` is not the same as a safe domain switch |
| G-11 | No install safety | Running the installers can overwrite existing `AGENTS.md`, rules and state |
| G-12 | Legacy branch name is inconsistent | `STATE.md` says `legacy-v1`; `CONTEXT.md` says `pending` |
| G-13 | Supabase is listed as stack but only needed "if required" | Unused dependency, env and security surface |
| G-14 | Rule globs cover only `src/**/*.astro`, `tsx`, `css` | Copy in content files and docs escapes the UI lock |
| G-15 | No approval gates for brand, stack, routes, claims or production | An agent could make a material decision on its own |
| G-16 | No input protocol for copy, audit, design or change requests | Every non-`next` prompt is undefined |
| G-17 | No version map | Framework v4, site v2.0 and docs releases can be confused |
| G-18 | No accessibility standard named | Contrast and focus are not enough; WCAG 2.2 AA, reflow and motion need tests |
| G-19 | No security header or CSP baseline | Vercel config mentions headers but does not define them |
| G-20 | No analytics or consent decision | New scripts or tracking could appear without approval |

## 7. Verdict

v4 is a strong **execution skeleton** and a weak **brand authority**.

It tells an agent how to build step by step. It does not tell the agent what Advegen is allowed to sound like, look like, claim, or change.

v4.3 keeps the state machine, stack, design pipeline and rollback discipline. It adds:
- a rebrand-level gate;
- brand and copy precedence;
- a locked brand kit and copy system;
- a content model;
- route, SEO and legal preservation;
- mobile, accessibility and performance gates;
- approval gates;
- a single input protocol for every future prompt;
- safe cutover and rollback.

---

# PART II: LOCKED FRAMEWORK v4.3

## 8. Lock statement and precedence

Every agent must read in this order:

1. `ADVEGEN_REBUILD_LOCK_v4.3.md` (this file)
2. `BRAND_AUTHORITY_v2.md` (text extract of Final Brand Kit 2026 v2.0 + Brand Personality v2.0)
3. `SEO_PLAN_v1.md` (text extract of the Website and SEO Plan)
4. `AGENTS.md`
5. `.qoder/rules/advegen-core.md`
6. `.qoder/rules/advegen-ui.md`
7. `.qoder/rules/advegen-copy.md`
8. `STATE.md`
9. `CONTEXT.md`
10. `DESIGN_SPEC.md` only for design or UI steps
11. At most one active slice in `_design_refs/` only for a Phase 3 step

Conflict precedence, highest wins:

1. Current user instruction, if compliant with this lock.
2. This lock.
3. Final Brand Kit 2026 v2.0 + Brand Personality v2.0 + Copywriting Playbook v1.0 + Copy System v2.0 + Website and SEO Plan v1.
4. Approved `DESIGN_SPEC.md`.
5. v4 files (`AGENTS.md`, rules, `STATE.md`, `CONTEXT.md`, `BOOTSTRAP_PROMPT.txt`).
6. Legacy site and legacy docs, reference only. Never imported.
7. AI assumptions. Lowest. If a decision reaches this level, stop and flag it.

Hard rule: when a designer render conflicts with Final Brand Kit 2026 v2.0 on colour, type, logo, logo margin, minimum size, radius, shadow or motion, the Brand Kit wins. The section is rejected or corrected. The agent does not "blend" them.

When the Website and SEO Plan conflicts with this lock on analytics, tracking, claims, routes, privacy or security, this lock wins. Use the plan for process, sequence and topic direction only.

For RB-2 and RB-3, the new approved Brand Kit and Brand Personality replace the prior versions by explicit user approval. The current approval is the supplied Final Brand Kit 2026 v2.0 and Brand Personality v2.0. Open items in section 10 remain `[NEED]` until resolved.

## 9. Rebrand scope lock

`REBRAND_LEVEL` must be set in Step 0.0 and recorded in `CONTEXT.md`.

| Level | Name | What changes | Required assets | Default |
|---|---|---|---|---|
| RB-0 | Stack rebuild | Stack, structure, performance. Same UI system, same brand | Final Brand Kit 2026 v2.0, current copy | No |
| RB-1 | Experience rebrand | New UI, UX, route structure, motion. Same identity, tagline, voice | Final Brand Kit 2026 v2.0, Copy System v2.0, designer handoff | No |
| RB-2 | Identity rebrand | New logo, colours, visual system. Same business | Final Brand Kit 2026 v2.0, logo artwork, font licences, Brand Personality v2.0, Copy System | **Yes for this engagement** |
| RB-3 | Business rebrand | New name, offer, market, claims, voice | New Company Profile, Brand Kit, Brand Personality, Copy Playbook, legal review, approvals | No |

Locked default: if the user supplies a new approved Brand Kit, the level is **RB-2**; if the user says "rebrand" and supplies no new Brand Kit, the level is **RB-1**. This engagement has a newly supplied Final Brand Kit 2026 v2.0, so the default is **RB-2**. Step 0.0 records the confirmed level and required assets in `CONTEXT.md`.

If RB-2 or RB-3 is chosen without the required assets, Phase 1 does not start. Log the missing assets under `BLOCKERS` and wait. Current open assets: vector logo artwork, radius scale and hairline token, logo colour source of truth.

## 10. Immutable brand rails (Final Brand Kit 2026 v2.0 + Brand Personality v2.0)

### Colour

| Token | Hex | RGB | Use |
|---|---|---|---|
| Royal Purple | `#3D1A54` | 61 26 84 | Primary brand; primary mark on Royal Purple; headings on light; links |
| Deep Plum | `#240E33` | 36 14 51 | Dark anchor; dark surfaces; hero backgrounds; footer |
| Saffron Yellow | `#F5B82E` | 245 184 46 | Finalised accent; emphasis, shapes, fills; primary CTA fill with Charcoal text |
| Ochre Gold | `#9A6B00` | 154 107 0 | Accessible twin; small text on light |
| Charcoal Ink | `#1A1622` | 26 22 34 | Body text on light; text on Saffron |
| Soft Lilac Tint | `#F4EFF8` | 244 239 248 | Quiet surfaces, cards, panels |
| Lilac Paper Ground | `#FAF8FC` | 250 248 252 | Page background |
| Velvet Violet | `#5A2B7A` | 90 43 122 | Secondary token; use only where contrast passes |
| Deep Teal | `#1E6B6B` | 30 107 107 | Charts and success states only |
| Brick Red | `#B83A3A` | 184 58 58 | Error states only |
| White | `#FFFFFF` | 255 255 255 | Primary light surface |

Contrast governance from the Final Brand Kit:
- Charcoal on Saffron: 10.0:1, AAA, primary CTA buttons.
- Saffron on Deep Plum: 10.1:1, AAA, hero kickers and KPIs.
- Royal Purple on Saffron: 7.8:1, AAA, badges and subheaders.
- Ochre Gold on White: 5.5:1, AA, small text on light.
- Saffron on White: 1.8:1, fill only, shapes and bars only, never text.

Hard colour rules:
- No other hue. No text pairing below WCAG 2.2 AA.
- Saffron is a fill and emphasis colour; never small text on white.
- Charcoal is the text colour on Saffron.
- Ochre Gold is the accessible small-text twin on light.
- Deep Teal is charts and success only. Brick Red is error only.
- Do not use the retired v1 palette in new work: `#43225E`, `#2D133D`, `#4F2B62`, `#C1A4D2`, `#F3F0F6`, `#1C1A1F`, `#E4DFEA`, `#5F5866`. It is legacy reference only.
- No hairline token is documented in the v2.0 kit. 1px neutral divider `#E4E2E7` was sampled from the approved kit render and recorded 15 Dec 2026 by owner direction. Do not invent a new hue.

### Type
- Typography spec v1.1 finalised 15 December 2026: Boldonse display (400 only), Playwrite US Trad cursive accents (variable 100 to 400), Plus Jakarta Sans body, UI and labels (variable 200 to 800), SIL Open Font License 1.1. See `TYPOGRAPHY_SPEC.md`. League Spartan and Manrope retired.
- Self-hosted WOFF2, subset, `font-display: swap`.
- The logo is always supplied artwork. Never typed, retyped, traced, stretched, skewed, rotated, outlined or recoloured.

### Logo suite and protection
- Mark: the Advegen A-delta. Three official background-matched lockups:
  1. Dark Surface Lockup: primary digital mark on Royal Purple.
  2. Light Surface Lockup: editorial mark on white or Lilac Paper.
  3. Accent Surface Lockup: high-impact mark on Saffron Yellow.
- Clear space: 50% inner delta margin on all four sides.
- Minimum size: 16 px digital or 6 mm print. Never scale below.
- Zero legacy recolouring: never apply old navy, shadows or rotation.
- Use only the supplied lockup for the background. The monochrome PNG variants supplied alongside the kit are not named in the official three-lockup suite; do not use them without approval.
- The logo tile may be rounded as shown in the kit; do not force it to 0px radius.

### Surface and motion
- Flat, editorial, structured. No gradients, shadows, glow, blur, glass, 3D or bevels.
- Rounded containers are part of the Final Brand Kit v2.0 visual language: logo tile, cards, inputs and buttons. The old blanket 0px radius rule is retired. Use only radius tokens recorded in `DESIGN_SPEC.md`; scale confirmed 15 Dec 2026 as golden-ratio steps 4/7/11/18/29px plus pill.
- Motion animates only `transform`, `opacity` and colour.
- Reduced-motion fallback required.
- No-JS fallback required for navigation, menus and forms.
- No custom cursor. No scroll-jacking.

### Brand facts
- Name: Advegen.
- Signature: "Branding built on strategy." (display caps allowed; wording fixed; sentence case in body copy).
- Guiding philosophy (confirmed 15 Dec 2026): break the business down to its pillars, then rebuild its image before any wild bold claim; five filters: strategy, memorability, longevity, future-oriented, market-based. "Understand before creating." is retired and not approved.
- Category: creative marketing agency doing branding. Pakistan, remote. `[CONFIRMED 15 Dec 2026 by owner: "strategy-first branding company" and "studio, not agency" retired; tagline unchanged]`.
- Personality dimensions: Strategic Thinker (dominant), Creative Thinker (expressive), Trusted Partner (relationship).
- Personality traits: Strategic, Intelligent, Insightful, Composed, Creative, Dependable.
- Balance: intelligent, not academic; premium, not inaccessible; creative, not unpredictable; confident, not arrogant.
- Services (amended 15 Dec 2026): Branding, SEO, Content. On demand: UI/UX, graphics, video editing. Content Creation is on-demand and not covered. Old four-pillar, 16-service breakdown retired.
- Discovery calls identify pain points and deliverables, then quote a scope priced to the client's budget. No packages or pricing on the main site.
- Content Marketing is a separate map, never a fifth service.
- Strategy is the layer under all four, never a fifth service.
- Engagements: brand intelligence and audit; brand strategy development; complete brand transformation.
- Process: Discovery, Strategy, Execution, Refinement.
- Projects: Emplowise (in progress), Brandvegen (cohort in preparation), AWS Community Day Karachi 2026 (completed community project), next project open.
- Team: Muhammad Ali (Founder), Tooba Sheikh (Team Manager, leads SEO), Abdul Hadi (Content Strategist, contract), Arsal Haider Jaffri and Saad (Co-Founders, honorable mentions).
- Contact: +92 316 2821983, WhatsApp `wa.me/923162821983`, LinkedIn `linkedin.com/company/advegen`, Pakistan, remote.
- Email and public URL remain `[CONFIRM]` until approved.

No client name, logo, result, award, quote, metric or testimonial outside this list. No invented proof, discount, scarcity, guarantee or deadline.

### Brand Kit mockup copy is not approved content
The Final Brand Kit contains illustrative layouts and example data. Do not publish or treat as facts, services, claims or CTAs:
- `73%`, `+42%`, `94%`, `52%`, `68%`;
- "of buyers choose the brand they recognize first";
- "Lift in brand recall with unified visual identity";
- "Strategy-led digital studio";
- "Brand Discovery", "Digital Experience", "Acquisition Systems";
- "Start your discovery", "Book a call", "By the numbers";
- sample charts, sample business cards and mockup navigation labels.
Only the approved fact list above and approved copy sources may be used.

## 11. Copy and content rails

Source of truth: Final Brand Kit 2026 v2.0 + Advegen Brand Personality v2.0 + Advegen Copywriting Playbook (Advertising, v1.0, October 2026) + Advegen Copy System Prompt v2.0.

The one rule that never bends:
"Do not invent proof, discounts, scarcity, customer results, or guarantees to make the copy more persuasive."

Core principle: "Write for the customer's decision."

Brand Personality voice rules:
- Voice qualities: Confident, Insightful, Clear, Approachable, Professional.
- Explain rather than complicate. Demonstrate rather than exaggerate.
- Challenge assumptions respectfully and with reasoning.
- Use evidence for factual, performance and market claims.
- Make recommendations without promising outcomes outside Advegen's control.
- Keep language direct, human and commercially aware.
- Balance: intelligent, not academic; premium, not inaccessible; creative, not unpredictable; confident, not arrogant.
- Decision filter before publishing: Is it clear and useful? Does it reflect strategic thinking? Can we support the claims? Is the creative expression purposeful? Does it build confidence in Advegen? If any answer is no, revise.

Every copy task starts with the seven-step foundation: objective, audience, offer, differentiator, message, destination, success.

Hard copy rails:
- en-GB spelling.
- No em dashes, exclamation marks, emojis or clickbait.
- No rhetorical questions in headlines.
- No banned hype words: world-class, cutting-edge, best-in-class, leading, revolutionary, game-changing, seamless, synergy, leverage, unlock, elevate, supercharge, disrupt, innovative, passionate, holistic, bespoke, storytelling, journey, ecosystem, empower, next-generation, solutions, offerings, capabilities.
- One H1 per page. One primary action.
- Meta title 50 to 60 characters. Meta description 140 to 160 characters.
- Headlines 3 to 8 words on web.
- Paragraphs 2 to 4 sentences. One idea per paragraph.
- Sentence case for headings. Uppercase only for labels.
- Status terms are exact: In progress, Cohort in preparation, Completed, Open.
- Missing fact: `[NEED: ...]`. Missing evidence: `[NEED: evidence]`. Never fill the gap.
- Never reuse the illustrative stats, services, category labels or CTAs from the Brand Kit mockup (section 10).

Content pillars are locked to five: Brand Breakdown, Marketing Breakdown, Founder Spotlight, Strategy Cheat Sheet, Poll. One pillar and one service per piece.

## 12. Content model lock

- All page copy lives in typed content files under `src/content/` or `src/data/`.
- Components consume typed props or content collections. No page copy hardcoded in `.astro` or `.tsx` components, except short UI microcopy.
- Each page record carries: route, title, description, canonical, OG title, OG description, H1, lede, sections, CTA and internal links.
- SEO data is part of the content model, not an afterthought in the head component.
- Images live in `src/assets/` or `public/`. No remote image dependencies at build time.
- Route, redirect and SEO maps live in `DESIGN_SPEC.md` and `CONTEXT.md`.
- Brand and copy checks run over content files and docs, not only `src/**/*.astro`.

## 13. Stack and repository lock

- Astro 5, static output, per-route `prerender = false` where needed.
- TypeScript strict.
- React islands only, with `client:idle` or `client:visible`.
- Tailwind CSS v4 with `@theme` tokens generated from Final Brand Kit 2026 v2.0.
- Supabase is conditional. Do not install or configure it unless the approved route map requires a database, auth or storage. If not required, record `4.1 N/A` with evidence and use a server form endpoint or approved provider.
- Vercel with `@astrojs/vercel`.
- Preserve `.git/`, `.vercel/`, `.qoder/`, `AGENTS.md`, `STATE.md`, `CONTEXT.md`, `DESIGN_SPEC.md`, `BRAND_AUTHORITY_v2.md`, `SEO_PLAN_v1.md`, this lock and `_design_refs/` during quarantine.
- Legacy branch name is **`legacy-v1`**. `CONTEXT.md` is corrected to match `STATE.md`.
- Never read or import `_legacy/`, `node_modules/`, `.git/` internals, lockfiles, `.astro/`, `dist/` or `.vercel/`. Running git commands is allowed; reading git internals is not.
- No secrets in the repo, client bundle or docs. Env keys only in `CONTEXT.md`; values only in Vercel.
- Stage exact files for commits. Do not use `git add -A` on steps that can pick up `.env*`, `.vercel/`, `_design_refs/`, `_legacy/` or build output.
- Never run the v4 `install.sh` or `install.ps1` after v4.3 is applied. They would restore v4 files and overwrite the lock.

## 14. Security and deployment lock

- Preview gate: all core routes return HTTP 200 on a Vercel preview before production.
- Production gate: Phases 0 to 8.2 are `[x]`, preview passes, and the user explicitly approves `deploy-prod`.
- DNS cutover is a separate step after production passes (8.4).
- Keep the legacy site reachable until cutover. Lower DNS TTL before the switch.
- Rollback: if a core route returns 5xx or fails for more than 15 minutes after cutover, restore the previous DNS target and redeploy the last known good tag.
- Headers: `Content-Security-Policy`, `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` with unused features disabled.
- Forms: server-side validation, spam protection, explicit consent, privacy link, success and error states, fallback route if the provider is down.
- Analytics: none unless approved. Google Analytics, conversion tracking, cookies and any tracking tag require explicit current-turn approval plus consent and privacy review. GoatCounter remains disabled unless explicitly enabled with a privacy review.
- Search Console and Bing Webmaster Tools may be connected only with approval and without adding visitor tracking scripts.
- No third-party script or font added without approval.
- No SEO claim may guarantee rankings, traffic, leads, conversions or AI mentions. Reports use real measured data and a recorded baseline.

## 14A. SEO delivery lock (Website and SEO Plan v1)

- The plan has nine stages: 01 Research and planning, 02 Website creation, 03 Content, 04 Launch and tracking, 05 Google Business Profile, 06 Local SEO, 07 Blogs, on-page and off-page SEO, 08 GEO, 09 Monitor and improve.
- Stage 01 runs before Phase 2. Its outputs are goals and audience, competitor analysis, keyword research, page plan, sitemap and URLs, and keyword mapping. The page list and sitemap require explicit approval before build.
- Stage 02 maps to Phases 2 and 3. Stage 03 maps to the Phase 3 content model. Stage 04 maps to Steps 8.2, 8.3 and 8.5.
- Stages 05 to 09 run after launch under Phase 9. They follow the same one-step, verify, evidence and commit discipline as build steps.
- One primary keyword per page. No keyword stuffing, doorway pages or duplicate pages.
- Google Business Profile: check eligibility first. Online-only businesses do not qualify. Advegen is remote, so record `9.1 N/A` with evidence unless eligibility is confirmed. Never use a false address, claim a fake premises or invent reviews.
- Local SEO: create location pages only for areas actually served and approved. Advegen is remote; default to light local SEO until focus and service areas are confirmed.
- Trust content: case studies, testimonials, reviews and results only from genuine approved material. No invented proof.
- Off-page SEO: no bought links, spam links or fake reviews.
- GEO: no guarantee of an AI mention, ranking, traffic, lead or conversion. Describe Advegen using the fixed brand facts.
- Reports: use real measured data, record the starting baseline and never fabricate metrics.

## 15. Phase model and step ledger v4.3

Keep the v4 phase order. Add the gates and steps below.

| Phase | Step | Name | Added in v4.1 / v4.2 / v4.3 |
|---|---|---|---|
| 0 | 0.0 | Rebrand level and authority lock | New; RB-2 default with Final Brand Kit v2.0 |
| 0 | 0.1 | Snapshot and pre-flight | Existing, branch fixed to `legacy-v1` |
| 0 | 0.2 | Quarantine legacy code | Existing |
| 1 | 1.0 | Brand authority ingestion (Brand Kit v2.0 + Personality v2.0) | New |
| 1 | 1.1 | Prepare compressed reference slices | Existing |
| 1 | 1.2 | Extract `DESIGN_SPEC.md` | Existing |
| 1 | 1.3 | Brand and copy compliance gate (Brand Kit v2.0) | New |
| 1 | 1.4 | SEO research, keyword map and sitemap lock (Stage 01) | New in v4.3 |
| 2 | 2.1 | Clean `package.json` and strict TS | Existing |
| 2 | 2.2 | Design token lock (`@theme`) from Final Brand Kit v2.0 | Existing, brand guard required |
| 2 | 2.3 | Vercel adapter and routing config | Existing |
| 3 | 3.1 | Base layout and grid shell | Existing |
| 3 | 3.2 | Navigation and footer | Existing |
| 3 | 3.3 | Home above the fold and core sections | Existing |
| 3 | 3.4 | Home lower sections and proof/CTA | Existing |
| 3 | 3.5 | Secondary routes and templates | Existing |
| 3 | 3.6 | Responsive and visual parity | Existing, matrix expanded |
| 4 | 4.1 | Data decision and typed Supabase client if required | Existing, made conditional |
| 4 | 4.2 | Forms and server endpoints | Existing |
| 5 | 5.1 | Legacy isolation and dead-code sweep | Existing |
| 5 | 5.2 | Strict type and build check | Existing |
| 5 | 5.3 | Accessibility and contrast check | Existing, WCAG 2.2 AA |
| 5 | 5.4 | Brand, personality and copy audit | New |
| 5 | 5.5 | SEO, redirects, schema and metadata audit | New |
| 5 | 5.6 | Mobile reflow and 200% text audit | New |
| 5 | 5.7 | Performance budget audit | New |
| 6 | 6.1 | View transitions and prefetch | Existing |
| 6 | 6.2 | Form resilience, reduced motion and 404 | Existing |
| 6 | 6.3 | No-JS fallback and keyboard pass | New |
| 7 | 7.1 | `.env.example` and `README.md` | Existing |
| 7 | 7.2 | `ARCHITECTURE.md` | Existing |
| 7 | 7.3 | Brand and copy documentation | New |
| 7 | 7.4 | Deploy and rollback runbook | New |
| 7.5 | 7.5.1 | Code-to-doc parity audit | Existing |
| 7.5 | 7.5.2 | `HANDOFF.md` lock | Existing |
| 8 | 8.1 | Clean production compile | Existing |
| 8 | 8.2 | Vercel env sync and preview smoke test | Existing |
| 8 | 8.3 | Vercel production release and git tag | Existing |
| 8 | 8.4 | DNS cutover and redirect verification | New |
| 8 | 8.5 | Post-launch watch and rollback check | New |
| 9 | 9.1 | Google Business Profile eligibility and setup | New in v4.3 |
| 9 | 9.2 | Local SEO | New in v4.3 |
| 9 | 9.3 | Blogs, on-page and off-page SEO | New in v4.3 |
| 9 | 9.4 | GEO | New in v4.3 |
| 9 | 9.5 | Monitor and improve | New in v4.3 |

45 steps total. Session limit stays 3 steps.

## 16. Definition of Done

A phase is not `[x]` until its exit evidence is in `STATE.md`.

### Build
- `npm run check` passes with zero errors.
- `npm run build` passes with zero warnings.
- Zero `TODO`, `FIXME`, lorem ipsum or stubbed handlers.
- No unused dependency, package or env key.

### Brand
- Every colour is a locked Final Brand Kit v2.0 token: `#3D1A54`, `#240E33`, `#F5B82E`, `#9A6B00`, `#1A1622`, `#F4EFF8`, `#FAF8FC`, `#5A2B7A`, `#1E6B6B`, `#B83A3A`, `#FFFFFF`.
- No retired v1 palette value appears in new code or content.
- Approved contrast pairings pass and no text is below WCAG 2.2 AA.
- Fonts are Boldonse (display), Playwrite US Trad (short cursive accents) and Plus Jakarta Sans (body, UI, labels); no fourth typeface.
- Logo is supplied artwork, with 50% inner delta margin and 16px/6mm minimum; no rotation, shadow, outline or legacy recolouring.
- Rounded containers follow approved radius tokens; no arbitrary radius; no gradients, shadows, glow or blur.
- Logo tile, cards, inputs and buttons follow the approved rounded system; no forced 0px radius.
- No custom cursor; no mockup example stats, services or CTAs published.
- Brand guard script passes.

### Copy
- Brand Personality v2.0 voice and decision filter pass.
- Copy System self-audit passes.
- No banned word, em dash, exclamation mark or emoji.
- Every fact is in the fact base or tagged `[NEED]`.
- Meta lengths, one H1, one action, descriptive links and alt text pass.
- No invented proof, client, metric, quote or urgency.
- No Brand Kit mockup copy or sample statistics.

### Layout and accessibility
- Widths tested: 320, 360, 390, 414, 768, 844 landscape, 1024, 1280, 1440.
- 200% root text at 320 to 767: no horizontal scroll, no clipped content.
- No unclipped descendant outside the viewport.
- WCAG 2.2 AA contrast.
- Keyboard, focus visible, skip link, landmarks, heading order.
- Touch targets 44 x 44 CSS px for controls.
- Reduced-motion and no-JS fallbacks work.

### SEO and migration
- Stage 01 outputs are approved: goals and audience, competitor analysis, keyword research, page plan, sitemap, URLs and keyword mapping.
- One primary keyword per page; no keyword stuffing, doorway pages or duplicate pages.
- Every legacy route has a 301 or a documented replacement.
- No 404 on internal links.
- Canonical, title, description, OG title, OG description, sitemap, robots and JSON-LD.
- Legal pages (privacy, terms), contact, thanks, 404 and Brandvegen are present.
- Existing URL equity is preserved or intentionally mapped.
- Redirect map is tested.
- No ranking, traffic, lead, conversion or AI mention guarantee.
- Analytics and tracking are approved or absent. No fabricated metrics.
- Trust content, case studies, testimonials and reviews use genuine approved material only.

### Performance
- Mobile Lighthouse: Performance >= 90, Accessibility 100, Best Practices >= 95, SEO 100.
- LCP <= 2.0 s on mobile 4G.
- CLS <= 0.1.
- INP <= 200 ms.
- Initial JS <= 80 KB gzip per route.
- CSS <= 40 KB gzip.
- Images in AVIF or WebP with width and height, lazy below the fold, LCP image preloaded.
- Fonts self-hosted WOFF2, subset, swap.

### Deploy
- Preview returns 200 on every route.
- Production returns 200 on every route.
- DNS cutover verified with HTTPS and canonical redirects.
- Git tag `v2.0.0-advegen` created.
- `CONTEXT.md` records preview URL, production URL and release.
- 24-hour post-launch watch has no core route failure.

## 17. Input protocol for all future input

Every prompt must be classified before work starts.

| Input | Mode | Behavior |
|---|---|---|
| `init`, `start`, `go`, `next`, `run` | EXECUTE | Read the lock, state and context. Execute only `ACTIVE_STEP` |
| `auto-phase` | EXECUTE | Sequential atomic steps until phase ends or 3 steps |
| `status` | AUDIT | Report phase, step, blockers, next verify. No edits |
| `copy <mode>` | COPY | Use copy rule. No code edits unless asked to write content files |
| `design` | DESIGN | Read `DESIGN_SPEC.md` and at most one slice. No edits unless step is active |
| `audit` | AUDIT | Read-only gate. Report pass/fail and blockers. No edits |
| `rebrand RB-0..RB-3` | CHANGE | Set rebrand level, require assets, update `CONTEXT.md` and `STATE.md` |
| `deploy-preview` | OPS | Clean build and preview deploy |
| `deploy-prod` | OPS | Requires Phases 0 to 8.2 and explicit approval |
| `rollback` | OPS | Two-strike rollback or redeploy last good tag |
| `pause` | CONTROL | Stop after current step. No new work |
| `question` | QUESTION | Answer only. No file edits |
| Any ambiguous prompt | CLASSIFY | Ask one question or state `[ASSUMPTION: ...]` if safe |

### Input Lock format

Before any edit or command, output this block, maximum 90 tokens:

```
INPUT LOCK
Mode: <EXECUTE|COPY|DESIGN|AUDIT|OPS|CHANGE|QUESTION>
Phase/Step: <ID or N/A>
Read: <files read>
Write: <exact files>
Plan: <max 3 bullets, max 10 words each>
Verify: <exact command or evidence>
Risk: <brand|copy|scope|deploy|none>
```

For copy tasks, append the 6-line `VOICE LOCK` from the copy rule.

No greetings, no preamble, no post-step essay.

### One input, one atomic outcome

If a prompt asks for multiple independent things, list the queue and execute the first atomic one. Do not bundle. `auto-phase` is the only exception, capped at 3 steps.

### Read discipline

- Read `STATE.md` and `CONTEXT.md` first.
- Read only files in the active step scope.
- One image maximum, only in Phase 3.
- Never re-read raw PDFs after `DESIGN_SPEC.md` exists.
- Never read `_legacy/`, `node_modules/`, lockfiles or `.git/` internals.
- Prefer `CONTEXT.md` and `DESIGN_SPEC.md` over directory scans.

### Approval gates

Explicit current-turn approval is required before:
- changing the rebrand level or Brand Kit;
- changing the stack, adding a dependency or package manager;
- adding, deleting or renaming a route, or approving the Stage 01 sitemap, page list or keyword map;
- changing service architecture, facts, claims or team data;
- changing copy voice, tagline or logo;
- adding Supabase, a database, auth or storage;
- collecting a new personal data field;
- adding analytics, Search Console, Bing Webmaster Tools, conversion tracking or a third-party script;
- deleting `_legacy/`, a branch, a backup or a tag;
- `deploy-prod` or DNS cutover;
- changing this lock.

Approval does not persist across turns or scope. A previous yes is not a new yes.

## 18. Verification and commit protocol

- Run the step's verification command before marking `[x]`.
- Record the exact command and result in `STATE.md` under the step.
- If it fails, fix only the reported error.
- Second failure: `git checkout -- .`, log under `BLOCKERS`, stop.
- Stage exact files in scope. No `git add -A` when untracked secrets, `_legacy/`, `_design_refs/`, `.vercel/` or build output may exist.
- Commit message: `step(<ID>): <short description>`.
- Update `CONTEXT.md` if files, routes, packages, env keys or deploy state changed.
- `STEPS_IN_SESSION` increments. At 3, print:
  `SESSION CHECKPOINT REACHED. Open a fresh Qoder chat (keep Auto model) and send: next`

## 19. Change control and versioning

- Framework version: `v4.3`.
- Brand kit: Final Brand Kit 2026 `v2.0`.
- Brand personality: `v2.0`.
- Copy system: `v2.0`.
- SEO plan: Website and SEO Plan `v1`.
- Design spec: `v1` after Step 1.2.
- Site release: `v2.0.0-advegen`.
- Any change to this lock requires a `CHANGE` input with reason, impact, rollback and version bump.
- Record changes in `LOCK_CHANGELOG` at the end of this file.
- No silent edits to locked rails.

## 20. Master prompt for any AI chat

Paste this at the top of a new chat, then send the task.

```
You are operating under ADVEGEN REBUILD FRAMEWORK LOCK v4.3.
Read order: ADVEGEN_REBUILD_LOCK_v4.3.md, BRAND_AUTHORITY_v2.md, SEO_PLAN_v1.md, AGENTS.md, .qoder/rules/*.md, STATE.md, CONTEXT.md, then DESIGN_SPEC.md only for design work.
Precedence: compliant user instruction > LOCK v4.3 > Final Brand Kit 2026 v2.0 + Brand Personality v2.0 + Copy Playbook v1.0 + Copy System v2.0 + Website and SEO Plan v1 > DESIGN_SPEC > v4 files > legacy reference > AI assumptions.
Rules: one active step only. Output an INPUT LOCK of 90 tokens or fewer with Mode, Phase/Step, Read, Write, Plan, Verify, Risk. Execute only that step. Verify. Record evidence. Update STATE.md and CONTEXT.md. Commit exact files. Stop.
Never read or import _legacy/, node_modules/, lockfiles or .git/ internals. One image maximum in Phase 3. No raw PDFs after DESIGN_SPEC.md.
Never invent proof, clients, metrics, quotes or urgency. No em dashes, emojis, gradients, shadows or custom cursor. Use the Final Brand Kit v2.0 palette, logo rules and rounded surface tokens. Do not use Brand Kit mockup stats, services or CTAs. Follow SEO_PLAN_v1.md for the nine-stage roadmap. Never add analytics, tracking, routes or claims without approval. Never guarantee rankings, traffic, leads, conversions or AI mentions.
If a rail, asset, approval or fact is missing, stop, state the rail, use [NEED: ...] or log a blocker, and propose the compliant option.
Output: INPUT LOCK, then the single step, then verification evidence, then STATE/CONTEXT update, then stop.
```

## 21. Applying v4.3 over v4.2, v4.1 or v4

1. Extract the v4 zip into the rebuild root if not already done.
2. Before running `install.sh` or `install.ps1`, snapshot the root and confirm whether `AGENTS.md` or rules already exist. The installers overwrite files.
3. Copy `ADVEGEN_REBUILD_LOCK_v4.3.md`, `BRAND_AUTHORITY_v2.md` and `SEO_PLAN_v1.md` to the root; remove or archive `ADVEGEN_REBUILD_LOCK_v4.1.md` and `ADVEGEN_REBUILD_LOCK_v4.2.md`.
4. Replace `BOOTSTRAP_PROMPT.txt` with the v4.3 version.
5. Replace `STATE.md` with the v4.3 ledger (45 steps).
6. Replace `AGENTS.md`, `CONTEXT.md`, `DESIGN_SPEC.md` and all three `.qoder/rules/*.md` files with the v4.3 versions.
7. Confirm `REBRAND_LEVEL` is RB-2 and record the open items: vector logo artwork, radius scale, hairline token, logo colour decision, philosophy/category confirmation, Google Business Profile eligibility, local SEO focus and analytics approval.
8. Do not run the old installers again after this. Keep a copy of the v4 originals in `_v4_archive/` if desired, excluded from build and deploy.
9. Start with `next`. Step 0.0 confirms the RB-2 lock and assets.

## 22. LOCK_CHANGELOG

- **v4.1 (15 Dec 2026):** Added analysis of v4, precedence, rebrand levels, brand rails, copy rails, content model, conditional Supabase, expanded audit and cutover steps, input protocol, approval gates, Definition of Done, master prompt and apply steps.
- **v4.2 (15 Dec 2026):** User supplied Final Brand Kit 2026 v2.0 (new A-delta logo, Royal Purple/Saffron system) and Brand Personality v2.0. Applied as an RB-2 identity rebrand change. Replaced the v1 palette with the v2.0 token set, added contrast governance and semantic tokens, replaced logo suite and protection rules, retired the blanket 0px radius rule for the kit's rounded surface language, added personality voice and decision filter to copy rails, marked Brand Kit mockup stats/services/CTAs as non-approved, and opened confirmations for typography, radius scale, hairline token, vector artwork, font licences, philosophy and category noun.
- **v4.3 (15 Dec 2026):** User supplied the Website and SEO Plan v1. Added the text extract `SEO_PLAN_v1.md`, the nine-stage SEO delivery lock in section 14A, Stage 01 as Step 1.4, and post-launch SEO as Phase 9 with Steps 9.1 to 9.5. Added analytics, Search Console, Bing and conversion-tracking gates, no ranking or AI mention guarantees, genuine trust content rule, Google Business Profile eligibility check, local SEO condition and 45-step ledger. Framework precedence and master prompt updated.
