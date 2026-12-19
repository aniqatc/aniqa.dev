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

This was my first project with live data. Weather felt like the obvious choice because it includes everything I wanted to practice: fetching from an API, a search box, and a dashboard with lots of different data to lay out, from feels-like and humidity to sunrise, sunset and a 7-day forecast.

The hardest part was making the city search instant. OpenWeather's city list is 42 MB, so a Python script splits it into 520 small files by the first two letters of each name. Each search only downloads the file it needs, and it still covers 200,000+ cities. The suggestions ignore accents, you can pick one with the keyboard, or you can just use your location.

Searches use coordinates, so cities with the same name don't get mixed up, and times and forecast days show in that city's own time zone, not yours.

Switching between °F and °C re-renders the data that's already loaded, without another request. It also remembers your city and theme, and works offline after your first visit, without ever showing you stale weather.

If you don't know where to start, click one of the five random cities to load its weather.
