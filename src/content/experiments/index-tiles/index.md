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
summary: Sixteen tiles that each use their index number to set their own color, angle, corner radius and spin timing.
---

## Notes

All sixteen tiles share the same CSS. The only thing that's different is one custom property, `--i`, their index, and `calc()` turns it into a different hue, angle, corner radius and spin timing for each tile. Changing a shared value updates all sixteen at once.

I first made this on [CodePen](https://codepen.io/aniqatc/pen/dywwaWR). When I added it to the lab, I made the values adjustable and added the details for each tile, so you can pick one and see the math behind its style.
