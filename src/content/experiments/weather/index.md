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

This was my first project with live data, and weather felt like the obvious choice: an API, a search box and a lot to lay out.

The hardest part was making the city search instant. OpenWeather's city list is 42 MB, so a Python script splits it into 520 small files by the first two letters of each name. Each search only downloads the file it needs, and it still covers 200,000+ cities.

Searches use coordinates, so cities with the same name don't get mixed up. If you don't know where to start, click one of the five random cities to load its weather.
