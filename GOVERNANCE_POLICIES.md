# Governance Policies

**Status:** Internal working document v1.0, 15 December 2026
**Visibility:** Internal. Do not publish. Keep personal data, contracts, credentials and commercial terms out of this file and out of public repos.
**Owner:** Advegen. Final approval sits with Muhammad Ali, Founder, unless delegated in writing.
**Framework:** `ADVEGEN_BRAND_KIT_AND_UI_QC_v4.7.1.md` (active single source of truth; superseded locks v4.1 to v4.6 archived in `docs/archive/`), `BRAND_AUTHORITY_v2.md`, `.qoder/rules/advegen-copy.md`, `TERMS_OF_SERVICE.md`, `PRIVACY_POLICY.md`, `PACKAGE_PLAN.md`, `CONTEXT.md`.

---

## 0. How these policies work

These policies collect every decision, gate and rule that governs Advegen's website, brand, content, data and releases. Where a policy conflicts with `ADVEGEN_BRAND_KIT_AND_UI_QC_v4.7.1.md`, the active authority wins until it is amended by an approved CHANGE. Precedence follows the authority: compliant current user instruction, then LOCK v4.7.1, then Final Brand Kit 2026 v2.0 and Brand Personality v2.0 with the Copy Playbook and Copy System, then Website and SEO Plan v1, then approved `DESIGN_SPEC.md`, then legacy reference, then AI assumptions.

| ID | Policy | Applies to |
|---|---|---|
| GV-01 | Brand governance | Palette, logo, type, philosophy, tagline |
| GV-02 | Content and copy governance | All public words and claims |
| GV-03 | Proof and permissions governance | Case studies, brand names, stats, team facts |
| GV-04 | Website, code and release governance | Repos, CI, Vercel, routes, dependencies |
| GV-05 | Data and privacy governance | Personal data, forms, analytics, retention |
| GV-06 | Pricing and promotion governance | Quotes, packages, waitlist |
| GV-07 | Third-party, licence and AI governance | Providers, fonts, assets, AI drafts |
| GV-08 | Change control and approvals | Every gated change |
| GV-09 | Incident response | Breach, outage, wrong claim, defacement |

---

## GV-01 Brand governance

1. **Source of truth.** `BRAND_AUTHORITY_v2.md` is the working text of Final Brand Kit 2026 v2.0 and Brand Personality v2.0. Nothing in the site, social, ads or proposals may contradict it.
2. **Category and voice.** Advegen is a creative marketing agency doing branding. Tagline: "Branding built on strategy." is the sole permanent signature. Philosophy: The Pillar Doctrine. Retired: "strategy-first branding company", "studio, not agency", "Understand before creating."
3. **Palette.** Only the v4.7.1 tokens: Royal Purple `#3D1A54`, Deep Plum `#240E33`, Saffron Yellow `#F5B82E`, Ochre `#8A5E00` (>=4.5:1 on light tinted `#FFF9EC` and `#FAF8FC`), Cream `#FFF9EC`, Charcoal Ink `#1A1622`, Ink Black `#0F0D14`, Soft Lilac Tint `#F4EFF8`, Lilac Paper `#FAF8FC`, Velvet Violet `#5A2B7A`, Gray Muted `#5F5B66`, Gray Dark `#322E3B`, Brick Red `#B83A3A` (error only), White `#FFFFFF`. Deep Teal is removed and banned; `#FF9900` is banned; no v1 hex values.
4. **Themes.** `light-yellow` default uses `--bg: #FFFFFF` and `--surface: #FFF9EC`; `light-purple` uses `--bg: #FAF8FC` and `--surface: #FFFFFF`; `purple-dark` uses `--bg: #240E33`, `--surface: #3D1A54` and `--accent-2: #5A2B7A`.
5. **Surface.** Flat and editorial. No gradients, shadows, glow, blur, glass, 3D or bevels. Rounded containers use the locked radius scale `4 / 7 / 11 / 18 / 29px` plus pill; the hairline token is `#E4E2E7`.
6. **Logo.** Official artwork only, three official lockups, 50 per cent inner delta clear space, 16 px digital or 6 mm print minimum. Never redraw, retype, recolour, stretch, skew, outline or rotate. SVG vector logo artwork remains `[NEED: vector logo artwork]` as an open launch gate.
7. **Motion.** Animates only `transform`, `opacity` and colour, with a reduced-motion fallback. No custom cursor, no scroll-jacking.
8. **Amendment rule.** Any change to palette, logo, philosophy or tagline needs explicit current-turn owner approval, then a recorded entry in the approvals log in `CONTEXT.md`. No silent edits.

