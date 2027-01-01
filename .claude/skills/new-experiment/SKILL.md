---
name: new-experiment
description: Add an experiment to the aniqa.dev lab, either one that links out to its own site (a lab note) or one that runs on the page (a canvas, p5.js, Three.js or CSS art sketch, or a CSS / JS study with controls), with npm run new, its notes and its screenshot. Use when the user wants to add something to the lab, start a sketch or experiment, or runs /new-experiment <repo, title or idea>.
---

# New experiment (lab)

An experiment is a folder, `src/content/experiments/<slug>/`. There are two kinds:

| Kind                             | Files                                                       | Its page shows                                | Screenshot shows on                |
| -------------------------------- | ----------------------------------------------------------- | --------------------------------------------- | ---------------------------------- |
| **Links out** (like World Clock) | `index.md`, `screenshot.png`                                | Lab note with Live / Code links               | Lab hover preview and the lab note |
| **Runs on the page**             | `index.md`, `screenshot.png`, `sketch.ts` or `sketch.astro` | The sketch, with Pause / Restart / Fullscreen | Lab hover preview only             |
| **A study** (runs on the page)   | `index.md`, `screenshot.png`, `sketch.astro`                | The study in a stage that grows to fit it     | Lab hover preview only             |

Every lab entry has the same header (Made / Type / Stack / Links under the lede). Optional fields: `v1` (the first version's full URL, like a CodePen, shown as v1 ↗ in Links), `themes: true` (the sketch works in both moods, so its stage follows the site's light / dark button; set it on every study and CSS art piece built from the colour tokens, or it stays light at night) and `headsUp` (a "Before you start" box, rare).

Every experiment gets a screenshot (`npm run screenshots`), also used for its share card. `npm run new` copies the matching `templates/experiment*/` folder.

## 1. Which kind?

Ask unless it's clear:

- **Something that lives on its own site or repo:** links out. Go to section 2.
- **Something to build and show here:** runs on the page. Ask which tool, then go to section 3.
  - `canvas`: plain canvas, no libraries.
  - `p5`: p5.js.
  - `three`: Three.js.
  - `css`: CSS art.
  - `study`: one idea with controls (type `CSS study` or `JS study`). Its stage grows to fit it (`stage: fit`) and has no Fullscreen. Build it from the shared parts in `src/styles/demo.css`; `experiments/word-cycle` shows one.

## 2. Links out

Gather the facts from GitHub, as in the new-project skill (`gh api repos/aniqatc/<repo>`, its README and commits): title, type, stack, released, updated, live and repo.

```bash
npm run new -- --yes --kind experiment --sketch none --title "World Clock" --type Dashboard \
  --stack "JS / Moment Timezone / SVG" --released 2023-10 --updated 2026-10 --live clock.aniqa.dev \
  --repo world-clock --summary "…"
```

Then fill `index.md`. **Every word is Aniqa's.** Don't write the summary, blurb, hint or notes for her. Ask her for them (she can dictate), and use her words as she gives them, fixing typos only. Until she has, fill each with a `[bracketed note for Aniqa]` saying what goes there, with the facts you found (from the README, commits and so on) inside the note so she has them to hand. The shape: one `## Notes` section of at most three short paragraphs (no numbers) (each a sentence or two: something to try, a detail people would miss, or how it was built), and no other headings. Anything longer goes in a post, in her words, linked with `story:`. "Don't invent facts" from the new-project skill applies.

Go to section 4.

## 3. Runs on the page

```bash
npm run new -- --yes --kind experiment --sketch p5 --title "Zayn's Garden" --summary "…"
```

This creates `index.md` and a starter sketch that already runs. The starter is `templates/experiment-<tool>/sketch.ts` for canvas, p5 and Three.js, or `sketch.astro` for CSS art.

