---
name: new-project
description: Add a portfolio project (Selected work) to aniqa.dev, with npm run new, the facts from the repo's README and her own words for the text, and its screenshot. Use when the user wants to add, write up or feature a project on the portfolio, or runs /new-project <repo or title>. For the lab, use new-experiment.
---

# New project (portfolio)

A project is a folder, `src/content/projects/<slug>/`, holding:

- `index.md`: frontmatter for the facts, `##` sections for the case study.
- `screenshot.png`: the live site in dark mode, shown on the case study, the portfolio hover preview and its share card, with `screenshotAlt` describing it.

`npm run new` copies `templates/project/` there and fills in the frontmatter. This skill gathers the facts, runs it, writes the case study and takes the screenshot. Lab entries go through the **new-experiment** skill instead.

## 1. Gather the facts

The user gives a repo name, a title or a link. From GitHub (the `gh` CLI is logged in as aniqatc):

```bash
gh api repos/aniqatc/<repo> --jq '{description, homepage, created_at, language}'
gh api repos/aniqatc/<repo>/readme --jq .content | base64 -d
gh api repos/aniqatc/<repo>/languages
gh api repos/aniqatc/<repo>/commits --jq '.[].commit.message' | head -40
```

From these, work out:

- **title**
- **type:** a label such as Web app, Dashboard, Full stack, CLI tool or Interactive.
- **stack:** 3–7 tools, " / " between them, most important first.
- **released:** the month it first went live. `created_at` is a fair default; ask if the README says otherwise.
- **updated:** the newest changelog month, if it was revisited.
- **live:** host only, from `homepage`.
- **repo**

## 2. Scaffold

```bash
npm run new -- --yes --kind project --title "Weather" --type Dashboard --stack "JS / Bootstrap / OpenWeather" \
  --released 2022-11 --updated 2026-10 --live weather.aniqa.dev --repo weather --blurb "…" --summary "…"
```

- **`order`:** set automatically, to the end of Selected work. Change it in `index.md` if the user wants it higher.
- **Not ready yet:** add `--draft` to keep it off the portfolio. `npm run screenshots` skips drafts unless you name them (`npm run screenshots -- <slug>`).

## 3. Write the case study

Replace the template text in `index.md`. **Every word is Aniqa's.** Don't write the summary, blurb, hint or notes for her. Ask her for them (she can dictate), and use her words as she gives them, fixing typos only. Until she has, fill each with a `[bracketed note for Aniqa]` saying what goes there, with the facts you found (from the README, commits and so on) inside the note so she has them to hand. The shape is below; `projects/rflect/index.md` shows it filled in.

- **Voice:** first person, plain and specific. Short sentences. British spelling: practise (verb), colour, neighbourhood, recognise.
- **blurb:** one line, about 15 words, for the card.
- **summary:** two sentences on what it is and what you can do with it. No hype.
- **Notes:** the only section. At most three short paragraphs, no numbers, each a sentence or two: something to try, a detail people would miss, or how it was built. Pick them from the README: a key feature, a technique and what it let the project do ("Sharded search data: the 42 MB city list split into 520 files, so the browser only downloads the one for what you're typing."), or the hardest problem and how it was solved. No Why, What I learned, Hardest part or Revisited headings.
- **story** (optional): the slug of a post about how she made it; the page ends with "How I made it →". The longer story (why, what she learned, later changes) goes there, in her own words, through the new-post skill.

**Don't invent facts.** If the README doesn't say, write a `[bracketed note for Aniqa]` and list those gaps in your reply. Fewer than three notes is fine.

## 4. Take the screenshot

Run `npm run screenshots -- <slug>`. It shoots the live site at 1440 × 900 in dark mode. Look at `screenshot.png`: if the site has its own theme toggle, a banner or a loading state in the shot, or should fall back to an image in its repo, add an override for it in `OVERRIDES` in `scripts/screenshots.mjs` and run it again. Then write `screenshotAlt` in `index.md`: what's on screen, one sentence. A missing screenshot or alt text fails the build.

## 5. Check

1. Run `npm run og` to make the entry's link-preview card (it uses the screenshot), then `npm run build`. The schema catches bad dates and missing fields, and a missing screenshot fails with the folder named.
2. With the dev server running, screenshot `/` (the row and its hover preview) and `/work/<slug>` with Playwright.
3. Tell the user what you filled in, what's still a placeholder, and where. If it was on "Now building" in `src/lib/now.ts`, remove it from `BUILDING`. Don't commit unless they ask; when they do, use no Claude co-author line.
