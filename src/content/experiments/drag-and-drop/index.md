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
summary: A ball you can grab and move anywhere on the page, built from scratch without the browser's own drag and drop.
---

## Notes

I built my own drag and drop before I knew the browser had one built in. `left` and `top` place the ball by its top-left corner, so it has to remember where you grabbed it, or it would jump to your pointer.

It uses pointer events with `setPointerCapture`, so it works on phones too, and letting go outside the ball still ends the drag. There's also a Throw option, which gives the ball a little momentum and bounce when you let go.

I first made this on [CodePen](https://codepen.io/aniqatc/pen/NWodPMO). When I added it to the lab, I drew the offset math on the board with live numbers and let the arrow keys move the ball.
