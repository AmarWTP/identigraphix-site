# Identigraphix — Website

A modern, static marketing site for **Identigraphix** (a World Trade Printing Center company):
industrial labels, nameplates, decals, and OEM overlays & control panels.

Built with **Next.js 16 (App Router) + React 19 + Tailwind 4**, exported as a **fully static site**
(`output: "export"`) — no server required, deployable to any host or CDN.

Design language: a dark **"blueprint / precision"** system built around the brand's
registration-target motif, with a cursor-reactive backdrop, custom crosshair cursor, scroll-reveal
animations, and custom SVG showpiece visuals (no stock-photo dependency).

---

## Run it

```bash
cd identigraphix
npm install        # first time only
npm run dev        # dev server → http://localhost:3001 (see .claude/launch.json / package.json)
npm run build      # static export → ./out
```

`npm run build` writes a complete static site to **`out/`**. Upload that folder to any static host.

## Deploy

The `out/` folder is plain HTML/CSS/JS. Any of these work:

- **Vercel / Netlify / Cloudflare Pages** — point at the repo, framework preset "Next.js" (they run
  `next build` and serve `out/`). Cloudflare/Netlify give you California/global edge caching for free.
- **Any web server / S3 / existing host** — copy `out/` to the web root. `trailingSlash` is on, so each
  page is a folder with `index.html` and needs no rewrite rules.

## The quote form (important)

The site is static, so the form can't email you by itself. It's wired for a **no-backend form service**
with a **guaranteed fallback**:

- **Out of the box:** submitting opens the visitor's email client with a fully pre-filled message to
  `amar@wtpcenter.com`. Works immediately, zero setup.
- **Recommended upgrade (silent send):** create a free key at **web3forms.com** (or a **Formspree**
  form) and set two constants at the top of `src/components/quote-form.tsx`:
  ```ts
  const FORM_ENDPOINT = "https://api.web3forms.com/submit";
  const WEB3FORMS_ACCESS_KEY = "your-access-key";
  ```
  Submissions then POST straight to your inbox with no mail-client hop. Rebuild and redeploy.

## Editing content

Almost all copy and facts live in two files — change them once, they flow everywhere:

- `src/lib/site.ts` — name, **NAP** (address / phone / email), company facts, navigation, headline stats.
- `src/lib/content.ts` — capabilities, products, quality pillars, values, industries, FAQ.

SEO metadata is per-page (`export const metadata`) plus site-wide JSON-LD in `src/lib/seo.ts`.

## Logo & imagery

- **Logo:** rebuilt as crisp SVG in `src/components/logo.tsx` (registration mark + wordmark). The
  original raster is kept at `public/identigraphix-logo-original.png` for reference.
- **Photography (placeholders):** the site uses stock photos from Unsplash (free license) as
  placeholders — **swap the files, keep the names**, and they flow through everywhere. They live in
  `public/media/`:
  | File | Used on | Shows |
  |---|---|---|
  | `hero-press.jpg` | Home hero (full-bleed) | printing press mid-run |
  | `capability-press.jpg` | Home · Capabilities | press detail |
  | `specialty-panel.jpg` | Home · Specialty page header | control panel / buttons |
  | `quality-color.jpg` | Home · Quality page header | color swatches |
  | `labels.jpg` | Home · Products | labels on a line |
  | `facility.jpg` | Home · closing CTA band | production floor |
  | `facility-floor.jpg` | About page header | facility interior |

  Drop in real Identigraphix photos with the same filenames (roughly the same aspect ratios) and no code
  changes are needed. Ideal swaps: your La Mirada floor, an HP Indigo press, an actual OEM overlay you've
  produced, and a real color-matching / inspection station.
- **OG share image:** `public/og/default.svg`. Favicon: `src/app/icon.svg`.

## Two facts to confirm

These were reasonable assumptions for the build — correct in `src/lib/site.ts` if needed:

1. **Founded ~1981** (to support "45 years"). Set `SITE.facts.foundedYear` to the real year.
2. **Client names:** the site says *"trusted by leading U.S. manufacturers"* rather than naming brands.
   Provide a list + permission if you'd like a logo wall.

Also confirm the public **NAP**: currently `14821 Artesia Blvd, La Mirada, CA 90638` · `909-468-4741` ·
`amar@wtpcenter.com`. Keep this identical to your Google Business Profile for local SEO.

## Page map

`/` · `/capabilities` · `/specialty-printing` · `/quality` · `/products` · `/prototyping` · `/about` ·
`/people` (equal-opportunity) · `/contact` (quote form) · `/accessibility` · `/privacy`
