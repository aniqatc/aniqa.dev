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

1. This was my first landing page. I picked a game with a strong look to practice laying out a whole page.
2. The 24 agent cards use CSS Grid with auto-fit and minmax, so they reflow without a breakpoint for every screen. All the colors live in CSS variables, so the theme toggle only swaps one class.
3. An empty touchstart listener makes phones show hover styles when you tap.
