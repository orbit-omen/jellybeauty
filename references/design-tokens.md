# Jellico Design System

Observed from `https://jellico.vercel.app/` (CSS stylesheet, `@property` tokens, and live `html[style]` states).

## 1. Typography

Self-hosted `@font-face` pairing:

| Role | Font Family | CSS Variable | Weights |
| :--- | :--- | :--- | :--- |
| Display / Headings / CTA | `"Bagel Fat One", system-ui, sans-serif` | `--fat` | `400` (`.woff2` / `.woff`) |
| Body / UI / Captions | `"Figtree Variable", system-ui, sans-serif` | `--text` | `300 900` variable (`.woff2`) |

### Type Scale

- **`body`:** `font: 550 19px/1.45 var(--text)`
- **`h1` (`#be`):** `font: 400 1em/1.02 var(--fat); font-size: clamp(38px, min(5.2vw, 9svh), 92px)` (`clamp(37px, 11.2vw, 60px)` at `<=760px`)
- **`h2` (base):** `font: 400 1em/1.02 var(--fat); font-size: clamp(38px, min(5.6vw, 10svh), 92px)` (`clamp(37px, 11.2vw, 60px)` at `<=760px`)
  - `.who h2`: `clamp(37px, min(4.9vw, 8.4svh), 84px)`
  - `.tale h2`, `.vows h2`, `.questions h2`: `clamp(38px, min(5vw, 9.4svh), 74px)`
- **`h3`:**
  - `.talk h3` (`#day`): `clamp(33px, min(3.9vw, 7svh), 62px)` (`clamp(30px, 8.6vw, 44px)` at `<=760px`)
  - `.tale h3` (`#team`), `.vows h3` (`#boss`): `clamp(24px, 2.1vw, 31px); line-height: 1.15`
  - `.answer h3` (`#questions`): `clamp(20px, 1.75vw, 26px); line-height: 1.15`
- **`.sub` (section subtitles):** `clamp(18px, 1.5vw, 23px); line-height: 1.4` (`17.5px` at `<=760px`)
- **Nav (`.nav`):**
  - `.logo`: `400 29px/46px var(--fat)` (`27px` at `<=760px`)
  - `.nav nav a`: `18px; font-weight: 700; line-height: 46px`
  - `.cta`: `400 19px/46px var(--fat)` (`18px` at `<=760px`)
- **Role Forms (`.ask`):**
  - `label`: `20px; font-weight: 650` (`16px` at `<=760px`)
  - `input`: `400 30px/1 var(--fat)` (`26px` at `<=760px`)
  - `.fat` button: `400 22px/1 var(--fat)` (`20px` at `<=760px`)
  - `#want` (bottom CTA button): `27px` (`22px` at `<=760px`)
- **Microcopy & Captions:**
  - `.hint`: `18px; font-weight: 650` (`16px` at `<=760px`)
  - `.credit`: `16px; font-weight: 650; line-height: 1.3`
  - `.does` (`#who`): `clamp(20px, 1.9vw, 28px); line-height: 1.35` (`.does b`: `400 1.12em/1 var(--fat)`)
  - `.said` (`#day` quote): `400 clamp(21px, 2vw, 31px)/1.2 var(--fat)`
  - `.bubble` (`#team`): `400 clamp(21px, 2vw, 30px)/70px var(--fat)`
  - `.wish p` (`#boss`): `400 clamp(21px, 1.9vw, 28px)/1.18 var(--fat)`
  - `footer`: `17px` (`16px` at `<=760px`; `a` `font-weight: 650`; `b` `font-weight: 750`)

## 2. Dynamic 4-Token Color System

The entire UI and WebGL mascot tint are driven by four CSS `@property` `<color>` tokens (plus `--raw` `<number>`), smoothly transitioned with `--flow: .85s ease-in-out`:

- `--milk`: page background / light tint
- `--ink`: primary text & dark pill surface
- `--jelly`: primary accent, SVG rim tint, and WebGL mascot color
- `--word`: light text on dark/jelly surfaces

### Observed Palettes

| Theme / Role | `--milk` | `--ink` | `--jelly` | `--word` |
| :--- | :--- | :--- | :--- | :--- |
| Root initial | `#fff4f5` | `#57061f` | `#ef1f52` | `#fff1f3` |
| Rose (Hero / Marketer) | `#ff9fb2` | `#57061f` | `#ef1f52` | `#fff1f3` |
| Sky Blue (e.g. `"chef"`) | `#8ec5ff` | `#052a55` | `#0b7df0` | `#f1f8ff` |
| Mint / Teal (Analyst / Founder) | `#7adfc8` | `#00382f` | `#00b096` | `#effffb` |
| Lavender / Purple (Sales / `#boss` / `#questions` / `.get`) | `#c9a2ff` | `#2f0c5e` | `#8f35e6` | `#f8f2ff` |
| Warm Caramel (Lawyer / `#day` / `#team`) | `#dfa27c` | `#3d1508` | `#8b3a12` | `#fff3ea` |
| Sunny Yellow (Teacher) | `#ffd14a` | `#4a3300` | `#eaa800` | `#fffbe8` |
| Tangerine Orange (HR) | `#ffb066` | `#571d00` | `#f76a00` | `#fff5ea` |

