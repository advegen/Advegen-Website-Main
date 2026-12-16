# Typography Spec

**Status:** v1.2, 16 December 2026. Typefaces active on the site: Boldonse and Plus Jakarta Sans, finalised by the owner. Playwrite US Trad was added on 15 December 2026 and retired from the site on 16 December 2026; archive files remain under `assets/fonts/`. Type scale values are implemented in `DESIGN_SPEC.md` v2.0 and `src/styles/global.css`; the reference scale below is retained for documentation.
**Owner:** Advegen
**Applies to:** Main site, Brandvegen pages, legal pages, OG images, proposals.

---

## 1. Confirmed typefaces

| Role | Family | Weights | Notes |
|---|---|---|---|
| Display / bold | **Boldonse** | 400 only | Heavy display face. Headlines, hero display, bold statements. Never body copy. No italic, no faux bold |
| Body, UI, labels | **Plus Jakarta Sans** | Variable 200 to 800 | Final, confirmed 15 Dec 2026. Body 400. Emphasis 500. Labels and buttons 600. Strong 700. Headline support 700 to 800. Has arrow glyph `→` |
| Retired archive | **Playwrite US Trad** | Variable 100 to 400 | Added 15 Dec 2026, retired from the site 16 Dec 2026. Archive files remain under `assets/fonts/` and are not shipped or referenced in `public/` or `src/` |

Both active families are licensed under the **SIL Open Font License 1.1**. Licence texts kept beside the source files in `assets/fonts/source/`:
- `OFL-Boldonse.txt` (Copyright 2024 The Boldonse Project Authors)
- `OFL-PlusJakartaSans.txt` (Copyright 2020 The Plus Jakarta Sans Project Authors)
- `OFL-PlaywriteUSTrad.txt` (Copyright 2023 The Playwrite Project Authors, retired archive)

This replaces the interim pairing of League Spartan and Manrope. League Spartan and Manrope are retired from the new build.

## 2. Files shipped

Self-hosted WOFF2, subset, with `font-display: swap`.

| File | Size | Use |
|---|---|---|
| `public/assets/fonts/boldonse-latin.woff2` | 22.8 KB | Display, Latin |
| `public/assets/fonts/boldonse-latin-ext.woff2` | 13.3 KB | Display, Latin extended |
| `public/assets/fonts/plus-jakarta-sans-latin.woff2` | 34.0 KB | Body, Latin (includes arrows) |
| `public/assets/fonts/plus-jakarta-sans-latin-ext.woff2` | 26.2 KB | Body, Latin extended |

Archive files under `assets/fonts/` (not shipped): `playwrite-us-trad-latin.woff2` and `playwrite-us-trad-latin-ext.woff2`.

Licence files for the families are in `assets/fonts/source/`. The Playwrite licence file is retained with the archive.

Sources kept in `assets/fonts/source/`: `Boldonse-Regular.ttf`, `PlusJakartaSans-VariableFont_wght.ttf`, `OFL-Boldonse.txt`, `OFL-PlusJakartaSans.txt`, `OFL-PlaywriteUSTrad.txt` (archive) and the Plus Jakarta Sans README.

`@font-face` rules for the build:

```css
@font-face {
  font-family: "Boldonse";
  font-style: normal;
  font-weight: 400;
  font-display: swap;
  src: url("/assets/fonts/boldonse-latin.woff2") format("woff2");
  unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA,
    U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2190-2199,
    U+2212, U+2215, U+FEFF, U+FFFD;
}

@font-face {
  font-family: "Boldonse";
  font-style: normal;
  font-weight: 400;
  font-display: swap;
  src: url("/assets/fonts/boldonse-latin-ext.woff2") format("woff2");
  unicode-range: U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7,
    U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF,
    U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF;
}

@font-face {
  font-family: "Plus Jakarta Sans";
  font-style: normal;
  font-weight: 200 800;
  font-display: swap;
  src: url("/assets/fonts/plus-jakarta-sans-latin.woff2") format("woff2");
  unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA,
    U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2190-2199,
    U+2212, U+2215, U+FEFF, U+FFFD;
}

@font-face {
  font-family: "Plus Jakarta Sans";
  font-style: normal;
  font-weight: 200 800;
  font-display: swap;
  src: url("/assets/fonts/plus-jakarta-sans-latin-ext.woff2") format("woff2");
  unicode-range: U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7,
    U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF,
    U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF;
}
```

Note: only the four active faces are declared in `src/styles/global.css`. Playwrite US Trad `@font-face` rules were removed with the site retirement on 16 December 2026.

## 3. Tokens

