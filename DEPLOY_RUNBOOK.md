# Advegen Deploy and Rollback Runbook

Operational procedure for preview, production, DNS cutover and rollback. Governed by `ADVEGEN_REBUILD_LOCK_v4.3.md`, `GOVERNANCE_POLICIES.md`, `STATE.md` and `CONTEXT.md`. Follow the gates exactly; approval does not carry across turns or expand beyond the approved action.

## 1. Current state and gates

Current repository state at runbook update:

- Vercel CLI 69.2.0 is installed and authenticated as `advegen`
- `.vercel/project.json` links the repo to `advegen/advegen-rebuild` (ignored by git)
- Last Preview URL: `https://advegen-rebuild-247osf667-advegen.vercel.app` (deployment protection enabled)
- Production URL: `https://advegen-rebuild.vercel.app` (Vercel auto-assigned the first `vercel deploy` to production; fixed preview not yet promoted; no production release approval, no tag, `advegen.com` unchanged)
- Hosting is Vercel Hobby during build and pre-launch. Moving to Vercel Pro is a launch gate before any payment, booking or commercial launch; Hobby must not be used for commercial production.
- No analytics, tracking, Search Console, Bing Webmaster Tools or third-party scripts are enabled without explicit current-turn approval and any required privacy review

Required gates from `ADVEGEN_REBUILD_LOCK_v4.3.md` section 14 and `STATE.md`:

| Gate | Requirement |
| --- | --- |
| Preview | Clean build, provider environment configured, deploy preview, and core routes return HTTP 200 |
| Production | Phases 0 to 8.2 are `[x]`, preview passes, and the user explicitly approves `deploy-prod` in the current turn |
| DNS cutover | Separate Step 8.4 after production passes, with explicit current-turn approval. Keep the legacy site reachable until cutover and lower DNS TTL before the switch. |
| Tag | Create `v2.0.0-advegen` after production verification |
| Watch | Monitor core routes for 24 hours after cutover |

Never store environment values in the repo, docs or client bundle. Environment keys are documented in `CONTEXT.md`; values exist only in Vercel. Stage exact files in commits; never use `git add -A` when secrets, `_legacy/`, `_design_refs/`, `.vercel/` or build output may be present.

## 2. Pre-flight checks

Run from the repository root before any preview or production deploy:

```bash
git status --short
npm run check
npm run check:brand
npm run build
```

Expected results:

- `npm run check` reports zero errors, warnings and hints
- `npm run check:brand` reports `Brand guard passed.`
- `npm run build` exits 0 and emits 19 HTML routes plus `/sitemap.xml`, `/robots.txt` and the Vercel server function in `.vercel/output/`
- `git status --short` is clean

For the Step 8.1 clean compile, use the exact ledger command:

```bash
rm -rf dist .astro && npm run check && npm run build
```

Confirm the build output contains no `_legacy/` or `_design_refs/` files. If a check fails, fix only the reported error. After a second failure, follow the lock rollback discipline: `git checkout -- .`, record the blocker in `STATE.md`, and stop.

## 3. Vercel project and environment sync

Vercel CLI 69.2.0 is installed and authenticated as `advegen`; project `advegen/advegen-rebuild` is linked. To repeat this on a fresh machine:

```bash
npm install -g vercel@latest
vercel login
vercel link
vercel whoami
```

Linking creates `.vercel/`, which is ignored by git. Do not read or commit `.vercel/` internals.

Environment keys:

| Key | Required | Behaviour when unset |
| --- | --- | --- |
| `FORM_PROVIDER_URL` | Yes for live form delivery | `/api/contact` and `/api/waitlist` return HTTP 503 with a direct-contact fallback |
| `FORM_PROVIDER_TOKEN` | Optional | Omit unless the approved provider requires bearer authentication |

Add values for Development, Preview and Production as needed:

```bash
vercel env add FORM_PROVIDER_URL
vercel env add FORM_PROVIDER_TOKEN
vercel env ls
```

`FORM_PROVIDER_TOKEN` is optional. The form provider remains open as `[NEED: form provider and endpoint]`; do not invent a provider URL or commit any token. If the provider is not ready, preview pages still render and the form endpoints intentionally return the 503 fallback. Record this state rather than bypassing the fallback.

