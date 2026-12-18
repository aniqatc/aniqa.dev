---
title: 100 Days of CSS
type: Challenge
stack: CSS / Sass / Webpack
released: 2023-10
live: css100.aniqa.dev
repo: css-100
summary: 'My version of the 100 Days of CSS challenge: one self-contained CSS piece a day.'
screenshotAlt: '100 Days of CSS: a grid of colourful tiles, each one a small CSS challenge, like a loading spinner, stacked “Hover me” buttons and a toggle switch.'
---

## Notes

1. I wanted to sharpen my CSS through pure CSS art, animation, 3D transforms and SVG. I got through 82 of the 100 days, mostly between October and December 2023, and wrote a README for each one with what I learned and what tripped me up.
2. Every day lives in its own folder and is wrapped in its own class, like `.day-001`, so styles never bleed from one day into the next.
3. A lot of days don't need JavaScript at all. Hidden radio buttons and checkboxes, styled labels and the `~` selector handle the tabs, toggles and buttons (days [19](https://github.com/aniqatc/css-100/tree/main/entries/019), [27](https://github.com/aniqatc/css-100/tree/main/entries/027) and [71](https://github.com/aniqatc/css-100/tree/main/entries/071)).
4. On [day 18](https://github.com/aniqatc/css-100/tree/main/entries/018) I couldn't figure out how the 3D flip worked, so I rebuilt it from the creator's code and took properties out one at a time until it clicked.
5. Some lessons were small surprises. Removing and re-adding a class doesn't replay an animation ([day 2](https://github.com/aniqatc/css-100/tree/main/entries/002)), and hidden elements still catch clicks until you set `pointer-events: none` ([day 13](https://github.com/aniqatc/css-100/tree/main/entries/013)).
