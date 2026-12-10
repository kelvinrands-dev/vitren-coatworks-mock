<!-- SEED: established with the user before implementation; re-run /impeccable document once there's code to capture the actual tokens and components. -->
---
name: Vitren Coatworks
description: High-contrast alternating Obsidian & Studio Gallery design system for Scottsdale ceramic coating and paint correction.
---

## Overview
**Creative North Star: "The Inspection Bay"**

Vitren Coatworks pairs the high-drama poise of a dark ceramic curing bay with the unforgiving clarity of a high-CRI paint-inspection bay. Rather than blending pages into one uniform dark or light template, sections alternate decisively between Obsidian Dark and Studio Gallery Light with hard architectural cuts, signaling each stage of the buyer's journey—from 3-second trust in the hero to measurable 50/50 swirl removal proof.

**Key Characteristics:**
- **Alternating Bay Polarity:** Hard, intentional transitions between Obsidian Dark (`#0B0C0F`) and Studio Gallery Light (`#F3F4F6`) sections.
- **Calibrated Precision:** Specs, pricing, warranty durations, and process indices read like studio instruments rather than marketing fluff.
- **Imagery Stance:** Real automotive studio photography only—generated/sourced and compressed to WebP via `npm run optimize:images`. Never substitute cartoon characters or vector car illustrations.
- **Motion Grammar:** Strictly GPU-composited (`transform`, `opacity`, `clip-path`) with damped physical deceleration and full `prefers-reduced-motion` support.

## Colors

Restrained alternating polarity strategy: neutrals define each bay's atmosphere, while brand accents occupy strictly `< 5%` of the viewport.

- **Primary Accent:** Crimson Red (`#D10505` / `#EF0606` luminous accents), Deep Crimson Hover (`#A80404`) — reserved for primary conversion CTAs, the active 50/50 slider handle, and key calibration markers.
- **Secondary Metallic Accent:** Cool Titanium Silver (`#8E96A4`) — monumental outlined hero wordmark, hairline structural rules, and secondary spec ticks.
- **Dark Bay Neutrals (Obsidian):**
  - Studio Obsidian Ground (`#0B0C0F`)
  - Elevated Graphite Surface (`#14171D`)
  - Dark Hairline Border (`#232730`)
  - Crisp Off-White Ink (`#F5F6F8`)
  - Muted Titanium Ink (`#9CA3AF`)
- **Light Bay Neutrals (Studio Gallery):**
  - Studio Alabaster Ground (`#F3F4F6`)
  - Pure Card Surface (`#FFFFFF`)
  - Light Hairline Border (`#E2E5EA`)
  - Deep Obsidian Ink (`#0E1014`)
  - Slate Secondary Ink (`#525866`)

**The No Pure-Black Rule.** Never use `#000000` for backgrounds or surfaces; Studio Obsidian (`#0B0C0F`) prevents OLED text halation and preserves dark vehicle silhouettes and floor reflections.

**The 5% Crimson Rule.** Crimson Red (`#D10505` / `#EF0606`) signals primary action and precision focus only—never flood full backgrounds or large containers with accent red.

**The Polarity Inversion Rule.** Active toggles, filter tabs, and pressed states flip decisively between Dark Bay and Light Bay polarity rather than using timid gray tints.

## Typography

- **Display / Headlines:** `Archivo` (weights `600`, `700`; tight tracking `-0.03em`; leading `1.02`–`1.1`) — razor-sharp motorsport signage authority and monumental outlined hero wordmarks.
- **Body / UI:** `Manrope` (weights `400`, `500`, `600`; leading `1.55`–`1.65`) — clean Swiss legibility across desktop and mobile viewports.
- **Specs / Prices / Indices:** `JetBrains Mono` (weights `400`, `500`; `font-variant-numeric: tabular-nums`; uppercase labels at `0.08em` tracking) — calibrated instrument readouts (`01 / 04`, `9H SiO2`, `$899`).

**The Calibrated Readout Rule.** All prices, warranty lengths, spec metrics, and process step numbers render in `JetBrains Mono` with `tabular-nums` so numbers align cleanly across toggles and estimators.

## Layout

**Homepage (`/`) Bay Polarity Cadence:**
1. **Hero** — Obsidian Dark (`#0B0C0F`)
2. **50/50 Paint Correction Proof** — Studio Gallery Light (`#F3F4F6`)
3. **Core Services Overview** — Obsidian Dark (`#0B0C0F`)
4. **The Precision Process (`#process`)** — Studio Gallery Light (`#F3F4F6`)
5. **Selected Studio Builds** — Obsidian Dark (`#0B0C0F`)
6. **Social Proof & FAQ (`#faq`)** — Studio Gallery Light (`#F3F4F6`)
7. **Final CTA Banner & Footer** — Obsidian Dark (`#0B0C0F`)

- **Container & Rhythm:** Centered `1280px` max-width container with generous vertical bay padding (`72px–112px` desktop, `56px–72px` mobile) and hard architectural section cuts (no gradient fades between bays).
- **Mobile-First Ergonomics:** Zero horizontal overflow at `375px`; all interactive controls (`Navbar` actions, `VehicleSizeToggle`, `BeforeAfterSlider` handle, filter tabs, `FaqAccordion`, `/quote` inputs) maintain `>= 44px` touch targets.

## Elevation & Depth

- **Light-as-State:** Dark Bays use subtle overhead studio softbox radial illumination (`rgba(255,255,255,0.05)` center-top falloff) and wet-floor reflections rather than heavy drop shadows.
- **Seamless Studio Blend:** Light Bay vehicle showcases (such as Section 2's 50/50 proof) blend directly into `#F3F4F6` with soft ground shadows and zero boxy card frames.
- **Hairline Structure:** Cards and comparison matrices rely on crisp `1px` structural borders (`#232730` on dark, `#E2E5EA` on light) and tonal surface steps.

## Shapes

- **Architectural Radii:** Restrained corners across the system—`8px` for buttons, inputs, and segmented controls; `12px–16px` for showcase cards and media frames; `9999px` reserved strictly for micro status pills and the 50/50 slider handle.
- **Crisp Dividers:** `1px` horizontal and vertical rules separate telemetry cells and spec rows cleanly.

## Do's and Don'ts

- **Do** alternate Dark and Light bays cleanly with hard architectural thresholds.
- **Do** blend Section 2's 50/50 showcase vehicle seamlessly into the `#F3F4F6` studio canvas with horizontal spec readouts below.
- **Do** animate strictly with compositor-only properties (`transform`, `opacity`, `clip-path`) and honor `prefers-reduced-motion`.
- **Do** compress all generated or sourced vehicle imagery to WebP via `npm run optimize:images` (`< 200KB` hero, `< 100KB` cards/gallery) and set explicit aspect ratios.
- **Don't** use pure `#000000` anywhere in backgrounds or surfaces.
- **Don't** substitute cartoon workers, vector cars, or generic car-wash clichés for real automotive studio imagery.
- **Don't** introduce unapproved AI-default fonts (`Inter`, `Space Grotesk`, `Plus Jakarta Sans`, `DM Sans`, etc.).
- **Don't** animate layout properties (`width`, `height`, `top`, `margin`) or stack heavy full-screen `backdrop-filter` blurs on mobile.
