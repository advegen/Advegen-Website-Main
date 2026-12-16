# Creative Agency and Tech Stack Review

Date: 16 Dec 2026
Scope: site positioning and content readiness for a creative marketing agency, stack health, testing coverage and operational readiness.

## Creative agency fit

### Strengths

- Clear category and offer: branding, SEO and content, with on-demand UI/UX, graphics and video editing.
- Process is explicit: Discovery, Strategy, Execution, Refinement.
- Team and partner information is present and structured.
- Proof uses exact status labels instead of invented metrics.
- Brand Analyzer gives a lightweight interactive lead tool without collecting data.
- Contact routes cover phone, WhatsApp and LinkedIn while the form provider is pending.

### Content and asset gaps

1. No live form delivery or confirmed business email.
2. No approved case-study detail, outcomes or client imagery. Publication permission is still pending.
3. Only a raster logo; vector artwork and approved partner logos are missing.
4. No team portraits; profiles rely on text and icons.
5. No approved analytics or conversion measurement.
6. Landing H1 is a rhetorical question, which conflicts with the general statement-heading rail but follows owner direction.
7. Canonical and sitemap host is `https://advegen.com`; the custom domain is not yet cut over, so canonical URLs point to the legacy host and should stay consistent with the launch decision.
8. GitHub Pages legacy site remains live at the old URL and should be retired or redirected at cutover.

## Tech stack review

| Layer | Current | Assessment |
| :--- | :--- | :--- |
| Framework | Astro 5.18.2, static output | Fits a content site with a small server function; simple to host and test |
| Hosting adapter | `@astrojs/vercel` 9.0.5 | Works for static and serverless routes; needs major upgrade with Astro |
| Styling | Tailwind CSS 4.3.5 with `@theme` tokens | Token-driven and small CSS output |
| Validation | Zod 3.25.76 | Solid API, but outdated major with memory exhaustion advisory |
| Types | TypeScript 5.7.2 declared, 5.9.3 installed, strict | Good; align declared and installed versions |
| Runtime | Node 22 engine, Node 24 on Vercel | Fine; local Node 26 warning observed in an earlier deploy log |
| Testing tools | Playwright, Lighthouse, autocannon available in sandbox | Not yet wired into repository scripts or CI |
| Tracking | None | Correct while unapproved; decide before launch |

## Stack risks

- Major versions behind latest for Astro, `@astrojs/vercel`, Zod and TypeScript.
- No test script in `package.json`; audits were run with ad hoc scripts.
- No CI workflow in repo, so checks rely on manual runs.
- No error monitoring or uptime alerting.
- Form endpoint has no rate limiting and relies on a provider that is not configured.
- Preview alias is public and triggered a Vercel security challenge under load test.

## Recommended tests

- Keep `npm run check`, `npm run check:brand` and `npm run build` as required checks.
- Add scripted checks for routes, HTTP statuses, redirects, headers and API methods.
- Add Playwright smoke tests at 320, 390, 768 and 1440 with accessibility assertions.
- Add Lighthouse CI budget thresholds.
- Add a local form provider mock test for success, validation, provider failure and no-JS redirect.
- Add dependency audit in CI.
- Add uptime checks after launch.

## Priorities

1. Close dependency vulnerabilities with a planned major upgrade.
2. Configure form delivery and rate limiting.
3. Confirm legal pages, email and canonical host before DNS cutover.
4. Add CI for existing checks and tests.
5. Gather approved proof assets and vector logo.
