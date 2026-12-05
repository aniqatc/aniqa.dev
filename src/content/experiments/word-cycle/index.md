---
title: Word Cycle
type: CSS study
stack: CSS keyframes / mix-blend-mode
released: 2022-12
updated: 2026-10-21
stage: fit
themes: true
v1: https://codepen.io/aniqatc/pen/xxJVMYK
hint: Slide the split · switch the blend · swap or roll
summary: A headline that cycles through nine words and changes colour as it crosses from a white page to a black one.
screenshotAlt: 'Word Cycle’s stage in Day mode: Swap / Roll and blend mode controls above the headline “New York is evolving”, split between a white half and a black half.'
---

## Notes

1. Swap is the original animation: the words are set with `content` inside the keyframes. `content` can't be animated, so each word flips over partway between two keyframes instead of fading. No JavaScript.
2. `mix-blend-mode: exclusion` on white text shows black over the white half and white over the black half. On the white half, each coloured word turns into its opposite colour.
3. Roll keeps the real words in a list and slides it up one line at a time, so the change can ease smoothly. Screen readers get all nine words once, instead of a word that keeps changing.
