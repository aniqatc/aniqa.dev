---
title: Link Hovers
type: CSS study
stack: CSS transitions / keyframes / @property
released: 2022-12
updated: 2026-10-31
stage: fit
themes: true
v1: https://codepen.io/aniqatc/pen/YzjqENY
hint: Hover a card, tab to it, or tap it
headsUp: Made for a mouse. On a phone or tablet, tap a card to play its hover, or switch on Show every hover state.
screenshotAlt: 'Link Hovers’ stage in Day mode: a Show every hover state switch above a grid of twenty cards, each with one example link and the name of its CSS trick.'
summary: Twenty ways for a link to react when you point at it, each made with one small CSS trick.
---

## Notes

I wanted to practice making link hover effects, using as many different CSS tricks as I could think of: a growing background, a pseudo-element, a text shadow, a keyframe and more. The whole card is the hover target, and keyboard focus and taps play the effect too.

The Countdown card uses `@property`, so `--countdown` animates as a whole number from 8 to 0.

I first made these on [CodePen](https://codepen.io/aniqatc/pen/YzjqENY). When I brought them into the lab, I toned down some of the louder ones so they feel smoother, added a name to each card, and added a switch that shows every hover at once.

They look different in dark mode too. Difference inverts the other way on a dark card, and Glow and Stack really only show up there.
