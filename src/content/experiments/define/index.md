---
title: Define
type: Web app
stack: React / Tailwind / Framer Motion
released: 2025-01
live: define.aniqa.dev
repo: define
summary: A dictionary app with definitions, examples, pronunciation, related words and photos, in four themes and three typefaces.
screenshotAlt: 'Define: a dictionary search showing the word “Hello” with three definitions as cards, a row of suggested words, and photos of the word below.'
---

## Notes

This started as a SheCodes project, where the course only provided the image API. I designed the four themes (light, dark, ocean and forest), picked three typefaces (Reddit Sans, Source Serif 4 and Reddit Mono), and added related-word lookups alongside the definitions.

The theme and font settings live in Context, so every card can read them. Each theme is a custom Tailwind variant, styled right next to the default.

Framer Motion staggers the cards, so a new word builds in one card at a time instead of popping in all at once.

In 2026 the dictionary API started refusing requests, so I moved both APIs behind Vercel functions and added Wiktionary as a backup for definitions.
