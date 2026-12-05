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

## Notes

1. Scheduled data instead of live calls. Free API tiers allow too few requests for every visitor, so node-cron refreshes stocks and currencies each weekday and lottery results monthly into MongoDB.
2. Accounts without sign-up: a random ID in localStorage ties tasks and likes to each visitor.
3. Making user-submitted links safe. Each one is scraped with Cheerio, checked against Google Safe Browsing, tagged with natural and run through leo-profanity, with a clear message for every way it can fail.