## 3. Glassmorphic `.goo` SVG Pill Surfaces

Interactive pills and cards use dynamic `<svg class="goo">` `<path>` overlays rather than plain CSS borders:

- **Light `.goo` (`.nav`, `.answer`, `.wish`, `.his` bubble):**
  - Linear gradient stops `.s0` / `.s1` / `.s2` mixed via `color-mix(in oklab, var(--jelly) ..., color-mix(in oklab, var(--milk) 26%–58%, white))`
  - `.rim`: `stroke: var(--jelly); stroke-width: 5px; opacity: .34`
  - `.rim.wide`: `stroke-width: 15px; opacity: .13`
  - `.glint`: `#fff; stroke-width: 4.5px`
  - `.glow`: `#fff; stroke-width: 6px; opacity: .42`
- **Dark `.goo.dark` (`.ask` bar, `.said`, `.bubble`, `.arrow`, `.cta`):**
  - `.s0` / `.s1` / `.s2` mix `var(--ink)` and `var(--jelly)`
  - `.rim`: `stroke-width: 4px; opacity: .6`
  - `.rim.wide`: `opacity: .22`
  - `.glint`: `opacity: .5; stroke-width: 3.5px`
  - `.glow`: `stroke: var(--jelly); opacity: .55; stroke-width: 4px`

## 4. Border Radii & Spring Motion

- **Radii:** `.ask:focus-within` `39px`; `.answer button` `34px`; `.arrow` `29px`; `.fat` `28px`; `.broken .reel button` `26px`; `.nav` / `.cta` / `.bead` / `.knobs button` `23px`; `.plate` / `footer a` `22px`; `:focus-visible` `12px`; `.reel button` & list/thought dots `50%`.
- **Spring Curve (`--boing`):** 33-point `linear(...)` overshoot curve used on:
  - `.fat:hover` (`scale(1.05, .95)`) and `.fat:active` (`scale(1.12, .84)`)
  - `.knobs button:hover` (`scale(1.1, .92)`)
  - `.bubble.on` (`scale .75s var(--boing)`)
  - `.tale li.on:before` (`scale: 1.25`)
  - `.answer button i` (`rotate .7s var(--boing)`)

## 5. Layout & Grid Architecture

- **Global Padding:** `--pad: clamp(16px, 3.4vw, 48px)`
- **Fixed WebGL Canvas (`.set`):** `position: fixed; inset: 0; width: 100%; height: 100%` behind `main` (`pointer-events: none` on `<main>` containers; `pointer-events: auto` on interactive controls).
- **Sticky Top Nav (`.nav`):** `position: fixed; top: 14px`, `width: min(950px, 100% - 2 * var(--pad))`, `height: 64px`, `display: flex; justify-content: space-between`. Hides every 2nd nav link at `<=960px` and hides `<nav>` at `<=760px`.
- **Sections:**
  - `#be` (`.hero`): `height: 100svh; min-height: 560px`, 3-row grid (`auto minmax(0,1fr) auto`), bottom-left `.credit`, bottom-center `.press` (`.hint` + `.ask` `min(640px, 100%) x 78px`), bottom-right `.knobs` (`46x46px` buttons).
  - `#who` (`.who`): `min-height: 100svh`, 4-row grid, `.reel` (`height: clamp(300px, 56svh, 620px)`), `.told` 3-column grid (`auto minmax(0, 33em) auto`), `.more`.
  - `#day` (`.day`): 4 `.row` blocks (`max-width: 1480px; min-height: 92svh`, 2 equal columns `minmax(0,1fr) minmax(0,1fr)`, `gap: clamp(24px, 5vw, 90px)`), alternating visual/text sides (`row:nth-of-type(2n) .room { order: 1 }`).
  - `#team` (`.team`): `height: 330svh` scroll container with sticky `.hold` (`position: sticky; top: 0; height: 100svh; max-width: 1480px; grid-template-columns: minmax(0, 5fr) minmax(0, 7fr)`).
  - `#boss` (`.boss`): `max-width: 1480px; min-height: 100svh`, 2 equal columns (`1fr 1fr`); `.room` holds `.wish` (`min(480px, 100%)`) above `.spot`.
  - `#questions` (`.questions`): `max-width: 1480px; min-height: 100svh`, `5fr 7fr` grid; `.answers` spans rows `1/3` in column 2.
  - `.get`: `height: calc(100svh - 138px); min-height: 560px`, 3-row grid; `footer`: `min-height: 138px` centered grid.
