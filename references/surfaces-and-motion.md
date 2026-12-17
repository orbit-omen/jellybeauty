# Surfaces, Spring Motion & Custom Theme Recipes

## 1. Glassmorphic `.goo` Pill Surfaces

Instead of flat `1px solid` borders, JellyBeauty surfaces layer four visual cues inside an SVG or CSS shell:

1. **Oklab Gradient Fill:** Smoothly mixes `--jelly` into lightened `--milk` (for light pills) or `--ink` into `--jelly` (for dark pills).
2. **Inner Rim (`.rim`):** `stroke: var(--jelly); stroke-width: 5px; opacity: .34` (light) or `4px; opacity: .6` (dark).
3. **Wide Soft Rim (`.rim.wide`):** `stroke-width: 15px; opacity: .13` (light) or `opacity: .22` (dark).
4. **Top Specular Glint (`.glint`) & Bottom Glow (`.glow`):** White `#fff` `4.5px` top highlight + `6px` soft glow (`--jelly` glow on dark pills) for a translucent jelly sheen.

### Pure CSS Fallback (When SVG Overlay Isn't Used)

```css
.jb-goo {
  background: linear-gradient(
    165deg,
    color-mix(in oklab, var(--milk) 32%, white) 0%,
    color-mix(in oklab, var(--jelly) 12%, color-mix(in oklab, var(--milk) 52%, white)) 100%
  );
  border: 2.5px solid color-mix(in oklab, var(--jelly) 34%, transparent);
  box-shadow:
    inset 0 2px 0 rgba(255, 255, 255, 0.85),
    inset 0 -8px 18px color-mix(in oklab, var(--jelly) 16%, transparent),
    0 12px 30px -12px color-mix(in oklab, var(--ink) 28%, transparent);
  backdrop-filter: blur(14px);
}

.jb-goo-dark {
  background: linear-gradient(
    165deg,
    color-mix(in oklab, var(--ink) 88%, var(--jelly)) 0%,
    color-mix(in oklab, var(--ink) 74%, var(--jelly)) 100%
  );
  color: var(--word);
  border: 2.5px solid color-mix(in oklab, var(--jelly) 60%, transparent);
  box-shadow:
    inset 0 2px 0 rgba(255, 255, 255, 0.35),
    inset 0 -10px 20px color-mix(in oklab, var(--jelly) 35%, transparent),
    0 16px 34px -14px color-mix(in oklab, var(--ink) 45%, transparent);
}
```

---

## 2. The 33-Point `--boing` Spring Curve

Use `--boing` for playful overshoot without JavaScript animation libraries:

```css
:root {
  --boing: linear(
    0, 0.009, 0.035 2.1%, 0.141 4.4%, 0.723 12.9%, 0.938 16.7%, 1.017,
    1.077, 1.116, 1.136 24.3%, 1.138, 1.129, 1.109, 1.031 35.5%,
    0.996 38.8%, 0.981, 0.974 43.3%, 0.977, 0.998 54.6%, 1.005 59.5%,
    1.006 64.5%, 1 78%, 0.999 88%, 1
  );
}
```

### Signature Micro-Interactions
- **Squishy Button (`.jb-fat`):**
  - Transition: `transform 0.6s var(--boing)`
  - `:hover`: `transform: scale(1.05, 0.95);`
  - `:active`: `transform: scale(1.12, 0.84);`
- **Icon Knob (`.jb-knob`):**
  - `:hover`: `transform: scale(1.1, 0.92);`
- **Speech Bubble Entrance (`.jb-bubble.on`):**
  - `animation: jb-pop 0.75s var(--boing) both;`
- **Accordion Plus-to-Minus (`+` -> `−`):**
  - `transition: transform 0.7s var(--boing);` rotating `90deg` -> `0deg`.

---

## 3. Custom Brand Hue Derivation (`oklch`)

When a user provides a single brand hex (e.g. `#3b82f6`), generate a harmonious 4-token palette:

```css
[data-theme="custom"] {
  --jelly: #3b82f6;
  --milk: color-mix(in oklch, var(--jelly) 28%, white);
  --ink: color-mix(in oklch, var(--jelly) 26%, black);
  --word: color-mix(in oklch, var(--jelly) 8%, white);
}
```

This guarantees readable contrast between `--ink` and `--milk`, and between `--word` and `--ink`/`--jelly`, for any hue.
