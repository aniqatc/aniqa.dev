---
title: Weather Mini
type: Web app
stack: React / Bootstrap / OpenWeather
released: 2024-12
live: mini.weather.aniqa.dev
repo: weather-mini
updated: 2026-10
summary: A small React weather app with current conditions and a 5-day forecast for any city or your current location.
screenshotAlt: 'Weather Mini: a small weather card for New York with the temperature, humidity, wind, visibility, conditions and a five-day forecast.'
---

## Notes

1. I built it as a small companion to my full weather dashboard, to practice React basics like state, effects, props, and forms.
2. It fetches the current weather first, then uses that city's coordinates to fetch the forecast.
3. The forecast comes in 3-hour readings, so for each day it keeps the one closest to noon in that city's time zone.
4. It uses a reusable card that the loading, error and weather states all share.
