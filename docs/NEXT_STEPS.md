# Advegen Next Steps

Forward plan from the Decision Ledger build and the 16 December 2026 owner refinements. Governed by `ADVEGEN_REBUILD_LOCK_v4.3.md`, `GOVERNANCE_POLICIES.md`, `DESIGN_SPEC.md` v2.0, `SEO_PLAN_v1.md` and `STATE.md`. Explicit current-turn approval is required for any gated action; approval does not carry across turns.

## Current state

- Local `main` holds the Decision Ledger port (`d27d922`), the backend hardening and the 16 December 2026 owner refinements (collapsible sidebar, collapsible studio status, streamlined footer, fluid scaling, Brand Analyzer gap check) with documentation synced.
- Production serves `https://advegen-rebuild-p43kr561z-advegen.vercel.app` via `https://advegen.vercel.app` and `https://advegen-rebuild.vercel.app`. It does not include the latest owner refinements.
- Preview alias `https://advegen-preview.vercel.app` points to `https://advegen-rebuild-fxzpj1wcq-advegen.vercel.app`.
- Open blockers unchanged: form provider unset, legal pages draft-safe, GitHub push has no credentials, Google Drive rclone remote unconfigured, production deploy approval not given for the refinements, DNS cutover not approved.

## P0. Unblock sync and backups

1. Authenticate GitHub CLI in the sandbox, then push local `main` to `advegen/Advegen-Website-Main` without force push. Decide with the owner whether to merge or replace the diverged legacy remote history before any rewrite.
2. Configure rclone remote `gdrive:` with the owner's Google Drive authorization and upload local iteration backups to folder `17C6dMD40HMuCplEeCMBsgMVhI8EvbYMI`.
3. After every committed iteration run `scripts/backup-iteration.sh` and record the outcome in `STATE.md`.

Exit check: remote commit matches local `main`; backup archive and bundle present in Google Drive; blockers cleared in `CONTEXT.md` section 6.

## P1. Deploy the current refinements (approval required)

1. Run pre-flight: `npm run check`, `npm run check:brand`, `npm run test:backend`, `npm run build`.
2. With explicit approval, deploy a preview with `vercel deploy` and alias it to `advegen-preview.vercel.app`; verify 22 HTML routes plus sitemap, robots, `security.txt`, `/scripts/sidebar-init.js`, 410 on `/admin/`, 301 on legacy paths, 404 on unknown paths, `no-store` on contact and waitlist, and form fallback behaviour.
3. With explicit current-turn `deploy-prod` approval, run `vercel --prod --yes`, verify production with plain `curl`, and record deployment URLs and checks in `CONTEXT.md` and `STATE.md`.

Exit check: production serves the current build; live checks match local verification; rollback target recorded.

## P2. Launch readiness (owner inputs required)

1. **Forms**: choose the form provider and destination inbox, set `FORM_PROVIDER_URL` and optional `FORM_PROVIDER_TOKEN` in Vercel for Production and Preview, and run end-to-end contact and waitlist tests including native POST, fetch POST, provider failure, rate limit and signed token paths.
2. **Legal**: complete legal review of `TERMS_OF_SERVICE.md` and `PRIVACY_POLICY.md`, clear placeholders, and only then remove the draft notice and `noindex` from `/terms/` and `/privacy/`.
3. **Brandvegen**: confirm enrolment status, dates and price or keep them unpublished; status remains `Cohort in preparation`.
4. **Proof and partners**: confirm written publication permissions for proof-of-concept brands and any extra shots; publish nothing without permission.
5. **Brand assets**: obtain vector logo artwork, decide the logo colour source of truth (`#411F5B` and `#FF9900` raster samples versus `#3D1A54` and `#F5B82E` kit tokens), and confirm whether monochrome logo PNG variants may be used.

Exit check: live forms deliver to an approved inbox; legal pages approved; open content questions resolved or explicitly deferred.

## P3. Audits on the Decision Ledger build

1. Rerun Lighthouse mobile audits on all 15 public routes and record Performance, Accessibility, Best Practices, SEO, LCP, CLS and asset budgets in `STATE.md`.
2. Repeat the 200% text reflow audit from 320px to 767px, contrast and axe checks, full keyboard pass, no-JavaScript pass and reduced-motion pass on the Decision Ledger layout, collapsible sidebar and studio status, footer and Brand Analyzer.
3. Confirm footer 13-link order and touch targets at 320px to 1920px, and check the analyzer result card at 320px with long filenames and invalid inputs.
4. Review `docs/media/` screenshots after the next production deploy.

Exit check: audit evidence recorded; zero accessibility, overflow or console defects; budgets met.

## P4. Domain cutover and watch (approval required)

1. Step 8.4: lower DNS TTL for `advegen.com`, wait the previous TTL period, record current and rollback DNS targets, and with explicit approval switch apex and `www` to Vercel.
2. Verify HTTPS on apex and `www`, canonical redirect, all 32 legacy redirect rules, 410 on admin, headers, sitemap, robots and form fallback state.
3. Step 8.5: monitor core routes for 24 hours; roll back to the previous DNS target and last known good tag if any core route fails for more than 15 minutes. Record results in `STATE.md` and `CONTEXT.md`.

Exit check: `advegen.com` serves production with valid TLS and zero route regressions.

## P5. SEO programme and measurement (approval required)

1. Approve or revise the Stage 01 keyword map and sitemap in `DESIGN_SPEC.md`; check Google Business Profile eligibility and record `9.1 N/A` with evidence if remote-only businesses do not qualify.
2. Confirm local SEO focus and service areas; keep local SEO light until confirmed.
3. Approve analytics, consent and Privacy Policy updates before installing any tracking, Search Console, Bing Webmaster Tools or conversion measurement.
4. Build the content calendar using the five locked content pillars and publish helpful pages that link to service pages, without keyword stuffing or doorway pages.
5. Track GEO checks and monthly reporting using real data only; never guarantee ranking, traffic, lead or AI mention outcomes.

Exit check: approved measurement installed with consent; baseline recorded; monthly reporting cadence agreed.

## P6. Continuous improvement

1. Review `public/.well-known/security.txt` before its 2027-12-16 expiry.
2. Review dependency versions and CVEs when the registry audit endpoint is available; approve major upgrades before applying.
3. Move to Vercel Pro before any payment, booking or commercial launch.
4. Add Vercel firewall rules or provider-side quotas for strict global form rate limits.
5. Keep documentation current after every committed iteration and keep monthly reviews evidenced in `STATE.md`.
