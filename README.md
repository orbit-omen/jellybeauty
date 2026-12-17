# JellyBeauty

An open-source Agent Skill for giving any website a **tactile, glossy, spring-animated, alive** look—inspired by [Jellico](https://jellico.vercel.app/).

## What's Inside

- **[SKILL.md](./SKILL.md)** — Main agent skill instructions (`name: jellybeauty`).
- **Design & Motion References (`references/`):**
  - [design-tokens.md](./references/design-tokens.md) — Typography (`Bagel Fat One` + `Figtree Variable`), dynamic 4-token `@property` palettes, fluid `clamp()` scales, and border radii.
  - [surfaces-and-motion.md](./references/surfaces-and-motion.md) — Glossy `oklab` `.goo` SVG pill recipes, 33-point `--boing` spring curve, and custom `oklch` brand-hue derivation.
  - [section-patterns.md](./references/section-patterns.md) — Responsive CSS grids for sticky pill navs, `100svh` heroes, alternating scenario rows, and smooth `0fr -> 1fr` accordions.
  - [ux-and-copy-breakdown.md](./references/ux-and-copy-breakdown.md) — UX mechanics and plainspoken, anti-jargon copywriting rules.
  - [prompt-pack.md](./references/prompt-pack.md) — Reusable prompts for UI, copy, and agent behavior.
- **Drop-In Resources (`resources/`):**
  - [jellybeauty-tokens.css](./resources/jellybeauty-tokens.css) — `@property` tokens, 10 curated palettes (`rose`, `sky`, `mint`, `lavender`, `caramel`, `sunny`, `tangerine`, `matcha`, `berry`, `cloud`), `--boing` curve, `.jb-goo`, `.jb-fat`, and reduced-motion rules.
  - [goo-surface.svg](./resources/goo-surface.svg) — Reusable SVG glossy pill overlay template.
  - [jelly-blob.js](./resources/jelly-blob.js) — Zero-dependency pointer-reactive 2D Canvas soft-body jelly blob (supports hover, poke, drag/stretch, droplet splitting, and `Hold still` reduced-motion).

## Install

### With `skills` CLI
```bash
npx skills add orbit-omen/jellybeauty
```

### Clone into a project or global skills folder
```bash
# Project-local
gh repo clone orbit-omen/jellybeauty .agents/skills/jellybeauty

# Or global (Antigravity)
gh repo clone orbit-omen/jellybeauty ~/.gemini/config/skills/jellybeauty
```

## Quick Start (Drop-In)

```html
<html data-theme="rose">
  <head>
    <link rel="stylesheet" href="resources/jellybeauty-tokens.css" />
  </head>
  <body>
    <canvas data-jelly-blob width="360" height="360"></canvas>
    <button class="jb-fat" onclick="document.documentElement.dataset.theme = 'sky'">
      Swap theme
    </button>
    <script src="resources/jelly-blob.js"></script>
  </body>
</html>
```

## License

See [LICENSE](./LICENSE).
