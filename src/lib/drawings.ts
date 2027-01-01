// A lab entry's drawing: src/content/experiments/<slug>/drawing.svg, one line drawing per entry, all in the same style
// (isometric, one line weight, one accent), so the Lab reads as a set. An entry without one gets a plain blank page
// (src/assets/drawings/blank.svg) until it's drawn. The colours and what each class means are in src/styles/drawings.css.
import blank from '../assets/drawings/blank.svg?raw';

const drawings = import.meta.glob<string>('../content/experiments/*/drawing.svg', {
  eager: true,
  query: '?raw',
  import: 'default',
});

/** The entry's drawing as SVG markup. */
export function drawingFor(slug: string) {
  return drawings[`../content/experiments/${slug}/drawing.svg`] ?? blank;
}
