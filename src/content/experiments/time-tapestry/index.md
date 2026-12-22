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

I made this to practice building an entire app around a calendar. When you pick a date, everything updates with real data: birthdays and history from Wikipedia's On This Day feed, and the Moon and planets, which Astronomy Engine works out right in the browser.

I liked the idea of celebrating the community's birthdays too, not just famous ones. You can share a birthday publicly without saying whose it is. Labels like "Son" or "Friend" stay in a table only you can read, and Postgres row-level security makes sure of that.

This was also how I learned magic link sign-in. Saving a birthday only needs a one-time link from Supabase Auth and Resend, with no password to remember.
