# AGENTS.md — Advegen Clean-Slate Rebuild & Vercel System v4.7.1

- **Project:** Advegen (`advegen.com` — full structural rebuild from human UI/UX designer PDF + PNG renders)
- **Governing Lock:** `ADVEGEN_BRAND_KIT_AND_UI_QC_v4.7.1.md` (active single source of truth; superseded locks v4.1 to v4.6 archived in `docs/archive/`)
- **Brand Authority:** `BRAND_AUTHORITY_v2.md` — Final Brand Kit 2026 v2.0 + Brand Personality v2.0 (read instead of the raw brand PDFs, with the v4.7.1 colour, theme and UI/QC authority)
- **SEO Authority:** `SEO_PLAN_v1.md` — Website and SEO Plan v1 (nine stages)
- **Target Stack:** Astro 5 (`output: 'static'` + per-route `prerender = false`), TypeScript (strict), Astro `.astro` components and external vanilla TypeScript modules, Tailwind CSS v4, Vercel (`@astrojs/vercel`). No React islands are used. Supabase is not used: no database, auth or storage is approved.
- **Primary Rules:** `.qoder/rules/advegen-core.md`, `.qoder/rules/advegen-ui.md`, `.qoder/rules/advegen-copy.md`
- **Brand & Copy Authority:** Final Brand Kit 2026 v2.0 + Brand Personality v2.0 + Copywriting Playbook v1.0 + Copy System v2.0
- **Visual Authority:** Final Brand Kit v2.0 rails + approved `DESIGN_SPEC.md` + single active slice in `_design_refs/`
- **Grounded Map:** `CONTEXT.md`
- **Execution Ledger:** `STATE.md`

## Context & Credit Boundaries
- Never read, index, or import from `_legacy/`, `node_modules/`, `.astro/`, `dist/`, `.vercel/`, `.git/` internals, or lockfiles.
- Never load raw multi-page PDFs or multiple high-res PNGs in a single turn. Use `BRAND_AUTHORITY_v2.md` and `DESIGN_SPEC.md` plus at most ONE downscaled section PNG per UI step.
- Prefer `CONTEXT.md`, `BRAND_AUTHORITY_v2.md` and `DESIGN_SPEC.md` over directory scans.
- Never invent proof, clients, results, metrics, quotes, awards, discounts, scarcity or guarantees.
- Never publish Brand Kit mockup stats, services, category labels or CTAs. They are illustrative only.
- Follow the SEO plan for sequencing only. No analytics, tracking, routes or claims without approval. Never guarantee rankings, traffic, leads, conversions or AI mentions.
- Never run the v4 `install.sh` or `install.ps1` after v4.7.1 is applied.
- Palette lock: Deep Teal and `#FF9900` are banned; Ochre is `#8A5E00` (>=4.5:1 on tinted light `#FFF9EC` and `#FAF8FC`); neutral and black tokens are `cream: #FFF9EC`, `gray-muted: #5F5B66`, `gray-dark: #322E3B` and `ink-black: #0F0D14`. `purple-dark` uses `--accent-2: #5A2B7A`; `light-purple` uses `--bg: #FAF8FC` and `--surface: #FFFFFF`.
- Retired fonts `League Spartan`, `Manrope` and `Playwrite US Trad` are explicitly banned. Boldonse 400 display and Plus Jakarta Sans 200 to 800 only.
- Every committed iteration creates a local backup with `scripts/backup-iteration.sh` (archive, git bundle and SHA-256 checksums) and records the result in `STATE.md`. Google Drive upload is allowed only when the `gdrive:` rclone remote is configured; a missing remote is a recorded blocker, not a false completion. Never upload secrets or claim GitHub sync unless `git push` succeeds.

## Command Triggers
- `start`, `go`, `next`, or `run`: Execute the current user request within approved scope; if no explicit request exists, execute `ACTIVE_STEP` in `STATE.md`. Use the <=90-token INPUT LOCK, verify, record evidence, update `STATE.md` and `CONTEXT.md`, and commit exact files when requested.
- `auto-phase`: Execute sequential atomic steps one at a time until `ACTIVE_PHASE` completes or `STEPS_IN_SESSION` reaches `3`.
- `status`, `audit`: Read-only report of phase, step, blockers and verification evidence. No edits.
- `copy <mode>`: Copy task under `.qoder/rules/advegen-copy.md` with VOICE LOCK. No code edits unless asked to write content files.
- `design`: Read `DESIGN_SPEC.md` and at most one slice. No edits unless a step is active.
- `deploy-preview`: Verify clean build and run `vercel deploy` from terminal.
- `deploy-prod`: Requires required phases verified in `STATE.md`, preview HTTP 200 on all routes, and explicit current-turn approval.
- `backup`: Run `scripts/backup-iteration.sh` after each committed iteration to create the local archive, git bundle and checksums. Upload to Google Drive folder `17C6dMD40HMuCplEeCMBsgMVhI8EvbYMI` only when the rclone remote is configured; use `--local` or record the upload blocker in `STATE.md`. Never include `.env*` secrets or credentials.
- `rollback`: Two-strike rollback or redeploy the last known good tag.
- `rebrand RB-0..RB-3`: Change rebrand level with required assets and approval; update `CONTEXT.md` and `STATE.md`.
- Approval gates are in `GOVERNANCE_POLICIES.md` (GV-08) and the active authority `ADVEGEN_BRAND_KIT_AND_UI_QC_v4.7.1.md`. Input protocol follows the lock. SEO delivery rules are in `SEO_PLAN_v1.md`.
