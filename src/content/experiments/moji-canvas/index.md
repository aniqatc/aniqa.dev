---
title: Moji Canvas
type: Web app
stack: React / Framer Motion / Supabase
released: 2025-01
live: moji.aniqa.dev
repo: moji-canvas
updated: 2026-10
screenshotAlt: 'Moji Canvas: a pink dotted canvas with the “moji canvas” title surrounded by emoji, and a toolbar on the left for mode, theme, colours, motion, saving and sharing.'
summary: An emoji sticker canvas where you arrange, animate and share collages made from over 4,000 OpenMoji illustrations.
---

## Notes

1. I wanted to take on a bigger React project, and a canvas full of draggable, animated stickers meant a lot of state to keep in sync. Passing it all through props got messy fast, so I moved it into two contexts and finally learned React Context properly.
2. Keeping it smooth with lots of stickers was the hardest part. The animations are CSS keyframes that share one speed variable, so they stay off the JavaScript thread. They pause once you pass 40 stickers, and the canvas stops at 150.
3. Anyone with a share link can keep editing the collage. I changed how collages are saved after launch, so the app quietly updates older ones when they open, and the very first share links still work.
4. You can build without a mouse too: Enter adds a sticker, the arrow keys nudge it, and Delete removes it.