## GV-02 Content and copy governance

1. **Rails.** Follow the copy rails in `.qoder/rules/advegen-copy.md`: en-GB spelling, no em dashes, no exclamation marks, no emojis, no rhetorical questions in headlines, one H1, one primary action, sentence case headings, exact status terms.
2. **Claims.** Use evidence for factual, performance and market claims. Never guarantee rankings, traffic, leads, conversions, revenue or AI answer mentions. Never invent proof, clients, results, metrics, quotes, awards, discounts, scarcity or deadlines.
3. **Banned words.** Respect the banned word list in the copy rule. Do not reintroduce retired v1 jargon or Brand Kit mockup copy, mockup stats or mockup service names.
4. **Titles.** Page titles follow the decluttered naming decision, for example "What we think branding is" becomes a declarative page title where required. No rhetorical question headlines.
5. **Review.** Every new page passes a copy check against the rules and a fact check against `BRAND_AUTHORITY_v2.md` before release. A page is not done until `STATE.md` verification evidence is recorded.

## GV-03 Proof and permissions governance

1. **Written permission first.** Never publish a client brand name, logo, metric, quote or case study without written permission from that brand. Permission is recorded per brand in the approvals log with date and scope.
2. **Current register.** The following brands exist as proof-of-concept work and are **not yet cleared for publication**: Yuka Coffee, Crumble, Emplowise, Alfaaz, D I S C R E E T, Cortex AI. Until cleared, show them nowhere, including alt text, testimonials, meta data and social.
3. **Partners and wishlist.** "Our partners" and "Who we want to work with" name organisations only where the relationship is true or the page is clearly labelled as a wishlist and open invitation with no implied relationship.
4. **Expert tips.** Do not attribute tips to named real experts without their consent. Use original in-house notes.
5. **Stats.** Never publish invented live stats, including team scorecards. Only manually maintained, true facts approved by the owner.
6. **Brandvegen.** Do not publish enrolment claims, dates, prices or outcomes until Abdul Hadi confirms them. Stage descriptions as agreed on 15 December 2026 are approved; delivery claims are not.
7. **Team pages.** Individual member pages are the active five-profile roster at `/team/fatima/`, `/team/kanza/`, `/team/awais-fahad/`, `/team/uzair-ahmad/` and `/team/syed-imad-alam/`. Retired three-member routes are removed. Members carry owner-supplied roles, focus areas, archetypes, one-line taglines and biographies; Kanza's role is pending final owner confirmation. Portraits remain `[NEED: owner inputs]`. Profiles for Muhammad Ali, Tooba Sheikh and Abdul Hadi are queued in commented source in `src/content/teamProfiles.ts` and are not rendered until approved.

## GV-04 Website, code and release governance

1. **Stack.** Astro, TypeScript strict, Tailwind with Decision Ledger design tokens and vanilla TypeScript modules. Any stack or dependency change requires explicit approval (GV-08).
2. **Hosting.** Vercel. The site runs on Hobby (`$0`) during build and pre-launch. Moving to Vercel Pro is a launch gate: before any payment, consult booking or commercial launch, the project must be on Pro (`±$20 per month plus seats`). Hobby must not be used for commercial production.
3. **Routes and SEO.** Adding, deleting or renaming a route, or approving the sitemap, page list or keyword map, requires approval. Follow `SEO_PLAN_v1.md` sequencing. Every old live route gets a 301.
4. **Previews and production.** Core routes return HTTP 200 on a preview before production. Production deploy and DNS cutover each require explicit approval in the current turn. Keep the legacy site reachable until cutover.
5. **Secrets.** No secret in the repo, docs or client bundle. Environment variable keys only in `CONTEXT.md`; values only in Vercel. Form delivery remains open as RG-01 (`FORM_PROVIDER_URL`); endpoints return HTTP 503 with a direct-contact fallback until an approved provider is configured, and provider values are never invented.
6. **Quality gates.** Accessibility (axe, keyboard, contrast), performance budgets and reduced-motion checks pass before release.
7. **Analytics.** No analytics, tracking, Search Console, conversion tracking or third-party script without documented approval and a Privacy Policy update.