For local verification, pull values into the ignored file:

```bash
vercel env pull .env.local
```

## 4. Preview gate (Step 8.2)

Run the preview deploy only after pre-flight checks pass:

```bash
vercel deploy
```

The command returns a preview URL. Record that URL as the Last Preview URL in `CONTEXT.md` section 6. Smoke test every route on the preview URL.

### Route checks

Confirm HTTP 200 on the 12 public routes:

```text
/
/meet-advegen/
/meet-advegen/muhammad-ali/
/meet-advegen/tooba-sheikh/
/meet-advegen/abdul-hadi/
/work/
/services/
/services/branding/
/services/seo/
/services/content/
/contact/
/brandvegen/
```

Confirm HTTP 200 on the unlisted utility routes:

```text
/terms/
/privacy/
/waitlist/
/thanks/
/easter-egg/
```

Confirm HTTP 200 on the generated static endpoints:

```text
/sitemap.xml
/robots.txt
```

Status expectations for special routes:

- A missing path such as `/does-not-exist` returns HTTP 404 with the custom `Page not found` layout and `noindex` meta
- `/404` serves the same custom not-found content according to the host mapping
- `/500` serves the custom server error page
- `/admin`, `/admin/` and `/admin/anything` return HTTP 410 with `Cache-Control: no-store` and `X-Robots-Tag: noindex`

Confirm the JSON-LD, canonical URLs and titles load on public routes, and that `/sitemap.xml` lists exactly the 12 public URLs. Confirm `/robots.txt` allows `/`, disallows `/waitlist/`, `/thanks/` and `/easter-egg/`, and references `https://advegen.com/sitemap.xml`. Confirm the form endpoints return the fallback error state when `FORM_PROVIDER_URL` is unset, or deliver to the provider when configured.

Record preview status checks in `STATE.md` under Step 8.2 and record the preview URL in `CONTEXT.md` section 6. Do not run production deployment until Phase 8.2 is marked `[x]` and production approval is given in the current turn.

## 5. Production gate (Step 8.3)

Before running any production command, confirm all of the following in writing:

- Phases 0 through 8.2 are marked `[x]` in `STATE.md`
- Preview URL returned HTTP 200 on every public and utility route, and special route statuses matched section 4
- Form provider decision is recorded. If the provider is still pending, note that live form submissions will return the fallback error state.
- Vercel Pro requirement is addressed if the launch is commercial; Hobby is not used for commercial production
- The user has explicitly approved `deploy-prod` in the current turn

Run:

```bash
vercel --prod
```

After deployment:

- Record the production URL in `CONTEXT.md` section 6
- Run the route, header, redirect, schema, sitemap and robots checks from section 4 against the production URL
- Verify security headers match `vercel.json`:
  - `Content-Security-Policy`: `default-src 'self'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'; img-src 'self' data:; font-src 'self'; style-src 'self' 'unsafe-inline'; script-src 'self'; object-src 'none'`
  - `Strict-Transport-Security`: `max-age=63072000; includeSubDomains; preload`
  - `X-Content-Type-Options`: `nosniff`
  - `X-Frame-Options`: `DENY`
  - `Referrer-Policy`: `strict-origin-when-cross-origin`
  - `Permissions-Policy`: `camera=(), microphone=(), geolocation=(), payment=(), usb=()`
- Verify `/assets/*` returns `Cache-Control: public, max-age=31536000, immutable`
- Verify the legacy redirect map in section 6 on the production URL
- Create the release tag after verification:
  ```bash
  git tag v2.0.0-advegen
  git tag --list v2.0.0-advegen
  ```
- Record the production URL, verification result and tag in `STATE.md` under Step 8.3

`vercel --prod` is not a DNS switch. Do not change DNS in this step.

## 6. Redirect and route verification matrix

The full legacy redirect map from `vercel.json` must return HTTP 301 to the destination for both trailing-slash and non-slash source forms:

