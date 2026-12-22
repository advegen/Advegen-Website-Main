# Advegen Tech Stack & Future Roadmap (`TECH_ROADMAP.md`)

Grounded in the live repository scan on `2026-12-23`.

---

## 1. Current Minimal Vercel Stack (Keep as Baseline)

Fast, static-first, zero client framework overhead, **~9s Vercel builds**:

| Layer | Current Choice | Why It Stays |
| --- | --- | --- |
| **Framework** | Astro 5 (`output: 'static'` + per-route SSR) | Near-zero JS shipped, fast prerendering, built-in view transitions |
| **Language** | TypeScript 5.7 (strict) + vanilla TS | No React/Vue runtime overhead |
| **Styling** | Tailwind CSS v4 (`@tailwindcss/vite`) + `design.json` | Modern CSS engine, 3-theme token architecture |
| **Motion** | Astro `<ClientRouter />` + `src/scripts/motion.ts` | Lightweight `IntersectionObserver` reveals, `prefers-reduced-motion` safe |
| **Fonts** | Self-hosted WOFF2 (`Boldonse` 400 + `Plus Jakarta Sans` 200–800) | Zero third-party font requests, `font-display: swap` |
| **Validation & API** | Zod 3 + `src/pages/api/*` + honeypots + rate limiting | Serverless-ready on Vercel Node `>=22` |
| **Security & Caching** | `vercel.json` (CSP, HSTS preload, X-Frame-Options, COOP/CORP, immutable `/assets/` & `/_astro/`) | Already configured; `youtube-nocookie.com` pre-allowed in `frame-src` |
| **Static Audit** | `npm run audit:repo` (`scripts/audit/repo.mjs`) | Zero-dependency guard (`29 -> 2` honeypot-only matches) |

---

## 2. Recommended Upgrades & Alternatives (When Ready)

Add these **only when the matching real content or design slice is ready** so the Vercel deployment stays lean.

| Capability | Primary Recommendation | Lighter / Alternative Option | Bundle / Space Impact |
| --- | --- | --- | --- |
| **Scroll & Hero Animations** | **GSAP + ScrollTrigger** | **Motion (`motion` / WAAPI)** or CSS Scroll-Driven Animations | ~30–45 KB gzipped (load only on `/` & showcase pages) |
| **Smooth Inertia Scrolling** | **Lenis** | Native CSS `scroll-behavior: smooth` *(already enabled)* | ~4–6 KB gzipped |
| **Video / Showreel** | **YouTube Privacy-Enhanced (`youtube-nocookie.com`)** *(already in CSP)* | **Mux** or **Cloudflare Stream** for custom unbranded players | Zero repo bloat (facade poster player) |
| **Image Optimization** | Astro built-in **`sharp`** (replace `noop` in `astro.config.mjs`) | **Cloudinary** / **Vercel Image Optimization** | Build-time only; ships smaller WebP/AVIF |
| **Content & Case Studies** | **Astro Content Collections** (`src/content.config.ts` + MDX) | **Keystatic** (git-based visual CMS) or **Sanity** | Zero runtime cost (Content Collections) |
| **Transactional Email / Forms** | **Resend** (contact & waitlist notifications) | **Postmark** or **Formspree** | Tiny server-side SDK only |
| **Rate Limiting (Multi-region)** | **Upstash Redis** (`@upstash/ratelimit`) | Keep existing in-memory limiter for low traffic | Serverless-only, zero client JS |
| **Analytics** | **Vercel Web Analytics** or **Plausible** | **Umami** (self-hosted) | <2 KB, cookie-less |
| **Static Search** | **Pagefind** (for `/resources/` when populated) | Keep existing `src/scripts/search.ts` | Zero server cost, lazy-loaded index |
| **Spin-Off Sites** | Extract **`/brandvegen/`** & **`/brand-analyzer/`** into separate repos/Vercel projects | Keep as routes until ready | Keeps main site focused |

---

## 3. Phased Rollout Roadmap

### Stage 1 — Zero-Bloat Wins (No Heavy Dependencies)
1. Enable Astro `sharp` image service in `astro.config.mjs` (WebP/AVIF output).
2. Break up the 8,200-line `src/styles/global.css` into modular section/component stylesheets.
3. Run `vercel git connect` so every push to `origin/main` deploys automatically.
4. Fix Windows path handling in `scripts/check-brand.mjs` and regenerate `package-lock.json` against `registry.npmjs.org`.

### Stage 2 — Designer Vision (Motion, Showreel & Case Studies)
1. Add **GSAP + ScrollTrigger** on `/` only (hero choreography, staggered reveals, process timeline scrub).
2. Add optional **Lenis** smooth scroll (disabled automatically when `prefers-reduced-motion: reduce`).
3. Wire the **showreel facade player** using `youtube-nocookie.com` (already whitelisted in `vercel.json` CSP) or Mux once the reel URL is ready.
4. Move **Selected Works** to Astro Content Collections with `permission: true` gating and real photography.

### Stage 3 — Scale & Operations
1. Connect **Resend** for reliable email delivery on `/api/contact` and `/api/waitlist`.
2. Add **Keystatic** or **Sanity** if non-developers need visual content editing.
3. Split **`/brandvegen/`** and **`/brand-analyzer/`** into dedicated Vercel projects and link cleanly.
4. Add cookie-less analytics (**Vercel Web Analytics** or **Plausible**) after legal sign-off.


### Stage 4 — Brand Analyzer Google Drive Sync (Future)
- Add a server-side upload endpoint (`/api/brand-analyzer/submit`) backed by a dedicated Advegen Google Drive folder using `GOOGLE_DRIVE_FOLDER_ID` and `GOOGLE_SERVICE_ACCOUNT_KEY` in Vercel Environment Variables.
- Update Brand Analyzer privacy copy before enabling uploads so users know submitted assets leave their device.
- Until Stage 4 is enabled, Brand Analyzer remains 100% client-side with persistent `localStorage` memory and zero network requests.


### Stage 5 — Brand Analyzer LLM Text Report (Future)
- Allow users to export a clean plain-text (`.txt`) diagnostic report from Brand Analyzer and optionally request an LLM-assisted narrative summary.
- Keep zero LLM/API calls in the current static pilot.
