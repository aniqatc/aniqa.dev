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

I built a keyboard to practice interaction states, since every key reacts to clicks, taps and keypresses. On its own it doesn't do much, so I paired it with a Markdown editor to give the typing somewhere to go, and the keys double as Markdown shortcuts when fn is on.

Making a keyboard with 60+ keys accessible was the hardest part. I made the whole thing one Tab stop you move around with the arrow keys, gave every key a name for screen readers, and checked that all eight themes pass AA contrast.

When you switch themes, the new one spreads out from the key you pressed.

When I came back to it to add it to this lab, I improved the design, split the code into modules and added two more light shows.
