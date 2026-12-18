---
title: World Clock
type: Web app
stack: JS / Moment Timezone / SVG
released: 2023-10
live: clock.aniqa.dev
repo: world-clock
updated: 2026-10
summary: An analog and digital clock for 500+ time zones. Pin cities, slide time forward or back, and see who’s awake.
screenshotAlt: 'World Clock: an analog and digital clock for New York, a slider to shift time, pinned city cards for London, Lagos, Dhaka, Tokyo and Los Angeles, and more cities to explore.'
---

## Notes

1. I wanted to get comfortable with dates and time zones in JavaScript, and to draw a working analog clock in SVG.
2. A single interval updates every clock from the same moment. My first version started a new interval on every shuffle and never cleared them, so this was a lesson.
3. Slide Shift Time and every clock and marker moves together. The shuffle uses Fisher–Yates, so a city can't show up twice.
