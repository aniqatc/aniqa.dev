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
summary: A visual of how a click moves through the page, down to the element you clicked and back up again, one event listener at a time.
---

## Notes

Reading about bubbling and capturing only got me so far, so I built a way to watch them step by step. Every box has real listeners, and the page slowly replays them in the order the browser called them.

I first made this on [CodePen](https://codepen.io/aniqatc/pen/RwvWyXa). When I added it to the lab, I put everything in one stack of boxes, added numbered badges and a log of every call, and made the listeners switchable.

One thing I learned is that `event.target` stays the same the whole way, and only `currentTarget` changes. You can also turn on `stopPropagation()` in a box to stop the click there.
