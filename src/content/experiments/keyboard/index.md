---
title: Keyboard
type: Interactive
stack: HTML / CSS / JS / Marked
released: 2023-01
live: keyboard.aniqa.dev
repo: keyboard
updated: 2026-10
screenshotAlt: 'Virtual Keyboard in its dark Nebula theme: a split Markdown editor with the source on the left and the preview on the right, above a full on-screen keyboard.'
summary: A virtual keyboard with eight themes and four light shows, paired with a Markdown editor that previews as you type.
---

## Notes

1. I wanted to practice interaction states on something that reacts to clicks, taps and a real keyboard, and the editor gives the keystrokes somewhere useful to go. Press fn and the labeled keys add Markdown, like headings, bold, links, lists and code.
2. Each theme is a set of CSS custom properties, applied before the first paint so you never see the wrong one. A new theme spreads out from the key you pressed, using the View Transitions API.
3. Making 60+ keys accessible was the hardest part. The whole keyboard is one Tab stop you move around with the arrow keys, every key has a name for screen readers, and all eight themes pass AA contrast.
