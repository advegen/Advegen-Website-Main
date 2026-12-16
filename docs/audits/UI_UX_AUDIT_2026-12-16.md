# UI and UX Audit

Date: 16 Dec 2026
Scope: 20 routes and utility pages, widths 320, 390, 768 and 1440, built static output and production hosts.
Method: Playwright layout and accessibility sweep (80 route and width contexts), Lighthouse 13.8.0 mobile and desktop, keyboard and screen-reader semantics review, copy and brand rail review.

## Summary

Layout stability, hierarchy, contrast and accessibility scores are strong. There is one H1 per route, no missing image alt text, no horizontal overflow at the tested widths, no console errors, a skip link, focus-visible outlines and reduced-motion support. One accessible-name mismatch was fixed on the sidebar brand link. Remaining issues are content and product-readiness gaps rather than layout defects.

## Scores and measurements

- Lighthouse mobile: Performance 100, Accessibility 100, Best Practices 100, SEO 100 on audited routes.
- Lighthouse desktop: Accessibility 100, Best Practices 100, SEO 100. One run reported `label-content-name-mismatch` on `a.side-brand` with `aria-label="Advegen home"` against visible text "Advegen Pakistan, remote". Fixed by removing the override so the visible text is the accessible name.
- LCP: 0.9 to 1.2 seconds on mobile, about 0.2 seconds on desktop. TBT 0, CLS 0.
- 80 Playwright contexts: zero horizontal overflow, exactly one H1 per route, zero missing alt attributes, zero console or page errors, `lang en-GB`, meta descriptions 140 to 160 characters, canonical present, skip link present.
- All interactive controls meet 44 px targets except inline text links in consent sentences, which fall under the WCAG 2.2 AA 2.5.8 inline-text exception.
- Brand Analyzer checkboxes are visually hidden 1x1 inputs with 44 px labels and clear checked states.

## Findings

| ID | Severity | Finding | Status |
| :--- | :--- | :--- | :--- |
| UX-01 | Medium | Accessible name mismatch on the sidebar brand link in desktop Lighthouse | Fixed in `SideNav.astro`; re-test on preview |
| UX-02 | Medium | Landing H1 "Is your brand working?" is a rhetorical question. Owner directed this line, while the copy rail prefers statement headings | Flagged, owner decision, not changed |
| UX-03 | Medium | Contact and waitlist forms cannot complete because `FORM_PROVIDER_URL` is unset; they return 503 with phone, WhatsApp and LinkedIn fallback | Known limitation, backend plan covers provider delivery |
| UX-04 | Low | Hero logo was a 1000 x 1000 JPEG displayed at 76 to 98 px, causing avoidable image transfer | Fixed: added 256 px hero file and 64 px nav, footer and favicon files |
| UX-05 | Low | Proof sections carry status labels and permission-pending states but no approved case-study detail or portraits | Content dependency, requires owner assets and permission |
| UX-06 | Low | No published email address; contact relies on phone, WhatsApp, LinkedIn and the form | Confirm business email with owner |
| UX-07 | Info | No analytics or conversion tracking, so user behaviour cannot be measured | Approval required; no tracking installed |

## Strengths

- Clear positioning: creative marketing agency doing branding, Pakistan remote.
- Typed content and consistent status labels: In progress, Cohort in preparation, Completed community project, Open.
- Sidebar workspace navigation with icon labels, mobile sticky pill navigation and clear current-page state.
- Contact form has inline validation, draft persistence, error fallback and direct contact routes.
- Brand Analyzer runs locally with no upload or storage and gives immediate feedback.
- Reduced-motion and no-JS fallbacks work across navigation, FAQ and native forms.
- Palette and type system follow the approved brand kit, with no gradients, shadows, glow, blur or glass effects.

## Creative agency fit

Strong: services, process, team, partner list, status-led proof, Brandvegen facts and practical contact options all read as an agency site rather than a generic template. The local Brand Analyzer is a useful lead tool.

Gaps to close before growth work:

1. Live form delivery and a confirmed reply channel.
2. Approved case studies with permission, outcomes and images. Do not add metrics until real measured results are approved.
3. Vector logo and approved partner logos.
4. Portraits or a consistent team visual treatment if owner supplies assets.
5. A short, approved primary heading for the landing page if the owner wants to follow the statement-heading rail.
6. Email address publication decision and a documented response time expectation only if the owner commits to it.

## Recommended tests

- Re-run Lighthouse on preview after deploy to confirm UX-01 and UX-04.
- Run axe-core and manual screen-reader checks on the form error summary and Brand Analyzer results.
- Test zoom at 200 percent and 400 percent on the form and analyzer.
- Add visual regression snapshots for the four tested widths.
- Test the form with a staging provider before launch.
