---
title: Omnifood
type: Landing Page
stack: HTML / Sass / JS
released: 2022-12
live: omnifood.aniqa.dev
repo: omnifood
updated: 2023-11
summary: My redesign of the Omnifood landing page from Jonas Schmedtmann’s HTML and CSS course, in my own colours and styling.
screenshotAlt: 'The Omnifood landing page: “A healthy meal delivered to your door, every single day”, diet tags, Learn More and Get Started buttons, and a stack of colourful meal bowls.'
---

## Notes

This was a redesign exercise from Jonas Schmedtmann's HTML and CSS course. The goal was to rebuild an existing site in my own style and make it hold up on every screen, so it has eight breakpoints, from small phones to wide desktops.

To keep all of that manageable, I split the styles into Sass partials, one per section and breakpoint, instead of one long stylesheet.

I used IntersectionObserver for two things: making the header stick once you scroll, and animating the screenshots as they come into view.
