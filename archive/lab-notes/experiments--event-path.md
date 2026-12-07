---
title: Event Path
type: JS study
stack: DOM events / JS
released: 2023-10
updated: 2026-12-06
stage: fit
v1: https://codepen.io/aniqatc/pen/RwvWyXa
hint: Click any box · try stopPropagation()
screenshotAlt: 'Event Path after a click on the innermost box: four nested boxes with numbered badges where each listener ran, beside a log of eight calls in order, capture down from .box and bubble back up.'
summary: Click any box and watch the click travel down to it and back up, one listener at a time.
---

## Idea

I wanted to see how an event can bubble up through the page, or travel the other way, down to what you clicked. So I drew it out, one listener at a time.

## Notes

1. Every box has real capture and bubble listeners. The page records the order the browser calls them in, then replays it slowly.
2. `event.target` stays the same the whole way; only `currentTarget` changes.
3. Calling `stopPropagation()` in a box ends the trip there.

## Revisited

1. Oct 2023: first version, made on CodePen ([v1](https://codepen.io/aniqatc/pen/RwvWyXa)).
2. Dec 2026: redesigned for the lab. One stack of boxes shows the whole trip, with numbered badges and a log of every call, and you can switch listeners and stop propagation.
