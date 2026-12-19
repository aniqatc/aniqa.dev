---
title: Transform Tiles
type: CSS study
stack: CSS transforms / Web Animations API
released: 2023-10
updated: 2026-11
stage: fit
themes: true
v1: https://codepen.io/aniqatc/pen/gOqpYGz
hint: Hover or focus a tile to pause it · adjust speed and perspective
screenshotAlt: 'Transform Tiles in Day mode: the first eight coloured squares appear in four-column rows, showing translate, scale and rotate transforms with their starting positions and transform origins marked.'
summary: Twelve animated squares that each show one CSS transform, with a readout of its current value.
---

## Notes

CSS transforms are easier to understand when you can see them, so I made each tile here show one. The dashed square marks where it started, which makes it easy to see how far it moved, stretched or turned.

I first made this on [CodePen](https://codepen.io/aniqatc/pen/gOqpYGz). When I added it to the lab, I switched the animations to the Web Animations API so each tile can show its current value as it moves. You can hover or focus a tile to pause it and read it.

Perspective only affects the last two tiles, and changing it doesn't restart them. If you have reduced motion on, the tiles start paused so you can still see each transform.
