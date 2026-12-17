---
name: jellybeauty
description: >-
  Transform any website or web app into a tactile, glossy, spring-animated,
  storytelling experience inspired by Jellico. Use whenever the user asks to
  make a website look beautiful, playful, squishy, alive, or Jellico-inspired;
  when upgrading flat UIs with dynamic 4-token color themes, glossy SVG pill
  surfaces, spring physics, interactive hero blobs, or plainspoken product
  copy; or when building landing pages, portfolios, SaaS sites, or interactive
  showcases from scratch.
license: MIT
metadata:
  author: orbit-omen
  version: "1.1.0"
  homepage: "https://github.com/orbit-omen/jellybeauty"
---

# JellyBeauty — Tactile, Glossy & Alive Web UI

Give any website a signature **jelly-like physical presence**: smooth 4-token color morphing, expressive display typography, glossy `oklab` SVG pill surfaces, 33-point overshoot spring physics, and pointer-reactive hero blobs—while staying fast, accessible, and zero-dependency.

Works across **any web stack** (plain HTML/CSS, React, Next.js, Vite, Tailwind, Vue, Svelte, Astro) and **any AI coding agent** supporting the Agent Skills standard.

## Core Principles

1. **Four living color tokens, never random hexes:** Drive the entire UI from `--milk` (canvas), `--ink` (deep text/dark pill), `--jelly` (accent/glow), and `--word` (light text on dark). Transitioning themes takes one attribute change (`data-theme="..."`) over `0.85s ease-in-out`.
2. **Glossy, not flat:** Replace plain `1px` borders on primary navs, hero inputs, CTAs, and feature cards with layered `.jb-goo` / `.jb-goo-dark` surfaces (`oklab` gradients + inner `.rim`, `.glint`, and `.glow`).
3. **Squishy spring physics (`--boing`):** Every interactive control responds like soft jelly—hovering slightly widens (`scale(1.05, 0.95)`), pressing squishes (`scale(1.12, 0.84)`), and releasing overshoots smoothly.
4. **Plainspoken, human storytelling:** Pair tactile visuals with short, punchy headings (2–6 words) and concrete everyday examples instead of marketing buzzwords.
5. **Respect motion & contrast:** Always include `prefers-reduced-motion: reduce` and a user-facing `Hold still` (`data-motion="still"`) toggle.

---

## Step-by-Step Workflow

### 1. Audit the Target Project
Inspect the target codebase (`package.json`, root HTML/layout, global CSS, or component library) to determine:
- **Framework:** Plain HTML/CSS, React/Next.js, Vite, Astro, Svelte, Vue, or Tailwind.
- **Brand Hue:** Whether to use one of the 10 built-in palettes or derive a custom 4-token palette from the user's brand color.

### 2. Install Fonts & Dynamic Color Tokens
1. Copy or import [resources/jellybeauty-tokens.css](./resources/jellybeauty-tokens.css) into the project's global stylesheet.
2. Load the recommended font pairing (or keep a compatible rounded-display + clean-sans pair):
   - **Display (`--fat`):** `Bagel Fat One` (Google Fonts or self-hosted `.woff2`)
   - **Body (`--text`):** `Figtree` / `Figtree Variable`
3. Set `data-theme="rose"` (or `"sky"`, `"mint"`, `"lavender"`, `"caramel"`, `"sunny"`, `"tangerine"`, `"matcha"`, `"berry"`, `"cloud"`) on `<html>` or `<body>`.
   - For custom brand colors, use the `oklch` derivation formula in [references/surfaces-and-motion.md](./references/surfaces-and-motion.md).

### 3. Upgrade Key Surfaces to Glossy `.jb-goo` Pills
Apply `.jb-goo` (light) or `.jb-goo-dark` (high-contrast dark) styling from [resources/jellybeauty-tokens.css](./resources/jellybeauty-tokens.css) and [resources/goo-surface.svg](./resources/goo-surface.svg) to:
- **Floating Sticky Nav:** Centered top pill with `backdrop-filter: blur(14px)` and glossy rim.
- **Primary CTAs & Form Bars (`.jb-fat`):** Rounded `28px–39px` pills with `--boing` hover/active squish.
- **Interactive Cards & Accordions:** Smooth `grid-template-rows: 0fr -> 1fr` reveals with rotating `+` / `−` icons.

For full SVG stroke/gradient recipes, read [references/surfaces-and-motion.md](./references/surfaces-and-motion.md).

### 4. Add the Pointer-Reactive Hero Blob (Optional / High Impact)
For hero sections, empty states, or interactive mascots, drop in [resources/jelly-blob.js](./resources/jelly-blob.js):
- Renders a **zero-dependency 2D Canvas soft-body jelly blob** that reads `--jelly`, `--milk`, and `--ink` live from CSS.
- Responds to pointer hover, poke, and drag/stretch—and detaches up to 6 mini jelly droplets when pulled hard.
- Automatically pauses when `prefers-reduced-motion: reduce` is active or `[data-motion="still"]` is set.

See [examples/demo.html](./examples/demo.html) for a complete, runnable single-file reference implementation.

### 5. Structure Page Rhythm & Copy
Follow the layout and copywriting patterns in [references/section-patterns.md](./references/section-patterns.md) and [references/ux-and-copy-breakdown.md](./references/ux-and-copy-breakdown.md):
- **Hero (`100svh`):** Expressive `clamp()` headline, 1-sentence plainspoken subtitle, interactive pill CTA, and a `Hold still` motion toggle.
- **Showcase / Theme Switcher:** Interactive selector that morphs `data-theme` live on click.
- **Alternating Scenario Rows:** 2-column `minmax(0, 1fr)` blocks showing concrete before/after outcomes.
- **Single-Open FAQ & Minimal Footer:** Clean `0fr -> 1fr` accordion and concise links.

### 6. Verify Visual Quality & Accessibility
Before finishing, verify the updated site:
1. **Contrast:** Confirm `--ink` on `--milk` and `--word` on `--ink`/`--jelly` remain crisp across all active themes.
2. **Responsiveness:** Check both desktop (`>=1024px`) and mobile (`<=760px`)—ensure nav links collapse cleanly, `clamp()` headings never overflow horizontally, and touch targets are at least `44x44px`.
3. **Motion Safety:** Confirm toggling `Hold still` (`data-motion="still"`) or enabling `prefers-reduced-motion` freezes continuous blob/ambient motion while keeping UI controls functional.
4. **Zero Console Errors:** Load the page in a browser or run the project's build/lint script to verify clean output.
