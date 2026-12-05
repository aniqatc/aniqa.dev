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

1. Weather in five random cities around the world; click one to load it.
2. Searching by coordinates, so cities that share a name resolve correctly.
3. Searching 200,000+ cities instantly in the browser. A Python script splits OpenWeather’s 42 MB city list into 520 shards by their first two letters, so each search downloads one small file.
