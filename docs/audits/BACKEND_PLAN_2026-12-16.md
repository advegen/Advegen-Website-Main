# Backend Plan

Date: 16 Dec 2026
Status: Plan only. No database, provider or tracking dependency is approved or installed.
Scope: complete backend for Advegen site forms, delivery, optional persistence, admin review, spam control and operations.

## 1. Current state

- Astro static site with two Vercel serverless endpoints: `POST /api/contact` and `POST /api/waitlist`.
- Shared handler in `src/lib/forms.ts`: Zod validation, same-origin check, honeypot, optional timestamp check, 32 KB cap, JSON provider forwarding with optional bearer token, 8 second timeout.
- No `FORM_PROVIDER_URL` or `FORM_PROVIDER_TOKEN` set. Valid submissions return 503 with direct-contact fallback.
- No database, accounts, uploads or stored data. Step 4.1 recorded `4.1 N/A` for the static phase.
- Admin paths return HTTP 410 by design.
- Unsupported API methods now return 405 after this pass.

## 2. Goals

1. Deliver every valid contact and waitlist submission reliably to an owner-controlled inbox or system.
2. Prevent spam and abuse without breaking no-JS form posts.
3. Keep personal data minimal, lawful and documented in the privacy policy.
4. Give the owner a simple review workflow without exposing an unauthenticated admin surface.
5. Keep static site delivery fast and avoid adding a database unless it adds clear operational value.

## 3. Architecture options

### Option A: Form provider only (recommended first step)

- Keep current endpoints. Set `FORM_PROVIDER_URL` and optional `FORM_PROVIDER_TOKEN` in Vercel for preview and production.
- Provider accepts JSON, sends email or stores submissions in its dashboard, and can enforce its own spam controls.
- Site stores nothing. Privacy impact stays small.
- Add edge rate limiting in `vercel.json` if plan supports it, or provider-side rate limits.
- Effort: low. No schema or migration.

### Option B: Provider plus database (recommended once volume or lead workflow grows)

- Add a managed Postgres instance, for example Supabase, only after owner approval for stack change, cost and data policy.
- Serverless endpoint validates, rate limits and writes a submission row, then sends email notification through a transactional email provider.
- Owner reviews submissions in an authenticated admin area or provider dashboard.
- Requires privacy policy update, retention policy, access control and backup plan.

### Option C: Full custom backend

- Not recommended for the current scale. Adds auth, database, email, monitoring and on-call burden without a defined product need.

## 4. Recommended phased plan

### Phase B0: Provider configuration

- Owner selects provider and destination inbox.
- Set `FORM_PROVIDER_URL` and optional `FORM_PROVIDER_TOKEN` in Vercel for preview and production.
- Confirm provider accepts JSON payload with `form`, `submittedAt` and `data`.
- Decide whether provider should store submissions or only forward by email.
- Add submission acknowledgement copy only after delivery is tested.
- Exit criteria: staging POST returns success, email arrives, failure returns fallback.

### Phase B1: Abuse hardening

- Add edge or platform rate limit per IP and per route, for example 5 requests per minute for form POSTs.
- Add a signed timestamp token generated at page render or via a lightweight endpoint so timing validation works without relying on a client-only field. Preserve no-JS posting by embedding a signed hidden field in the server-rendered form.
- Keep honeypot and minimum completion time checks.
- Add payload content checks for header injection and repeated spam patterns.
- Log only event counters and error codes, never raw personal data.
- Exit criteria: repeated requests throttle predictably, no-JS form still succeeds, no personal data in logs.

### Phase B2: Notification and ownership

- Send form notifications to a confirmed business mailbox or provider inbox.
- Add owner-visible reply-to address using the submitter email, with SPF, DKIM and DMARC configured on the sending domain.
- Provide a plain acknowledgement to the submitter only if the owner wants auto-replies and the copy is approved.
- Exit criteria: mail authentication passes, replies route correctly.

### Phase B3: Optional persistence and admin

- Approve database choice, region, cost and retention period.
- Create tables for contact and waitlist submissions with minimal fields: id, kind, name, email, business, website, pain_points, deliverables, budget, consent, status, created_at, source_ip_hash, user_agent_hash.
- Store IP and user agent only as salted hashes if needed for abuse review; otherwise omit.
- Add retention job, for example delete rows after 12 months or earlier on request.
- Protect any admin route with platform-level authentication or a separate access-controlled tool. Do not expose an unauthenticated admin route.
- Exit criteria: data retention documented, access reviewed, privacy policy updated.

### Phase B4: Operations and testing

- Add automated tests for validation, same-origin, method handling, rate limits, provider failure and no-JS redirect.
- Add uptime and error alerts for the API routes.
- Add backup and restore check if a database is used.
- Document incident response and data deletion process.
- Exit criteria: test suite passes in CI, alerts reach owner.

## 5. API contracts

### `POST /api/contact`

Content type: `application/x-www-form-urlencoded` or `multipart/form-data`.
Required fields: `name`, `email`, `business`, `painPoints`, `deliverables`, `budget`, `consent=yes`.
Optional fields: `website`.
Hidden fields: `companyFax` honeypot, `startedAt` timestamp, optional signed token.
Responses: 200 JSON or 303 redirect to `/thanks/` for form posts; 400 validation or spam; 403 origin; 413 too large; 415 content type; 503 provider not configured; 502 provider failure.

### `POST /api/waitlist`

Required fields: `name`, `email`, `business`, `consent=yes`.
Hidden fields: same protections as contact.
Responses: same status model, redirect to `/thanks/`.

### Non-POST methods

GET, HEAD, PUT, PATCH and DELETE return 405 with `Allow: POST`. OPTIONS can return 204 or 405 without exposing application details.

### Future `GET /api/health` (optional)

Returns `{ "ok": true }` without dependency details, or omit to reduce surface.

## 6. Data and privacy

- Collect only fields needed to answer the enquiry and manage the waitlist.
- Publish the legal basis, retention period and contact route in `PRIVACY_POLICY.md` and `/privacy/` after legal review.
- Clear remaining legal placeholders before launch.
- Add provider name and subprocessors to privacy copy if a provider stores data.
- Provide deletion and export process for data subject requests.
- Do not add analytics, cookies or tracking without approval.

## 7. Environment variables

| Key | Scope | Purpose |
| :--- | :--- | :--- |
| `FORM_PROVIDER_URL` | Server only | Provider webhook or API endpoint |
| `FORM_PROVIDER_TOKEN` | Server only, optional | Bearer token for provider |
| `DATABASE_URL` | Server only, Phase B3 | Managed Postgres connection string |
| `FORM_SIGNING_SECRET` | Server only, Phase B1 | Signs timestamp token |
| `EMAIL_API_KEY` | Server only, Phase B2 | Transactional email provider key |
| `ALERT_WEBHOOK_URL` | Server only, Phase B4 | Ops alert destination |

No values in repo or docs. Set values in Vercel per environment.

## 8. Open decisions

1. Form provider and destination inbox.
2. Whether submissions should be stored or only emailed.
3. Approved business email address and reply handling.
4. Rate limit thresholds and whether preview should be protected.
5. Database approval, region, retention period and cost.
6. Legal review of privacy and terms before launch.
7. Whether to add a health endpoint and uptime monitor.

## 9. Out of scope until approved

- User accounts or login.
- Payments.
- File uploads.
- Analytics, tracking or marketing cookies.
- Custom admin dashboard without platform authentication.
- Publishing Brandvegen enrolment, dates or pricing until confirmed.
