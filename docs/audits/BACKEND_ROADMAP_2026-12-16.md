# Backend Roadmap

Date: 16 Dec 2026
Status: Phase 1 hardening implemented, followed by a fail-closed security hardening pass and verified locally. Provider, email, database and dependency decisions remain open.
Scope: form endpoints, spam and abuse control, security headers, security contact file, logging, automated checks and backend code cleanup.
Inputs: `SECURITY_AUDIT_2026-12-16.md`, `STRESS_TEST_AND_BUG_BOUNTY_2026-12-16.md`, `BACKEND_PLAN_2026-12-16.md`, `SPEED_AUDIT_2026-12-16.md`, `CREATIVE_AGENCY_AND_TECH_STACK_REVIEW_2026-12-16.md`.

## 1. Audit to roadmap map

| Source finding | Severity | Roadmap phase | Status after this pass |
| :--- | :--- | :--- | :--- |
| SEC-01 dependency vulnerabilities | High | Phase 6 | Open. Major stack upgrade needs owner approval. |
| SEC-02 unsupported API methods returned 500 | Medium | Phase 1 | Closed. GET, HEAD, PUT, PATCH and DELETE return 405 with `Allow: POST`; OPTIONS returns 405 in production and 204 or 405 in local dev. |
| SEC-03 `startedAt` timing bypass when missing or empty | Medium | Phase 1 | Closed in code and hardened. `startedAt` is a signed, kind-bound, nonce-bearing single-use token rendered by the server and required on every post. Production fails closed when `FORM_SIGNING_SECRET` is unset; local development uses a dev-only signer. |
| SEC-04 no server-side rate limit | Medium | Phase 1 and Phase 4 | Mitigated in code with a 5 per minute per IP and route limit returning 429 with `Retry-After`. The check runs after cheap request checks, uses validated rightmost forwarded IP values hashed with SHA-256, and prunes/evicts bounded buckets. In-memory limits are per function isolate. Add platform WAF rate limits or provider limits in Phase 4 for strict global enforcement. |
| SEC-05 `/.well-known/security.txt` missing | Low | Phase 1 | Closed. Static security contact file added with a 2027 expiry date. |
| SEC-06 `_astro` cache header | Low | Closed earlier | Verified on production deployment `20f69da`. |
| SEC-07 server function bundle size | Low | Closed earlier | Noop image service keeps `_render.func` at 1.6 MB. |
| BB-01 unsupported methods returned 500 | Medium | Phase 1 | Closed, same as SEC-02. |
| BB-02 no form rate limit | Medium | Phase 1 and Phase 4 | Mitigated in code; platform or provider limit still recommended. |
| BB-03 timing bypass | Medium | Phase 1 | Closed in code; HMAC enforcement needs `FORM_SIGNING_SECRET` in Vercel. |
| BB-04 security.txt missing | Low | Phase 1 | Closed. |
| BB-05 public preview alias | Low | Phase 4 | Operational. Protect preview again when it is not under review. |
| Backend B0 provider configuration | Functional | Phase 2 | Open. Owner must select provider and destination inbox. |
| Backend B1 abuse hardening | Security | Phase 1 and Phase 4 | Code hardened; signing secret is set in Vercel and platform rate limit remains in Phase 4. |
| Backend B2 notification ownership and mail authentication | Operations | Phase 3 | Open. Needs approved business mailbox and DNS access. |
| Backend B3 optional database and admin | Product and privacy | Phase 5 | Blocked until database, retention and admin approval. |
| Backend B4 tests, monitoring and alerts | Operations | Phase 1 and Phase 7 | Automated local suite added. CI hook and alerting remain. |

## 2. Phased roadmap

### Phase 1: Backend hardening (implemented in this pass)

Goal: close the application-level abuse and input handling findings without adding a database or a dependency.

Implemented controls:

