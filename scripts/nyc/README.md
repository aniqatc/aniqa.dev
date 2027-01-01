# The home page's New York

One model of a slice of Manhattan, drawn twice: in lines, and painted in every season at sunrise, by day, at sunset and at night. Both come out of the same shapes, so the painting sits exactly under the drawing in the lens (`src/components/CityLens.astro`).

- `model.js`: the model. Buildings, cabs, trees and the rest are placed by `x` (up the avenue, to the right) and `z` (toward us). Each thing is painted with the brush and, in `thing(...)`, gives its edges to the line drawing. `SEASON` picks the colours.
- What moves (`mover(...)` in `model.js`: cabs, a bus, cars, the carriage in two steps, walkers, skaters or boats, steam) is painted apart from the city, each with its own shadow, and driven by `src/scripts/city-life.ts`. To add one, wrap it in `extra(name, x, z, { lane, l }, () => …)` on open ground, and give it a place to go in `city-life.ts`. Keep the avenue, the crossings and the drive clear of anything that stays put.
- `view.json`: what part of it is in the picture. Changing its shape means changing `aspect-ratio` and the sizes in `CityLens.astro` too.
- `render.py`: paints all sixteen and writes them to `src/assets/nyc/`, with the moving pieces (`…-life.webp`, and where each one is in `…-life.json`), what stands in front of each lane (`…-front.webp`), and the lines in slices (`lines.json`, from `lines.py`), so the traffic can drive between them.

The brush is the one from 28 Midnights, in the private `midnight` repo, so have that next to this one:

```
python3 scripts/nyc/render.py ../midnight 1200              # everything, about seven minutes
python3 scripts/nyc/render.py ../midnight 1000 winter       # one season, smaller, to try a change
```
