---
title: Event Path
type: JS study
stack: DOM events / JS
released: 2023-10
updated: 2026-12-06
themes: true
stage: fit
v1: https://codepen.io/aniqatc/pen/RwvWyXa
hint: Click any box · try stopPropagation()
screenshotAlt: 'Event Path after a click on the innermost box: four nested boxes with numbered badges where each listener ran, beside a log of eight calls in order, capture down from .box and bubble back up.'
summary: Click any box and watch the click travel down to it and back up, one listener at a time.
---

## Notes

1. I wanted to see how a click travels down to what you clicked and bubbles back up. Every box has real capture and bubble listeners, and the page slowly replays the order the browser called them in.
2. `event.target` stays the same the whole way. Only `currentTarget` changes as the click moves.
3. Turn on `stopPropagation()` in a box and the trip ends right there.
