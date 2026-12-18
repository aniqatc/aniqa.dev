---
title: Hogwarts
type: Landing page
stack: HTML / CSS / JS
released: 2022-11
releasedOrder: 2 # right after Valorant
live: hogwarts.aniqa.dev
repo: hogwarts
updated: 2024-08
summary: A fan landing page for Hogwarts with house profiles, a course list and an application form that sorts you into a house.
screenshotAlt: 'The Hogwarts landing page: “Hogwarts School of Witchcraft and Wizardry” over a faded castle, with buttons to discover houses, discover courses, reserve a seat and check status.'
---

## Notes

This was my second landing page, right after Valorant, and most of the JavaScript went into the navigation. I used IntersectionObserver to make it stick to the top once you scroll past the hero, and event delegation so one listener handles every link.

For the houses, I kept the buttons and their content in matching arrays, so clicking a house shows the content at the same index.
