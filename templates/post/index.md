---
title: The post's title
summary: One or two sentences on what it's about. It shows under the title, in the list and in link previews.
date: 2026-12-01 # the day it goes up
# tags: [Swift, AppKit] # under the title, and the chips that filter /writing
#
# ---------- What kind of post: leave all of these out for a one-off post ----------
# series: { name: 'Building Little Doors', part: 1 } # posts with the same name are listed together, in part order
# announce: true # a draft that's listed in its series as coming up, with its date
# plug: launching-little-doors # ends with a small card: a launch post's slug (icon, price, Get it) or a project's
#
# ---------- A launch post, for something people buy: ends with a card (Get it, Gift it, its own email list) ----------
# launch:
#   name: 'App name'
#   logo: ./logo.png # the app icon, next to this file
#   brand: '#c0392b' # tints the card
#   price: '$2.99' # optional, like the rest down to signup
#   priceNote: 'Launch price'
#   requires: 'macOS 13 or later'
#   getUrl: https://example.app/buy
#   getLabel: 'Get it on sale' # 'Get it' if left out
#   giftUrl: https://example.app/gift
#   signup: # needs LOOPS_API_KEY on Vercel
#     loopsList: list-id # Loops → Audience → Mailing lists
#     title: 'The next edition'
#     text: 'Get one email when the next one is out.'
draft: true # delete this line when it's ready; drafts show on npm run dev and preview links only
---

Write the opening here. Plain Markdown: paragraphs, **bold**, _italic_, [links](https://aniqa.dev), `code`.

## A heading for each part

Pictures and clips work under a `##` heading (not in the opening). Put the files next to this one.

![What's in the picture](./picture.png)
_An italic line right under a picture is its caption. Tapping a picture opens it full size._

Two pictures in one paragraph sit side by side, for phone screens:

![The first screen](./phone-1.png) ![The second screen](./phone-2.png)
_One caption for both_

A picture note: the words right before it open the picture, with a dotted underline (the phrase back to the last
comma, up to six words, or a **bold** bit right before it) ![What's in it](./detail.png 'note: its caption').

A looping clip plays like a GIF while it's on screen; the picture is its still. Keep clips in public/ (H.264, about 960px
wide):

![What happens in the clip](./clip-still.jpg 'clip: /launches/your-app/clip.mp4')
_A caption for the clip_

```swift
// code blocks get a language after the backticks
let hello = "world"
```
