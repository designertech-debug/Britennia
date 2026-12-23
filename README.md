# Britannia — Quality & Manufacturing (About Us)

Coded build of the **Quality & Manufacturing** About Us page for the Britannia corporate website, built from the Final Designs Figma file (desktop + mobile), the Britannia style guide, and the latest nav and footer.

Live preview: https://britquality.vercel.app

## Stack

Plain HTML, CSS and JavaScript, bundled with [Vite](https://vitejs.dev/). No framework.

```
index.html        page markup (header, nav + dropdowns, all sections, footer)
src/style.css     design tokens + all styles (desktop, tablet, mobile)
src/main.js       interactions: dropdowns, mobile menu, journey cards,
                  footprint accordion, marquees, counters, scroll animations
public/assets/    images, icons and logos (served as /assets/...)
```

## Run locally

Requires Node 18+.

```bash
npm install
npm run dev
```

Open the URL Vite prints (default http://localhost:5173).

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
