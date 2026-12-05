---
title: 'Style guide: everything a post can show'
summary: 'A page to check how text, pictures, galleries, clips, quotes and code look in a post. It is a draft, so it only shows on previews.'
date: 2026-12-05
tags: [Meta]
draft: true # never shows on aniqa.dev; delete this folder once the look is settled
---

The opening paragraph sits above the first heading. It can have **bold**, _italic_, a [link to the lab](/lab) and `inline code`. Pictures only work under a heading, so the opening is text only.

## Text

A normal paragraph, written the way I talk. Short sentences read best on a phone, and a paragraph of three or four lines feels about right.

- A list of points, for things that don't need full sentences
- Each one a line or two
- No more than five or six

1. A numbered list, for steps or a ranking
2. Like the things I learned
3. Or how to install something

> A quote, for something someone said, or a line from a review worth pulling out on its own.

## A post from X

> This is how a post from X shows up: a card with the name and handle on top, the date linking to the post, then the words.
>
> [Aniqa @aniqatc · Dec 5, 2026](https://x.com/aniqatc)

## One picture

![The Little Doors calendar open from the menu bar, 25 doors in red, green and gold](./screen.png)
_A caption sits under the picture, in a quiet strip. Tap the picture to see it full size._

## Two side by side

![A snowman on the desktop](./gallery-snowman.jpg) ![Stockings hanging along the Dock](./gallery-stockings.jpg)
_One caption for both, for a before and after or two screens of a phone app_

## A gallery

![The tree on the desktop](./gallery-tree.jpg) ![String lights along the menu bar](./gallery-lights.jpg) ![Frost on the window corners](./gallery-frost.jpg)
_Three or more in one paragraph wrap into a gallery_

## A picture note

When you need a clean screen, Hide all ![Hide all in the Little Doors menu](./hide-all.jpg 'note: Save a look and Hide all') puts everything away with one shortcut. The words before the picture get a dotted underline and open it.

## A looping clip

![The snowman being dressed in a hat and scarf](./gallery-snowman.jpg 'clip: /launches/little-doors/snowman.mp4')
_A clip plays like a GIF while it's on screen, and stays still for people who prefer reduced motion_

## Code

```swift
// a code block, with its language after the backticks
let doors = (1...25).map { Door(number: $0) }
```

## The end of a post

After the last section come the series list (for a series), the app's card (with `plug`), Updates, and newer / older.
