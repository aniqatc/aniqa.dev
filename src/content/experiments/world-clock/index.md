---
title: World Clock
type: Web app
stack: JS / Moment Timezone / SVG
released: 2023-10
live: clock.aniqa.dev
repo: world-clock
updated: 2026-10
summary: An analog and digital clock for 500+ time zones, with pinned cities, a slider to shift time, and day and night strips that show who's awake.
screenshotAlt: 'World Clock: an analog and digital clock for New York, a slider to shift time, pinned city cards for London, Lagos, Dhaka, Tokyo and Los Angeles, and more cities to explore.'
---

## Notes

This was my practice for dates and time zones in JavaScript, plus my first analog clock drawn in SVG.

One interval updates every clock at once. My first version started a new one every time you shuffled and never cleared them. The shuffle uses Fisher–Yates, which is a standard way to randomize a list, so a city can't show up twice.

When I came back to it in 2026, I redesigned it around pinned cities, a Shift Time slider that moves every clock together, and the day and night strips. I also wrote my own map of time zone abbreviations so they're spelled out, and made the slider read "+3h" to screen readers instead of "180", which was the shift in minutes.
