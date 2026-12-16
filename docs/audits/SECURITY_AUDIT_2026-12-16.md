# Security Audit

Date: 16 Dec 2026
Scope: production `https://advegen.vercel.app`, preview `https://advegen-preview.vercel.app`, repo source, build output, dependencies.
Method: black-box HTTP checks, header and TLS inspection, path probing, API method and payload tests, dependency audit against the public npm registry, source review.

## Summary

The static site and serverless form endpoints passed the core security checks. Two defects were fixed in source during this pass: unsupported HTTP methods on form endpoints returned 500 and now return 405 or a safe 204 for OPTIONS. Dependency vulnerabilities remain in the current Astro, Vercel adapter, Zod and transitive packages and need a planned major upgrade.

## Findings

| ID | Severity | Finding | Status |
| :--- | :--- | :--- | :--- |
| SEC-01 | High | `npm audit` reports 15 vulnerabilities: 1 critical, 7 high, 6 moderate, 1 low. Direct causes include Astro 5.18.2, `@astrojs/vercel` 9.0.5 and Zod 3.25.76; transitive items include sharp/libvips, tar and path-to-regexp | Open, upgrade planned |
| SEC-02 | Medium | Unsupported methods on `/api/contact` and `/api/waitlist` returned 500 `FUNCTION_INVOCATION_FAILED` in production and preview | Fixed in source: explicit 405 handlers with `Allow: POST`; verified locally |
| SEC-03 | Medium | `startedAt` timing check is skipped when the field is missing or empty, so a scripted client can bypass the 1.2 second check | Resolved: signed, kind-bound, nonce-bearing single-use token required on every post; production fails closed when the signing secret is unset |
| SEC-04 | Medium | No server-side rate limit on form endpoints. Twenty rapid valid POST requests all reached the provider fallback with HTTP 503 and no throttling | Mitigated in code: per-IP, per-form five-per-minute limit with validated headers, SHA-256 key hashing and bounded buckets; per-isolate only, platform quota still recommended |
| SEC-05 | Low | `/.well-known/security.txt` returns 404 | Optional, add a contact policy after owner approval |
| SEC-06 | Low | `_astro` hashed assets returned `Cache-Control: public, max-age=0, must-revalidate` instead of immutable caching | Fixed in `vercel.json`; verify on preview deploy |
| SEC-07 | Low | Serverless function bundle was 35 MB because sharp and both libvips platform packages were bundled although no `astro:assets` pipeline is used | Fixed: noop image service reduced `_render.func` to 1.6 MB |
| SEC-08 | Informational | 5xx and 500 methods previously exposed framework error shape | Resolved by SEC-02 |

## Verified controls

- Production sends Content-Security-Policy with `default-src 'self'`, `base-uri 'self'`, `form-action 'self'`, `frame-ancestors 'none'`, `object-src 'none'` and `script-src 'self'`.
- Strict-Transport-Security `max-age=63072000; includeSubDomains; preload`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin` and Permissions-Policy are present on pages and API responses.
- TLS certificate chain is valid for the Vercel hosts.
- `/.env`, `/.git`, config paths and source maps return 404.
- `/admin`, `/admin/` and `/admin/<path>` return 410 with no-store and noindex headers.
- Form POSTs reject cross-origin requests with 403, wrong content type with 415, oversized bodies with 413 and filled honeypot or fast timestamp cases with 400.
- Reflected input tests returned no executable script and no stack trace.
- Secrets are not tracked. `.env.local` is ignored and mode 600; it contains only `VERCEL_OIDC_TOKEN`. `.env.example` has empty values.
- Preview deployment protection was disabled during earlier smoke testing; the preview host is public and still returns 200 for public routes.

## Dependency detail

Current versions: Astro 5.18.2, `@astrojs/vercel` 9.0.5, Zod 3.25.76, Tailwind CSS 4.3.5, TypeScript 5.7.2 declared (5.9.3 installed), Node 22.23.2 locally, Node 24 runtime on Vercel.
Latest available during audit: Astro 7.4.1, `@astrojs/vercel` 12.0.2, Zod 4.6.7, TypeScript 7.0.2.

Recommended sequence:

1. Upgrade patch and minor releases in a dedicated branch, run `npm audit`, `npm run check`, `npm run check:brand`, `npm run build` and the full Playwright and Lighthouse suites.
2. Upgrade Astro, `@astrojs/vercel` and Zod majors together with their release notes, then re-test endpoint behavior, CSP compatibility and output route config.
3. Add `npm audit --omit=dev` and `npm audit` to the release checklist.
4. Keep `sharp` out of the server bundle while no image transformation pipeline is used.

## Residual risk

- Astro static output limits exposure from some server-only issues, but the Vercel server function still uses Astro and the adapter routes, so dependency CVEs remain relevant.
- The preview alias is public and can be used to probe the same serverless endpoints. Put rate limits in front of both hosts or restrict preview access after review.
- No external form provider is configured, so no stored data or outbound provider call currently exists. Re-assess once a provider is added.
- No security headers report exists for `www` or apex because the custom domain DNS has not been cut over.

## Priority recommendations

1. Upgrade dependencies to clear SEC-01.
2. Add rate limiting and a signed form token or server-side session timestamp to close SEC-03 and SEC-04 without breaking no-JS forms.
3. Verify the `_astro` immutable cache header on a preview deploy.
4. Add automated header, method and form-abuse checks to CI.
