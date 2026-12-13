---
name: Vitren Coatworks
description: High-contrast alternating Matte Graphite & Studio Gallery design system for Scottsdale ceramic coating and paint correction.
---

## Overview
**Creative North Star: "The Inspection Bay"**

Vitren Coatworks pairs the composed precision of a matte-graphite ceramic curing studio with the unforgiving clarity of a high-CRI paint-inspection bay. Rather than blending pages into one uniform dark or light template, sections alternate decisively between Matte Graphite Dark and Studio Gallery Light with hard architectural cuts, signaling each stage of the buyer's journey—from 3-second trust in the hero to measurable 50/50 swirl removal proof.

**Key Characteristics:**
- **Alternating Bay Polarity:** Hard, intentional transitions between Matte Graphite Dark (`#27282C`) and Studio Gallery Light (`#F3F4F6`) sections.
- **Calibrated Precision:** Specs, pricing, warranty durations, and process indices read like studio instruments rather than marketing fluff.
- **Imagery Stance:** Real automotive studio photography only—generated/sourced and compressed to WebP via `npm run optimize:images`. Never substitute cartoon characters or vector car illustrations.
- **Motion Grammar:** Strictly GPU-composited (`transform`, `opacity`, `clip-path`) with damped physical deceleration and full `prefers-reduced-motion` support.

## Colors

Restrained alternating polarity strategy: neutrals define each bay's atmosphere, while brand accents occupy strictly `< 5%` of the viewport.

- **Primary Accent:** Racing Red (`#E61115` base CTA fill, `#C40D12` hover/pressed state, `#F21616` luminous signal accents) — flat solid red on UI buttons, active states, and calibration ticks; dimensional enamel gradients reserved strictly for physical emblems/badges.
- **Secondary Metallic Accent:** Cool Titanium Silver (`#8E96A4`) — machined emblem bevel rims, hairline structural rules, and secondary spec ticks.
- **Dark Bay Neutrals (Matte Graphite):**
  - Matte Graphite Ground (`#27282C`) — Hero and alternating dark sections
  - Recessed Deep Graphite (`#202126`) — secondary buttons, inputs, mobile overlay drawer base
  - Elevated Graphite Card Surface (`#303238`) — service cards and showcase frames on dark bays
  - Dark Hairline Border (`#3A3C44` / `rgba(255, 255, 255, 0.10)`)
  - Crisp Off-White Ink (`#F5F6F8`)
  - Muted Titanium Ink (`#B4B9C4`)
- **Light Bay Neutrals (Studio Gallery):**
  - Studio Alabaster Ground (`#F3F4F6`)
  - Pure Card Surface (`#FFFFFF`)
  - Light Hairline Border (`#E2E5EA`)
  - Deep Obsidian Ink (`#0E1014`)
  - Slate Secondary Ink (`#525866`)

**The No Pure-Black Rule.** Never use `#000000` for backgrounds or surfaces; Matte Graphite (`#27282C`) and Recessed Deep Graphite (`#202126`) separate both bright clear-coated paintwork and dark tires/carbon aero cleanly while preventing OLED halation.

**The 5% Racing Red Rule.** Racing Red (`#E61115` / `#F21616`) signals primary action and precision focus only—never flood full backgrounds or large containers with accent red.

**The Polarity Inversion Rule.** Active toggles, filter tabs, and pressed states flip decisively between Dark Bay and Light Bay polarity rather than using timid gray tints.

## Typography

- **Display / Headlines:** `Archivo` (weights `600`, `700`; tight tracking `-0.03em`; leading `1.02`–`1.1`) — razor-sharp motorsport signage authority and sculpted hero backplate wordmarks.
- **Body / UI:** `Manrope` (weights `400`, `500`, `600`; leading `1.55`–`1.65`) — clean Swiss legibility across desktop and mobile viewports.
- **Specs / Prices / Indices:** `JetBrains Mono` (weights `400`, `500`; `font-variant-numeric: tabular-nums`; uppercase labels at `0.08em` tracking) — calibrated instrument readouts (`01 / 04`, `9H SiO2`, `$899`).

**The Calibrated Readout Rule.** All prices, warranty lengths, spec metrics, and process step numbers render in `JetBrains Mono` with `tabular-nums` so numbers align cleanly across toggles and estimators.

**The Section Header Scale Rule.** Every section header uses the exact canonical `<h2>` and subhead `<p>` scale (never place eyebrows or kickers above headings):
- **Canonical Section `<h2>`:** `font-display font-bold tracking-[-0.03em] leading-[1.06] text-balance text-[clamp(1.75rem,3.6vw,2.75rem)] lg:text-[clamp(1.85rem,min(3.2vw,5.4svh),2.75rem)]` (`28px` mobile, height-aware `~39–44px` on desktop).
- **Canonical Section Subhead `<p>`:** `mt-2.5 text-sm leading-relaxed sm:text-[15px]` (`14px` mobile, `15px` `sm+`, 1–2 concise lines max).

## Layout

