# Package Plan

**Status:** Internal working document v1.0, 15 December 2026
**Visibility:** Internal only. This file records scope logic and quote structure. It must not be published, and no part of it creates a public price list.
**Owner:** Advegen

---

## 1. Purpose

Advegen does not sell fixed packages. This plan defines the equivalent: how a discovery call becomes a scoped, priced quotation that fits the client's budget. It exists so every engagement is scoped the same way, and so the website never shows packages, prices or sliders.

## 2. Public rule

- The main site shows the service list and a single call to action: book a discovery call.
- The site shows no package names, no prices, no pricing sliders, no calculated estimates and no comparison tables.
- Every quote is produced after a discovery call and states exactly what is included and what is not.

### Public service list (as confirmed 15 December 2026)

| Type | Items |
|---|---|
| Core services | Branding, SEO, Content |
| On demand | UI/UX, graphics, video editing |
| Condition | Content Creation is on demand only and is not covered by core services |

### `/services/` page brief (for execution)

- One H1, one primary action: book a discovery call.
- Three core service pillar rows (Branding, SEO, Content) with three bullet points each, then an "On demand" block listing UI/UX, graphics and video editing plus content creation and creative work, with a clear note that Content Creation is on demand and not covered, and a transparent quote.
- A short "How quoting works" strip: discovery call, pain points and deliverables identified, written quote shaped to budget.
- Brand Kit v2.0 surface: Lilac Paper ground, White or Soft Lilac Tint rounded cards, Royal Purple headings, Charcoal Ink body, Saffron used as fill with Charcoal text, no gradients, shadows or glass. Radius scale is 4/7/11/18/29px plus pill and the hairline token is `#E4E2E7`.
- No prices, no package labels, no "starting from" figures.

## 3. Engagement flow

| Step | Name | What happens | Output |
|---|---|---|---|
| 1 | Discovery call | Identify pain points, goals, constraints, budget range, timeline | Short call notes: pain points and candidate deliverables |
| 2 | Deliverables definition | Turn pain points into named deliverables and a scope boundary | Deliverables list plus explicit out-of-scope list |
| 3 | Quote | Price the scope to the client's budget; state assumptions, timeline and payment terms | Written quotation and proposal |
| 4 | Agreement | Client accepts in writing; deposit where agreed | Signed agreement or written acceptance |
| 5 | Delivery | Work follows the agreed scope and Advegen Method process: Discovery, Strategy, Execution, Refinement | Deliverables and review points |
| 6 | Refinement | Agreed review rounds within scope; changes are re-quoted | Final handover and closing notes |

## 4. Discovery call standard

Every discovery call is designed to:

1. Identify the client's pain points in the client's own words.
2. Identify the deliverables that address those pain points, and the deliverable that does not.
3. Confirm budget range and timeline without inventing discounts, scarcity or deadlines.
4. Apply the five filters of The Pillar Doctrine before recommending a scope: strategy, memorability, longevity, future-oriented, market-based.
5. Tell the client clearly when a request is out of scope, on demand, or not covered.

Call notes are internal records. Only approved facts go into proposals. Never promise rankings, traffic, leads, conversions, revenue or AI answer mentions.

## 5. Quote anatomy (required fields)

Every quotation includes:

- Client name and date, with a validity period: `[NEED: validity period]`
- Pain points as understood
- Deliverables included, written as named outputs
- Out of scope
- Client responsibilities and required inputs
- Timeline and milestones, with dependencies named
- Fee, currency, payment schedule and deposit: `[NEED: currency and terms]`
- Assumptions and exclusions
- Third-party costs, if any
- Offline process reference: `[NEED: add real process/portfolio links only when permission is cleared]`

Where the budget cannot cover the necessary deliverables, the quote states what can be delivered at that budget, or says the scope does not fit. It never pads the scope to reach a number.

## 6. Service scope guides

These guides define the deliverable categories a quote can draw from. They are not fixed packages.

### Branding

Draws on the three engagement shapes: brand intelligence and audit; brand strategy development; complete brand transformation. Typical deliverable categories `[NEED: confirm final approved list]`: audit findings, strategic position, identity direction, guidelines, rollout. Process always follows Discovery, Strategy, Execution, Refinement.

### SEO

Draws on `[NEED: confirm approved SEO deliverable list]`: technical review, keyword and intent map, on-page work, content outline, measurement setup. Never guarantee rankings, traffic or AI answer mentions.

### Content

Draws on `[NEED: confirm approved content deliverable list]`: content map, editorial direction, production briefs, review and schedule. Content Creation is on demand only and is not covered; it must be named separately in a quote when the client requests it.

### On-demand add-ons

UI/UX, graphics and video editing. Rules:

- Offered only when the client asks, or when the discovery call identifies a need.
- Always quoted as a named line or separate scope.
- Never assumed to be included in a core service.
- Content Creation follows the same rule and is marked as not covered by core services.

## 7. Budget-fit rules

- Price the scope to the client's stated budget, not above it to protect margin.
- If the budget is below the smallest honest scope, say so and offer a smaller scope or a waitlist.
- Do not publish or state a minimum engagement value `[NEED: confirm if a minimum exists]`.
- Do not use fake deadlines, fake limited slots or fake discounts.
- Scope changes always go through a re-quote.

## 8. Governance

- Quote owners: `[NEED: role or name who approves quotes]`.
- Discounts and free work: `[NEED: owner approval rule]`.
- Any change to the service list, the on-demand list or the public page must follow the change control in `GOVERNANCE_POLICIES.md`.
- Pricing records and actual quote values stay out of public repos and are never committed to the site source.

## 9. Free Landing Page Program (separate track)

The free landing page is not a package and is not sold.

- It runs as a waitlist only. No number of pages per month and no fixed frequency is published.
- Terms are in `TERMS_OF_SERVICE.md` section 17.
- Selection, eligibility and scope remain `[NEED]`; do not publish any claim of quantity or timing.

## 10. Open placeholders

| # | Placeholder | Owner |
|---|---|---|
| K1 | Quote validity period | Owner |
| K2 | Currency, deposit and payment terms | Owner |
| K3 | Final approved deliverable lists for Branding, SEO, Content | Owner |
| K4 | Minimum engagement value, if any | Owner |
| K5 | Quote approver and discount rule | Owner |
| K6 | Public proof links, only after written permission | Owner |
