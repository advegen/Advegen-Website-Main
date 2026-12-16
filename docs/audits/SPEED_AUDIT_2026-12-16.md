# Speed Audit

Date: 16 Dec 2026
Scope: built static output, production and preview hosts, Lighthouse mobile and desktop, asset and function sizes.

## Summary

Core Web Vitals and Lighthouse Performance are already at maximum on audited routes. The main improvements found in this pass were caching, image delivery and serverless bundle size. All three have source fixes ready for preview verification.

## Baseline measurements

- Lighthouse Performance 100 on audited routes for mobile and desktop.
- LCP 0.9 to 1.2 seconds mobile, about 0.2 seconds desktop.
- TBT 0, CLS 0.
- JS per route: 0 KB gzip on static pages, about 1.5 KB gzip on contact and waitlist pages, plus shared router and layout scripts within the 80 KB budget.
- CSS: 4.66 to 6.42 KB gzip per route, within the 40 KB budget.
- Fonts: self-hosted WOFF2 subsets with `font-display: swap`; Boldonse and Plus Jakarta Sans preloaded; Playwrite US Trad retired from the site on 16 December 2026 and not shipped.
- Static output `dist/` about 944 KB before cleanup.

## Findings and fixes

| ID | Finding | Impact | Fix |
| :--- | :--- | :--- | :--- |
| SPD-01 | Hashed `/_astro/*` CSS and JS served with `cache-control: public, max-age=0, must-revalidate`. Adapter route appeared after the filesystem handler in `.vercel/output/config.json` | Repeat visits revalidate immutable assets | Added `/_astro/(.*)` immutable header rule in `vercel.json`; verify header on preview deploy |
| SPD-02 | Hero logo 1000 x 1000 JPEG, 30 KB, displayed at 76 to 98 px. Estimated 29 to 30 KiB savings in Lighthouse | Unnecessary image bytes on landing LCP path | Added 256 x 256 JPEG at 3.3 KB for hero and 64 x 64 JPEG at 894 bytes for nav, footer and favicon; preload updated |
| SPD-03 | Serverless function `_render.func` was 35 MB, mostly `@img/sharp-libvips-*` (about 33.5 MB combined) and sharp, unused because no `astro:assets` pipeline runs | Slow cold starts, larger deploy artifact | Added noop image service in `astro.config.mjs`; function dropped to 1.6 MB |
| SPD-04 | `theme-init.js` is a render-blocking 410 byte external script | Small blocking request on first paint | Keep because CSP `script-src 'self'` forbids inline scripts; no safe size win without CSP change |
| SPD-05 | Lighthouse render-blocking insights list CSS and font preloads | Minor, already scores 100 | Keep critical CSS inline strategy as is; re-measure after deploy |
| SPD-06 | `/_astro/` route has cache path handled by filesystem first in local output config | Local config order issue | Confirm platform applies `vercel.json` header; if not, adjust adapter output or hosting rule |

## Cleanup impact

- Removed tracked legacy quarantine `_legacy/` (2.6 MB) after confirming backup tarball and `legacy-v1` branch exist.
- Removed old framework zips v4.1, v4.2, v4.3 (about 108 KB).
- Removed unreferenced typography images (about 216 KB).
- Removed dead CSS rules `.mac-section-paper` and `.mac-panel-white`.
- Removed old 30 KB public logo copy after adding sized derivatives. Original stays in `assets/logos/advegen-primary.jpg`.
- `node_modules/` remains 277 MB on disk but is ignored and not deployed.
- `.git/` remains 7.6 MB; history was not rewritten.

## Verification commands

```bash
npm run check
npm run build
npm run check:brand
```

Expected: 0 errors, 0 warnings, 0 hints; build succeeds; brand guard passes; `_render.func` stays near 1.6 MB.

## Next steps

1. Deploy to preview and check `curl -I https://advegen-preview.vercel.app/_astro/<file>` for immutable cache headers.
2. Re-run Lighthouse mobile and desktop on home and contact to confirm image savings and clean accessibility audit.
3. Add a CI budget script for JS, CSS, HTML and image sizes per route.
4. Review font subsetting after copy freeze.
5. Keep prefetch settings under review as route count grows.