```css
:root {
  --font-display: "Boldonse", "Plus Jakarta Sans", system-ui, -apple-system, "Segoe UI", sans-serif;
  --font-body: "Plus Jakarta Sans", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  --font-label: "Plus Jakarta Sans", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
}
```

## 4. Usage rules

1. **Boldonse** is for H1, hero display and major section headlines only. It has one weight. Set `font-weight: 400` and `font-synthesis: none` so no browser fake bold or italic appears. Never use it for body, buttons, inputs, labels or long headings.
2. **Plus Jakarta Sans** is for all body text, UI, navigation, buttons, forms, tables and labels. Body default 400 at 18px and line-height 1.65 on desktop.
3. Labels are Plus Jakarta Sans 600, uppercase, wide tracking (0.08em). Do not set labels in Boldonse.
4. Keep sentence case for headings, uppercase only for labels. This matches the copy rail.
5. One display face and one body family. Do not add any other typeface.
6. Never use Boldonse italic or Boldonse fake bold. There is no italic file in the brand delivery; use Plus Jakarta Sans italic only where needed for quoted or editorial text.
7. Short caption notes and pull quotes use Plus Jakarta Sans; Playwrite US Trad is retired from the site and must not be reintroduced without owner approval.

## 5. Reference scale

| Token | Size | Weight / family | Line height | Use |
|---|---|---|---|---|
| `--type-display` | clamp(2.75rem, 6vw, 4.5rem) | 400 Boldonse | 1.02 | Hero display |
| `--type-h1` | clamp(2rem, 4.5vw, 3.25rem) | 400 Boldonse | 1.08 | Page H1 |
| `--type-h2` | clamp(1.5rem, 3vw, 2.25rem) | 400 Boldonse | 1.15 | Section H2 |
| `--type-h3` | clamp(1.25rem, 2vw, 1.5rem) | 700 Plus Jakarta Sans | 1.25 | Subhead |
| `--type-body` | 1.125rem (18px) | 400 Plus Jakarta Sans | 1.65 | Body copy |
| `--type-small` | 0.9375rem (15px) | 400 Plus Jakarta Sans | 1.5 | Captions, legal small text |
| `--type-label` | 0.875rem (14px) | 600 Plus Jakarta Sans, uppercase, 0.08em | 1.4 | Labels, buttons, meta |

These sizes carry over from the prior approved pairing and are retained as the reference scale. Implemented fluid sizes and tokens live in `DESIGN_SPEC.md` v2.0, `src/content/design.json` and `src/styles/global.css`.

## 6. Loading and performance

- Self-host both families. No Google Fonts request at runtime.
- Preload `plus-jakarta-sans-latin.woff2` (body, always needed). Preload `boldonse-latin.woff2` only on pages whose first paint includes a display heading.
- `font-display: swap` everywhere. Font files are immutable and cache-forever.
- Subsets cover Latin and Latin extended plus arrows `U+2190-2199`. No Arabic or Urdu script coverage in either family. If Urdu or another script is needed, a separate licensed family must be approved: `[NEED: script support decision]`.

## 7. Accessibility

- Body text minimum 16px, default 18px on desktop.
- Boldonse at display sizes only; never below 20px, never for small text.
- Do not use text below WCAG 2.2 AA contrast. Typography does not change the locked contrast pairings.
- Respect 200% text zoom at 320 to 767 widths without clipping or horizontal scroll.

## 8. Issues to resolve from the asset delivery

1. **Logo colours do not match the kit tokens.** Supplied logos sample `#411F5B` purple and `#FF9900` orange. Brand Kit v2.0 tokens are Royal Purple `#3D1A54` and Saffron Yellow `#F5B82E`. Owner must decide which is source of truth. Until then, code uses the kit tokens.
2. **Logos are raster only and have solid backgrounds.** Five square files (two JPG 1000×1000, three PNG 2000×2000 with opaque backgrounds, no transparency). No SVG. `[NEED: vector logo artwork]` stays open.
3. **Logo backgrounds do not match tokens exactly.** The primary JPG background and secondary ground sample off-token (`#F7F7F7` etc.) and JPEG compression softens edges. Do not use them as a source for colour sampling or as production UI assets until vector files arrive.

## 9. Body font decision (closed, 15 December 2026)

Owner decision: **Plus Jakarta Sans is the final body, UI and label face.** Boldonse and Plus Jakarta Sans are finalised.

The earlier review proposed Geist, with Inter and Instrument Sans as alternatives. None were adopted. Do not swap in another body family, and do not mix two body families. Any future change is a new owner decision, not a build preference.
