# AGENTS.md — Vitren Coatworks

## 1. Source of Truth & Skill Delegation
* **Product & Scope:** Always read `PRODUCT.md` before planning or writing code. Never invent extra routes, bloat homepage copy, or drop required conversion mechanics.
* **Visual & Motion Systems:** Do not hardcode ad-hoc aesthetic overrides or conflict with installed design/motion skills. Let the project's active design and motion systems own visual tokens, typography, color, and movement.
* **Locked Design Contract:** Once `DESIGN.md` exists in the repo, treat it as law for every subsequent chat. Reuse established tokens, spacing rhythm, and component patterns—never drift between sessions.
* **Skill Routing & Token Discipline:**
  * `impeccable` owns visual direction, `DESIGN.md` creation, new UI surfaces, and end-of-build `critique` / `polish` / `audit`. Always consult `impeccable` before locking colors, typography, or tokens; once `DESIGN.md` exists, trust it directly instead of re-running visual discovery.
  * `emil-design-eng` for high-touch interactive controls (`BeforeAfterSlider`, `VehicleSizeToggle`, `FaqAccordion`, `/quote` estimator).
  * `animate` + `animation-performance` for custom motion choreography and frame-budget verification.
  * `seo` once all 4 routes are complete.

## 2. Multi-Chat & Scoping Discipline
* **Build Only What Is Requested:** Touch only the sections, routes, or refactors asked for in the current turn. Do not silently rewrite working components outside scope.
* **Inspect Before Creating:** Check the current page folder (`src/pages/<Page>/`), `src/components/`, and `src/data/` before writing new UI or mock data. Reuse shared primitives instead of duplicating markup.
* **Ask Before Guessing on Ambiguity:** If a major product or layout trade-off is genuinely ambiguous, ask one concise question rather than inventing filler.

## 3. Architecture & Data Contracts
* **Stack:** React + Vite + Tailwind CSS + React Router (`BrowserRouter`).
* **Folder Structure (Page Co-Location):**
  * `src/pages/Home/` — `HomePage.jsx` + homepage-only sections (`HeroSection.jsx`, `ServicesOverview.jsx`, `StudioProcess.jsx`, `SelectedWork.jsx`, `ReviewsAndFaq.jsx`, `FinalCtaBanner.jsx`)
  * `src/pages/Services/` — `ServicesPage.jsx` + services-only sections (ceramic comparison matrix, package breakdowns)
  * `src/pages/Work/` — `WorkPage.jsx` + gallery/filter sections
  * `src/pages/Quote/` — `QuotePage.jsx` + quote estimator form steps
  * `src/components/layout/` — Persistent chrome (`Navbar.jsx`, `Footer.jsx`, `ConceptPill.jsx`, `ScrollManager.jsx`)
  * `src/components/ui/` — Shared interactive primitives used across routes (50/50 `BeforeAfterSlider.jsx`, `VehicleSizeToggle.jsx`, `FaqAccordion.jsx`, `QuoteDemoModal.jsx`)
  * `src/data/` — Single source of truth for all domain data (`services.js`, `builds.js`, `reviews.js`, `faqs.js`)
* **Single Source of Pricing Truth:** All vehicle-size multipliers (`Coupe / Sedan`, `Mid-Size SUV / Crossover`, `Large SUV / Truck`) and base package rates must live in `src/data/services.js` and power **both** `/services` and the `/quote` live ballpark estimator. Prices must never contradict across pages.

## 4. Routing & Interaction Requirements
* **Route Map:** `/` (Hub), `/services`, `/work`, `/quote`. Add a clean fallback redirect or 404 recovery back to `/` so no URL dead-ends.
* **Scroll & Hash Handling:** Implement a `ScrollManager` utility so standard route changes reset scroll to top (`0, 0`), while hash links (`/#process`, `/#faq`) scroll accurately even when triggered from `/services`, `/work`, or `/quote`.
* **Service-to-Quote Handoff:** Clicking any package CTA on `/services` must navigate to `/quote` with that service (and selected vehicle size, if chosen) pre-selected via URL search params or router state.
* **Interactive 50/50 Slider:** Must work smoothly with mouse drag, mobile touch drag (without hijacking vertical page scroll), and keyboard arrow controls (`<input type="range">` or ARIA slider semantics).
* **Silent Mock Funnel:** Implement all three touchpoints from `PRODUCT.md` (unobtrusive corner pill, interactive `/quote` confirmation modal with Escape/backdrop close, quiet footer disclosure). Never place a top "DEMO ONLY" banner.

## 5. Content & Trust Guardrails
* **Zero Text Dumps:** Homepage text blocks must stay strictly concise (2–3 lines max on desktop). Push deeper specifications into `/services` or collapsed FAQ items.
* **Zero Placeholder Slop:** Never use "Lorem ipsum", dead `href="#"` links, generic car-wash clichés, or fake-sounding testimonials. Use authentic detailing terminology (SiO2, multi-stage correction, clear coat, iron decontamination, Carfax-reported warranty) and real vehicle models.
* **Real Imagery Slots Only:** Never substitute vector illustrations or cartoon icons where real vehicle photography belongs. Give every image container explicit aspect ratios and descriptive `alt` text ready for real assets.

## 6. Performance, Mobile & Accessibility
* **Mobile-First:** ~65% of detailing traffic is mobile. Ensure sticky navigation, pricing toggles, filter tabs, 50/50 sliders, and the `/quote` form have generous touch targets (`>= 44px`) and zero horizontal overflow at `375px` width.
* **Media Discipline:** Prevent Cumulative Layout Shift (CLS) with explicit aspect ratios/dimensions on every media element. Set `fetchpriority="high"` on the hero visual and `loading="lazy"` on below-the-fold images.
* **Compressed Media:** Serve all vehicle photography as compressed WebP/AVIF (target `< 200KB` hero, `< 100KB` gallery/cards). Place raw images in `src/assets/raw/` and run `npm run optimize:images` to generate optimized WebP outputs in `public/images/`; never commit raw multi-MB PNG/JPGs to production bundles.
* **Compositor-Only Motion:** Animate only `transform`, `opacity`, and `clip-path`. Never animate layout properties (`width`, `height`, `top`, `margin`) or stack heavy full-screen `backdrop-filter` blurs on mobile. Full motion runs intentionally without `prefers-reduced-motion` overrides (do not re-add them unless explicitly requested).
* **Lean Bundles & Fonts:** Lazy-load spoke routes (`/services`, `/work`, `/quote`) with `React.lazy` + `Suspense`, and load only required font weights with `font-display: swap`.
* **Semantic HTML & A11y:** One `<h1>` per route, proper landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`), accessible button/accordion states (`aria-expanded`), and functional `tel:` / `mailto:` links.

## 7. Definition of Done (Run Before Reporting Complete)
* Remove all Vite starter boilerplate (`App.css` defaults, unused assets, template text).
* Verify `npm run build` passes with zero errors and no broken imports or unresolved routes.
* Confirm all interactive states work end-to-end: vehicle-size toggle, `/work` filters, 50/50 slider drag, FAQ accordion, `/services` → `/quote` pre-selection, live estimate math, and the `/quote` demo modal.