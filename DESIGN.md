<!-- SEED: established with the user before implementation; re-run /impeccable document once there's code to capture the actual tokens and components. -->
---
name: Vitren Coatworks
description: High-contrast alternating Warm Carbon & Chalk Off-White design system with pure Signal Crimson accents for Scottsdale ceramic coating and paint correction.
---

## Overview
**Creative North Star: "The Inspection Bay"**

Vitren Coatworks pairs the high-drama poise of a dark ceramic curing bay with the unforgiving clarity of a high-CRI paint-inspection bay. Rather than blending pages into one uniform dark or light template, sections alternate decisively between Warm Carbon Dark and Studio Off-White Light with hard architectural cuts, signaling each stage of the buyer's journey—from 3-second trust in the hero to measurable 50/50 swirl removal proof.

**Key Characteristics:**
- **Alternating Bay Polarity:** Hard, intentional transitions between Warm Carbon Dark (`#09090A`) and Studio Chalk Off-White (`#EFEEE8`) sections.
- **Calibrated Precision:** Specs, pricing, warranty durations, and process indices read like studio instruments rather than marketing fluff.
- **Imagery Stance:** Real automotive studio photography only—generated/sourced and compressed to WebP/transparent PNG via `npm run optimize:images`. Never substitute cartoon characters or vector car illustrations.
- **Motion Grammar:** Strictly GPU-composited (`transform`, `opacity`, `clip-path`) with damped physical deceleration and full `prefers-reduced-motion` support.

## Colors

Restrained alternating polarity strategy: neutral warm carbon and chalk off-white define each bay's atmosphere, while pure zero-orange motorsport crimson occupies strictly `< 5%` of the viewport.

- **Primary Accent:** Signal Crimson (`#EF0606`) for gauge calibration arcs, live markers, rear LED accents, and focus rings; Action Crimson (`#CC0606`, hover `#E80808`) for primary Hero CTA fills (`#FFFFFF` text, `5.56:1` WCAG AA).
- **Secondary Architectural Neutral:** Swirl Stone (`#D3CCC7`) — monumental outlined hero wordmark, hairline structural rules, and secondary spec labels.
- **Dark Bay Neutrals (Warm Carbon — zero blue-slate tint):**
  - Carbon Ground (`#09090A`)
  - Elevated Carbon Surface (`#121214`)
  - Carbon Hairline Border (`#232326`)
  - Architectural Off-White Ink (`#EFEEE8`)
  - Warm Muted Stone Ink (`#9E9893`)
- **Light Bay Neutrals (Studio Gallery):**
  - Studio Chalk Off-White Ground (`#EFEEE8`)
  - Pure Card Surface (`#F9F8F5`)
  - Swirl Stone Border (`#D3CCC7`)
  - Deep Carbon Ink (`#0B0B0C`)
  - Warm Charcoal Secondary Ink (`#54504D`)

**The No Pure-Black Rule.** Never use `#000000` for backgrounds or surfaces; Warm Carbon (`#09090A`) prevents OLED text halation and preserves dark vehicle silhouettes and wet-floor reflections.

**The 5% Crimson Rule.** Signal Crimson (`#EF0606`) and Action Crimson (`#CC0606`) signal primary conversion focus and telemetry highlights only—never flood full backgrounds or run competing red buttons in the persistent navbar.

**The Polarity Inversion Rule.** Active toggles, filter tabs, and pressed states flip decisively between Dark Carbon and Chalk Off-White polarity rather than using timid gray tints.

## Typography

- **Display / Headlines:** `Archivo` (weights `600`, `700`; tight tracking `-0.03em`; leading `1.02`–`1.1`) — razor-sharp motorsport signage authority and monumental outlined hero wordmarks.
- **Body / UI:** `Manrope` (weights `400`, `500`, `600`; leading `1.55`–`1.65`) — clean Swiss legibility across desktop and mobile viewports.
- **Specs / Prices / Indices:** `JetBrains Mono` (weights `400`, `500`; `font-variant-numeric: tabular-nums`; uppercase labels at `0.08em` tracking) — calibrated instrument readouts (`01 / 04`, `9H SiO2`, `$899`).

**The Calibrated Readout Rule.** All prices, warranty lengths, spec metrics, and process step numbers render in `JetBrains Mono` with `tabular-nums` so numbers align cleanly across toggles and estimators.

## Layout

**Homepage (`/`) Bay Polarity Cadence:**
1. **Hero** — Warm Carbon Dark (`#09090A`)
2. **50/50 Paint Correction Proof** — Studio Chalk Off-White (`#EFEEE8`)
3. **Core Services Overview** — Warm Carbon Dark (`#09090A`)
4. **The Precision Process (`#process`)** — Studio Chalk Off-White (`#EFEEE8`)
5. **Selected Studio Builds** — Warm Carbon Dark (`#09090A`)
6. **Social Proof & FAQ (`#faq`)** — Studio Chalk Off-White (`#EFEEE8`)
7. **Final CTA Banner & Footer** — Warm Carbon Dark (`#09090A`)

- **Container & Rhythm:** Centered `1280px` max-width container with generous vertical bay padding (`72px–112px` desktop, `56px–72px` mobile) and hard architectural section cuts (no gradient fades between bays).
- **Mobile-First Ergonomics:** Zero horizontal overflow at `375px`; all interactive controls (`Navbar` actions, `VehicleSizeToggle`, `BeforeAfterSlider` handle, filter tabs, `FaqAccordion`, `/quote` inputs) maintain `>= 44px` touch targets.

## Elevation & Depth

- **Light-as-State:** Dark Bays use subtle atmospheric cyclorama studio illumination and mirrored wet-floor reflections rather than heavy drop shadows.
- **Seamless Studio Blend:** Light Bay vehicle showcases (such as Section 2's 50/50 proof) blend directly into `#EFEEE8` with soft ground shadows and zero boxy card frames.
- **Hairline Structure:** Cards and comparison matrices rely on crisp `1px` structural borders (`#232326` on dark, `#D3CCC7` on light) and tonal surface steps.

## Shapes

- **Architectural Radii:** Machined sharp geometry across the system—`4px` for buttons, inputs, and segmented controls; `8px–12px` for showcase cards and media frames; `9999px` reserved strictly for micro status pips and the 50/50 slider handle.
- **Crisp Dividers:** `1px` horizontal and vertical rules separate telemetry cells and spec rows cleanly.

## Do's and Don'ts

- **Do** alternate Dark and Light bays cleanly with hard architectural thresholds.
- **Do** blend Section 2's 50/50 showcase vehicle seamlessly into the `#EFEEE8` studio canvas with horizontal spec readouts below.
- **Do** animate strictly with compositor-only properties (`transform`, `opacity`, `clip-path`) and honor `prefers-reduced-motion`.
- **Do** compress all generated or sourced vehicle imagery to WebP via `npm run optimize:images` (`< 200KB` hero, `< 100KB` cards/gallery) and set explicit aspect ratios.
- **Don't** use pure `#000000` anywhere in backgrounds or surfaces.
- **Don't** substitute cartoon workers, vector cars, or generic car-wash clichés for real automotive studio imagery.
- **Don't** introduce unapproved AI-default fonts (`Inter`, `Space Grotesk`, `Plus Jakarta Sans`, `DM Sans`, etc.).
- **Don't** animate layout properties (`width`, `height`, `top`, `margin`) or stack heavy full-screen `backdrop-filter` blurs on mobile.
