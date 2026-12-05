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

1. fn turns on Markdown shortcuts, so a labelled key adds a heading, bold, a link, a list or code.
2. Themes as CSS custom properties, applied before the first paint so there’s no flash of the wrong theme. New themes spread out from the key you pressed with the View Transitions API.
3. Making a keyboard of 60+ keys accessible: one Tab stop with arrow-key navigation, a screen reader name for every key, and AA contrast in all eight themes.
