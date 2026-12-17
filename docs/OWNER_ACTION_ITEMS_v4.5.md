# Advegen Owner Action Items (v4.5, 17 December 2026)

This is the owner-side checklist for everything still open after the v4.5 rebuild. The site is built and locally verified. Nothing in this file requires a new npm package or paid service for the pilot. Do not paste secrets, provider tokens or signing secrets into chat or commit them to the repository. Put runtime values in Vercel environment variables or a local `.env.local` file.

## A. Blocking launch (owner input or approval)

### A1. Form delivery, RG-01

Current state: `/api/contact` and `/api/waitlist` are built and tested. `FORM_PROVIDER_URL`, `FORM_PROVIDER_TOKEN` and `FORM_SIGNING_SECRET` are unset. Live submissions return HTTP 503 with the direct-contact fallback. The shared Google Sheet is ready but is not wired to the site.

What I need from you:

1. Confirm the lead destination. The shared Google Sheet has matching tabs `RAW_CONTACT` (columns `submittedAt`, `source`, `idempotencyKey`, `name`, `email`, `business`, `website`, `painPoints`, `deliverables`, `budget`, `consent`, `externalBriefUrl`) and `RAW_WAITLIST` (`submittedAt`, `source`, `idempotencyKey`, `name`, `email`, `business`, `consent`). Confirm whether it remains the source of truth or whether leads go to another inbox or CRM.
2. Provide an HTTPS provider or webhook endpoint for `FORM_PROVIDER_URL`. If the sheet is the destination, the endpoint must be an owning integration such as a Google Apps Script Web App or an approved no-cost automation. Endpoint rules:
   - Accepts `POST` with `content-type: application/json`.
   - Payload: `{"form":"contact"|"waitlist","submittedAt":"ISO-8601","data":{...parsed fields...}}`.
   - Receives `idempotency-key` header and optionally `authorization: Bearer <FORM_PROVIDER_TOKEN>`.
   - Returns HTTP 2xx with JSON `{"ok":true}` within 6 seconds. Redirects are refused. Network errors and 5xx responses retry once.
   - Uses `https://` in production with no credentials in the URL.
3. If the provider requires authentication, supply `FORM_PROVIDER_TOKEN` securely for Preview and Production.
4. Generate and set a long random `FORM_SIGNING_SECRET` in Vercel Preview and Production. Without it, production form tokens fail closed and submissions are rejected. A local development fallback exists only in dev.
5. Set the same values in Vercel for both Preview and Production, not only locally.

What I will do once supplied:

- Configure the environment values with your approval, run contact and waitlist submissions from the deployed preview and production, verify rows land in `RAW_CONTACT` and `RAW_WAITLIST`, test provider failure fallback, rate limiting, signed token replay rejection, native POST to `/thanks/` and no personal data in logs.

### A2. Legal review of Terms and Privacy

Current state: `/terms/` and `/privacy/` render draft-safe summaries with a visible notice and `noindex`. The full drafts are `TERMS_OF_SERVICE.md` and `PRIVACY_POLICY.md`.

What I need from you:

1. Legal review and sign-off on both documents.
2. Final legal entity details, jurisdiction, contact email and any required wording changes.
3. Explicit approval to clear placeholders, remove the draft notice and remove `noindex` from both pages, and add them to the sitemap only after approval.

### A3. Proof and partner publication permissions

Current state: `/work/` and related-work areas use permission-pending empty states. No proof content is published.

What I need from you:

1. Written publication permission for each brand you want shown: Yuka Coffee, Crumble, Emplowise, Alfaaz, D I S C R E E T, Cortex AI. Publish only what is cleared.
2. For each cleared brand: approved project title, description, outcome facts, services used, screenshots or image files, and any linking rules.
3. Confirm whether any partner names may be published, or keep the empty state.

### A4. Brandvegen details

Current state: the site uses the exact status term `Cohort in preparation` and publishes no date or price.

What I need from you:

1. Confirm enrolment status, cohort start date, duration, price or deposit, and application or contact process, or confirm that all remain unpublished.
2. If published, supply approved wording and the exact status term.

### A5. Brand assets

Current state: the supplied raster logo is in use. Open items remain in `CONTEXT.md` section 0.1.

What I need from you:

1. Vector logo artwork: SVG, AI, EPS or PDF master.
2. Logo colour source of truth: confirm whether the raster sample colours `#411F5B` and `#FF9900` or the kit tokens `#3D1A54` and `#F5B82E` govern.
3. Confirm whether the supplied monochrome logo PNG variants may be used.

### A6. Website content sign-off

What I need from you:

1. Owner sign-off on the Decision Ledger shell: 1680px maximum width, fluid scaling, compact sidebar and streamlined footer.
2. Decision on whether team detail pages are indexable or `noindex`. They are currently in the public sitemap list in `DESIGN_SPEC.md` v2.0.
3. Any content corrections for services, facts, contact details or service names.

### A7. Analytics, consent and search console

Current state: no analytics, tracking scripts or Search Console verification are installed because these require approval.

What I need from you:

1. Decision: no analytics for the pilot, or approve Google Analytics or another tool with consent and a Privacy Policy update.
2. Approve Google Search Console, Bing Webmaster Tools and conversion tracking if wanted. Supply account access or verification tokens.
3. Define what counts as a lead or conversion for reporting.

### A8. Keyword map and sitemap approval

