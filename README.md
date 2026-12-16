# Vitren Coatworks

Flagship concept website for **Vitren Coatworks** — a boutique paint correction, 9H ceramic coating, and studio detailing specialist in Scottsdale, Arizona.

## Route Map

- `/` — Executive homepage hub (Hero, 50/50 Paint Correction Proof, Core Services, Precision Process, Selected Studio Builds, Google Reviews & FAQ, Final CTA)
- `/services` — Packages, interactive vehicle-size pricing toggle (`Coupe / Sedan`, `Mid-Size SUV / Crossover`, `Large SUV / Truck`), and Ceramic Comparison Matrix
- `/work` — Proof of Craft gallery with category filters, 50/50 sliders, and expandable build dossiers
- `/quote` — 30-second interactive quote estimator with live ballpark pricing and pre-selected service handoff

## Tech Stack

- **Framework:** React 19 + Vite
- **Routing:** React Router v7 (lazy-loaded spoke routes)
- **Styling:** Tailwind CSS v4 + custom Matte Graphite (`#27282C`) & Studio Gallery (`#F3F4F6`) design system (`DESIGN.md`)
- **Typography:** Archivo, Manrope, and JetBrains Mono

## Scripts

```bash
npm run dev              # Start local Vite dev server
npm run build            # Build production bundle into dist/
npm run preview          # Preview production build locally
npm run lint             # Run ESLint across the project
npm run optimize:images  # Compress raw assets in src/assets/raw/ to WebP in public/images/
```

## Concept Attribution

Designed and engineered by **Kelvin Ojeamiren** ([kelvinweb.dev](https://kelvinweb.dev)). Pricing, reviews, and studio details are illustrative for portfolio demonstration purposes.
