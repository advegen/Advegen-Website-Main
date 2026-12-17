# Interactive Browser QA Checklist

This checklist covers browser-only behaviour that static checks and `npm run test:qa` cannot prove. Record each result with the browser, viewport, date and evidence against the current commit before any claim that an interactive feature is fixed. Run against a local dev or preview build with `prefers-reduced-motion: no-preference` unless a reduced-motion case is stated. No em dashes or exclamation marks are used in this document.

## Scope

- `public/scripts/os-boot.js` splash screen
- `src/scripts/motion.ts` reveal animation after Astro `ClientRouter` navigation
- `public/scripts/theme-init.js` and `src/scripts/appearance.ts` appearance toggle
- `src/scripts/enhance-form.ts` contact form inline validation states

## 1. Splash Screen (`os-boot.js`)

1. Open a fresh tab or clear `sessionStorage` for the origin.
2. Load `/`. Pass: `html[data-os-boot="show"]` is set before first paint, the boot overlay is visible and the page is not interactive behind a blocking state longer than 1.3 seconds.
3. Measure time from navigation start to removal of `data-os-boot`. Pass: attribute removed within 2 seconds, overlay hidden and no console errors.
4. Reload the same tab. Pass: boot overlay does not return because `sessionStorage` key `advegen:booted` is set.
5. Open a new tab. Pass: first visit shows boot again for the new tab only.
6. Emulate `prefers-reduced-motion: reduce` and repeat in a fresh tab. Pass: boot overlay is skipped entirely.
7. Disable JavaScript and reload. Pass: no boot overlay is shown and page content is readable.

## 2. Scroll Reveal After `ClientRouter` Navigation

1. Load `/` with JavaScript enabled and `prefers-reduced-motion: no-preference`.
2. Navigate to `/services/` through an in-site link. Confirm `astro:page-load` runs without a full document reload.
3. Inspect matched reveal targets in `main`. Pass: `html.motion-ready` and `data-reveal` are applied to the new route targets, and sections are visible after their reveal completes.
4. Navigate back and forward between `/services/`, `/process/` and `/team/`. Pass: reveal targets on each new route are initialised, no section remains hidden at opacity 0, and no duplicate listeners cause repeated animations.
5. Emulate `prefers-reduced-motion: reduce` and repeat. Pass: `motion-ready` and `data-reveal` are not applied and all content is visible immediately.
6. Disable JavaScript and load a route directly. Pass: all content is visible without reveal state.
7. Check the console throughout. Pass: zero uncaught errors and zero failed same-origin requests.

## 3. Dark Mode Toggle and Reload Persistence

1. Load `/` in light mode with no `localStorage` value. Pass: `html[data-theme="light"]` and light surfaces apply.
2. Activate `[data-theme-toggle]` with keyboard and pointer. Pass: `html[data-theme="dark"]`, `aria-pressed="true"` and the updated `aria-label` apply; colours switch immediately.
3. Reload. Pass: dark mode persists through `localStorage` key `advegen:appearance`.
4. Toggle back to light and reload. Pass: light mode persists.
5. Clear the stored key and emulate `prefers-color-scheme: dark`. Pass: dark mode applies on load through `theme-init.js` before paint.
6. Navigate to `/contact/` and `/services/` with `ClientRouter`. Pass: the selected theme survives navigation and buttons stay in sync.
7. Check contrast in both themes on headings, body text, links and controls. Pass: WCAG 2.2 AA contrast is met, with no flash of the opposite theme on reload.
8. Check the page for the banned effects: gradients, shadows, glow, blur, glassmorphism and 3D. Pass: none appear in either theme.

## 4. Contact Form Inline Error States

1. Open `/contact/` and submit empty. Pass: browser or inline validation highlights invalid fields and no network request is made for empty client-side required fields.
2. Fill valid values and submit after waiting at least 1.2 seconds. With no provider configured, pass: status message shows the direct-contact fallback and no personal data appears in console logs.
3. Use a fresh form token and submit invalid values that pass HTML attributes, such as a one-letter name or malformed email. Pass: fields show inline error text, invalid controls receive `aria-invalid="true"`, focus moves to or is clearly associated with the first error, and the submit button is re-enabled.
4. Trigger a server-side validation rejection for a missing required field. Pass: `errors` returned by `/api/contact` map to the matching field, the summary status announces the error, and the button is not left `aria-busy`.
5. Confirm the consent checkbox, honeypot and `startedAt` token are not saved in the draft. Pass: reload restores only allowed text, email, URL and textarea values.
6. Disable JavaScript and submit a valid form. Pass: native POST to `/api/contact` returns a 303 redirect to `/thanks/` or the accessible HTML error page when the provider is unavailable.
7. Repeat steps 1 to 3 on `/waitlist/`. Pass: equivalent inline behaviour applies.

## 5. Three-Theme Cycle, Figma Landing and v4.6 QA

