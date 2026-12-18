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

1. I first made this for the headline of my NYC Travel page, "New York is" followed by a word that keeps changing. As a beginner, it was the most fun, artistic thing I could think of.
2. Swap is the original. The words are set with `content` inside the keyframes, and since `content` can't animate, each word flips partway between two keyframes instead of fading. No JavaScript.
3. White text with `mix-blend-mode: exclusion` shows black over the white half and white over the black half. Roll keeps the real words in a list and slides it up, so screen readers hear all nine words once.
4. On the white half, each colored word turns into its opposite color.