- Server-rendered signed timing token for `/contact/` and `/waitlist/` with `FORM_SIGNING_SECRET`, HMAC-SHA256 through Web Crypto, form-kind binding, a random nonce, 1.2 second minimum fill time and 2 hour maximum age. Production fails closed when the secret is unset; local development uses a dev-only fallback signer. Token reuse is rejected in a bounded in-memory guard per isolate, and successful JSON responses rotate the token.
- Rate limit of 5 POST requests per 60 seconds per SHA-256-hashed client IP and form kind, with HTTP 429, JSON or HTML error state, and `Retry-After`. The check runs after content-type, same-origin and declared-size checks so rejected probes do not consume quota. Client IP uses the rightmost valid `X-Forwarded-For` entry, then a valid `X-Real-IP`; buckets prune expired entries and evict least recently used keys.
- Strict same-origin check. `Origin` or `Referer` must be present and match a sanitised request host, HTTPS is required outside loopback development, and `Sec-Fetch-Site` values `cross-site` and `same-site` are rejected with 403. Host comparison handles `X-Forwarded-Host` lists and case.
- Exact media type parsing for `application/x-www-form-urlencoded` and `multipart/form-data`. Suffix tricks such as `application/x-www-form-urlencodedevil` return 415.
- Streaming body read with a 32,000 byte cap independent of the declared `Content-Length`, returning 413 on overflow. Uploaded files, duplicate field names and payloads with more than 32 fields are rejected.
- Payload content checks: reject control characters including zero-width and bidirectional marks, CR, LF or Unicode line breaks in single-line fields, and textarea payloads containing more than 5 links.
- Provider forwarding uses HTTPS outside loopback development, rejects credentials in the endpoint URL and redirects, times out after 6 seconds per attempt, retries network or 5xx failures once, requires a JSON `ok: true` acknowledgement and sends an `Idempotency-Key`. Provider failure releases the token reservation so the same token can be retried.
- Read APIs `/api/os`, `/api/nav` and `/api/design` return bodyless HTTP 200 for `HEAD` and HTTP 405 with `Allow: GET, HEAD` for other methods.
- Safe error handling: unknown failures return 500 with a generic message, absolute or relative redirect responses use `/thanks/` directly, HTML error pages escape values and send a restrictive CSP.
- API responses add `Cache-Control: no-store`, `X-Content-Type-Options: nosniff`, `X-Robots-Tag: noindex` and `Referrer-Policy: no-referrer`.
- Structured event logs contain only event name, form kind, status and error code. No field values, raw IP addresses or user agents are logged.
- Contact and waitlist pages render on demand with `Cache-Control: no-store` so tokens are fresh and pages are not cached with old tokens.
- `public/.well-known/security.txt` added with the contact page URL, canonical URL, English language and 2027-12-16 expiry.
- `robots.txt` disallows `/api/`.
- Automated backend suite added as `npm run test:backend` (`scripts/check-backend.mjs`). It starts a mock provider and the dev server, then validates methods, HEAD handling, content types, origin checks, payload cap, signed token tamper, rotation and replay cases, duplicate fields, Unicode control rejection, honeypot, header injection, link flood, valid contact and waitlist submissions, provider acknowledgement, retry and redirect handling, native 303 redirect, rate limit ordering, security headers, security.txt and absence of personal data in logs.
- Code cleanup: removed unused exports, removed the unused `data-form-started` marker, removed client code that overwrote the signed token with an unsigned timestamp, and centralized server environment reading in `src/lib/env.ts`.

Exit criteria: `npm run check`, `npm run check:brand`, `npm run build` and `npm run test:backend` pass; browser checks pass with JavaScript disabled and enabled; preview deployment verified.

### Phase 2: Provider and delivery (B0)

Owner decisions needed before work:

1. Form provider or webhook endpoint and destination inbox.
2. Whether submissions are stored by the provider or forwarded only by email.
3. Approved acknowledgement wording after delivery is tested.

Work:

- Set `FORM_PROVIDER_URL`, `FORM_PROVIDER_TOKEN` if needed, and confirm `FORM_SIGNING_SECRET` is set in Vercel for preview and production.
- Run the staging receiver test with a mock provider and confirm payload shape, timeout and fallback.
- Verify provider-side spam controls and retention settings.

