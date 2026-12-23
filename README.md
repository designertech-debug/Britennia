# Britannia — Quality & Manufacturing (About Us)

Coded build of the **Quality & Manufacturing** About Us page for the Britannia corporate website, built from the Final Designs Figma file (desktop + mobile), the Britannia style guide, and the latest nav and footer.

Live preview: https://britquality.vercel.app

## Stack

Plain HTML, CSS and JavaScript, bundled with [Vite](https://vitejs.dev/). No framework.

```
quality-and-manufacturing.html   Quality & Manufacturing page  → /quality-and-manufacturing
index.html                       placeholder homepage, redirects to Quality & Manufacturing for now
src/style.css                    design tokens + all styles (desktop, tablet, mobile)
src/main.js                      interactions: dropdowns, mobile menu, journey cards,
                                 footprint accordion, marquees, counters, scroll animations
public/assets/                   images, icons and logos (served as /assets/...)
vite.config.js                   list of pages to build
vercel.json                      clean URLs (no .html) + temporary / redirect
```

## Adding a page

Pages are flat files at the repo root (no folder per page).

1. Copy an existing page, e.g. `quality-and-manufacturing.html` → `leadership.html`, and replace the sections between the header and footer.
2. Add it to `build.rollupOptions.input` in `vite.config.js`.
3. It's served at `/leadership` (Vercel `cleanUrls`). Update nav links that should point to it.

The header and footer are copied into each page, so nav/footer changes need to be made in every page file.

## Run locally

Requires Node 18+.

```bash
npm install
npm run dev
```

Open http://localhost:5173/quality-and-manufacturing.

## Build

```bash
npm run build
```

Static output goes to `dist/`. Preview it with `npm run preview`.

## Deploy

Any static host works. On Vercel, import the repo; it detects Vite automatically (build `npm run build`, output `dist`).

## Breakpoints

| Width | Layout |
|---|---|
| > 1240px | Desktop (1320px container, 60px margins) |
| ≤ 1240px | Tablet tweaks |
| ≤ 1100px | Mobile navigation (hamburger menu) |
| ≤ 767px | Mobile layout (16px margins) |

## Notes

- Animations respect the system "reduce motion" setting.
- Images on the page are AI-generated (a notice bar says so).
