# Section Layout Patterns

Responsive layout blueprints modeled on `jellico.vercel.app`:

## 1. Global Shell & Sticky Pill Nav

- **Padding variable:** `--pad: clamp(16px, 3.4vw, 48px);`
- **Sticky Nav (`.jb-nav`):**
  - `position: fixed; top: 14px; left: 50%; transform: translateX(-50%);`
  - `width: min(950px, 100% - 2 * var(--pad)); height: 64px;`
  - `display: flex; align-items: center; justify-content: space-between; padding: 0 10px 0 22px; border-radius: 32px;`
  - Responsive: hide secondary links at `<=760px` so the logo and primary CTA pill always fit on one line.

## 2. Full-Viewport Hero (`100svh`)

```css
.jb-hero {
  min-height: max(560px, 100svh);
  padding: calc(96px + var(--pad)) var(--pad) var(--pad);
  display: grid;
  grid-template-rows: auto minmax(0, 1fr) auto;
  align-items: center;
  justify-items: center;
  text-align: center;
}
```

- **Top row:** `h1` (`clamp(38px, min(5.2vw, 9svh), 92px)`) + `.sub` (`clamp(18px, 1.5vw, 23px)`).
- **Center row:** Interactive canvas/blob stage (`minmax(0, 1fr)`).
- **Bottom row:** Centered `.jb-ask` pill bar (`min(640px, 100%)` x `78px`, `border-radius: 39px`) flanked by `.jb-credit` (bottom-left) and `.jb-knobs` (`Hold still` / `Sound` 46x46px buttons, bottom-right).

## 3. Alternating Scenario Rows

```css
.jb-row {
  max-width: 1480px;
  min-height: 82svh;
  margin: 0 auto;
  padding: var(--pad);
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: clamp(24px, 5vw, 90px);
  align-items: center;
}

.jb-row:nth-of-type(even) .jb-visual {
  order: 1;
}

@media (max-width: 760px) {
  .jb-row {
    grid-template-columns: 1fr;
    min-height: auto;
  }
  .jb-row:nth-of-type(even) .jb-visual {
    order: 0;
  }
}
```

## 4. Single-Open Smooth Accordion

Use CSS Grid `0fr -> 1fr` so accordion items animate smoothly without hardcoded `max-height`:

```css
.jb-panel {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 0.45s cubic-bezier(0.22, 1, 0.36, 1);
}
.jb-item[data-open="true"] .jb-panel {
  grid-template-rows: 1fr;
}
.jb-panel > div {
  overflow: hidden;
}
```
