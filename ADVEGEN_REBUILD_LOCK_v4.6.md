# ADVEGEN REBUILD LOCK v4.6

**Status:** ACTIVE (Supersedes v4.1 to v4.5)
**Release:** `v2.0.0-advegen` | **Domain:** `advegen.com`

## 1. Strict Read Order
1. `ADVEGEN_REBUILD_LOCK_v4.6.md` (this file)
2. `BRAND_AUTHORITY_v2.md`
3. `.qoder/rules/advegen-copy.md`, `advegen-core.md`, `advegen-ui.md`
4. `src/content/design.json` (only CSS token source)
5. `TRANSLATION_GLOSSARY.md`, `RESEARCH_GATES.md`
6. `CONTEXT.md` and `STATE.md`

**NEVER read:** `docs/archive/`, `_legacy/`, `_design_refs/` raw PDFs, `node_modules/`, `dist/`, `.astro/`, `.vercel/`, `.git/`.

## 2. Locked Stack
- **Framework:** Astro 5.18.2 static output plus per-route server rendering.
- **Styling:** Tailwind CSS v4 plus CSS variables generated from `src/content/design.json`.
- **Language:** TypeScript 5.7 strict and vanilla TS modules. No React, Vue or Supabase.
- **Validation:** Zod 3.25.
- **Typography:** Boldonse display (400 only) and Plus Jakarta Sans body/UI (200 to 800).
- **Palette:** Royal `#3D1A54`, Plum `#240E33`, Saffron `#F5B82E`, Ochre `#9A6B00`, Ink `#1A1622`, Soft `#F4EFF8`, Paper `#FAF8FC`, Violet `#5A2B7A`, Teal `#1E6B6B`, Brick `#B83A3A`, White `#FFFFFF`, Line `#E4E2E7`. No v1 hex. Saffron `#FF9900` is never used.

## 3. Theme System
- **Default:** `light-yellow` (`#FFFFFF` bg, `#FFF9EC` surface, `#1A1622` ink, `#3D1A54` muted, `#F5B82E` accent with `#1A1622` ink, `#3D1A54` accent-2, `#E4E2E7` line).
- **Cycle:** `light-yellow` -> `light-purple` -> `purple-dark`, persisted on device, zero flash, per-button binding across ClientRouter.
- **light-purple:** `#FFFFFF` bg, `#FAF8FC` surface, `#1A1622` ink, `#5A2B7A` muted, `#3D1A54` accent with `#FFFFFF` ink, `#F5B82E` accent-2, `#E4E2E7` line.
- **purple-dark:** `#240E33` bg, `#3D1A54` surface, `#FFFFFF` ink, `#E4E2E7` muted, `#F5B82E` accent with `#1A1622` ink, `#1E6B6B` accent-2 for status or dividers, `#5A2B7A` line.
- Tokens live in `src/content/design.json`; theme selectors `[data-theme="..."]` map variables in `src/styles/global.css`; `public/scripts/theme-init.js` runs before paint.

## 4. Design Law
1. Figma landing rhythm: splash mark, hero, full-bleed dark manifesto band, three-column hairsline offers plus full-width on-demand strip, vertical four-step process with numbered Saffron square badges, FAQ accordion with circular plus or minus controls, full-bleed dark footer (`#240E33`, "Let's make your brand grow", `© 2026 Advegen`).
2. Shared classes: `.band-dark`, `.accent-bar`, `.card-hairline`, `.step-badge`; hairline flat cards; crisp white default ground; Saffron only as locked token, never small text on white (use Ochre `#9A6B00`); Saffron fills pair with `#1A1622` ink.
3. No em dashes, exclamation marks, emojis, gradients, shadows, glow, blur, glassmorphism, 3D or custom cursors. en-GB spelling.
4. Never invent proof, clients, results, metrics, quotes, awards, prices or packages. Selected Works and What Our Clients Say stay skipped; `/work/` remains empty.
5. Atomic token rule: any `src/content/design.json` change updates `scripts/check-design.mjs` in the same commit.
6. Two-strike rollback: if verification fails twice on the same error, run `git checkout -- .`, log the blocker in `STATE.md` and stop.

## 5. Hard Boundaries
- Backend APIs and libs are untouched: `src/pages/api/*`, `src/lib/forms.ts`, `src/lib/rate-limit.ts`, `src/lib/form-token.ts` and `FORM_PROVIDER_URL` (503 fallback remains). RG-01 to RG-05 stay deferred.
- No launch or SEO work: no `vercel --prod`, no `advegen.com` DNS cutover, no Phase 9 SEO, no analytics, and `noindex` stays on `/terms/` and `/privacy/`.
- No new npm packages or external services.
- Never claim interactive UI works without browser verification.
- Approval gates: palette or route changes, stack changes, analytics, production deploy, DNS cutover and any lock change.
- Backup after each committed iteration with `scripts/backup-iteration.sh --local`. Never push, deploy or touch DNS without explicit current-turn approval.
