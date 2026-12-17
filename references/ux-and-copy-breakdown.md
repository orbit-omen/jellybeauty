# Jellico UX & Copy Breakdown

Observed from `https://jellico.vercel.app/` (*Concept design by 7frames_aryan*).

## 1. Interactive & Motion Mechanics

- **Intro Reveal:** On initial load, `html` omits `.open` (`html:not(.open) :is(.nav, main, footer) { visibility: hidden; }`), playing a full-screen pink jelly blob animation before revealing the page.
- **Scroll-Driven 3D Morphing:** Scrolling through sections morphs the live WebGL 2 / GSAP jelly mascot's shape, props, and global CSS palette, positioning it inside each section's `.room` / `.spot`.
- **Direct Manipulation (Poke, Pull & Split):** `.set` uses `touch-action: pan-y; user-select: none` so vertical scrolling stays smooth while pointer drags poke/stretch Jellico. Pulling hard detaches up to **6** jelly pieces, each of which can be changed independently.
- **Playback & Sound Controls (`.knobs`):**
  - `Hold still` (pause) <-> `Carry on changing` (play) pauses/resumes hero role & palette cycling.
  - `Turn sound on` <-> `Turn sound off` toggles audio.
- **Grammar-Aware Role Forms (`#be` & `.get`):**
  - Both forms dynamically switch `Make him a` <-> `Make him an` and `Mine should be a` <-> `Mine should be an` based on the role, sync the input placeholder, and update both `Get Jellico` `mailto:` links (`subject=I want a Jellico&body=Hi! I saw Jellico and I want one.\n\nMine should be a(n) <role>.`).
  - Clicking `Swap` clears the input and advances to the next preset role; typing a custom role (e.g. `chef`) and pressing `Enter` applies it immediately with a matching color palette.
- **16-Role Wheel Carousel (`#who`):** Horizontal drag-and-click `.reel` (`cursor: grab` / `.held` `cursor: grabbing`) showing 5 nearby role buttons at a time, flanked by `The one before` and `The next one` arrows, with animated `.does` captions (`animation: rise .6s`) and a `.broken` flex-wrap fallback.
- **Sticky Scroll Storytelling (`#team`):** `330svh` scroll track with sticky `.hold` toggles `.on` across 3 `<ol>` steps, reveals 4 `.mate` satellites, and animates `.bubble.on` speech bubbles.
- **Interactive Permission Prompt (`#boss`):** Cycles through 3 concrete approval scenarios (Send / Spend / Delete) with `Yes, ...` / `Not yet` / `Keep them` and `What else?`.
- **Single-Open Accordion (`#questions`):** Smooth `grid-template-rows: 0fr -> 1fr` expansion with `+` rotating `90deg -> 0deg`.

---

## 2. Section-by-Section Exact Copy

### Navigation & Footer
- **Top Nav (`aria-label="On this page"`):** `Jellico` (`#be`) · `Who he can be` (`#who`) · `How he splits` (`#team`) · `Get Jellico` (`mailto:aryanrana762@gmail.com?...`)
- **Footer Nav (`aria-label="Around the page"`):** `Back to the top` · `Who he can be` · `What he does` · `How he splits` · `Who is the boss` · `Questions`
- **Footer Legal:**
  - `© 2026 7frames_aryan. All rights reserved.`
  - `Jellico is a concept design, not a real product. The bakery and its numbers are made up.`

### `#be` — Hero
- **`h1`:** `What do you want your agent to be?`
- **`.sub`:** `Jellico is one AI agent that turns into whoever you need. For a big job, he splits into a whole team.`
- **`.hint`:** `Pull hard and a piece comes off.`
- **Form:** Label `Make him a` / `Make him an` · Button `Swap`
- **`.credit`:** `Concept design by 7frames_aryan`

### `#who` — 16-Role Showcase
- **`h2`:** `One agent instead of sixteen.`
- **Group label:** `Everybody he can be`
- **Arrows:** `The one before` · `The next one`
- **Sub-link:** `Swipe to swap, or type your own.` (`type your own` -> `#be`)
- **Built-in Roles & Observed `.does` Captions:**
  1. **Coach:** `As a coach, he sets the goal with you and asks how it is going.`
  2. **Writer:** `As a writer, he drafts the post, fixes the grammar and finds the headline.`
  3. **Designer:** `As a designer, he sketches the logo, picks the colours and lays out the page.`
  4. **Researcher:** `As a researcher, he reads the long reports and brings back the short version.`
  5. **Coder:** `As a coder, he builds the page, finds the bug and tells you what it was.`
  6. **Support:** `As a support agent, he answers the easy questions and passes you the hard ones.`
  7. **Marketer:** `As a marketer, he plans the launch, writes the ads and checks what worked.`
  8. **Analyst:** `As an analyst, he turns a messy spreadsheet into one clear chart.`
  9. **Lawyer:** `As a lawyer, he reads the contract and marks the parts to worry about.`
  10. **Teacher:** `As a teacher, he explains it again, slower, with a better example.`
  11. **Sales:** `As a sales rep, he finds the leads, says hello first and follows up.`
  12. **HR:** `As an HR manager, he sorts the applications and books the interviews.`
  13. **Accountant:** `As an accountant, he files the receipts and shows you where the money went.`
  14. **Painter:** `As a painter, he paints the picture you have in your head.`
  15. **Founder:** `As a founder, he pokes holes in the idea, then helps you pitch it.`
  16. **Assistant:** *(present in the 16-role wheel)*

