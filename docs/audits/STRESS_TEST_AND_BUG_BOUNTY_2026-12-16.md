# Stress Test and Bug Bounty Report

Date: 16 Dec 2026
Scope: preview alias `https://advegen-preview.vercel.app`, production spot checks, form endpoints, API method and abuse tests.
Tools: autocannon 9.0.0, curl, source review.

## Stress test results

Runs used 20 connections for 10 seconds per target against the preview alias.

| Target | Requests | Average rate | Average latency | Errors | Non-2xx |
| :--- | ---: | ---: | ---: | ---: | ---: |
| `/` | 47,865 | about 4,787 req/s | 3.79 ms | 0 | 44,348 |
| `/services/` | 57,099 | about 5,191 req/s | 3.43 ms | 0 | 57,099 |
| `/brand-analyzer/` | 55,968 | about 5,088 req/s | 3.41 ms | 0 | 55,968 |
| `POST /api/contact` (5 connections) | 13,207 | about 1,320 req/s | 3.40 ms | 0 | 13,207 (all 503 provider fallback) |

The non-2xx responses were Vercel Security Checkpoint challenges, not application crashes. After the run, the preview alias returned HTTP 403 with `x-vercel-mitigated: challenge` and `retry-after: 30` for the sandbox IP. Production stayed at HTTP 200. No further load was sent to production.

Interpretation:

- Static edge delivery held high request rates with low latency until the platform bot challenge engaged.
- API requests reached the serverless function and returned the expected 503 provider fallback because no provider is configured.
- The run did not establish application capacity under real traffic because edge security intercepted most static requests. Use a staging target or Vercel load testing guidance if capacity numbers are required.
- Preview alias exposure and challenge state should be reviewed. Keep preview behind protection when not in active review, or use a separate staging host.

## Bug bounty pass

### Findings

| ID | Severity | Finding | Evidence | Status |
| :--- | :--- | :--- | :--- | :--- |
| BB-01 | Medium | Unsupported methods on `/api/contact` and `/api/waitlist` returned HTTP 500 instead of 405 | GET, HEAD, PUT, PATCH, DELETE, OPTIONS on production and preview returned 500 `FUNCTION_INVOCATION_FAILED` | Fixed in source: explicit 405 handlers, OPTIONS returns 204 on dev server; verify on preview |
| BB-02 | Medium | No rate limiting on form POST. 20 rapid valid POSTs all returned 503 with no throttle | Autocannon run reached about 1,320 req/s | Mitigated in code: five per minute per IP and form; per-isolate only, platform quota still recommended |
| BB-03 | Medium | Timing spam check skipped when `startedAt` is missing or empty | Source review and curl payload without `startedAt` reached validation and provider fallback | Resolved: signed single-use token required on every post; production fails closed without the signing secret |
| BB-04 | Low | Security.txt missing | `/.well-known/security.txt` returned 404 | Optional |
| BB-05 | Low | Preview alias is public and was used for stress testing | Public 200 responses before challenge, 403 challenge after | Operational note |
| BB-06 | Info | Wrong content type returns 415, cross-origin POST returns 403, oversize body returns 413, honeypot returns 400 | Curl tests | Working as intended |
| BB-07 | Info | Admin paths return 410, dotfiles and source maps return 404 | Curl tests | Working as intended |

### Tested and not vulnerable

- No reflected XSS in form error paths.
- No stack traces or environment details in HTTP error bodies.
- No exposed `.env`, `.git`, build source maps or config files.
- No cross-origin form submission accepted.
- No authentication surface exists; admin route is a deny stub.
- CSP blocks inline executable scripts.

### Fixed during this pass

- Added `methodNotAllowed()` in `src/lib/forms.ts` and explicit GET, HEAD, PUT, PATCH, DELETE and OPTIONS exports on both form endpoints. Local verification: all return 405 with `Allow: POST`; OPTIONS returns 204; POST with wrong content type still returns 415.

## Recommended next round

1. Deploy the method and cache fixes to preview, re-test methods and cache headers.
2. Add rate limiting and a signed timestamp token for form submissions.
3. Test form provider integration with a staging receiver, including header injection and timeout behavior.
4. Add automated regression checks for status codes and headers.
5. Re-test security headers on the custom domain after cutover.
6. Keep production out of load tests; use staging with owner approval.
