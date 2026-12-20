---
globs: src/**/*.astro,src/**/*.tsx,src/**/*.ts,src/**/*.css,src/content/**/*,src/data/**/*
---

# ADVEGEN DESIGNER-HANDOFF UI LOCK v4.3

## 1. SINGLE VISUAL AUTHORITY
- Follow the Final Brand Kit 2026 v2.0 rails, approved `DESIGN_SPEC.md` and the single active section render in `_design_refs/` as the exact blueprint for layout, grid columns, spacing, colors, typography, logo use and component structure.
- When a designer render conflicts with Final Brand Kit 2026 v2.0 on colour, type, logo, logo margin, minimum size, radius, shadow or motion, the Brand Kit wins. Reject or correct the section. Do not blend them.
- Do NOT invent new color palettes, font pairings, decorative gradients, shadows, glow or blur, or layouts not present in the locked rails and approved `DESIGN_SPEC.md`.
- Do NOT copy styles, class names, or markup from `_legacy/`.

## 2. BRAND RAILS (FINAL BRAND KIT 2026 v2.0)
- Colours only: Royal Purple `#3D1A54`, Deep Plum `#240E33`, Saffron Yellow `#F5B82E`, Ochre Gold `#9A6B00`, Charcoal Ink `#1A1622`, Soft Lilac Tint `#F4EFF8`, Lilac Paper Ground `#FAF8FC`, Velvet Violet `#5A2B7A`, Deep Teal `#1E6B6B` (charts/success only), Brick Red `#B83A3A` (error only), White `#FFFFFF`.
- Retired v1 palette is legacy reference only: `#43225E`, `#2D133D`, `#4F2B62`, `#C1A4D2`, `#F3F0F6`, `#1C1A1F`, `#E4DFEA`, `#5F5866`.
- Contrast: Charcoal on Saffron 10.0:1 AAA primary CTA; Saffron on Deep Plum 10.1:1 AAA hero kickers and KPIs; Royal Purple on Saffron 7.8:1 AAA badges and subheaders; Ochre on White 5.5:1 AA small text on light; Saffron on White 1.8:1 fill only, never text.
- Saffron is a fill and emphasis colour, never small text on white. Charcoal is the text on Saffron.
- Type: Boldonse display and bold headings (400 only), Plus Jakarta Sans body, UI and labels (variable 200-800). Finalised 15 Dec 2026; Playwrite US Trad retired from the site 16 Dec 2026 and archived under `assets/fonts/`. See `TYPOGRAPHY_SPEC.md`. Self-hosted WOFF2, subset, `font-display: swap`. League Spartan and Manrope retired.
- Logo: supplied artwork only. Three official lockups: Dark Surface on Royal Purple, Light Surface on white/Lilac Paper, Accent Surface on Saffron. 50% inner delta clear space; 16px digital / 6mm print minimum; never rotate, skew, outline, shadow, stretch or recolour. Do not use monochrome PNG variants without approval.
- Surface: rounded containers per the v2.0 kit (logo tile, cards, inputs, buttons). Radius 4/7/11/18/29px plus pill; hairline #E4E2E7. No forced 0px radius. No gradients, shadows, glow, blur, glass, 3D or bevels.
- Motion animates only `transform`, `opacity` and colour. Reduced-motion fallback required. No custom cursor. No scroll-jacking.
- No em dashes, exclamation marks or emojis in UI copy.
- Brand Kit mockup stats, services, category labels and CTAs are illustrative; never publish them.

## 3. ARCHITECTURE & PERFORMANCE DISCIPLINE
- Build static structural sections as zero-JS `.astro` components.
- Interactive behaviour uses external vanilla TypeScript modules in `src/scripts/` loaded by Astro plus native HTML controls. React and framework islands are not installed; new dependencies need approval. No inline scripts under CSP `script-src 'self'`.
- All page copy lives in typed content files under `src/content/` or `src/data/`. No page copy hardcoded in components, except short UI microcopy.
- Maintain strict semantic HTML (`header`, `nav`, `main`, `section`, `footer`), accessible focus states and landmark structure.
- No-JS fallback required for navigation, menus and forms.
- Images: AVIF or WebP, width and height attributes, lazy below fold, LCP image preloaded.
- Budgets: initial JS <=80 KB gzip per route; CSS <=40 KB gzip; LCP <=2.0 s; CLS <=0.1; INP <=200 ms.

## 4. RESPONSIVE & ACCESSIBILITY GATE
- Widths: 320, 360, 390, 414, 768, 844 landscape, 1024, 1280, 1440.
- 200% root text at 320 to 767: no horizontal scroll, no clipped content.
- No unclipped descendant outside the viewport.
- WCAG 2.2 AA contrast.
- Keyboard, focus visible, skip link, landmarks, heading order.
- Touch targets 44 x 44 CSS px for controls.
