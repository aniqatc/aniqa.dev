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

1. One clock loop: a single interval updates every clock from the same moment. The first version started a new interval on every shuffle and never cleared them.
2. A Shift Time slider that moves every clock and marker together.
3. A Fisher–Yates shuffle, so a city can’t appear twice.
