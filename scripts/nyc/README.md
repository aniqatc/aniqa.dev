# The home page's New York

One model of a slice of Manhattan, drawn twice: in lines, and painted in winter, spring, summer, fall and on a winter night. Both come out of the same shapes, so the painting sits exactly under the drawing in the lens (`src/components/CityLens.astro`).

- `model.js`: the model. Buildings, cabs, trees and the rest are placed by `x` (up the avenue, to the right) and `z` (toward us). Each thing is painted with the brush and, in `thing(...)`, gives its edges to the line drawing. `SEASON` picks the colours.
- `view.json`: what part of it is in the picture. Changing its shape means changing `aspect-ratio` and the sizes in `CityLens.astro` too.
- `render.py`: paints all five and writes them, and the lines, to `src/assets/nyc/`.

The brush is the one from 28 Midnights, in the private `midnight` repo, so have that next to this one:

```
python3 scripts/nyc/render.py ../midnight
```