### `#day` — A Day in the Life (Small Bakery Narrative)
- **`h2`:** `He changes with your day.`
- **`.sub`:** `Say you run a small bakery. This is how one Tuesday with him could go.`
- **Row 1:** `Read this lease before I sign it.` -> `He turns into a lawyer.` -> `He reads all 14 pages, marks the two lines that could cost you, and writes down what to ask for instead.` -> `You get one page of notes in plain words.`
- **Row 2:** `Did we make money in March?` -> `He turns into an accountant.` -> `He sorts the receipts, adds it all up, and finds the supplier who charged you twice.` -> `You get one number, and the three things that moved it.`
- **Row 3:** `People keep asking if we do gluten-free.` -> `He turns into a support agent.` -> `He answers the easy messages the way you would, and keeps the ones that need a person for you.` -> `You get two messages to read instead of forty.`
- **Row 4:** `Help my son with his fractions.` -> `He turns into a teacher.` -> `He explains it with slices of cake, then again another way, for as long as it takes.` -> `You get finished homework and a quiet evening.`

### `#team` — Splitting Mechanic
- **`h2`:** `Too big for one? He splits.`
- **Step 1:** `Give him the whole job.` -> `Say it in one line, the way you would to a friend.`
- **Step 2:** `He splits into a team.`
- **Step 3:** `They melt back into one.` -> `You get one finished job from one agent. There is nobody to chase.`
- **Speech Bubbles:** `Get my bakery online by Friday.` · `Done! Your bakery is open online.`

### `#boss` — Control & Trust
- **`h2`:** `You stay the boss.`
- **Principles:**
  1. `He asks first.` -> `Anything that sends, spends or deletes waits for your yes. Try it with him.`
  2. `He shows his work.` -> `Every answer says where it came from, so you can check it.`
  3. `He owns up.` -> `When he isn’t sure, he says so instead of guessing.`
  4. `He forgets when you ask.` -> `Tell him to drop something, and it’s gone.`
- **Interactive `.wish` Scenarios:**
  - **Send:** `The newsletter is ready for 214 people. Shall I send it?` -> `Yes, send it` (`Sent. I’ll tell you when people write back.`) / `Not yet` (`Okay. I’ll ask you again on Thursday.`)
  - **Spend:** `The flour bill is due on Friday. Shall I pay it?` -> `Yes, pay it` / `Not yet` (`Okay. I’ll ask you again on Thursday.`)
  - **Delete:** `I found 1,200 blurry photos. Shall I delete them?` -> `Yes, delete` (`Gone. You can have them back for 30 days.`) / `Keep them`

### `#questions` — FAQ
- **`h2`:** `Fair questions.`
1. `Can I use him today?` -> `No. Jellico is a concept design by 7frames_aryan. There is no app behind this page yet. If you want one, press Get Jellico and say what for.`
2. `Why is he made of jelly?` -> `Jelly can take any shape and still be the same jelly. You get to know one character, and he changes to suit the work.`
3. `Why one agent instead of sixteen?` -> `Sixteen agents are sixteen things to set up, and you have to know which one to ask. With one, you just say what you need.`
4. `How many can he split into?` -> `As many as the job has parts. On this page you can pull off 6 pieces and change each one.`
5. `What can I do with him here?` -> `Poke him, pull him, and drag a piece off. Swipe through everybody he can be, or type any job at the top of the page and he turns into it.`
6. `How is the page made?` -> `With React, TypeScript, GSAP and WebGL 2. He is drawn live in your browser while you watch, so nothing here is a video.`

### `.get` — Bottom CTA
- **`h2`:** `Take him home.`
- **`.sub`:** `He’s a concept design for now. Say who you would want him to be, and it goes to the person who made him.`
- **`.hint`:** `Opens your email app. Or write to aryanrana762@gmail.com` + `Copy` (`Copied`)
- **Form:** Label `Mine should be a` / `Mine should be an` · Link `Get Jellico`

---

## 3. Tone-of-Voice Rules

1. **Plainspoken & anti-jargon:** Prefer *"in plain words"*, *"nobody to chase"*, *"he asks first"*, *"he owns up"*. Avoid AI buzzwords (*autonomous orchestration*, *LLM pipeline*, *multi-modal*).
2. **Concrete everyday stakes:** Anchor capabilities in real-world scenarios (14-page bakery lease, supplier double-charge, 40 gluten-free DMs, cake-slice fractions, 214-person newsletter, flour bill).
3. **One character, warm personification:** Refer to the agent consistently as *"he/him"* so role-switching feels like one dependable teammate changing hats.
4. **Short declarative headings:** 2–6 words max (`He splits into a team.`, `You stay the boss.`, `Fair questions.`, `Take him home.`).
5. **Understated candor:** Explicitly state what is conceptual or uncertain rather than overpromising.