1. **Install the library if needed** (the script says so): `npm i p5 && npm i -D @types/p5`, or `npm i three && npm i -D @types/three`. Then restart the dev server (`astro dev stop`, `astro dev --background`). Vite won't serve a newly installed package until it restarts.
2. **Build the sketch with the user.**
   - **`sketch.ts`:** exports `start(stage)` (contract in `src/lib/sketch.ts`). It draws into `stage`, sizes to `stage.clientWidth` / `clientHeight`, handles resizes with a ResizeObserver, and returns `stop`. Return `pause`, `resume` and `restart` too, and those buttons appear. The starter in `templates/experiment-<tool>/sketch.ts` is a working example.
   - **`sketch.astro`:** plain HTML and a `<style>` block, rendered into the stage. A study's script goes in a `<script>` using `onPage()`, and looks for its own `[data-study="<slug>"]` first so it does nothing on other pages.
   - **Colours:** read them from the stage with `colours(stage)` (`src/lib/sketch.ts`), not from the page, so the sketch follows the lab theme and Night. With `themes: true`, return `recolor()` to read them again and redraw. CSS art and studies use `var(--bg)`, `var(--fg)`, `var(--accent)` and follow on their own.
   - **Extra files:** shaders and helpers can sit in the same folder.
3. **Fill in `index.md`:** `hint` (one line shown under the stage, like "Move to stir · click to scatter"), `summary`, and one `## Notes` section of at most three short paragraphs (no numbers) (each a sentence or two: something to try, a detail people would miss, or how it was built), and no other headings. Anything longer goes in a post, in her words, linked with `story:`. If it started somewhere else (a CodePen), set `v1` to that URL (it shows as v1 ↗ in Links). **Every word is Aniqa's.** Don't write the summary, blurb, hint or notes for her. Ask her for them (she can dictate), and use her words as she gives them, fixing typos only. Until she has, fill each with a `[bracketed note for Aniqa]` saying what goes there, with the facts you found (from the README, commits and so on) inside the note so she has them to hand.

## 4. Take the screenshot

Run `npm run screenshots -- <slug>`. A lab note is shot from its live site at 1440 × 900 in light mode; a sketch or study is shot from its own stage on the dev server. Look at `screenshot.png`: if the site has its own theme toggle, a banner or a loading state in the shot, add an override for it in `OVERRIDES` in `scripts/screenshots.mjs` and run it again. Then write `screenshotAlt` in `index.md`: what's on screen, one sentence. A lab note without a screenshot or alt text fails the build.

Then draw `drawing.svg`, the entry's picture on the Lab, in the same style as the others (AGENTS.md, Drawings): open two or three existing ones first and match them. Until it's there the Lab shows a blank page.

## 5. Check

1. Run `npm run og` to make the entry's link-preview card (it uses the screenshot), then `npm run build`.
2. With the dev server running, open `/lab/<slug>` and screenshot it with Playwright.
   - **For a sketch:** check that it draws, that Pause / Play and Restart work, that Fullscreen opens and Esc closes it, and that it starts paused on a still frame with reduced motion (Playwright `reducedMotion: 'reduce'`).
   - **For a study:** check that the stage fits it at desktop and phone widths, that every control works by keyboard, and with `themes: true` that it reads well on Night.
3. On `/lab`, hover the new row and check the screenshot appears.
4. **Not ready yet:** add `draft: true` to `index.md` to keep it out of the lab. `npm run screenshots` skips drafts unless you name them (`npm run screenshots -- <slug>`).

Tell the user what you built, what's still a placeholder, and where. Don't commit unless they ask; when they do, use no Claude co-author line.

## Keep it short

A lab entry is one paragraph: what it is and what you can do with it. If there's more to say (how it was built, what
was hard), that's a post: suggest one to Aniqa (the **new-post** skill, in her words) and set `story: <post slug>` on
the entry so it ends with "How I made it →". Entries with `sketch.ts` / `sketch.astro` list under Sketches on /lab,
the rest under Sites.

