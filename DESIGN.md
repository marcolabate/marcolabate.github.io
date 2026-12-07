---
name: Marco Labate — Editorial Narrative Studio Craft
description: Deep navy editorial design system for Marco Labate's Senior Game QA and Embedded DevQA portfolio, built around first-person narrative chapters, restrained typography, and warm amber-gold highlights.
colors:
  canvas: "#07111F"
  section: "#0B172A"
  surface: "#102038"
  surface-elevated: "#162B4A"
  text: "#F3F5F9"
  text-secondary: "#B8C5D9"
  text-muted: "#8EA2BF"
  accent: "#E8AC58"
  accent-hover: "#F4C076"
  on-accent: "#07111F"
  canvas-light: "#EBF0F7"
  section-light: "#DCE5F2"
  surface-light: "#F7F9FC"
  text-light: "#0A192F"
  text-secondary-light: "#2D4261"
  text-muted-light: "#465B7A"
  accent-light: "#9A5A12"
  accent-hover-light: "#7E470C"
  on-accent-light: "#F7F9FC"
typography:
  hero:
    fontFamily: Bricolage Grotesque
    fontSize: 5.5rem
    fontWeight: 700
    lineHeight: 0.94
    letterSpacing: -0.04em
  heading:
    fontFamily: Bricolage Grotesque
    fontSize: 2.75rem
    fontWeight: 600
    lineHeight: 1.04
    letterSpacing: -0.03em
  body:
    fontFamily: Plus Jakarta Sans
    fontSize: 1.0625rem
    fontWeight: 400
    lineHeight: 1.65
  sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 0.875rem
    fontWeight: 500
    lineHeight: 1.5
rounded:
  sm: 4px
  md: 8px
  lg: 14px
spacing:
  xs: 8px
  sm: 16px
  md: 24px
  lg: 48px
  xl: 96px
motion:
  fast:
    duration: 180ms
    timingFunction: cubic-bezier(0.22, 1, 0.36, 1)
  base:
    duration: 240ms
    timingFunction: cubic-bezier(0.22, 1, 0.36, 1)
  reveal:
    duration: 520ms
    timingFunction: cubic-bezier(0.22, 1, 0.36, 1)
components:
  page:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.text}"
  section:
    backgroundColor: "{colors.section}"
    textColor: "{colors.text}"
  surface:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text-secondary}"
    rounded: "{rounded.md}"
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    rounded: "{rounded.sm}"
    padding: 14px
  button-primary-hover:
    backgroundColor: "{colors.accent-hover}"
    textColor: "{colors.on-accent}"
  page-light:
    backgroundColor: "{colors.canvas-light}"
    textColor: "{colors.text-light}"
  surface-light:
    backgroundColor: "{colors.surface-light}"
    textColor: "{colors.text-light}"
    rounded: "{rounded.md}"
  button-primary-light:
    backgroundColor: "{colors.accent-light}"
    textColor: "{colors.on-accent-light}"
    rounded: "{rounded.sm}"
    padding: 14px
---

## Overview

Editorial Narrative meets Studio Craft. The portfolio presents Marco Labate's ten-year path across Game QA, Embedded DevQA, and Enterprise Software QA as a calm, first-person story rather than a generic resume template. Deep midnight navy surfaces, sculptural grotesk display typography, and warm amber-gold highlights evoke cinema lighting and game studio craft while keeping every piece of QA evidence sharp and scannable.

## Colors

The palette avoids generic dark-slate neon and beige clichés, grounding the site in deep midnight navy paired with a single warm amber-gold accent for authoritative contrast and clarity.

- **Canvas (`#07111F`) and Section (`#0B172A`)**: Deep navy tones that let Steam artwork, showreel frames, and crisp ivory typography breathe.
- **Text (`#F3F5F9`), Secondary (`#B8C5D9`), Muted (`#8EA2BF`)**: Alabaster white and cool marine silvers tuned to exceed WCAG AA contrast across both canvas and elevated surfaces.
- **Accent (`#E8AC58`) and On-Accent (`#07111F`)**: Warm amber gold reserved strictly for primary actions, active chapter progress, and focus rings.
- **Light Mode**: Daylight ice-blue paper (`#EBF0F7`) and architectural slate-blue sections (`#DCE5F2`) paired with crisp pearl surfaces (`#F7F9FC`), deep navy ink (`#0A192F`), and burnished bronze (`#9A5A12`). On the opening hero, a directional left-only light veil protects typography while keeping the right 60% of the gameplay footage vivid and clear.

## Typography

Two self-hosted Google Fonts (`next/font/google`) carry the entire system with strict scale discipline:

