# Asset Manifest

**Source:** Owner's Google Drive, "Advegen's Assets" folder, ingested 15 December 2026.
**Folders:** Fonts, Logos/Main Logos, Logos/Supporting Logos.

## Fonts

| File | Family | Licence | Notes |
|---|---|---|---|
| `fonts/source/Boldonse-Regular.ttf` | Boldonse | SIL OFL 1.1 (`fonts/source/OFL-Boldonse.txt`) | Single weight 400, display only |
| `fonts/source/PlusJakartaSans-VariableFont_wght.ttf` | Plus Jakarta Sans | SIL OFL 1.1 (`fonts/source/OFL-PlusJakartaSans.txt`) | Variable wght 200-800 |
| `fonts/boldonse-latin.woff2` | Boldonse | SIL OFL 1.1 | Subset, 22.8 KB |
| `fonts/boldonse-latin-ext.woff2` | Boldonse | SIL OFL 1.1 | Subset, 13.3 KB |
| `fonts/plus-jakarta-sans-latin.woff2` | Plus Jakarta Sans | SIL OFL 1.1 | Subset, 34.0 KB, includes arrows |
| `fonts/plus-jakarta-sans-latin-ext.woff2` | Plus Jakarta Sans | SIL OFL 1.1 | Subset, 26.2 KB |

No Arabic or Urdu glyph coverage. Script decision open.

## Logos

| File | Format | Size | Notes |
|---|---|---|---|
| `logos/advegen-primary.jpg` | JPEG | 1000×1000 | Solid purple ground, white mark. Sample colours include #331748 / #411F5B |
| `logos/advegen-secondary.jpg` | JPEG | 1000×1000 | Off-white ground #F7F7F7, purple mark, no transparency |
| `logos/advegen-supporting-1.png` | PNG RGBA, opaque | 2000×2000 | Purple #411F5B ground, orange #FF9900 and white mark |
| `logos/advegen-supporting-2.png` | PNG RGBA, opaque | 2000×2000 | Orange #FF9900 ground, white and purple mark |
| `logos/advegen-supporting-3.png` | PNG RGBA, opaque | 2000×2000 | White ground, purple and orange mark |

Findings:
- No SVG or vector source supplied. `[NEED: vector logo artwork]` open.
- No transparency; all files carry a solid background.
- Sampled logo colours #411F5B and #FF9900 do not match kit tokens Royal Purple #3D1A54 and Saffron Yellow #F5B82E. Owner decision needed on source of truth. Kit tokens remain canonical in code.
- JPEG compression softens logo edges; do not use as production UI assets until vector files arrive.

## 15 December 2026 addition: Playwrite US Trad (retired from site 16 December 2026)

Retired from the site on 16 December 2026. Archive files remain in `assets/fonts/` for the record and are not shipped in `public/assets/fonts/`.

| File | Notes |
|---|---|
| `fonts/playwrite-us-trad-latin.woff2` | Subset, 55.5 KB, variable 100-400 |
| `fonts/playwrite-us-trad-latin-ext.woff2` | Subset, 43.2 KB, variable 100-400 |
| `fonts/source/OFL-PlaywriteUSTrad.txt` | SIL OFL 1.1 licence, Copyright 2023 The Playwrite Project Authors |

Source: Google Fonts (Playwrite US Trad v11), weight axis 100 to 400.
Body font: Plus Jakarta Sans is final (owner decision 15 Dec 2026). Geist, Inter and Instrument Sans were considered and not adopted.
