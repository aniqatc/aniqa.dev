---
title: Drag and Drop
type: JS study
stack: Pointer Events / JS
released: 2023-11
updated: 2026-11-06
stage: fit
themes: true # its colours all come from the stage, so it follows the site's light / dark button
v1: https://codepen.io/aniqatc/pen/NWodPMO
hint: Drag the ball · turn the offset off
screenshotAlt: 'Drag and Drop’s stage: Grab offset, Keep inside and Throw checkboxes above a dotted board with a ball in the middle, its top-left corner marked with its left and top.'
summary: Drag the ball. The page draws the offset you need so it doesn't jump to your pointer.
---

## Notes

1. I wanted to see how drag and drop works by building it myself, before I knew the browser has its own. `left` and `top` place the ball by its top-left corner, so it has to remember where you grabbed it, or it would jump to your pointer.
2. It uses pointer events with `setPointerCapture`, so it works on phones too, and letting go outside the ball still ends the drag.
3. Turn on Throw and the ball keeps a little momentum and bounces when you let go.
