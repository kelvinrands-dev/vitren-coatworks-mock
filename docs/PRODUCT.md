# VITREN COATWORKS — Product Specification (`PRODUCT.md`)

## 1. Brand Identity & Product Goal
* **Brand Name:** Vitren Coatworks
* **Location:** Scottsdale, Arizona (High-UV luxury automotive market)
* **Positioning:** Boutique Paint Correction, Ceramic Coating & Studio Detailing Specialist
* **Primary Business Objective:** Establish immediate **TRUST** within 3 seconds so owners of $50k–$250k+ vehicles feel confident inquiring about $900–$2,500+ protection packages.
* **Dual Purpose:** Flagship portfolio showcase built to make real US/UK auto detailing shop owners see this site and want the same conversion-focused upgrade for their own business.

---

## 2. Core Product & UX Principles
* **Hub-and-Spoke Flow:** The Homepage (`/`) acts as a scannable executive summary. Each major section communicates one clear idea and links to a dedicated route for buyers who want deeper pricing, specs, or proof.
* **Proof Over Fluff:** Replace generic marketing paragraphs with specific credentials, vehicle models, measurable outcomes, and interactive proof.
* **Zero Text Dumps:** Keep homepage copy concise (2–3 lines max per text block). Move technical details and long explanations into `/services` or collapsible FAQ items.
* **Mobile-First Usability:** Roughly 65% of local detailing searches happen on mobile devices. Pricing toggles, comparison sliders, navigation, and the quote estimator must work effortlessly on touchscreens.
* **Authentic Visual Subject Matter:** Ground all showcase slots in real automotive detailing and ceramic coating scenarios (mirror-gloss finishes, water beading, paint correction splits, interior restoration).

---

## 3. Technical Stack & Routing
* **Stack:** React + Vite + Tailwind CSS + React Router (SPA navigation speed with clean multi-route URLs).
* **Routes:**
  * `/` — Homepage (Hub)
  * `/services` — Packages, Pricing & Ceramic Proof
  * `/work` — Vehicle Builds & Before/After Gallery
  * `/quote` — 30-Second Interactive Quote Estimator

### Persistent Navigation & Footer
* **Navbar:** Compact sticky header that never crowds the viewport.
  * Brand link (`VITREN` → `/`)
  * 4 primary links: `Services` (`/services`), `Our Work` (`/work`), `Process` (`/#process`), `FAQ` (`/#faq`)
  * Clickable studio phone number + Primary CTA (`Get a Free Quote` → `/quote`)
* **Footer:** Scottsdale, AZ studio address, operating hours, route links, clickable phone/email, and the concept disclosure line.

---

## 4. Homepage (`/`) — 7-Section Structure

### 1. Hero (`HeroSection`) — The 3-Second Stay-or-Bounce Test
* **Goal:** Immediately answer *what* the business does, *where* it operates, and *why* the owner can be trusted.
* **Content:**
  * **Headline (H1):** *"Ceramic Coating & Paint Correction in Scottsdale."*
  * **Subhead (1 line):** Restoring factory-beating gloss and locking it in for years under Arizona sun.
  * **Primary CTA:** `Get a Free Quote` → `/quote`
  * **Secondary CTA:** `See Real Results` → scrolls to Section 2
  * **Trust Bar:** `4.9★ (240+ Google Reviews)` • `Certified SiO2 Installer` • `Carfax-Reported Warranty` • `Climate-Controlled Studio`

### 2. Paint Correction Proof (`BeforeAfterProof`)
* **Goal:** Visually prove why machine paint correction justifies high-ticket pricing within seconds.
* **Content:**
  * Interactive 50/50 before-and-after comparison (swirl-marked clear coat vs. corrected mirror finish).
  * 3 supporting stat callouts: `Up to 95% Swirl Removal` • `9H SiO2 Glass Shield` • `48-Hr Controlled Cure`.
  * Route CTA: `Explore Full Gallery` → `/work`.

### 3. Core Services Overview (`ServicesOverview`)
* **Goal:** Give buyers instant clarity on the studio's three core revenue pillars and starting prices.
* **Content:** 3 service summaries:
  1. **Ceramic Coating** — `From $899` — Multi-year UV & chemical protection, extreme hydrophobicity, deep gloss.
  2. **Paint Correction** — `From $549` — Single & two-stage machine polishing, swirl & oxidation removal, depth restoration.
  3. **Full Studio Detail** — `From $279` — Deep steam & leather care, hand wash & iron decontamination, engine bay & trim dressing.
* **Route CTA:** `Compare Packages & Pricing` → `/services`.

### 4. The Precision Process (`StudioProcess` — `#process`)
* **Goal:** Demystify why studio-grade protection costs $1,500+ instead of a $25 drive-thru wash.
* **Content:** 4-step numbered workflow (1 crisp sentence per step):
  1. `01 / Decontamination` — Foam bath, pH-neutral hand wash, and chemical iron fallout removal.
  2. `02 / Clay & Inspection` — Mechanical clay bar treatment and paint-depth gauge readings under inspection lighting.
  3. `03 / Machine Correction` — Multi-stage machine polishing to level swirls, haze, and micro-scratches.
  4. `04 / Ceramic Lock` — Panel wipe and hand-applied SiO2 glass coating cured inside a climate-controlled bay.

