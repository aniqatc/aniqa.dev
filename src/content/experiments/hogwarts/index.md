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

This was one of my first complete landing pages, and most of its JavaScript is about getting around it. The navigation sticks to the top once the hero scrolls off, which IntersectionObserver watches for, and a single listener handles every link in it through event delegation.

The houses work the same simple way. Their buttons and their content sit in matching arrays, so clicking a house shows its content by index.
