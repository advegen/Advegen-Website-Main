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

## Recording Template

| Check | Browser and viewport | Result | Evidence |
| --- | --- | --- | --- |
| Splash screen clears under 2 seconds | Unset | Not run | Awaiting browser run |
| Reveal initialises after ClientRouter navigation | Unset | Not run | Awaiting browser run |
| Dark mode toggles and persists after reload | Unset | Not run | Awaiting browser run |
| Contact inline error states and fallback | Unset | Not run | Awaiting browser run |
