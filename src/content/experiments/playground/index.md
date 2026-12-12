---
title: Playground
type: Full stack
stack: Sass / Tailwind / JS / Webpack / Node / Express / MongoDB
released: 2023-12
live: playground.aniqa.dev
repo: playground
updated: 2026-10
screenshotAlt: 'The Playground home page in dark mode: the headline “Seven small apps. One big playground.”, an index of the widgets with their like counts, and a GitHub activity grid.'
summary: Eight independent widgets, from a graphing calculator to a community bookmark board, each built to practise a different part of full-stack development.
---

## The widgets

1. **About**: what the playground is for, the stack and my GitHub activity grid.
2. **Calculator**: evaluates expressions, graphs functions and saves the result as a PNG.
3. **Digital footprint**: what a site can learn about you from your IP and browser, on a map.
4. **Task manager**: tasks with priorities, due dates, tags and archive.
5. **Financial markets**: currency rates and stocks with 7-day charts.
6. **Lottery history**: search 20+ years of Powerball and Mega Millions draws for your numbers.
7. **Repo card**: any GitHub repo as a card with its stats, saved as an image.
8. **Community bookmarks**: submit a link; it gets a title, description and topic tags, and people vote on it.

## Notes

1. I wanted each widget to have the features of a full-sized project, and fitting eight of them into one site made me think hard about structure. Each widget got its own folder, loaded with Webpack.
2. Free API tiers don't allow enough requests for every visitor, so a scheduled job refreshes stocks and currencies each weekday and lottery results monthly, and saves them to MongoDB.
3. Every submitted bookmark gets scraped for a title and description, checked against Google Safe Browsing, tagged by topic, and run through a profanity filter before it shows up.
4. There are no accounts. Each visitor gets a random ID stored in their browser, which keeps their tasks and bookmark likes tied to them. Likes are capped at five per visitor and cached so they don't trigger repeat requests.
