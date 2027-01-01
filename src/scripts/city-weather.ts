// Rain or snow in the lens over New York, when it's really raining or snowing there (src/pages/api/new-york.ts).
// city-life.ts draws it over everything else in the circle.
export type Weather = { falling: 'rain' | 'snow' | null; amount: number };

/** What it's doing there now. Nothing, if that can't be found out. */
export async function weatherNow(): Promise<Weather> {
  const dry: Weather = { falling: null, amount: 0 };
  // aniqa.dev/?weather=snow or ?weather=rain shows it whatever it's doing there
  const asked = new URLSearchParams(location.search).get('weather');
  if (asked === 'rain' || asked === 'snow') return { falling: asked, amount: 2 };
  try {
    const reply = await fetch('/api/new-york');
    return reply.ok ? ((await reply.json()) as Weather) : dry;
  } catch {
    return dry;
  }
}

// each drop or flake: where it starts, and how near it is (nearer ones are bigger, brighter and quicker)
const MOST = 620;
const drops = Array.from({ length: MOST }, () => ({
  x: Math.random(),
  y: Math.random(),
  near: Math.random(),
  sway: Math.random() * Math.PI * 2,
}));
const COUNT = { rain: [0, 260, 420, 620], snow: [0, 220, 380, 600] };

/**
 * Draws it over `box` (left, top, width and height in canvas pixels), for a picture `wide` by `tall`. `dense` is canvas
 * pixels in one of the page's, `clock` is in seconds, `dark` is how dark the painting is and `alpha` fades it in.
 */
export function drawWeather(
  pen: CanvasRenderingContext2D,
  { falling, amount }: Weather,
  box: number[],
  [wide, tall]: number[],
  { dense, clock, dark, alpha }: { dense: number; clock: number; dark: number; alpha: number },
) {
  if (!falling || alpha <= 0) return;
  const [left, top, width, height] = box;
  pen.save();
  // the light goes grey first
  pen.globalAlpha = alpha * (1 - dark * 0.6);
  pen.fillStyle = falling === 'rain' ? 'rgb(52 66 96 / 0.34)' : 'rgb(96 112 146 / 0.2)';
  pen.fillRect(left, top, width, height);
  const seen = (x: number, y: number, by: number) =>
    x > left - by && x < left + width + by && y > top - by && y < top + height + by;
  const count = COUNT[falling][amount];
  pen.lineCap = 'round';
  for (const { x, y, near, sway } of drops.slice(0, count)) {
    if (falling === 'rain') {
      const long = (7 + near * 8) * dense;
      const fallen = (y + clock * (1.15 + near * 0.75)) % 1;
      // the wind takes it a little to the left
      const px = ((((x - fallen * 0.14) % 1) + 1) % 1) * wide;
      const py = fallen * (tall + long) - long / 2;
      if (!seen(px, py, long)) continue;
      pen.globalAlpha = alpha * (0.34 + near * 0.42);
      pen.strokeStyle = 'rgb(205 222 242)';
      pen.lineWidth = (0.6 + near * 0.5) * dense;
      pen.beginPath();
      pen.moveTo(px, py);
      pen.lineTo(px - long * 0.2, py + long);
      pen.stroke();
    } else {
      const size = (0.6 + near * near * 1) * dense;
      const fallen = (y + clock * (0.075 + near * 0.085)) % 1;
      const drift = Math.sin(clock * (0.5 + near * 0.5) + sway) * (2 + near * 4) * dense;
      const px = ((((x - fallen * 0.1) % 1) + 1) % 1) * wide + drift;
      const py = fallen * (tall + size * 2) - size;
      if (!seen(px, py, size)) continue;
      pen.globalAlpha = alpha * (0.66 + near * 0.34);
      pen.fillStyle = 'rgb(250 251 255)';
      pen.beginPath();
      pen.arc(px, py, size, 0, Math.PI * 2);
      pen.fill();
    }
  }
  pen.restore();
}
