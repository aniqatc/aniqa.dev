---
title: Valorant
type: Landing page
stack: HTML / CSS / JS
released: 2022-11
releasedOrder: 1 # my first landing page
live: valorant.aniqa.dev
repo: valorant
updated: 2024-08
summary: A fan landing page for Valorant’s agents and maps, with light and dark themes and a quick quiz that matches you to an agent role.
screenshotAlt: 'The Valorant fan page in light mode: a grid of map cards from Lotus to Breeze, and an Agents banner with character art and a Find Your Match button.'
---

## Notes

This was my first landing page. I picked Valorant because it was my favorite game at the time, and it still is as I reflect on this in 2026. It also has so many different characters, which make it perfect to practice layouts with.

The 24 agent cards sit in a CSS grid with auto-fit and minmax, so they reflow to fit any screen without a breakpoint for each size. For the light and dark themes, I put every color in a CSS variable, so the toggle only has to swap one class.

Phones don't show hover styles when you tap, so I added an empty touchstart listener as a workaround. Since making this, I've learned that it's not a good practice, but I'm leaving it in as a reminder.