Current state: the Stage 01 sitemap and keyword map are drafts in `DESIGN_SPEC.md` section 4 and `SEO_PLAN_v1.md`.

What I need from you: approve the current page list and keyword map, or send corrections before Phase 9 work starts.

## B. Deployment and domain approvals

### B1. Push and redeploy current build

Current state: local `main` is ahead of `github/main` and includes the v4.5 pilot work plus the interactive QA fixes. Production currently serves an older deployment. Vercel Git branch targeting is blocked because the Vercel project has no connected Git repository.

What I need from you:

1. Explicit approval for me to push local `main` to `github/main` and create a preview deployment.
2. Either authorise the GitHub integration in the Vercel dashboard and connect `advegen/Advegen-Website-Main` to project `advegen-rebuild` with Production Branch `main`, or approve CLI preview and production deploys.
3. Explicit current-turn approval for `vercel --prod` when you want the current build live.

### B2. Domain cutover and post-launch watch (Steps 8.4 and 8.5)

Current state: DNS still points to the existing target. Cutover has not started.

What I need from you:

1. Approval and DNS access to lower TTL for `advegen.com`, wait the old TTL, then switch apex and `www` to the Vercel target.
2. Confirmation of the current DNS target to retain as rollback.
3. A 24-hour contact window for the post-launch watch. If any core route returns 5xx for more than 15 minutes, approve rollback to the previous DNS target and last known good tag.
4. Optional: configure the `gdrive:` rclone remote if you want cloud copies of iteration backups. Local backups are working. The Google Drive folder ID is recorded in `STATE.md`.

## C. Future pilot choices (not launch blockers)

### C1. RG-02 persistent rate limiting

Pilot default: in-memory Map plus HMAC single-use nonce behind async `checkRateLimit()` and `reserveFormToken()`. Serverless cold starts reset the in-memory state. Future option: Upstash Redis REST in Mumbai or Singapore configured through environment variables only. Decision needed only if traffic or abuse requires distributed limits.

### C2. RG-03 video and landing extras

Pilot default: `src/components/VideoShowcase.astro` exists with strict props and fail-closed `approvedForPublic` default false, but is not wired into a route. To publish video I need:

1. Provider choice: `youtube-nocookie`, `r2-mp4`, `cloudflare-stream` or `mux`.
2. For YouTube: video ID, title, local poster path, aspect ratio `16/9`, `9/16` or `1/1`, route and section.
3. For `r2-mp4`: HTTPS MP4 URL, local poster path, title, aspect ratio, autoplay approval if wanted.
4. For `cloudflare-stream` or `mux`: provider account, playback ID, local poster and approval to replace the typed poster stub.
5. Explicit approval to set `approvedForPublic` true.
6. If the homepage is to follow the Figma landing handoff, supply the Figma file or section exports for the extract-once process in `docs/FIGMA_LANDING_HANDOFF.md`.

### C3. RG-04 content workflow

Pilot default: Git-backed `src/content/*.ts` with Owner and Editor roles through GitHub and fail-closed `approvedForPublic` default false. Future option: Sanity JSON export plus Deploy Hook. Decision needed only if non-technical editing becomes a requirement.

### C4. RG-05 uploads

Pilot default: `MAX_BODY_BYTES = 32 KB`, no binary upload endpoints, optional `externalBriefUrl` strictly `^https://`. Future option: Cloudflare R2 presigned PUT with file type and size limits. Decision needed only if clients must upload files to the site.

### C5. Google Sheet ownership

The sheet formulas and layout are currently correct. Decide who owns future changes to headers, scoring and tiers. If a column is added or renamed, tell me so the provider mapping and form schema stay aligned.

## D. Phase 9 SEO programme (owner decisions and content)

### D1. Google Business Profile

Check eligibility first. Online-only businesses may not qualify. If ineligible, record `9.1 N/A` with evidence. If eligible and approved, supply a real verified location and business details. Never use a false address or invent reviews.

### D2. Local SEO

Confirm whether local SEO is in scope, which service areas are genuinely served, and any local keywords. Location pages are created only for approved areas actually served.

### D3. Blogs and content

Approve a content calendar using the five locked content pillars. Supply or approve topics, publishing cadence, author or reviewer names, and any new blog routes before they are built. No keyword stuffing or doorway pages.

### D4. GEO

Approve the entity description for generative search and any approved proof or expertise material. No guarantees of AI mentions, rankings, traffic or conversions are allowed.

### D5. Monitoring and reporting

Approve the measurement setup in A7, confirm baseline figures or state that they are unavailable, and agree a monthly reporting cadence. Reports use real data only.

## E. Quick answers needed first

If you want the shortest path to launch, answer these four first:

1. RG-01: where should leads go, and who will provide the HTTPS endpoint and environment values?
2. Legal: is the current Terms and Privacy draft approved for review and publication?
3. Deploy: do you approve pushing `main`, deploying a preview, and later `vercel --prod`?
4. DNS: who controls `advegen.com` DNS, and when can the TTL change and cutover happen?

Local browser QA status for reference: 45 Playwright checks passed on 17 December 2026, covering splash, reveal, dark mode, contact and waitlist. Two fixes were verified in that run: dark theme restoration after `ClientRouter` navigation and inline field error text with contrast and 320px overflow checks. The local dev server was stopped after the run. Nothing was deployed.