Exit criteria: staged POST delivers to the approved inbox, provider failure returns fallback, production env keys are set.

### Phase 3: Notification ownership and mail authentication (B2)

- Confirm the business mailbox, reply-to handling and auto-reply decision.
- Configure SPF, DKIM and DMARC on the sending domain.
- Approve any submitter acknowledgement copy before publishing it.

Exit criteria: mail authentication passes and replies route to the approved mailbox.

### Phase 4: Platform protection and operations (B1 remainder)

- Add Vercel WAF or firewall rate limiting for `/api/contact` and `/api/waitlist` when the plan supports it, or rely on provider-side limits.
- Decide whether preview deployments stay behind Vercel Authentication when not in review.
- Set `FORM_SIGNING_SECRET` in Vercel preview and production (already set) and rotate it only with a planned deploy window.
- Add real-time error monitoring or log drain for 5xx and 429 counters.

Exit criteria: repeated requests throttle globally, preview exposure matches the decision, signing secret present in every deployed environment.

### Phase 5: Optional persistence and admin (B3)

Blocked until owner approval of database, region, cost, retention and admin access.

- Add managed database only after stack approval.
- Store minimal fields with salted IP and user agent hashes only if needed for abuse review.
- Add retention deletion, documented subject access and deletion process, privacy policy update, and platform-authenticated admin access.

Exit criteria: retention and access reviewed, privacy policy updated, database backup and restore tested.

### Phase 6: Dependency security (SEC-01)

Blocked until owner approval for a major stack upgrade.

- Upgrade Astro, `@astrojs/vercel`, Zod and TypeScript majors together with release notes review.
- Run `npm audit`, `npm run check`, `npm run check:brand`, `npm run build`, `npm run test:backend`, Playwright and Lighthouse suites.
- Keep `sharp` out of the server bundle while no image pipeline is used.
- Add `npm audit` and `npm audit --omit=dev` to the release checklist with a registry that supports the audit endpoint.

Exit criteria: audit clean for direct and transitive production dependencies, all suites pass.

### Phase 7: CI and monitoring (B4)

- Wire `npm run test:backend` into CI.
- Add a health or synthetic check for `/api/contact` method handling and static routes without exposing dependency details.
- Add alert delivery to an owner-controlled webhook and document incident response and data deletion.

Exit criteria: CI gates merges, alerts reach the owner.

## 3. Environment keys

| Key | Scope | Status |
| :--- | :--- | :--- |
| `FORM_PROVIDER_URL` | Server only | Unset. Needed for live delivery. |
| `FORM_PROVIDER_TOKEN` | Server only, optional | Unset. |
| `FORM_SIGNING_SECRET` | Server only | Set as a hidden Secret in Vercel for Production and Preview. Required in production; forms fail closed without it. |

No values belong in the repository or docs.

## 4. Residual risk

- In-memory rate limiting and the token replay guard are per function isolate and reset on cold start. They raise the cost of abuse but are not a global quota. Use Vercel firewall rules or provider limits for strict global control.
- Provider integration is not configured, so no submission currently leaves the site. Re-test header injection, timeout, retry behaviour and retention once a provider is selected.
- Dependency advisories remain open until the approved major upgrade in Phase 6. The local registry mirror does not provide the npm audit endpoint, so release verification must use a registry that supports audit.
- Preview deployment protection and public preview aliases remain an operational decision.

## 5. Verification summary

- `npm run check`: 0 errors, 0 warnings, 0 hints.
- `npm run check:brand`: passed.
- `npm run build`: passed; `/contact/` and `/waitlist/` are server routes; `security.txt` is copied to `.vercel/output/static/.well-known/security.txt`; `_render.func` remains 1.6 MB.
- `npm run test:backend`: passed, covering methods, HEAD handling, validation, origin, signed single-use token rotation and replay, duplicate fields and Unicode controls, provider retry, redirect and acknowledgement checks, native redirect, rate limit ordering, security headers, security.txt and log privacy.
- Playwright: no-JavaScript native form submission redirects to `/thanks/`; enhanced submission shows success; signed token is not overwritten by client code.
