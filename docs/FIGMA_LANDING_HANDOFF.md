# Figma Landing Page Handoff Contract

Status: planned intake. The current landing page at `src/pages/index.astro` remains active and must not be redesigned until the owner supplies the Figma handoff and approves the route change. This document defines the strict intake contract so the landing page can be implemented once with minimal extraction calls.

## 1. Intake Inputs Required From Owner

- Figma file URL with page and frame names for the landing page only.
- Confirmation of which frame is the source of truth at desktop and mobile widths.
- Explicit confirmation of any token override. Locked v2.0 tokens in `src/content/design.json` stay unchanged unless the owner approves a specific override.
- Written approval for any new route, section, legal text, claim, client name, statistic, quote, award, price or proof asset. Unapproved items stay out.
- Asset status for the proof and work slot. Images and client names require documented permission.
- Decision on RG-03 before building any video showcase.
- Decision on any new npm package or external service before use. The locked stack has no React, Vue or Supabase.

## 2. Extract-Once Rules

- Map Figma variables into `src/content/design.json` in one extraction pass. Preserve all locked palette, typography, radius, motion, region, control and icon rules unless an owner-approved override is recorded.
- If `src/content/design.json` changes, update `scripts/check-design.mjs` in the same commit. Token atomicity is mandatory.
- Place at most one downscaled PNG section slice per UI step in `_design_refs/`. Never copy or read raw multi-page PDFs. Never repeatedly burn Figma MCP calls for the same frame.
- Do not import external fonts, icon packs, animation libraries or CSS frameworks. Boldonse and Plus Jakarta Sans remain the only typefaces. Motion uses transform, opacity and colour only with reduced-motion fallbacks.
- Use approved assets only. Keep supplied logo artwork unchanged and respect its clear space and minimum size rules.

## 3. Route and Section Map Placeholder

Target file: `src/pages/index.astro`, with section components only where reuse is justified.

1. Hero: approved headline, one primary action, real brand asset only.
2. Value and Pillars: approved value proposition and locked five-filter definitions.
3. Proof and Work Slot: permission-gated. Render approved projects only with exact status terms `In progress`, `Cohort in preparation`, `Completed community project` or `Open`.
4. Process: approved process copy and stages from `src/content/process.ts`.
5. Video Showcase Slot: reserved and unbuilt pending RG-03. Do not create `src/components/VideoShowcase.astro` until RG-03 is answered.
6. Primary CTA: one clear action and approved contact route.
7. Footer: keep the existing approved footer contract unless the owner explicitly approves a change.

## 4. Acceptance Gates

- `npm run check`, `npm run check:brand`, `npm run check:design`, `npm run test:backend`, `npm run test:qa` and `npm run build` pass with zero errors and zero warnings.
- `npm run check:brand` passes with approved en-GB copy only. No em dashes, exclamation marks, emojis, gradients, shadows, glow, blur or glassmorphism.
- WCAG 2.2 AA contrast at minimum, with AAA targeted where the locked palette allows.
- Mobile and desktop reflow verified in a browser at 320, 390, 768, 1024, 1440 and 1920 widths with zero horizontal overflow.
- Reduced-motion and no-JavaScript fallbacks verified.
- Interactive checklist in `docs/audits/INTERACTIVE_QA_CHECKLIST.md` completed for splash, reveal, dark mode and form states before claiming any fix.
- No new npm package or external service without stopping at the matching approval gate.

## 5. Open Gate References

- RG-01: live form delivery and CRM provider details.
- RG-02: persistent distributed rate limiting choice.
- RG-03: video provider and playback rules. VideoShowcase remains unbuilt until answered.
- RG-04: CMS choice and publishing permissions.
- RG-05: upload limits and object storage choice.