- **Bricolage Grotesque** for hero display headlines, navbar wordmark, and section titles (`-0.03em` to `-0.04em` tracking).
- **Plus Jakarta Sans** for all body prose, lists, tables, and UI labels, using `font-variant-numeric: tabular-nums` for dates, counts, and metrics instead of adding a third monospace typeface.
- Below the hero, body content uses strictly three font sizes (`heading`, `body`, `sm`). Subheadings, buttons, and metadata differentiate through weight, family, and color rather than extra intermediate sizes.
- All UI labels and table headers use sentence case. Body prose stays at or under `62ch`.

## Layout

The home page opens with a full-bleed atmospheric stage bleeding seamlessly to `y = 0` behind a single-line borderless navigation bar, followed by four narrative chapters:

1. **The Journey (2016 to Present)**: Sticky desktop narrative compass paired with three first-person career chapters (Keywords Studios, DAQA / RuneScape: Dragonwilds, and IBM / Kosmoy / TXT Group).
2. **Selected Work**: Asymmetric showcase leading with a wide flagship feature for RuneScape: Dragonwilds, two image-led editorial panels for Possessor(s) and Don't Stop, Girlypop!, and a structured bridge band for Enterprise Software QA.
3. **How I Test**: Interactive segmented workbench stepping through Observe, Isolate, and Verify on a worked multiplayer defect.
4. **Working Together**: Direct editorial closing invitation to connect or download the public CV.

All inner routes (`/selected-work/`, `/projects/[slug]/`, `/qa-evidence/`, `/beyond-game-qa/`, `/case-studies/`, `/about/`, `/certifications/`, `/skills/`, `/contact/`, `/privacy/`) inherit the exact same layout shell, hairline borders, and typographic rhythm.

## Elevation & Depth

Depth is expressed through surface luminance steps (`canvas` to `section` to `surface` to `surface-elevated`) and crisp `1px` architectural hairlines rather than heavy drop shadows or nested card boxes. Overlays use directional dark vignettes so foreground typography achieves high contrast without muddy full-screen scrims.

## Shapes

Sharp-edged editorial geometry (`4px` for interactive controls, `8px` for media frames and panels, `14px` for modal dialogs) keeps the visual language disciplined and tailored to game engineering craft. Decorative pills and capsule badges are omitted.

## Motion & Micro-interaction

Motion reinforces reading flow and interaction feedback without distracting from content:

- Scroll-linked chapter progress bar via CSS `animation-timeline: scroll()` where supported, plus lightweight IntersectionObserver chapter reveals.
- Native `<dialog>` showreel modal animated with `@starting-style` and `transition-behavior: allow-discrete`.
- Interactive transitions target explicit properties (`transform`, `opacity`, `background-color`, `border-color`, `color`) at `180ms` to `240ms` using `cubic-bezier(0.22, 1, 0.36, 1)`.
- `@media (prefers-reduced-motion: reduce)` disables animations and smooth scroll jumps globally.

## Voice & Content Strategy

Write in Marco's direct, calm, first-person voice. Frame work around player trust, risk isolation, and reproducible evidence. Distinguish real documented contributions from illustrative methodology exercises clearly, preserve confidentiality boundaries, avoid filler buzzwords, and avoid decorative eyebrows or fake telemetry.

## Components

Core surfaces and interactive primitives live under `src/components/` and share CSS custom properties defined in `src/app/globals.css`:

- **SiteHeader**: Single-line navigation, borderless over the opening hero and softly separated on scroll, with accessible mobile drawer and `color-scheme` theme toggle.
- **HeroStage**: Full-bleed cinema backdrop with showreel `<dialog>` trigger, display headline, concise first-person statement, and one primary CTA.
- **JourneyChapters**: Chronological narrative chapters with sticky reading rail and milestone proof.
- **MethodWorkbench**: Keyboard-navigable (`ArrowLeft`, `ArrowRight`, `Home`, `End`) segmented stage demonstrating defect reproduction, isolation, and verification.
- **EditorialTables & EvidenceBlocks**: Clean horizontal-scroll tables and hairline comparison grids shared across project case studies and QA Evidence.

## Do's and Don'ts

- **Do** start every section directly with its `<h1>` or `<h2>` and let typographic scale establish hierarchy.
- **Do** keep one primary CTA per section and use segmented controls or tabs for state switching.
- **Do** verify every route visually on desktop and `390x844` mobile and audit keyboard navigation and WCAG contrast before publishing.
- **Don't** add pre-heading eyebrow labels, decorative non-interactive pills or badges, hero KPI footer strips, or nested cards inside cards.
- **Don't** mix legacy CSS layers or use `transition: all`.
