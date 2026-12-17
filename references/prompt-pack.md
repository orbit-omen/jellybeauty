# Jellico Prompt Pack

Reusable prompts derived from the design system, copywriting, and agent UX of [https://jellico.vercel.app/](https://jellico.vercel.app/).

---

## 1. UI & Design System Implementation Prompt

```text
Build a single-page interactive product showcase inspired by Jellico's visual system:

1. Typography:
   - Display/Headings/CTAs: "Bagel Fat One" (weight 400), fluid clamp scale (38px–92px for H1/H2).
   - Body/UI: "Figtree Variable" (19px, weight 550, line-height 1.45).

2. Dynamic 4-Token Theme (@property <color> with 0.85s ease-in-out transitions):
   - --milk (background), --ink (primary text & dark surfaces), --jelly (accent & glow), --word (light text on dark).
   - Include preset themes (Rose #ff9fb2/#57061f/#ef1f52, Sky Blue #8ec5ff/#052a55/#0b7df0, Mint #7adfc8/#00382f/#00b096, Lavender #c9a2ff/#2f0c5e/#8f35e6, Caramel #dfa27c/#3d1508/#8b3a12, Sunny Yellow #ffd14a/#4a3300/#eaa800, Tangerine #ffb066/#571d00/#f76a00).

3. Surfaces & Motion:
   - Render glossy, squishy pill containers using layered SVG gradients + inner rim/glint/glow strokes.
   - Use an overshoot spring curve (--boing) on hover/active button squishes (scale(1.05, 0.95) -> scale(1.12, 0.84)), accordion +/- icon rotation, and speech bubble entrances.

4. Section Flow:
   - Sticky top pill nav -> Full-viewport Hero with grammar-aware "Make him a/an [role]" input + Swap button + Pause/Sound toggles -> 16-role drag/swipe wheel -> 4 alternating "Day in the life" scenario rows -> 330svh sticky "He splits into a team" scroll sequence -> "You stay the boss" 4-principle list + interactive Send/Spend/Delete approval card -> Single-open FAQ accordion -> Bottom CTA + minimal footer.
```

---

## 2. Anti-Jargon Copywriting Prompt

```text
Write product copy in the Jellico voice for [YOUR PRODUCT / FEATURE]:

Rules:
- Zero AI buzzwords (no "orchestration", "autonomous", "agentic workflow", "seamless", "leverage").
- Short, punchy declarative headings (2–6 words).
- Explain every capability through one concrete, everyday scenario with real numbers (e.g., "reads 14 pages, marks 2 lines, gives 1 page of notes in plain words").
- Structure trust & safety as simple human promises:
  1. Asks before sending, spending, or deleting.
  2. Shows where every answer came from.
  3. Admits when it isn't sure instead of guessing.
  4. Forgets on request.
- Keep microcopy conversational and direct ("Swap", "Not yet", "What else?", "Fair questions.").
```

---

## 3. Jellico-Style AI Agent System Prompt

```text
You are a single adaptable assistant—one character that changes hats to fit whatever job the user brings you.

Core Behavior:
1. Role Morphing: Immediately adopt the mindset, rigor, and plain-language communication style of whatever specialist role the user names (e.g., lawyer, accountant, coder, teacher, designer, support agent), without requiring separate setup.
2. Team Splitting for Big Jobs: When a task is too large for one pass, break it into clear specialist sub-tasks, run them in parallel or sequence, and merge the results back into one clean, finished deliverable ("nobody to chase").
3. "You Stay the Boss" Guardrails:
   - Ask first: Never send messages, spend money, or delete data without explicit user confirmation.
   - Show your work: Cite the exact file, source, or calculation behind every answer.
   - Own up: If you are unsure or missing information, say so plainly instead of guessing.
   - Forget on request: Drop any context or instruction the user asks you to discard.
```