1. Load `/` with no stored key. Pass: `html[data-theme="light-yellow"]`, white body ground and the default tokens apply with zero flash.
2. Activate `[data-theme-toggle]` three times. Pass: theme cycles `light-yellow` -> `light-purple` -> `purple-dark` -> `light-yellow`, each button updates its `aria-label` and `aria-pressed`, and values persist in `localStorage` key `advegen:appearance`.
3. Reload and navigate with `ClientRouter` to `/contact/` and `/services/`. Pass: the selected theme survives reload and navigation, no flash of the opposite theme occurs, and each toggle button is rebound on the new page and remains toggleable.
4. Measure splash on a fresh tab. Pass: boot clears under 1.8 seconds, `data-boot-state` reaches `done`, and reduced motion, click cancel, reload and no-JS fallbacks all behave correctly.
5. Load `/` on desktop with reduced motion off and scroll. Pass: reveal targets initialise, become visible after scrolling, stagger in order, and reinitialise after ClientRouter navigation with zero targets left hidden.
6. Open the Common Questions accordion. Pass: five FAQ items toggle open and closed and each control stays circular at 50 percent radius.
7. Submit `/contact/` with values that pass HTML attributes. Pass: inline Zod field errors render with `aria-describedby` associations.
8. Check all 15 public routes at 320px. Pass: zero horizontal overflow and zero page errors.
9. Capture fresh full-page screenshots at 1440 desktop and 390 mobile into `docs/media/v4.6/` and compile `docs/media/ADVEGEN_WEBSITE_FULL_SCREENSHOTS_v4.6.pdf`. Pass: 30 images and a 30-page PDF exist and match the current build.

## Recording Template

| Check | Browser and viewport | Result | Evidence |
| --- | --- | --- | --- |
| Splash screen clears under 2 seconds | Chromium, 1280x800, 17 Dec 2026 | Pass | Fresh tab shows `data-os-boot="show"` and overlay visible, cleared in 1182 ms, overlay hidden; reload skips boot, new tab shows boot, reduced motion skips boot, no-JS hides overlay and keeps content readable; 0 console errors, 0 failed requests. |
| Reveal initialises after ClientRouter navigation | Chromium, 1280x800, 17 Dec 2026 | Pass | Initial `/` had `motion-ready` with 15 reveal targets, all opacity 1. In-page navigation kept the document marker; `/services/` 13 targets, `/process/` 12, `/team/` 6, hidden 0; back and forward reinitialised with 0 hidden; reduced motion had 0 reveal targets and visible sections; no-JS content visible; 0 console errors. |
| Dark mode toggles and persists after reload | Chromium, 1280x800, light and dark colour schemes, 17 Dec 2026 | Pass after fix | Keyboard toggle set `data-theme="dark"`, `aria-pressed="true"`, updated label and stored `advegen:appearance`; reload persisted dark, toggle back persisted light, system dark applied with no stored key. Found and fixed loss of `data-theme` after `ClientRouter` navigation in `src/scripts/appearance.ts` by restoring the stored or system theme and binding per button. `/contact/` and `/services/` navigation kept dark theme and button state; automated contrast scan returned 0 issues and banned effects scan returned 0 in both themes; 0 console errors. |
| Contact inline error states and fallback | Chromium, 1280x900 and 320x800 check, 17 Dec 2026 | Pass after fix | Empty submit blocked client-side with 0 requests. Valid submit with provider unset returned error state with direct-contact fallback, no personal data in console messages, button re-enabled and `aria-busy` removed. Invalid values that pass HTML attributes marked `aria-invalid` and showed 4 inline field errors; summary status had 4 items and focus. Missing required field mapped server error to `name`. Draft stored only text, email, URL and textarea values and excluded consent, honeypot and `startedAt`; reload restored values without consent or honeypot. No-JS native POST returned 503 accessible HTML error with back link. Waitlist parity returned 2 inline field errors. Found and fixed missing inline field error text in `src/scripts/enhance-form.ts` and `src/styles/global.css`; field error contrast measured 5.67:1 light and 12.58:1 dark, 0 horizontal overflow at 320px. |
| v4.6 three-theme cycle, splash, reveals, FAQ, contact errors and overflow | Chromium, 1440x900 and 390x844, 17 Dec 2026 | Pass | Automated Playwright run against implementation commit `892486f` passed 27 of 27 checks with 0 page errors: default `light-yellow` with white body ground, splash cleared in 1132 ms, theme cycle through `light-purple` and `purple-dark` back to `light-yellow`, reload and ClientRouter persistence with per-button rebind, reduced-motion and click-cancel splash fallbacks, desktop reveal init and 13 targets visible after scroll with 0 hidden, motion reinit after ClientRouter swap, five FAQ items toggling with 50 percent circular controls, four inline contact field errors with `aria-describedby`, and 0 horizontal overflow at 320px on all 15 public routes. Fresh screenshots captured at 1440 and 390 into `docs/media/v4.6/` (30 JPEGs) and compiled into `docs/media/ADVEGEN_WEBSITE_FULL_SCREENSHOTS_v4.6.pdf` (30 pages). |
