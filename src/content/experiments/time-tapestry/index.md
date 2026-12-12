---
title: Time Tapestry
type: Full stack
stack: React / TypeScript / Supabase / Tailwind / Mantine / Astronomy Engine
released: 2025-02
live: tt.aniqa.dev
repo: time-tapestry
updated: 2026-10
screenshotAlt: "Time Tapestry in dark mode on October 31: the calendar and add-a-birthday form on the left, then notable birthdays, three historical events and the Moon's phase, illumination and rise and set times."
summary: A community birthday calendar with notable birthdays, on-this-day history, and the night sky for any date, plus a way to save five birthdays of your own.
---

## Notes

1. I wanted to practice using a calendar to drive an entire app. You pick a date and everything updates with real data, from birthdays and history (pulled from Wikipedia's On This Day feed) to the Moon and planets, which Astronomy Engine calculates right in the browser.
2. I liked the idea of celebrating the community's birthdays too, not just famous ones. You can share a birthday publicly without saying whose it is. Labels like "Son" or "Friend" stay in a table only you can read, and Postgres row-level security enforces that.
3. I also wanted to learn magic link sign-in, so saving a birthday only needs a one-time link from Supabase Auth and Resend, no password.