**Homepage (`/`) Bay Polarity Cadence:**
1. **Hero** — Matte Graphite Dark (`#27282C`)
2. **50/50 Paint Correction Proof** — Studio Gallery Light (`#F3F4F6`)
3. **Core Services Overview** — Matte Graphite Dark (`#27282C`)
4. **The Precision Process (`#process`)** — Studio Gallery Light (`#F3F4F6`)
5. **Selected Studio Builds** — Matte Graphite Dark (`#27282C`)
6. **Social Proof & FAQ (`#faq`)** — Studio Gallery Light (`#F3F4F6`)
7. **Final CTA Banner & Footer** — Matte Graphite Dark (`#27282C`)

- **Container & Horizontal Padding:** `mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8` (`16px` mobile, `24px` `sm`, `32px` `lg+`) — mandatory across every section.
- **Vertical Bay Padding (Flowing Sections — `ServicesOverview`, `SelectedWork`, `ReviewsAndFaq`, etc.):** `py-10 sm:py-12 lg:py-8 xl:py-10` (`40px` mobile, `48px` `sm`, `32px` `lg`, `40px` `xl`).
- **Vertical Bay Padding (Viewport-Pinned Sections — `StudioProcess`, `BeforeAfterProof`):** `pt-8 pb-6 sm:pt-10 sm:pb-8 lg:py-8 xl:py-10` (`BeforeAfterProof` keeps `lg:py-5 xl:py-7`).
- **Section Transitions:** Hard `1px` architectural border cuts (`border-t border-white/10` on dark, `border-t border-studio-border` on light); reserve `.curtain-stack` overlap strictly for Hero → Before/After while subsequent bays scroll normally.
- **Mobile-First Ergonomics:** Zero horizontal overflow at `375px`; all interactive controls (`Navbar` actions, `VehicleSizeToggle`, `BeforeAfterSlider` handle, filter tabs, `FaqAccordion`, `/quote` inputs) maintain `>= 44px` touch targets.

**The Existing-Layout Protection Rule.** Completed sections—especially `HeroSection` and `BeforeAfterProof`—are **locked reference layouts**. Never modify an existing section's layout, padding, typography, or motion unless explicitly requested. The canonical section header and padding rules apply strictly to **newly generated sections** and explicitly requested edits.

## Elevation & Depth

- **Light-as-State:** Dark Bays use pure-CSS overhead studio radial illumination (`rgba(255,255,255,0.055)` center-top falloff), sculpted embossed wall wordmarks, and dual-layer matte floor contact shadows underneath vehicle tires rather than muddy photo fog or artificial wet-floor reflections.
- **Opaque Ceramic-Glazed Chrome (Navbar):** Sticky top navigation (`bg-graphite`) and mobile overlay drawer (`bg-graphite-deep`) are 100% opaque with zero `backdrop-filter` overhead, layered with a subtle overhead specular glaze (`bg-linear-to-b` white sheen), crisp `1px` inner top bevel (`inset 0 1px 0 rgba(255,255,255,0.08)`), and `border-white/10` bottom edges so navigation stays razor-sharp across both dark and light bays; full-screen outside-click scrims use translucent tint only (`bg-[#121317]/55`) with zero `backdrop-filter`.
- **Machined Metallic Emblems:** Hero credential plaques pair brushed titanium beveled rims (`#8E96A4`–`#F3F5F9`) with anodized dark gunmetal cores and a single Racing Red enamel rating anchor (`4.9★`).
- **Seamless Studio Blend:** Light Bay vehicle showcases (such as Section 2's 50/50 proof) blend directly into `#F3F4F6` with soft ground shadows and zero boxy card frames.
- **Hairline Structure:** Cards and comparison matrices rely on crisp `1px` structural borders (`#3A3C44` / `white/10` on dark, `#E2E5EA` on light) and tonal surface steps.

## Shapes

- **Architectural Radii:** Restrained corners across the system—`8px` for buttons, inputs, and segmented controls; `12px–16px` for showcase cards and media frames; `9999px` reserved strictly for micro status indicators and the 50/50 slider handle.
- **Crisp Dividers:** `1px` horizontal and vertical rules separate telemetry cells and spec rows cleanly.

## Do's and Don'ts

- **Do** alternate Dark and Light bays cleanly with hard architectural thresholds.
- **Do** reuse the canonical Section `<h2>`, Subhead `<p>`, and `px-4 sm:px-6 lg:px-8` / vertical bay padding tokens on every new section so heading scale and rhythm never drift.
- **Do** blend Section 2's 50/50 showcase vehicle seamlessly into the `#F3F4F6` studio canvas with horizontal spec readouts below.
- **Do** animate strictly with compositor-only properties (`transform`, `opacity`, `clip-path`) and honor `prefers-reduced-motion`.
- **Do** compress all generated or sourced vehicle imagery to WebP via `npm run optimize:images` (`< 200KB` hero, `< 100KB` cards/gallery) and set explicit aspect ratios.
- **Don't** touch or refactor completed sections (`HeroSection`, `BeforeAfterProof`, or any finished bay) as a side effect of building new sections unless explicitly asked.
- **Don't** use pure `#000000` anywhere in backgrounds or surfaces.
- **Don't** substitute cartoon workers, vector cars, or generic car-wash clichés for real automotive studio imagery.
- **Don't** introduce unapproved AI-default fonts (`Inter`, `Space Grotesk`, `Plus Jakarta Sans`, `DM Sans`, etc.).
- **Don't** animate layout properties (`width`, `height`, `top`, `margin`) or stack heavy full-screen `backdrop-filter` blurs on mobile.
