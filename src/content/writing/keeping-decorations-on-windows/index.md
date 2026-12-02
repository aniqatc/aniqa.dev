---
title: Keeping decorations on windows while macOS switches desktops
summary: macOS slides your windows and then raises the front one before your code runs.
date: 2026-12-01
tags: [Swift, AppKit] # under the title, and the chips that filter /writing
series: { name: Building Little Doors, part: 1 }
# announce: true # a draft that's listed in its series as coming up, with its date
plug: launching-little-doors
draft: true # delete this line when it's ready; drafts show on npm run dev and preview links only
---

[Your opening: the bug as you first saw it.]

## What macOS actually does

[The order of events, in your words. Inline code like `NSWorkspace.activeSpaceDidChangeNotification` sits in the line.]

```swift
let center = NSWorkspace.shared.notificationCenter
center.addObserver(forName: NSWorkspace.activeSpaceDidChangeNotification, object: nil, queue: .main) { _ in
    // [what you do here, and why it's already too late]
}
```

![A window wrapped in gold paper with a green bow and a gift tag](./wrapped.jpg)
_[A caption for the picture]_

## What fixed it

[Your fix, and what you tried first that didn't work.]
