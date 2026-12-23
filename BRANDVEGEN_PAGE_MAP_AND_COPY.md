# Brandvegen Page Map, Image Mapping & Content Copy

> **Route:** `/brandvegen/`
> **Source Files:** `src/content/brandvegen.ts`, `src/pages/brandvegen/index.astro`
> **Status:** `Cohort in preparation` (no enrolment dates, fees, or invented proof published)
> **Design Lock:** `v4.7.1` (`Boldonse` 400 display + `Plus Jakarta Sans` body/UI, `#240E33`, `#3D1A54`, `#F5B82E`, `#FAF8FC`, zero em dashes, zero exclamation marks, `en-GB` spelling)

---

## 1. Hard Media Integrity Rules

These rules apply to all 11 uploaded images without exception:

1. **Zero pixel editing:** Never edit, morph, retouch, upscale with AI, expand, outpaint, or alter any subject, jersey, logo, bat, ball, or background.
2. **Zero colour grading:** Never apply filters, purple scrims, duotone washes, LUTs, brightness/contrast shifts, or saturation edits.
3. **Code-only presentation:** All framing, cropping, aspect-ratio locking, and orientation fixes happen purely in HTML/CSS (`object-fit`, `object-position`, `transform: rotate(...)` where noted).
4. **Billboard legibility without tinting:** When text is embedded over a billboard image, position text over natural negative space or use crisp solid/outline contrast rather than washing the photograph in a colour overlay.
5. **Exact subject honesty:** Flag non-MS Dhoni or duplicate assets explicitly so they are never mislabelled in `alt` text or captions.

---

## 2. Brandvegen Site Map

```text
/brandvegen/                          (Primary Education Programme Landing Page)
├── 01 · Hero Billboard               "Master stroke of branding." (MS Dhoni hook + status pill + CTAs)
├── 02 · Philosophy Split             "Why only set the shot?" (Programme intro + facts card)
├── 03 · Scale, Impact & Pop Band     Framed visual trio explaining the Brandvegen difference
├── 04 · Three-Stage Pathway (#stages)
│   ├── Stage 01 · Study and apply
│   ├── Stage 02 · Launch a studio or brand
│   └── Stage 03 · Become a brand marketer and rebrand digital marketing
├── 05 · Programme FAQ (#brandvegen-faq)
└── 06 · Closing CTA Billboard        "Talk to us about Brandvegen." (/contact/)

Related Routes:
├── /contact/                         Enquiry form (linked from Hero CTA & Closing CTA)
├── /team/abdul-hadi/                 Programme creator profile (Abdul Hadi, Content Strategist)
└── /brand-analyzer/                  Companion self-serve diagnostic tool (Footer link)
```

---

## 3. Complete 11-Image Mapping Table

| # | File | Subject & Notes | Role on `/brandvegen/` | Section | CSS Presentation Rule (No Pixel Edits) |
| :---: | :--- | :--- | :--- | :--- | :--- |
| **01** | `media_1798008573860_5a60a6d7.jpg` | MS Dhoni in Test whites reaching high behind the stumps, red ball visible | **Alternate** | Hero / Stage 01 fallback | `object-fit: cover; object-position: center 20%;` — keep ball & bat tip in frame |
| **02** | `media_1798008574213_b39f3219.jpg` | MS Dhoni in India T20 blue kneeling by stumps, gloved hands on bat | **Framed Element + Companion Visuals** | 02 · Philosophy Split (right frame beside Programme Facts) | `aspect-[3/4]; object-fit: cover; object-position: center top;` — solid hairline border, zero overlay |
| **03** | `media_1798008574347_ed7de0fa.jpg` | MS Dhoni in CSK yellow `#7` against glowing bokeh crowd **(rotated 90° in raw file)** | **Billboard (Text Embedded)** | 01 · Hero Billboard (primary wide banner option once rotated in CSS) | `transform: rotate(-90deg)` or landscape wrapper via CSS only; embed hook in dark bokeh negative space |
| **04** | `media_1798008574422_a99ddf17.jpg` | MS Dhoni in CSK yellow raising bat high to the crowd | **Billboard (Text Embedded)** | 06 · Closing CTA Billboard | `aspect-[16/9]` / `min-h-[460px]; object-fit: cover; object-position: center 15%;` |
| **05** | `media_1798008574473_266af31d.jpg` | MS Dhoni in India blue lofted drive / follow-through beside stumps | **Framed Element + Companion Visuals** | 03 · Scale, Impact & Pop — Card 02 (`Impact`) | `aspect-[3/4]; object-fit: cover; object-position: center 18%;` |
| **06** | `media_1798008574496_481bc71d.jpg` | MS Dhoni in CSK yellow & keeping pads pointing index finger up | **Framed Element + Companion Visuals** | 04 · Three-Stage Pathway — Stage 01 (`Study and apply`) | `aspect-[4/5]; object-fit: cover; object-position: center top;` |
| **07** | `media_1798008574687_113076e6.jpg` | Young long-haired MS Dhoni in Sahara India kit, bat on shoulder | **Framed Element + Companion Visuals** | 04 · Three-Stage Pathway — Stage 02 (`Launch a studio or brand`) | `aspect-[4/5]; object-fit: cover; object-position: center top;` |
| **08** | `media_1798008574725_0ea559c5.jpg` | Young MS Dhoni in 2007 T20 WC kit celebrating with fist raised | **Framed Element + Companion Visuals** | 03 · Scale, Impact & Pop — Card 03 (`Pop`) | `aspect-[3/4]; object-fit: cover; object-position: center 15%;` |
| **09** | `media_1798008574858_15acac3d.webp` | **Exact duplicate** of Image #05 (WebP format) | **Alternate (Performance Swap)** | 03 · Scale, Impact & Pop — Card 02 (`Impact`) WebP source | Use inside `<picture>` as the preferred WebP `<source>` for #05 without re-encoding |
| **10** | `media_1798008574746_4c6052b2.jpg` | **Note:** Jersey reads `RIZVI` (`#1`), not MS Dhoni | **Alternate / Reserve (Do Not Label as MS Dhoni)** | Hold in reserve for future cohort/community visuals | Never pair with an "MS Dhoni" caption; keep unedited in reserve |
| **11** | `media_1798008574840_a6109980.jpg` | MS Dhoni in CSK yellow `#7` walking out at Chepauk under floodlights **(rotated 90° in raw file)** | **Billboard (Text Embedded)** | 03 · Scale, Impact & Pop — Wide Break / Stage 03 Header | `transform: rotate(-90deg)` via CSS only; embed Stage 03 tagline in dark sky space |

