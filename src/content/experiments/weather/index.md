---
title: Weather
type: Dashboard
stack: JS / Bootstrap / OpenWeather
released: 2022-11
live: weather.aniqa.dev
repo: weather
updated: 2026-10
screenshotAlt: "Weather Dashboard in dark mode: today's forecast for New York with temperature, visibility, wind and humidity, sunrise and sunset times, the week ahead, and the weather in five other cities."
summary: A light and dark weather dashboard with live conditions and a 7-day forecast for any city, plus the weather in five random cities.
---

## Notes

1. This was my first project with live data. Weather felt like the obvious choice, with an API, a search box and a lot to lay out.
2. Searching 200,000+ cities instantly in the browser was the hardest part. A Python script splits OpenWeather's 42 MB city list into 520 small files by their first two letters, so each search only downloads one.
3. It searches by coordinates, so cities with the same name don't get mixed up. Click one of the five random cities to load its weather.
