# macOS Design Review and Feature Inventory

Date: 16 December 2026

Scope: current Advegen website layout and sidebar in `src/components/SideNav.astro`, `src/scripts/sidebar.ts` and `src/styles/global.css`, reviewed against modern macOS Human Interface Guidelines principles without changing colour tokens, surface rules, spacing scale or motion language.

## 1. macOS design principles check

Reviewed principles: clarity, deference to content, hierarchy, consistent navigation structure, sidebar anatomy, window chrome behaviour, touch targets, selection state, restraint in motion and accessible fallbacks.

| Area | Finding | Action in this pass |
| --- | --- | --- |
| Window chrome | Decorative traffic-light dots performed sidebar collapse and browser fullscreen rather than window close, minimise and zoom. This conflicts with the macOS meaning of traffic lights. | Removed the three controls and all collapse and fullscreen script and CSS. The sidebar now behaves as a navigation sidebar, not a fake window title bar. |
| Sidebar width | `clamp(228px, 17vw, 260px)` measured about 245px at 1440px, wider than the seven short labels need. | Reduced to `clamp(192px, 14.5vw, 216px)`, measuring about 209px at 1440px. Labels, icons and 36px row height remain intact. |
| Navigation rhythm | Seven links had a 2px gap, which reads as cramped beside modern macOS sidebar lists. | Increased the desktop list gap to 6px and the mobile horizontal gap to 6px. Row height, padding, radius and active colour are unchanged. |
| Selection state | Active link uses Royal Purple fill with Saffron icon and `aria-current="page"`, which is clear and stable. | Kept unchanged. |
| Sidebar surface | Flat white panel with 1px hairline and 18px radius. macOS commonly uses translucent material, but the brand rails forbid glass, blur and shadows. | Kept flat, as the correct brand-safe adaptation. |
| Brand block | Logo, uppercase `ADVEGEN` wordmark and `OS` micro-label sit at the top with a hairline divider. | Kept unchanged. Removing controls gives the brand block a cleaner top edge. |
| Hierarchy and deference | Content remains the largest surface with one H1, a single right sidebar and a single main column. No extra chrome competes with content. | Kept unchanged. |
| Motion | Motion uses transform, opacity and colour only, with a reduced-motion fallback. | Kept unchanged. |
| Accessibility | Skip link, focus rings, 44px mobile targets and labelled navigation are present. Removed buttons no longer create hidden or dead controls without JavaScript. | Removed the related script and dead state. |

Outcome: the layout remains consistent with macOS sidebar structure and clarity while respecting the Advegen brand rails. No colour, radius, font, surface or content change was made.

## 2. Current website features

- Public site: 15 public routes plus 7 utility routes, with legacy 301 redirects and custom 404 and 500 pages.
- Shell: Decision Ledger layout with a fluid 1680px maximum, right-hand Advegen OS sidebar on desktop and a sticky horizontal navigation bar at 1024px and below.
- Navigation: one flat seven-link primary sidebar list with icons and active state; secondary routes grouped in the footer More pages directory; `GET /api/nav` returns navigation data.
- Boot screen: first-visit Advegen OS boot overlay once per tab session, driven by `/api/os`, with reduced-motion and no-JavaScript guards.
- Design identity: `src/content/design.json` as the single source for colours, fonts, radii, spacing, layout, motion, regions, controls and icons; root variables injected by `BaseLayout.astro`; `GET /api/design` exposes them.
- Content system: typed content modules for pages, services, team, process, contact, legal, brandvegen, forms and OS status.
- Services presentation: three pillar service rows, on-demand panel with transparent quote, and connected four-stage process roadmap.
- Brand Analyzer: local-only 12-check gap review for links, logo and brand kit, with gauge and copyable gap list, zero network requests after page load.
- Contact and waitlist forms: server-rendered signed timing tokens, same-origin and HTTPS checks, honeypot, rate limiting, Zod validation, consent checks, provider forwarding with retries and idempotency, native and fetch success and error states, draft persistence, and direct-contact fallback.
- Backend endpoints: `/api/contact`, `/api/waitlist`, `/api/os`, `/api/nav`, `/api/design`, plus `/admin` and `/admin/*` returning HTTP 410; GET and HEAD support with 405 handling on read-only endpoints.
- Security: strict CSP, HSTS, nosniff, frame denial, referrer and permissions policies, COOP, CORP, cross-domain policy denial, `upgrade-insecure-requests`, `security.txt`, and noindex on utility routes.
- SEO: 15-route sitemap, robots rules, canonical, Open Graph and Twitter metadata, and JSON-LD for Organization, Service, Person, ProfilePage and BreadcrumbList.
- Accessibility: one H1 per route, ordered headings, skip link, visible focus rings, 44px mobile controls, 16px form inputs on small screens and reduced-motion support.
- Performance: self-hosted WOFF2 fonts, small CSS and JavaScript budgets, hover prefetch and Astro ClientRouter navigation.
- Verification: `npm run check`, `npm run check:brand`, `npm run check:design`, `npm run test:backend` and `npm run build`.