---

## 4. Complete Content Copy (Ready for `src/content/brandvegen.ts`)

### Meta
- **Title:** `Brandvegen | Branding education programme in Pakistan`
- **Description:** `Brandvegen is an education programme by Abdul Hadi and the Advegen team. Teaching you branding one brand at a time, across three stages from study to launch. Cohort in preparation.`
- **Canonical:** `/brandvegen/`

### 01 · Hero Billboard
*(Paired with Image #03 — rotated via CSS, zero tint, text embedded in dark bokeh space)*
- **Eyebrow Label:** `Education programme`
- **Status Pill:** `Cohort in preparation`
- **Hook Headline (Background `Boldonse`):** `Master stroke of branding.`
- **Subline (Foreground):** `Why only set the shot. Set the scale, impact and pop.`
- **Lede:** `Teaching you branding one brand at a time. Built by Abdul Hadi with the Advegen team, moving across three stages from study to launch.`
- **Primary CTA:** `Start a conversation` → `/contact/`
- **Secondary CTA:** `Read the stages` → `#stages`

### 02 · Philosophy Split
*(Paired with Image #02 — framed element beside the Programme Facts card)*
- **Eyebrow Label:** `Programme`
- **Heading:** `Why only set the shot.`
- **Paragraph 1:** `Most people learn digital marketing as a list of buttons, posts and short-term tactics. Brandvegen takes the slower, sharper route. We teach you how to think like MS Dhoni at the crease: read the field, hold your nerve, and play the master stroke of branding when it counts.`
- **Paragraph 2:** `Teaching you branding one brand at a time, this education programme built by Abdul Hadi with the Advegen team sits alongside our core services of Branding, SEO and Content. Enrolment status, dates and price are not published on the site.`
- **Programme Facts Card:**
  - `Status`: `Cohort in preparation`
  - `Built by`: `Abdul Hadi with the Advegen team`
  - `Stages`: `Three stages, from study to launch`

### 03 · Scale, Impact & Pop Band
*(Framed visual trio — Image #11 wide banner option + Image #05/#09 WebP + Image #08)*
- **Eyebrow Label:** `The standard`
- **Heading:** `Set the scale, impact and pop.`
- **Subline:** `Three measures that separate a brand marketer from someone just running ads.`
- **Card 01 · Scale:** `Build systems that hold weight beyond a single post, campaign or trend cycle.`
- **Card 02 · Impact:** `Shape positioning people remember long after they leave the screen.` *(Image #05 / WebP #09)*
- **Card 03 · Pop:** `Bring clarity, courage and craft so the brand stands out without shouting.` *(Image #08)*

### 04 · Three-Stage Pathway (`#stages`)
*(Paired with Image #06, Image #07, and Image #11)*
- **Eyebrow Label:** `Three stages`
- **Heading:** `Teaching you branding one brand at a time.`
- **Subline:** `From mentor-led study to launch and brand marketing. Each stage builds on the one before it.`
- **Stage 01 · Study and apply.** *(Image #06)*
  `Study branding and apply it hands-on, with mentor-led guidance. Learn to read the field before playing the shot.`
- **Stage 02 · Launch a studio or brand.** *(Image #07)*
  `Turn theory into work you can stand behind. Launch your own studio or build a personal brand with real structure.`
- **Stage 03 · Become a brand marketer.** *(Image #11)*
  `Become a brand marketer and rebrand digital marketing. Step into the final stage and join the Advegen team.`

### 05 · Programme FAQ (`#brandvegen-faq`)
- **Q1: What is Brandvegen?**
  `Brandvegen is an education programme built by Abdul Hadi with the Advegen team. Teaching you branding one brand at a time, it runs through three stages covering study, launch and brand marketing.`
- **Q2: Who built Brandvegen?**
  `Abdul Hadi built the programme with the Advegen team. Abdul Hadi is Content Strategist at Advegen on contract.`
- **Q3: Is enrolment open?**
  `The status is Cohort in preparation. Enrolment, dates and price are not published on the site.`

### 06 · Closing CTA Billboard
*(Paired with Image #04 — zero tint, crisp text in upper space)*
- **Eyebrow Label:** `Brandvegen`
- **Heading:** `Rebrand digital marketing.`
- **Body:** `Cohort in preparation. Send a message through the contact page to ask about the programme.`
- **Action:** `Start a conversation` → `/contact/`
