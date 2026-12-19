---
title: 100 Days of CSS
type: Challenge
stack: CSS / Sass / Webpack
released: 2023-10
live: css100.aniqa.dev
repo: css-100
summary: 'My version of the 100 Days of CSS challenge: one self-contained CSS piece a day.'
screenshotAlt: '100 Days of CSS: a grid of colourful tiles, each one a small CSS challenge, like a loading spinner, stacked “Hover me” buttons and a toggle switch.'
---

## Notes

I wanted to sharpen my CSS with the 100 Days of CSS challenge, which included CSS art, animation, 3D transformations and SVGs from scratch. I made it through 82 of the 100 days and wrote a README for each one with what I learned, the obstacles I faced and how I solved them.

### Setup

- Every day lives in its own folder with its own class, like `.day-001`, so styles from one day never leak into another. Webpack loads them all dynamically.

### Animation

- **[Day 2](https://github.com/aniqatc/css-100/tree/main/entries/002)** Taking a class off and putting it back doesn't replay an animation, so I had to force a reflow in between.
- **[Day 4](https://github.com/aniqatc/css-100/tree/main/entries/004)** I learned I could use percentages inside `@keyframes` to start each circle growing at a different point in the same animation, without using `animation-delay`.
- **[Day 26](https://github.com/aniqatc/css-100/tree/main/entries/026)** Transforms overwrite each other. A `scale()` in my animation canceled out the `translate(-50%, -50%)` I used for centering, so I centered with negative margins instead.
- **Days [31](https://github.com/aniqatc/css-100/tree/main/entries/031), [39](https://github.com/aniqatc/css-100/tree/main/entries/039), [63](https://github.com/aniqatc/css-100/tree/main/entries/063), [68](https://github.com/aniqatc/css-100/tree/main/entries/068)** To run one animation across lots of elements, I set an `--index` on each one with JavaScript and used `calc()` to work out its duration and delay. Variables inside `@keyframes` turned four animations into two, and a negative delay starts an element partway through.
- **[Day 25](https://github.com/aniqatc/css-100/tree/main/entries/025)** Opening and closing can use different transitions, so something can slide in one way and out another.

### SVG

- **[Day 5](https://github.com/aniqatc/css-100/tree/main/entries/005)** SVG elements can't have pseudo-elements, so I moved the graph's tooltips into one absolutely positioned div.
- **[Day 10](https://github.com/aniqatc/css-100/tree/main/entries/010)** Gradients don't animate, so my `conic-gradient` spinner wouldn't spin and I used an SVG stroke instead. I also found that `outline-offset` gives a dotted border you can push in or out.
- **Days [22](https://github.com/aniqatc/css-100/tree/main/entries/022), [30](https://github.com/aniqatc/css-100/tree/main/entries/030), [68](https://github.com/aniqatc/css-100/tree/main/entries/068)** I learned to draw SVG lines with `stroke-dasharray` and `stroke-dashoffset`, and `pathLength` made it a lot simpler.
- **[Day 21](https://github.com/aniqatc/css-100/tree/main/entries/021)** A stroke thick enough to fill the circle let me open and close Pac-Man's mouth with `stroke-dasharray` and `stroke-dashoffset`.
- **[Day 34](https://github.com/aniqatc/css-100/tree/main/entries/034)** I turned text into outlines in Figma and exported it as SVG paths, so I could animate the letters being drawn with the same stroke trick.
- **[Day 17](https://github.com/aniqatc/css-100/tree/main/entries/017)** For a Penrose triangle, I needed three shapes rotated and cut to fit together. A `<polygon>` can't be moved on its own, so I wrapped each one in its own `<svg>`, rotated those, and cut off the corners with `overflow: hidden`.
- **[Day 24](https://github.com/aniqatc/css-100/tree/main/entries/024)** Leaving out `viewBox` let me control the SVG's size with CSS instead.
- **[Day 28](https://github.com/aniqatc/css-100/tree/main/entries/028)** In a `<path>`, uppercase commands use exact positions, and lowercase ones move relative to where the last point ended.

### Layout and stacking

- **[Day 1](https://github.com/aniqatc/css-100/tree/main/entries/001)** Stacking tripped me up. `z-index` only works on positioned elements, and a pseudo-element sits above its parent, so to put one behind I had to give it its own stacking context and a negative `z-index`.
- **[Day 12](https://github.com/aniqatc/css-100/tree/main/entries/012)** A giant quote mark had extra space above and below it until I set `line-height: 0`, so `top: 0` actually put it at the top.
- **Days [9](https://github.com/aniqatc/css-100/tree/main/entries/009), [62](https://github.com/aniqatc/css-100/tree/main/entries/062)** An auto margin replaced a whole nested container, and `flex-basis: 100%` pushed a table onto its own row.
- **Days [13](https://github.com/aniqatc/css-100/tree/main/entries/013), [24](https://github.com/aniqatc/css-100/tree/main/entries/024), [39](https://github.com/aniqatc/css-100/tree/main/entries/039)** Hidden elements still caught clicks until I set `pointer-events: none`.

### Without JavaScript

- **Days [19](https://github.com/aniqatc/css-100/tree/main/entries/019), [20](https://github.com/aniqatc/css-100/tree/main/entries/020), [27](https://github.com/aniqatc/css-100/tree/main/entries/027), [36](https://github.com/aniqatc/css-100/tree/main/entries/036), [71](https://github.com/aniqatc/css-100/tree/main/entries/071), [74](https://github.com/aniqatc/css-100/tree/main/entries/074)** Lots of days don't need JavaScript at all. Hidden radio buttons and checkboxes, styled labels and the `~` selector handle tabs, toggles and buttons, even with two labels for one checkbox.

### 3D

- **Days [14](https://github.com/aniqatc/css-100/tree/main/entries/014), [25](https://github.com/aniqatc/css-100/tree/main/entries/025), [37](https://github.com/aniqatc/css-100/tree/main/entries/037), [48](https://github.com/aniqatc/css-100/tree/main/entries/048), [76](https://github.com/aniqatc/css-100/tree/main/entries/076)** 3D clicked in pieces. `perspective` sets how deep the space is, so a bigger number pushes things further away. `preserve-3d` keeps children in their parent's 3D space, `translateZ()` pushes faces out to build a cube and a carousel, and `backface-visibility` hides the back of a flip card.
- **[Day 18](https://github.com/aniqatc/css-100/tree/main/entries/018)** I couldn't figure out how the flip worked, so I rebuilt it from the creator's code and took properties out one at a time until it made sense. I did the same with the harder math on days [57](https://github.com/aniqatc/css-100/tree/main/entries/057) and [58](https://github.com/aniqatc/css-100/tree/main/entries/058).

### Forms

- **Days [15](https://github.com/aniqatc/css-100/tree/main/entries/015), [32](https://github.com/aniqatc/css-100/tree/main/entries/032), [53](https://github.com/aniqatc/css-100/tree/main/entries/053), [76](https://github.com/aniqatc/css-100/tree/main/entries/076)** I made a custom file upload, styled number and range inputs to look the same in every browser, and used `:valid` to flip a form over once the password matched.

### SCSS

- **[Days 51–59](https://github.com/aniqatc/css-100/tree/main/entries/051)** From day 51 I switched to SCSS, using `@for` loops to write a separate `@keyframes` for each element, mixins with parameters, `@function`, `@if` and `@else`, and the modulo operator to alternate transitions.
