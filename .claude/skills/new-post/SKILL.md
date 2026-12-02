---
name: new-post
description: Start or continue a post for aniqa.dev/writing from what Aniqa says or dictates, keeping her words, as a draft she can preview. Use when she wants to write a post, dictates thoughts for one, or runs /new-post <title or idea>.
---

# New post (Writing)

A post is a folder, `src/content/writing/<slug>/` (its slug can't match a review's: they share /writing/<slug>), with `index.md` (frontmatter, then Markdown) and any
pictures next to it. `npm run new -- --kind post` makes one from `templates/post/` as a **draft**: drafts show
on `npm run dev` and on Vercel preview links, never on aniqa.dev.

## The quick way (Aniqa talks, you set it up)

1. **Make the post.** From her title or idea:

   ```bash
   npm run new -- --kind post --yes --title "…" --summary "…" \
     [--series "Building Little Doors" --part 2] [--plug launching-little-doors] [--date YYYY-MM-DD]
   ```

   If the post already exists as an announced draft (`announce: true`), open that one instead.

2. **Put her words in.** She dictates; you tidy, you don't write:
   - Keep her sentences, her order and her phrasing. Remove false starts, repeats and filler; fix grammar
     and spelling. Don't add facts, examples, claims or flourishes she didn't say.
   - Where something's missing, leave a `[bracketed note]` for her rather than filling it in.
   - Headings (`##`) can come from what she's talking about; suggest them, she can rename them.
   - Hacker News doesn't want AI-written text, and readers spot it. The post must read as hers.
3. **Pictures and clips** she attaches go next to `index.md`: `![alt](./name.png)` with an _italic_ caption
   line under it, a `"note: caption"` title for a picture note, or a `"clip: /writing/<slug>/clip.mp4"` title for
   a looping clip (put clips in `public/writing/<slug>/`, H.264 about 960px wide, CRF 28).
4. **Leave `draft: true`.** Only remove it when she says the post is ready.
5. **Show her.** Committing and pushing the branch gives a Vercel preview link with the draft on it.
   Ask before pushing, every time.

## The hands-on way (she writes the file)

Tell her, if she asks:

- `npm run new -- --kind post --title "…"` (or `npm run new` and pick "post"), then write in
  `src/content/writing/<slug>/index.md` in any editor. `npm run dev` shows it at `/writing/<slug>`.
- From her phone: on GitHub, open `src/content/writing/`, "Add file → Create new file", name it
  `<slug>/index.md` and paste `templates/post/index.md` in to start from.
- When it's ready: delete `draft: true`, set `date:` to the day it goes up, run `npm run og` for its
  link-preview card.

## Fields

`title`, `summary` (under the title, in the list, link previews and RSS), `date`, optional `updated`, `tags` (a list like `[Swift, AppKit]`, reusing existing tags where they fit)
(e.g. "Swift · AppKit"), `series: { name, part }`, `announce` (a draft listed in its series as coming up),
`plug` (a launch post's or a project's slug: a small card for it at the end, one only), `launch` (makes it a
launch post: a card with Get it, Gift it and the product's own Loops sign-up; every field is in the template) and
`draft`. Three kinds of post: a one-off (none of these), a series part (`series`, usually with `plug` to the launch
post), and a launch post (`launch`).

## Check

`npm run build`, then look at `/writing`, the post, and the home page's Writing row on the dev server.
The feeds are `/rss.xml` (everything), `/writing/rss.xml` (posts and reviews) and `/lab/rss.xml`; drafts
never appear in them.