| Legacy source | Destination |
| --- | --- |
| `/about/` and `/about` | `/meet-advegen/` |
| `/team/` and `/team` | `/meet-advegen/` |
| `/ali-nisar/` and `/ali-nisar` | `/meet-advegen/muhammad-ali/` |
| `/abdul-hadi/` and `/abdul-hadi` | `/meet-advegen/abdul-hadi/` |
| `/work/brand-breakdowns/` and `/work/brand-breakdowns` | `/work/` |
| `/work/advegen-website/` and `/work/advegen-website` | `/work/` |
| `/work/advegen-method/` and `/work/advegen-method` | `/work/` |
| `/work/extreme-commerce/` and `/work/extreme-commerce` | `/work/` |

Admin rewrite checks:

| Request | Expected |
| --- | --- |
| `/admin/` | HTTP 410 |
| `/admin/anything` | HTTP 410 |

Canonical host checks on the live domain:

- `https://advegen.com` is the canonical origin in `astro.config.mjs`
- HTTPS is valid on both apex and `www`
- `https://www.advegen.com` redirects to `https://advegen.com` with the active canonical redirect status, and the redirect preserves the requested path
- Public page canonical meta tags use `https://advegen.com<route>`

## 7. DNS cutover (Step 8.4)

DNS cutover requires explicit current-turn approval separate from `deploy-prod`. Keep the legacy site reachable until cutover.

Pre-cutover record:

1. Record the current DNS provider, zone, apex and `www` records, and current TTL values in `CONTEXT.md` or the incident record.
2. Record the previous DNS targets as the rollback target.
3. Confirm production URL passed every check and the legacy site remains reachable.
4. Obtain explicit current-turn approval for DNS cutover.

TTL step:

1. Lower DNS TTL to a short value supported by the DNS provider.
2. Wait at least the previous TTL period so resolvers hold the shorter TTL.
3. Record the lowered TTL and wait start and end times.

Switch:

1. Point the apex and `www` records to the Vercel production target shown in the Vercel project domain settings.
2. Do not delete the legacy deployment or historical records during cutover.
3. Confirm Vercel reports the domain as valid and TLS is issued.

Post-cutover verification:

- `https://advegen.com` returns HTTP 200 on all public and utility routes
- `https://www.advegen.com` redirects to `https://advegen.com` with the correct path
- HTTPS certificate is valid on apex and `www`
- All 16 redirect entries in section 6 return HTTP 301 with the expected destination on the live domain
- `/admin`, `/admin/` and `/admin/anything` return HTTP 410
- Security headers and `/assets/*` cache headers match `vercel.json`
- `/sitemap.xml` and `/robots.txt` return HTTP 200 with the expected content
- Form endpoints return success with a configured provider or the expected fallback state without one
- No analytics, tracking or third-party scripts appear unless approved

Record DNS, HTTPS, canonical redirect and full redirect map results in `CONTEXT.md` and `STATE.md` under Step 8.4. Restore the TTL only after the watch period if desired; record the final TTL.

## 8. Post-launch watch (Step 8.5)

Monitor core routes for a 24-hour post-launch window after cutover. Core routes are the 12 public routes plus `/sitemap.xml` and `/robots.txt`. Check status codes, TLS validity and the critical headers at regular intervals. Record the watch start time, checks and result in `STATE.md`.

Rollback trigger:

- Any core route returns a 5xx response, or fails for more than 15 minutes after cutover

Rollback path:

1. Restore the previous DNS target recorded before cutover at the DNS provider, so traffic returns to the reachable legacy site. Rollback follows the lock rule: restore the previous DNS target and redeploy the last known good tag.
2. Redeploy the last known good tag. Identify tags with `git tag --list`, select the tag verified before the incident, build it in a clean environment, and deploy it to production through the Vercel production dashboard or CLI rollback using the last known good production deployment.
3. Verify core routes return HTTP 200 or the expected legacy responses on the restored target, and verify HTTPS and redirects.
4. Record the incident, detection time, affected routes, DNS changes, deployed tag and recovery time in `STATE.md` and `CONTEXT.md`.
5. Do not delete branches, backups, tags or the legacy site without explicit current-turn approval.

Rollback verification after recovery:

- Core routes are reachable and return the expected status
- DNS points to a known good target
- The last known good tag is recorded and available
- Form fallback state is confirmed if the provider is unavailable
- No analytics or tracking scripts were introduced during recovery
