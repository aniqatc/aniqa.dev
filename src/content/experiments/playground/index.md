---
title: Playground
type: Full stack
stack: Sass / Tailwind / JS / Webpack / Node / Express / MongoDB
released: 2023-12
live: playground.aniqa.dev
repo: playground
updated: 2026-10
screenshotAlt: 'The Playground home page in dark mode: the headline “Seven small apps. One big playground.”, an index of the widgets with their like counts, and a GitHub activity grid.'
summary: Eight independent widgets, from a graphing calculator to a community bookmark board, each built to practice a different part of full-stack development.
---

## The widgets

1. **About**: what the playground is for, the stack and my GitHub activity grid.
2. **Calculator**: evaluates expressions, graphs functions and saves the result as a PNG.
3. **Digital footprint**: what a site can learn about you from your IP and browser, on a map.
4. **Task manager**: tasks with priorities, due dates, tags and archive.
5. **Financial markets**: currency rates and stocks with 7-day charts.
6. **Lottery history**: search 20+ years of Powerball and Mega Millions draws for your numbers.
7. **Repo card**: any GitHub repo as a card with its stats, saved as an image.
8. **Community bookmarks**: a shared board where anyone can add a link. Each one automatically gets a title, a description and topic tags, and people can like their favorites.

## Notes

Each widget was meant to have the features of a full-sized project, and fitting eight of them into one site made me think hard about structure and how to design something like this. Each widget got its own folder, loaded with Webpack.

Free API tiers don't allow enough requests for every visitor, so a scheduled job refreshes stocks and currencies each weekday and lottery results monthly, and saves them to MongoDB.

Every submitted bookmark gets scraped for a title and description, checked against Google Safe Browsing, tagged by topic, and run through a profanity filter before it shows up, with a clear message for every way it can fail.

There are no accounts. Each visitor gets a random ID stored in their browser, which keeps their tasks and likes tied to them. Likes are capped at five per visitor and cached, so they don't trigger repeat requests.

Every widget announces its changes to screen readers, from toggles and likes to calculator and lottery results and form errors.

In 2026 I redesigned it with shared design tokens, one card shell and a 12-column grid, without changing how any widget works.
