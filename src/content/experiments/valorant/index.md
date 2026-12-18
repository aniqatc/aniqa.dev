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

This was my first landing page. I picked Valorant because the game has such a strong look, which made it good practice for laying out a whole page.

The 24 agent cards sit in a CSS grid with auto-fit and minmax, so they reflow to fit any screen without a breakpoint for each size. For the light and dark themes, I put every color in a CSS variable, so the toggle only has to swap one class.

Phones don't show hover styles when you tap, but an empty touchstart listener fixes that.
