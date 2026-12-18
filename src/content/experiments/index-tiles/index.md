---
title: Index Tiles
type: CSS study
stack: CSS custom properties / calc()
released: 2023-10
updated: 2026-11
stage: fit
themes: true
v1: https://codepen.io/aniqatc/pen/dywwaWR
hint: Adjust a value · pick a tile
screenshotAlt: 'Index Tiles in Day mode with tile 7 selected: five variable sliders sit above a four-by-four grid and a sheet showing the tile’s CSS and calculated values.'
summary: Sixteen tiles use their index to set colour, angle, corner radius and spin timing. Adjust the shared values, pick a tile, and see how its properties are calculated.
---

## Notes

1. I wanted to see how one number could drive a bunch of CSS properties. Each tile gets its own `--i`, and `calc()` turns it into a hue, an angle, a corner radius and spin timing.
2. Change a shared value and all sixteen tiles update at once. Pick a tile to see the math behind its style.
