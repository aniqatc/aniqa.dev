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
summary: A headline that cycles through nine words and changes color as it crosses from a white page to a black one.
screenshotAlt: 'Word Cycle’s stage in Day mode: Swap / Roll and blend mode controls above the headline “New York is evolving”, split between a white half and a black half.'
---

## Notes

I first made this on [CodePen](https://codepen.io/aniqatc/pen/xxJVMYK) for the headline of my NYC Travel page: "New York is" followed by a word that keeps changing. As a beginner, it felt exciting and fun to make.

The original had a Swap animation, made without any JavaScript. The words are set with `content` inside the keyframes, but `content` can't animate, so each word snaps straight to the next instead of fading in.

When I brought it into the lab, I added a Roll animation. It keeps the real words in a list and slides it up one line at a time, so the change eases smoothly and screen readers hear all nine words once.

The color change comes from `mix-blend-mode: exclusion` on white text, which shows black over the white half and white over the black half. On the white half, each colored word turns into its opposite color. In the original pen, you scrolled to move the split. Here, the Split slider moves it.
