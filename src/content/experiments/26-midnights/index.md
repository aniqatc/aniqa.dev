---
title: 26 Midnights
type: Interactive
stack: Canvas / JS
released: 2026-12
releasedOrder: 3 # right after X Christmas Tree
live: midnight.aniqa.dev
clip: /lab/26-midnights/clip.mp4
screenshotAlt: '26 Midnights: an elevator open on Paris at midnight, with 2027 painted in gold over the Eiffel Tower and fireworks, next to a panel with the countdown, a time-of-day slider and small round pictures of the 26 places.'
summary: An elevator that rides through New Year's Eve. The doors open on 26 places as each one reaches midnight.
---

## Notes

26 Midnights started with [Our Street](https://street.aniqa.dev), my painted version of the places I've called home. That one's personal, so I wanted to make something anyone could enjoy. It grew from my own homes to the whole world, celebrating together: 26 places, with an elevator to ride from one midnight to the next.

I built it with Claude Opus 5.6. There's a stop for every hour from Kiritimati to Honolulu, plus Agra on the half hour. I was picky about the details and went through many art styles. The landmarks are where they really are, nothing is flat, and the elevator changes color to match each place.

Drag the slider to watch a place go from day to night, tap the picture for fireworks, or hit Ride all to see all 26 midnights in a row. If you're in New York, the first one is at 5 AM on New Year's Eve.

Turn the sound on for elevator music. It stops for the last ten seconds, and midnight gets sounds of its own: a cheer, fireworks popping and Auld Lang Syne. It's also a PWA, so you can add it to your Home Screen, and it works offline.

## The idea

![Our Street on a snowy winter day, looping through Manhattan, Queens and Long Island.](./progress/street-day.jpg 'step: Where it started: Our Street, from Manhattan to Queens to Long Island | day: /lab/26-midnights/street-day.mp4')
![Our Street on a winter night, lit with Christmas lights, looping through Manhattan, Queens and Long Island.](./progress/street-night.jpg 'step: Where it started: Our Street, from Manhattan to Queens to Long Island | night: /lab/26-midnights/street-night.mp4')

![An early mock-up on a phone: New York as a small floating island at night, with a crowd and buttons to cheer.](./progress/phone-1.jpg 'step: Floating cities')
![An early elevator on a phone: a flat pixel-art Paris in a gold frame, under a countdown.](./progress/phone-2.jpg 'step: An elevator, seen from the front')
![A later pixel version on a phone: Anchorage in the frame, with a rolling list to pick a place.](./progress/phone-3.jpg 'step: All 26, with a picker')
![The final version on a phone: a painted Paris filling the screen, with the controls in a panel at the bottom.](./progress/phone-4.jpg 'step: Now: The city fills the screen')

## The art styles

![Paris in flat pixel art: the Eiffel Tower between two buildings, over the river.](./progress/paris-1.png 'step: Flat pixels')
![Paris in isometric pixel art, with an early, boxy Eiffel Tower.](./progress/paris-2.png 'step: Isometric pixels')
![The flat Paris again, painted instead of in pixels.](./progress/paris-3.jpg 'step: Flat and painted')
![A more detailed isometric pixel Paris, with a crowd, market stalls and lights.](./progress/paris-4.png 'step: More detailed pixels')
![The isometric Paris, softly painted, with a glowing Eiffel Tower.](./progress/paris-5.jpg 'step: Isometric and painted')
![The final Paris, made of brushstrokes, with a golden Eiffel Tower over a long street of rooftops.](./progress/paris-6.jpg 'step: Now: Brushstrokes')

![London softly painted on a snowy day, with Big Ben and the London Eye.](./progress/london-1.jpg 'step: London, painted')
![The first brushstroke London: a small painted island on cream paper.](./progress/london-2.jpg 'step: The first brushstrokes, on paper')
![The final London in brushstrokes, with Big Ben, red buses and autumn trees under a blue sky.](./progress/london-3.jpg 'step: Now: The whole scene')

## The elevator

![Navy pixel-art elevator doors with square windows.](./progress/doors-1.jpg 'step: Pixel doors')
![Blue painted elevator doors with square windows and gold frames.](./progress/doors-2.jpg 'step: Painted doors')
![The final doors in slate blue and gold, with arched windows showing Paris.](./progress/doors-3.jpg 'step: Now: Paris')
![The same doors in deep red, with Tokyo Tower and Mount Fuji behind the windows.](./progress/doors-4.jpg 'step: Now: Tokyo')
![The same doors in teal, with northern lights behind the windows.](./progress/doors-5.jpg 'step: Now: Nuuk')
![The same doors in brown and blue, with the pyramids behind the windows.](./progress/doors-6.jpg 'step: Now: Cairo')

---

Turn your phone sideways, and the elevator goes out of service.

![Closed elevator doors on a phone held sideways, with a hanging sign: Out of service. Turn your phone upright to ride.](./progress/sideways.jpg 'step: On a phone held sideways')

## Behind the scenes

- **Made entirely at nap time.** My bigger projects usually need my laptop, so I was looking for something on the side to use Claude's 2x holiday usage on. I dictated most of my prompts on my phone while my son napped on me, and sometimes I just typed a lot. That meant I really focused on the mobile version first, and even added a message for when you turn your phone sideways. I went through every scenario. As I got closer to getting the artwork right, I started testing and refining it on iPad and laptop.
- **Drawn by code.** Your browser paints the cities stroke by stroke as you ride, and the music and sounds are made in code too.
- **Real sun.** Sunrise and sunset follow where each city actually is.
- **What we dropped.** All 26 places were made in pixels too, with a switch between the two. Next to the brushstrokes they felt too ordinary, so I let them go.

> [!note]
>
> **What's your 2027?**
>
> I also made a wall for everyone's goals and predictions for the new year. Leave yours.
>
> [Add to the wall](https://2027.aniqa.dev)
