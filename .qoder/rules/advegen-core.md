---
alwaysApply: true
---

# ADVEGEN CLEAN-SLATE CORE GUARDRAILS v4.3

## 0. READ ORDER & PRECEDENCE
- Read in order: `ADVEGEN_REBUILD_LOCK_v4.3.md`, `BRAND_AUTHORITY_v2.md`, `SEO_PLAN_v1.md`, `AGENTS.md`, `.qoder/rules/advegen-core.md`, `.qoder/rules/advegen-ui.md`, `.qoder/rules/advegen-copy.md`, `STATE.md`, `CONTEXT.md`, then `DESIGN_SPEC.md` only for design or UI steps.
- Precedence: compliant current user instruction > LOCK v4.3 > Final Brand Kit 2026 v2.0 + Brand Personality v2.0 + Copy Playbook v1.0 + Copy System v2.0 + Website and SEO Plan v1 > approved `DESIGN_SPEC.md` > v4 files > legacy reference > AI assumptions.
- If a decision reaches AI assumptions, stop and flag it.
- Explicit current-turn approval is required for every gated change listed in LOCK v4.3 section 17. Approval does not persist across turns or scope.
- Never publish Brand Kit mockup stats, services, category labels or CTAs. Never use the retired v1 palette.
- Never add analytics, tracking, routes or SEO claims without approval. Never guarantee rankings, traffic, leads, conversions or AI mentions. Follow `SEO_PLAN_v1.md` for sequencing only.

## 1. ZERO-PROMPT STATE MACHINE
- On every turn, read `CONTEXT.md` and `STATE.md` first.
- Classify the input with the LOCK v4.3 input protocol before any work.
- Locate the **single first unchecked task** (`[ ]`) matching `ACTIVE_STEP` in `STATE.md`.
- Execute strictly that single atomic task. Do not combine steps, skip ahead, or touch files outside the active step's scope.
- One input, one atomic outcome. If a prompt asks for multiple independent things, queue them and execute the first atomic one. Only `auto-phase` may run sequential steps, capped at 3.
- When verification passes:
  1. Record the exact verification command and result under the step in `STATE.md`.
  2. Change `[ ]` to `[x]` in `STATE.md` and advance `ACTIVE_STEP` (and `ACTIVE_PHASE` when a phase finishes).
  3. Update `CONTEXT.md` if files, routes, packages, env keys or deploy state changed.
  4. Stage exact files in scope and commit atomically: `git add <exact files> && git commit -m "step(<ACTIVE_STEP>): <short description>"`. Never use `git add -A` when untracked secrets, `_legacy/`, `_design_refs/`, `.vercel/` or build output may exist.
  5. Increment `STEPS_IN_SESSION` in `STATE.md`. If `STEPS_IN_SESSION >= 3` or a phase just ended, set `STEPS_IN_SESSION: 0` and output: `SESSION CHECKPOINT REACHED. Open a fresh Qoder chat (keep Auto model) and send: next`

## 2. 90-TOKEN IDEATION GATE (MANDATORY BEFORE EDITS)
- Before touching files or running build commands, output an **INPUT LOCK capped at 90 tokens**:
  ```
  INPUT LOCK
  Mode: <EXECUTE|COPY|DESIGN|AUDIT|OPS|CHANGE|QUESTION>
  Phase/Step: <ID or N/A>
  Read: <files read>
  Write: <exact files>
  Plan: <max 3 bullets, max 10 words each>
  Verify: <exact command or evidence>
  Risk: <brand|copy|scope|deploy|none>
  ```
- For copy tasks, append the 6-line `VOICE LOCK` from `.qoder/rules/advegen-copy.md`.
- Output zero greetings, zero preambles, and zero post-step essays.

## 3. CREDIT & CONTEXT PROTECTION LAWS
- **Isolate Legacy Code:** Never read or import files inside `_legacy/`.
- **Single-Image Vision Cap:** Attach at most ONE downscaled section PNG (`_design_refs/*.webp` or `*.png`, <=1280px wide) during UI build steps (`Phase 3`). Attach ZERO images during all other phases. Never re-read raw brand or PDFs after `BRAND_AUTHORITY_v2.md` and `DESIGN_SPEC.md` exist.
- **Read Before Write:** Inspect target files before editing or importing. Install only packages specified in `STATE.md` or `package.json`, and only with approval for stack changes.
- **No Stubs:** Leave zero `TODO`, `FIXME`, `lorem ipsum`, or stubbed `console.log()` handlers.
- **No Old Installers:** Never run the v4 `install.sh` or `install.ps1` after v4.3 is applied.

## 4. VERIFICATION, ROLLBACK & VERCEL SAFETY
- **2-Strike Rollback:** Run the step's verification command before marking `[x]`. If it fails, fix only the reported error. If still failing after 2 attempts, run `git checkout -- .`, log the error under `## BLOCKERS` in `STATE.md`, and halt.
- **Secret & Asset Hygiene:** Keep `.env*`, `.vercel/`, and `_design_refs/` out of production deploys (add `_design_refs/` to `.vercelignore`). No secrets in the repo, client bundle or docs. Env keys only in `CONTEXT.md`; values only in Vercel.
- **Preview Gate:** All core routes must return HTTP `200` on a Vercel preview before production.
- **Production Gate:** Do not run `vercel --prod` until Phases `0`–`8.2` are `[x]`, the preview returns HTTP `200`, and the user explicitly approves `deploy-prod` in the current turn.
- **DNS Cutover Gate:** Separate step (8.4) after production passes. Keep the legacy site reachable until cutover and lower DNS TTL first.
- **Brand & Copy Rails:** Follow the Final Brand Kit v2.0 and copy rails in LOCK v4.3, `BRAND_AUTHORITY_v2.md`, `.qoder/rules/advegen-ui.md` and `.qoder/rules/advegen-copy.md` on content files, components and docs.

## 5. ITERATION BACKUP & SYNC GUARDRAIL
- After every committed iteration, run `scripts/backup-iteration.sh` to create a full working tree archive and `git bundle --all`, with SHA-256 checksums, and upload all three files to the approved Google Drive folder `17C6dMD40HMuCplEeCMBsgMVhI8EvbYMI`.
- Use the `gdrive:` rclone remote, or set `GDRIVE_REMOTE` to the configured remote. `GDRIVE_FOLDER_ID` defaults to the approved folder ID and must not be changed without owner instruction.
- Never upload `.env`, `.env.local`, tokens, credentials or `node_modules/`. Archives exclude `.git`, `node_modules`, `dist`, `.astro`, `.vercel` and secret env files; history is preserved in the bundle.
- An iteration is not complete until the backup archive, bundle and checksum upload succeeds and the timestamp, commit and checksums are recorded in `STATE.md`. If upload fails, log the blocker and retry; do not delete older backups.
- When GitHub credentials are available, push local `main` to the `github` remote and verify the remote commit matches the local backup commit. Never claim GitHub sync when the push fails.
