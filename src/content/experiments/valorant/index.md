---
title: Valorant
type: Landing page
stack: HTML / CSS / JS
released: 2022-11
live: valorant.aniqa.dev
repo: valorant
updated: 2024-08
summary: A fan landing page for Valorant’s agents and maps, with light and dark themes and a quick quiz that matches you to an agent role.
screenshotAlt: 'The Valorant fan page in light mode: a grid of map cards from Lotus to Breeze, and an Agents banner with character art and a Find Your Match button.'
---

## Notes

1. CSS Grid with auto-fit and minmax, so 24 agent cards reflow without a breakpoint for every screen size.
2. Theme colours in CSS variables, so the toggle swaps one class instead of restyling each element.
3. An empty touchstart listener, so phones apply hover styles when you tap.
