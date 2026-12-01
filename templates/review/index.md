---
# App review → /writing/<slug> (reviews live under Writing, next to the posts)
# src/content/reviews/<slug>/index.md (this file), plus optional files in the same folder:
#   logo.png        the app's icon on the /writing wall (square, 300 × 300 or larger); without it, its first letter on `brand`
#   screenshot.png  the framed screenshot under the facts: 1440 × 900 for a web app, the app's own screen size
#                   for a phone or iPad app, only the app for a Mac app (its window, popover or
#                   notch panel, with no background), the site draws the Mac screen around it
#   screenshot-2.png, screenshot-3.png  a phone app's second and third screens, shown side by side
#   any other images you put under "What I liked"
#   scorecard.png   the picture for the post on X, made by npm run scorecard -- <slug>
app: App Name
maker: handle # the maker's handle, without the @; it links to their X profile
# makerLink: https://bsky.app/profile/handle # optional: link @maker somewhere else instead (Bluesky, Threads, their site…)
date: 2026-10-30 # YYYY-MM-DD, the day the review goes up
type: Web app # Web app, iOS app, Chrome extension, CLI tool…
triedOn: MacBook, Chrome # where you tried it
live: example.com # a web app's address, no https://; for a phone or iPad app, its full App Store link
device: browser # browser (a web app), phone, tablet or desktop (a Mac app): the frame around the screenshot
# desktop: menubar # optional, for a Mac app: window (the default), menubar (a popover) or notch (a notch panel)
# shadow: false # optional, for a Mac app: when the capture already has its own shadow
# price: Free # optional: Free, $4.99 one-time, $3/mo
# version: 1.2.0 # optional: the version you tried
# platforms: [Mac, iOS, Web] # optional: where it runs
# post: https://x.com/aniqatc/status/… # optional: the review's post on X
summary: One line on what the app does, for the top of the page.
verdict: Promising # one word for Overall: Promising, Delightful, Solid…
# quote: Can't wait to see where this goes # optional: a short line beside the verdict on the scorecard
# cardTheme: day # optional: the scorecard and link preview in the lab's light colours (night by default)
# stillBuilding: true # optional: the app is still being built; adds a note under the scores that “needs love” means room to grow
# stillUsing: true # optional, later: you've kept using it; it gets a star and a place in Still using on /writing
# updated: 2026-12-12 # optional, later: the day of your latest ## Update (see Updating a review in the README)
# tryIt: That's how it went for me. Everyone works differently, so you might land somewhere else. # optional: the Try it card's line, instead of the usual "Give it a go…" (for a mixed review or a big company's app)
# featured: true # optional: the home page intro shows this review under Hooked on instead of the newest one
brand: '#8b7cf6' # the app's brand colour, in quotes
scores: # 1 to 5: 4–5 shows as Polished, 3 Getting there, 1–2 Needs love
  firstImpression: 4
  onboarding: 3
  usefulness: 5 # does it do the job you'd get it for
  easeOfUse: 4
  value: 3 # pricing / value
screenshotAlt: What's on screen in screenshot.png, and the other screens for a phone app. # delete if there's no screenshot
draft: true # shows on npm run dev only; delete when it's ready to go up
---

## First look

Two or three sentences on the first five minutes: signing up, the empty state, and the moment it clicked.

## What I liked

1. A specific detail that worked well. To show it, leave a blank line, then the image (cropped to the detail; it
   opens full size on click) and an _italic_ caption:

   ![What's in the picture](./liked-detail.png)
   _What the picture shows_

2. Two images on one line sit side by side, for phone screens:

   ![The first screen](./phone-before.png) ![The second screen](./phone-after.png)
   _What changes between the two_

3. Or keep the picture out of the way: a picture note is a small chip right after the words it shows
   ![What's in the picture](./liked-detail.png "note: What the picture shows") that opens it full size.
   Write the image with the title "note", or "note: its caption".

4. A point doesn't need a picture.

## Small ideas

1. A gentle suggestion, phrased as something to try.
2. Another idea, ideally small enough to ship this week.

## Who it's for

One sentence on who would love this app.
