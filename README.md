<div align="center">

# JellyBeauty

**An open-source Agent Skill that gives *any* website a glossy, squishy, spring-animated, alive look.**

*Inspired by [Jellico](https://jellico.vercel.app/) · Compatible with every major AI coding agent*

[![Agent Skills](https://img.shields.io/badge/Agent_Skills-Standard-ef1f52?style=for-the-badge)](https://agentskills.io)
[![Zero Dependencies](https://img.shields.io/badge/Dependencies-Zero-00b096?style=for-the-badge)](#-whats-inside)
[![License: MIT](https://img.shields.io/badge/License-MIT-8f35e6?style=for-the-badge)](./LICENSE)

</div>

---

## Why JellyBeauty?

Most AI-generated websites look the same: flat boxes, stiff transitions, generic Tailwind cards, and robotic copy.

**JellyBeauty** teaches your AI coding agent a complete, framework-agnostic design & motion system:

- **Living 4-Token Color Engine** — Smooth `0.85s` `@property` transitions across `--milk`, `--ink`, `--jelly`, and `--word` with **10 curated palettes** + automatic `oklch` brand-hue derivation.
- **Glossy `.jb-goo` Surfaces** — Layered `oklab` gradients, inner rims, and specular top glints instead of flat `1px` borders.
- **33-Point `--boing` Spring Physics** — Tactile squash-and-stretch buttons (`scale(1.05, 0.95)` hover, `scale(1.12, 0.84)` press) and smooth `0fr -> 1fr` accordions.
- **Pointer-Reactive 2D Canvas Blob** — Zero-dependency soft-body jelly mascot ([`resources/jelly-blob.js`](./resources/jelly-blob.js)) you can poke, stretch, and pull droplets off—automatically synced to CSS theme variables and `prefers-reduced-motion`.
- **Plainspoken Storytelling & Copy** — Anti-jargon layout & microcopy rules so the words feel as human as the UI.

---

## 10 Built-In Palettes

| Theme | `--milk` | `--ink` | `--jelly` | Vibe |
| :--- | :--- | :--- | :--- | :--- |
| `rose` | `#ff9fb2` | `#57061f` | `#ef1f52` | Bold & playful |
| `sky` | `#8ec5ff` | `#052a55` | `#0b7df0` | Crisp & airy |
| `mint` | `#7adfc8` | `#00382f` | `#00b096` | Fresh & calm |
| `lavender` | `#c9a2ff` | `#2f0c5e` | `#8f35e6` | Dreamy & creative |
| `caramel` | `#dfa27c` | `#3d1508` | `#8b3a12` | Warm & artisanal |
| `sunny` | `#ffd14a` | `#4a3300` | `#eaa800` | Bright & cheerful |
| `tangerine` | `#ffb066` | `#571d00` | `#f76a00` | Energetic & punchy |
| `matcha` | `#b8e89e` | `#16380a` | `#4b9e22` | Organic & grounded |
| `berry` | `#241238` | `#fff4ff` | `#e938c2` | Dark neon & rich |
| `cloud` | `#fff4f5` | `#57061f` | `#ef1f52` | Clean light canvas |

---

## Install on Any Agent

JellyBeauty follows the open [Agent Skills](https://agentskills.io) specification, so it works across **Claude Code, Codex CLI, Cursor, Antigravity, Gemini CLI, Windsurf, GitHub Copilot, and OpenCode**.

### Option 1: Universal `skills` CLI (Recommended)

```bash
npx skills add orbit-omen/jellybeauty
```

### Option 2: Direct Clone for Your Agent

| Agent | Install Command |
| :--- | :--- |
| **Universal (Project-Local)** | `gh repo clone orbit-omen/jellybeauty .agents/skills/jellybeauty` |
| **Claude Code** | `gh repo clone orbit-omen/jellybeauty ~/.claude/skills/jellybeauty` |
| **Codex CLI** | `gh repo clone orbit-omen/jellybeauty ~/.codex/skills/jellybeauty` |
| **Cursor** | `gh repo clone orbit-omen/jellybeauty ~/.cursor/skills/jellybeauty` |
| **Gemini CLI** | `gh repo clone orbit-omen/jellybeauty ~/.gemini/skills/jellybeauty` |
| **Antigravity** | `gh repo clone orbit-omen/jellybeauty ~/.gemini/config/skills/jellybeauty` |

Once installed, just ask your agent:
> *"Use the `jellybeauty` skill to redesign this page."*

---

## Try the Live Demo

Open [`examples/demo.html`](./examples/demo.html) directly in any browser—no build step required—to poke the interactive jelly blob, switch all 10 palettes live, test `--boing` squishy buttons, and toggle `Hold still`.

```html
<!doctype html>
<html lang="en" data-theme="rose">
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

---

## What's Inside

```text
jellybeauty/
├── SKILL.md                         # Universal Agent Skill instructions
├── README.md                        # You are here
├── LICENSE                          # MIT License
├── examples/
│   └── demo.html                    # Zero-build interactive live showcase
├── references/
│   ├── design-tokens.md             # Typography, palettes, clamp() scales, radii
│   ├── surfaces-and-motion.md       # .jb-goo recipes, --boing spring, oklch generator
│   ├── section-patterns.md          # Sticky nav, hero, alternating rows, accordion
│   ├── ux-and-copy-breakdown.md     # Anti-jargon UX & copywriting playbook
│   └── prompt-pack.md               # Reusable UI, copy & agent prompts
└── resources/
    ├── jellybeauty-tokens.css       # @property tokens, 10 themes, --boing, .jb-goo, .jb-fat
    ├── goo-surface.svg              # Reusable SVG glossy pill overlay
    └── jelly-blob.js                # Zero-dependency pointer-reactive 2D Canvas blob
```

## License

[MIT](./LICENSE)
