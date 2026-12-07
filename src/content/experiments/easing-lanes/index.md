---
title: Easing Lanes
type: CSS study
stack: CSS transitions / SVG / JS
released: 2023-10
updated: 2026-12-06
stage: fit
v1: https://codepen.io/aniqatc/pen/QWzoYMx
hint: Hover the lanes or press Play · drag the handles
screenshotAlt: 'Easing Lanes mid-race at a 3 second duration: lanes for No transition, Linear, Ease, Ease-out and Ease-in, each with its timing curve and a marker on it, and their dots spread out at different points along the track.'
summary: Seven dots cross the same distance in the same time. The only thing that changes is the transition-timing-function.
---

## Idea

I wanted to see how each transition timing function actually moves an element, side by side.

## Notes

1. Every dot moves with a plain CSS transition. JavaScript only draws the curves and moves the marker along each one.
2. The custom lane reads a `--custom-timing` variable, so dragging a handle changes that one lane and nothing else.
3. Pull a handle above 1 or below 0 and the dot overshoots or winds back before it lands.

## Revisited

1. Oct 2023: first version, made on CodePen ([v1](https://codepen.io/aniqatc/pen/QWzoYMx)).
2. Dec 2026: redesigned for the lab. Each lane draws its curve, the custom curve can be edited (it starts from the pen’s `cubic-bezier(0.7, 1.1, 0.3, -1.1)`), and a slider changes the duration.