### 5. Selected Studio Builds (`SelectedWork`)
* **Goal:** Prove owners of expensive vehicles trust Vitren with their keys.
* **Content:** 3–4 showcase vehicles featuring recognizable models (e.g., *2024 Porsche 911 Carrera*, *BMW M3 Competition*, *Tesla Model Y Performance*, *Ford F-150 Raptor*), each tagged with the exact service package performed (e.g., `2-Stage Correction + 5-Yr Ceramic`).
* **Route CTA:** `View All Studio Builds` → `/work`.

### 6. Social Proof & FAQ (`ReviewsAndFaq` — `#faq`)
* **Goal:** Reinforce credibility with specific buyer feedback and handle technical objections without bloating the page.
* **Reviews:** 3 concise Google review entries naming specific vehicles and real outcomes (no vague filler).
* **FAQ Accordion (all items collapsed by default):**
  1. *Does ceramic coating stop rock chips or deep scratches?* (Honest answer: No—it defends against UV, chemicals, and light wash marring; PPF stops rock chips.)
  2. *Do I need paint correction before ceramic coating?* (Yes, if swirls or haze exist—coating locks in whatever paint condition sits underneath.)
  3. *How long does the studio keep my vehicle?* (Typically 1–3 days depending on correction stages and controlled curing.)
  4. *How do I wash my car after it's coated?* (Simple pH-neutral hand washes; avoid automated brush car washes.)
  5. *Does the coating include a warranty or Carfax entry?* (Yes, multi-year packages include registered warranty coverage and Carfax reporting.)

### 7. Closing CTA (`FinalCtaBanner`)
* **Goal:** Capture visitors who scrolled the entire homepage without clicking earlier.
* **Content:**
  * **Headline:** *"Protect your finish before the next wash swirls it."*
  * **Subhead:** *"Get an exact quote for your vehicle in under 30 seconds."*
  * **Actions:** `Get Your Free Quote` (→ `/quote`) + clickable studio phone link.

---

## 5. Spoke Pages — Deep Conversion Mechanics

### `/services` — Packages, Pricing & Proof Matrix
Match the proof mechanic to what the buyer actually doubts:
1. **Interactive Vehicle-Size Pricing Toggle:** Selector for `Coupe / Sedan`, `Mid-Size SUV / Crossover`, and `Large SUV / Truck` that dynamically updates all displayed package prices across the page.
2. **Ceramic Coating Tiers:** 3 clear options detailing coverage areas (paint, glass, wheel faces, trim) and warranty length:
   * *2-Year Entry Shield*
   * *5-Year Flagship Armor* (Highlighted Recommended)
   * *7-Year Concierge Package*
3. **Why Ceramic? Comparison Matrix:** Structured comparison of **Unprotected Clear Coat** vs. **Traditional Carnauba Wax** vs. **Vitren 9H Ceramic** across Lifespan, UV/Sun Protection, Water Beading / Hydrophobicity, and Maintenance Wash Time.
4. **Paint Correction & Full Studio Detail Breakdowns:** Clear single-stage vs. two-stage correction explanations and interior/exterior detail checklists. Every package CTA routes to `/quote` with that service pre-selected.

### `/work` — Proof of Craft Gallery
1. **Category Filter:** `All` • `Ceramic Coating` • `Paint Correction` • `Interior Restoration`.
2. **Interactive Before/After Comparisons:** 2–3 dedicated 50/50 sliders strictly for dramatic visual transformations (swirled paint vs. mirror finish; soiled leather/carpet vs. matte factory interior).
3. **Vehicle Build Grid:** Finished builds showing vehicle model, package applied, and an expandable detail view on click.

### `/quote` — 30-Second Interactive Quote Estimator
Distraction-free lead capture engineered for speed:
1. **Vehicle Size & Model:** Selectable size options (`Coupe / Sedan`, `Mid-Size SUV`, `Large SUV / Truck`) + text input for `Year / Make / Model`.
2. **Service Interest:** Multi-select options (`Ceramic Coating`, `Paint Correction`, `Full Interior & Exterior Detail`, `Not Sure — Recommend for Me`), pre-populated if navigated from `/services`.
3. **Live Ballpark Estimate:** Dynamically calculates and updates an estimated price range as the user selects vehicle size and services.
4. **Timing & Contact:** Preferred drop-off timeframe + Name, Email, and Phone fields.

---

## 6. Mock Concept Disclaimer & Silent Sales Funnel
Keep full immersion intact—**do not place a disruptive "DEMO ONLY" banner at the top of the page.** Implement three quiet, conversion-oriented touchpoints instead:

1. **Unobtrusive Floating Corner Pill:** Persistent small badge linking to the builder's site:
   `Concept Showcase · Want this for your studio? →` (links to `https://kelvinweb.dev` or `mailto:kelvin@kelvinweb.dev`).
2. **Interactive Quote Submission Modal:** Submitting `/quote` displays a clean confirmation dialog instead of a dead button:
   * **Headline:** *"Demo Lead Captured."*
   * **Body:** *"Imagine qualified $1,500+ ceramic coating and paint correction inquiries like this landing directly in your inbox—pre-filtered by vehicle size and service. Built by Kelvin for high-ticket detailing studios."*
   * **Actions:** Primary CTA (`Book a Build for Your Shop` → `https://kelvinweb.dev`) + secondary dismiss action to keep exploring.
3. **Footer Disclosure Line:** Quiet note at the bottom of the footer:
   *"Vitren Coatworks is an illustrative flagship concept designed and engineered by Kelvin Ojeamiren (kelvinweb.dev). Pricing, reviews, and studio details are for demonstration purposes."*