## 3. Suggested integrations

These are proposals only. Each needs owner approval and must follow existing brand rails, approved facts only, and the no-new-dependency default.

| Priority | Idea | Value | Notes |
| --- | --- | --- | --- |
| High | Service and resource quick search | Helps visitors reach the right page from the keyboard or mobile | Client-side index from existing typed content; no backend or new dependency required. |
| High | Contextual enquiry CTA per service route | Sends visitors to contact with the relevant service preselected | Use query parameter or shared state to prefill the existing form; must keep approved facts only. |
| High | Copy link and share action on resources and service pages | Easy sharing without third-party scripts | Use Web Share API with clipboard fallback, matching existing copy pattern. |
| Medium | Reading progress and table of contents on long pages | Improves scanability on process, service and resource pages | Transform, opacity and colour only; respect reduced motion. |
| Medium | Proof and project filtering on Brands built on strategy | Lets visitors filter by status or category once permissions are cleared | Publish only approved brands and facts; no fake numbers or unverified claims. |
| Medium | Waitlist and contact status panel for common questions | Reduces repeated enquiries | Static approved answers only; no invented response times or guarantees. |
| Medium | Form autosave indicator and restore notice | Makes draft recovery explicit instead of silent | Current sessionStorage draft behaviour already exists; add a small status message only. |
| Low | Command palette for routes and actions | Fast navigation for repeat visitors | Earlier sidebar Jump to menu was removed by owner request, so revisit only with explicit approval. |
| Low | Dark appearance for inner routes | Matches macOS system appearance | Needs a new approved token set and brand review; not part of current scope. |
| Low | Native print stylesheet for resources and legal drafts | Clean printing of long reference pages | CSS only, no new dependency. |
| Low | Interactive Brand Analyzer export | Saves the 12-check gap list as a text or JSON file | Keep local-only and zero network behaviour. |

## 4. Implementation status (16 December 2026)

All 11 suggestions in section 3 are implemented in commit `5fb702c`, with no new dependencies and within the locked palette, motion and fact rails.

| Suggestion | Status | Implementation |
| --- | --- | --- |
| Service and resource quick search | Implemented | `QuickSearch.astro`, `src/scripts/search.ts`, `src/content/search.ts`, `src/content/tools.ts`; sidebar dropdown from typed local content. |
| Contextual enquiry CTA per service route | Implemented | `ServiceList.astro` and service pages link to `/contact/?service=<service>`; contact page shows service context and prefills deliverables. |
| Copy link and share action | Implemented | `ShareActions.astro` and `src/scripts/share.ts` on resources and service pages with native share, clipboard fallback and status message. |
| Reading progress and table of contents | Implemented | `ReadingProgress.astro`, `src/scripts/reading.ts` on long pages; transform progress bar and contents list with active state. |
| Proof and project filtering | Implemented | `filters.ts` powering status filters and live count on Brands built on strategy using exact status terms. |
| Waitlist and contact status panel | Implemented | `StatusPanel.astro` on `/contact/` and `/waitlist/` with static approved answers. |
| Form autosave indicator and restore notice | Implemented | `enhance-form.ts` and `ContactForm.astro` show autosave state and restored draft notice over existing sessionStorage drafts. |
| Command palette | Implemented | `CommandPalette.astro` and `src/scripts/command.ts` on `Cmd/Ctrl+K` for routes and actions, with filter, focus trap, Escape and focus restore. |
| Dark appearance for inner routes | Implemented | `ThemeToggle.astro`, `src/scripts/appearance.ts`, `public/scripts/theme-init.js`; localStorage `advegen:appearance`, system fallback, locked palette tokens, screen-only dark CSS. |
| Print stylesheet | Implemented | Print rules in `src/styles/global.css` keep pages light, hide the sidebar and avoid splitting key blocks. |
| Brand Analyzer export | Implemented | `src/scripts/brand-analyzer.ts` downloads `advegen-brand-gap-check.txt` locally when the logo check is present with status feedback. |
