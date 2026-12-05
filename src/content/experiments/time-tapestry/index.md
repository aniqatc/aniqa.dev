---
title: Time Tapestry
type: Full stack
stack: React / TypeScript / Supabase / Tailwind / Mantine / Astronomy Engine
released: 2025-02
live: tt.aniqa.dev
repo: time-tapestry
updated: 2026-10
screenshotAlt: "Time Tapestry in dark mode on October 31: the calendar and add-a-birthday form on the left, then notable birthdays, three historical events and the Moon's phase, illumination and rise and set times."
summary: A calendar that shows the birthdays, events and sky for any date. Save up to five birthdays of your own, privately or shared with everyone.
---

## Notes

1. Pick a date to see notable birthdays and three historical events from that day, each linking to Wikipedia.
2. Astronomy Engine works out the Moon, planets and eclipses in the browser, with rise and set times for New York, so there's no astronomy API to call.
3. Sharing a birthday without sharing who it belongs to. The relationship ("Son", "Friend") lives in its own table that only its owner can read, and the community sees a view of public birthdays without it. Postgres enforces both, along with the five-birthday limit, so the browser can't get around them.