## GV-05 Data and privacy governance

1. **Minimal data.** Collect only what a purpose needs. Adding a new personal data field requires explicit approval.
2. **Policy alignment.** Every form, waitlist and intake flow matches `PRIVACY_POLICY.md`. If the practice changes, the policy changes first.
3. **Custody.** Personal data stays in the approved tools, never in public repos, issue threads or public docs.
4. **Retention.** Follow the retention table in the Privacy Policy once its `[NEED]` values are confirmed. Delete or anonymise data when no longer needed.
5. **Access.** Give access by role only and remove it when the role ends.
6. **Local law.** Confirm the governing data protection law and regulator for Pakistan and any market served before launch: `[NEED: legal review]`. Legal review and placeholder clearance remain open launch gates; `/terms/` and `/privacy/` stay draft-safe summaries with a visible notice and `noindex` until approved.

## GV-06 Pricing and promotion governance

1. **No public prices.** No packages, prices, sliders or estimates on the main site. Quotes follow `PACKAGE_PLAN.md`.
2. **Quotes.** Discovery call identifies pain points and deliverables, then a written quote is set to the client's budget. Scope changes are re-quoted.
3. **Free Landing Page Program.** Waitlist only. Never publish a number of pages per month, a frequency, a countdown or a limited-slot claim. Terms live in `TERMS_OF_SERVICE.md` section 17.
4. **No invented urgency.** No fake deadlines, fake scarcity, fake discounts.

## GV-07 Third-party, licence and AI governance

1. **Providers.** Record each provider's purpose and data handling in `CONTEXT.md` and in the Privacy Policy provider list before launch.
2. **Licences.** Use only licensed assets. Boldonse and Plus Jakarta Sans are SIL Open Font License 1.1 with licence files saved in `assets/fonts/source/`. Playwrite US Trad was retired from the site on 16 December 2026 and its archive files remain under `assets/fonts/`. League Spartan, Manrope and Playwrite US Trad are explicitly banned. SVG vector logo artwork remains `[NEED: vector logo artwork]` as an open launch gate. Keep an asset manifest with source and licence.
3. **Open-source.** Respect licences and attribution requirements.
4. **AI drafts.** AI may draft, but a human approves every published word, image and claim. AI output is checked against the copy rails, brand facts and the no-invented-proof rule. Never paste secrets, personal data or client confidential material into prompts.

## GV-08 Change control and approvals

1. **Gated changes.** The following require explicit current-turn approval: changing the rebrand level or Brand Kit; changing stack, dependencies or package manager; adding, deleting or renaming a route or approving the sitemap and keyword map; changing service architecture, facts, claims or team data; changing copy voice, tagline or logo; adding a database, auth or storage; collecting a new personal data field; adding analytics or third-party scripts; deleting legacy, branches or backups; production deploy or DNS cutover; changing the lock.
2. **Approval does not carry over.** A previous yes is not a new yes. Approval is scoped to what was approved.
3. **Recording.** Every approval is recorded in the approvals log in `CONTEXT.md` with date, scope and decision. Every lock change is recorded in `LOCK_CHANGELOG`.
4. **One thing at a time.** Execute the active step only. Do not bundle independent changes.

## GV-09 Incident response

1. **What counts.** Suspected data breach, exposed secret, site outage, defacement, wrong claim published, wrong price quoted, unauthorised deploy, missing permission.
2. **First hour.** Contain the issue, stop the bleeding, preserve evidence, tell the owner.
3. **Assess.** Decide if personal data or client rights are affected, and whether law requires notification.
4. **Fix and communicate.** Correct the cause, restore service, notify affected people where required, update the Privacy Policy or terms if practice changed.
5. **Record.** Add a short incident note to `CONTEXT.md`: date, what happened, impact, fix, follow-up. Review whether a policy needs changing.

---

## Review and status

- Review this file at each major release and whenever the lock, brand kit or policies change.
- This document is internal. It does not create rights for third parties.
- Placeholders in this file and in the legal drafts are tracked in `CONTEXT.md` and must be cleared before launch.
