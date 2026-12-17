# ADVEGEN REBUILD LOCK v4.5

**Status:** ACTIVE (Supersedes v4.1, v4.2, v4.3, v4.4 drafts)
**Release:** `v2.0.0-advegen` | **Domain:** `advegen.com`

## 1. Strict Read Order (Single Source of Truth)
Read ONLY these files before acting:
1. `ADVEGEN_REBUILD_LOCK_v4.5.md` (this file)
2. `BRAND_AUTHORITY_v2.md` (palette, contrast, logo, copy/voice truth)
3. `.qoder/rules/advegen-copy.md`, `advegen-core.md`, `advegen-ui.md`
4. `src/content/design.json` (only CSS token source)
5. `TRANSLATION_GLOSSARY.md` (intent-to-code mapping + `en-GB` lock)
6. `RESEARCH_GATES.md` (pre-implementation questions for gated work)
7. `CONTEXT.md` and `STATE.md` (current routes, env keys, checkpoint)

**NEVER read:** `docs/archive/`, `_legacy/`, `_design_refs/` raw PDFs, `node_modules/`, `dist/`, `.astro/`, `.vercel/`, `.git/`.

## 2. Locked Stack (Zero Drift)
- **Framework:** Astro 5.18.2 (`output: 'static'` + per-route `prerender = false`)
- **Adapter:** `@astrojs/vercel`
- **Styling:** Tailwind CSS v4 + CSS custom properties generated from `src/content/design.json`
- **Language:** TypeScript 5.7 strict + vanilla TS modules (NO React, NO Vue, NO Supabase)
- **Validation:** Zod 3.25
- **Typography:** `Boldonse` (display, 400 only) + `Plus Jakarta Sans` (body/UI, 200–800). `League Spartan`, `Manrope`, and `Playwrite US Trad` are RETIRED.
- **Palette:** `#3D1A54`, `#240E33`, `#F5B82E`, `#9A6B00`, `#1A1622`, `#F4EFF8`, `#FAF8FC`, `#5A2B7A`, `#1E6B6B`, `#B83A3A`, `#FFFFFF`, `#E4E2E7`. No v1 hex codes.

## 3. Hard Anti-Hallucination & Design Rules
1. Never invent routes, client names, stats, quotes, awards, testimonials, or prices.
2. Never publish Brand Kit mockup stats (`73%`, `+42%`, `94%`) or mockup service names.
3. No em dashes, exclamation marks, emojis, gradients, shadows, glow, blur, glassmorphism, or custom cursors.
4. For Figma/PNG handoffs: extract tokens once into `design.json`; pass **at most ONE** downscaled section PNG per UI step.
5. **Atomic token rule:** If `src/content/design.json` changes, update `scripts/check-design.mjs` in the same step.
6. **Two-strike rollback:** If a verification command fails twice on the same error, run `git checkout -- .`, log the blocker in `STATE.md`, and stop.
7. Never claim interactive UI works based solely on `astro build`—always include a manual/browser verification checklist.

## 4. Approval Gates (Stop & Ask Before Acting)
- Adding/removing any npm package or external service (e.g., Upstash Redis, Mux, Cloudflare Stream, Sanity/Storyblok)
- Changing routes, palette tokens, logo rules, or legal pages
- Enabling analytics, Search Console, or third-party scripts
- Running `vercel --prod` or `advegen.com` DNS cutover