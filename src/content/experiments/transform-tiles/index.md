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
summary: Twelve animated squares show what each CSS transform does. Pause them, change the speed or perspective, and hover or focus a tile to read its current value.
---

## Notes

1. I wanted to see what each CSS transform actually does. The dashed square marks where a tile starts, so it's easy to compare as it moves, stretches or turns.
2. Each tile runs through its original keyframes with the Web Animations API, so the readout can follow along and show its current transform.
3. Hover or focus a tile to pause it and read its value. Perspective only changes the last two tiles, and changing it keeps them where they were instead of jumping back to the start.
4. Pause stops every tile at once, and Speed slows them all down.
