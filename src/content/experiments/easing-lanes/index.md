---
title: Easing Lanes
type: CSS study
stack: CSS transitions / SVG / JS
released: 2023-10
updated: 2026-12-06
themes: true
stage: fit
v1: https://codepen.io/aniqatc/pen/QWzoYMx
hint: Hover the lanes or press Play · drag the handles
screenshotAlt: 'Easing Lanes mid-race at a 3 second duration: lanes for No transition, Linear, Ease, Ease-out and Ease-in, each with its timing curve and a marker on it, and their dots spread out at different points along the track.'
summary: Seven dots cross the same distance in the same time. The only thing that changes is the transition-timing-function.
---

## Notes

Easing curves are hard to picture, so I lined up all seven timing functions side by side. Every dot moves with a plain CSS transition, and JavaScript only draws the curves and the marker on each one.

I first made this on [CodePen](https://codepen.io/aniqatc/pen/QWzoYMx). When I brought it into the lab, I gave each lane its own curve, made the custom curve editable and added a slider for the duration.

The custom lane reads a `--custom-timing` variable, so dragging a handle only changes that lane. Pull a handle above 1 or below 0 and the dot overshoots or winds back before it lands.
