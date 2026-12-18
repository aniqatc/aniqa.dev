---
title: Hogwarts
type: Landing page
stack: HTML / CSS / JS
released: 2022-11
live: hogwarts.aniqa.dev
repo: hogwarts
updated: 2024-08
summary: A fan landing page for Hogwarts with house profiles, a course list and an application form that sorts you into a house.
screenshotAlt: 'The Hogwarts landing page: “Hogwarts School of Witchcraft and Wizardry” over a faded castle, with buttons to discover houses, discover courses, reserve a seat and check status.'
---

## Notes

This was one of my first complete pages. The navigation sticks once the hero scrolls off, using IntersectionObserver.

One listener handles every navigation link, thanks to event delegation.

The house buttons and their content sit in matching arrays, so clicking a house shows its content by index.
