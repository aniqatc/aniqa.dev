// What moves in New York on the home page: cabs, a bus and cars that stop for people at the crossing, a horse and
// carriage in the park, walkers, skaters or boats, and steam. city-lens.ts calls step() and draw() every frame.
//
// Inside the lens each one is a painted piece with its own shadow (<season>-<time>-life.webp), drawn on a canvas over the
// painting; whatever stands in front of it, a tree or the newsstand, is then painted back over it (<season>-front.webp
// says where). Outside the lens the traffic and the carriage are line drawings in the same places, so a cab drives out of
// the circle and keeps going as a drawing. It all comes from scripts/nyc/. Places are in the model's own units: x runs up
// the avenue, to the right, and z comes toward us.
import fall from '../assets/nyc/fall-life.json';
import spring from '../assets/nyc/spring-life.json';
import summer from '../assets/nyc/summer-life.json';
import winter from '../assets/nyc/winter-life.json';
import view from '../../scripts/nyc/view.json';
import { drawWeather, type Weather } from './city-weather';

type Box = number[]; // left, top, width, height (and, for a front, where it is in its picture)
type Sprite = { name: string; lane: string; f: number; at: Box; off: number[] };
type Life = { size: number[]; unit: number; sprites: Sprite[]; fronts: Record<string, Box | undefined> };
const LIVES = { fall, spring, summer, winter } as unknown as Record<string, Life>;

// the camera, as in scripts/nyc/render.py
const TILT = 0.56;
const ACROSS = Math.SQRT1_2;
const UP = Math.sin(TILT) * ACROSS;
const TALL = Math.cos(TILT);
const place = (x: number, z: number, unit: number) => ({
  x: ((x + z) * ACROSS - view.x0) * unit,
  y: (view.y1 - (x - z) * UP) * unit,
});

// ---------- who's out, and where they start ----------
type Mover = { name: string; x: number; z: number; lift: number; f: number; alpha: number };
type Car = Mover & { way: 1 | -1; length: number; speed: number; top: number };
type Walker = Mover & { from: number; to: number; way: 1 | -1; pace: number };
const mover = (name: string, x: number, z: number): Mover => ({ name, x, z, lift: 0, f: 0, alpha: 1 });
const car = (name: string, x: number, way: 1 | -1, length = 1, top = 0.95): Car => ({
  ...mover(name, x, way < 0 ? -0.52 : 0.44),
  way,
  length,
  speed: top,
  top,
});
const walker = (name: string, x: number, z: number, from: number, to: number, way: 1 | -1, pace: number) =>
  ({ ...mover(name, x, z), from, to, way, pace }) as Walker;

const END = 6.9; // just past the edge of the block, where traffic comes and goes
const CROSSING = { down: -0.45, up: -2.85 }; // where each direction stops
const FLOATS = { float1: [2.9, 2.3], float2: [4.45, 2.2], float3: [4.45, 2.2] } as const;
// back to front: everything in a lane is drawn, then whatever stands in front of that lane
const LANES = ['north', 'road', 'south', 'pond2', 'pond1', 'drive'];
const laneOf = (sprite: Sprite) => (sprite.lane === 'up' || sprite.lane === 'down' ? 'road' : sprite.lane);

export function cityLife(city: HTMLElement) {
  const canvas = city.querySelector<HTMLCanvasElement>('[data-life-canvas]')!;
  const pen = canvas.getContext('2d')!;
  const drawn = new Map(
    [...city.querySelectorAll<HTMLElement>('[data-mover]')].map((line) => [line.dataset.mover!, line]),
  );

  // in the order they drive, the one in front first
  const down = [car('cab1', 0.6, -1), car('car1', 2.3, -1), car('bus', 4.7, -1, 1.55, 0.8)];
  const up = [car('cab3', 3.1, 1), car('cab2', -1.2, 1), car('car2', -5, 1)];
  const carriage = mover('carriage', 1.2, 3.66);
  const crossers = [
    walker('cross1', -2.55, -1.13, -1.13, 1.06, 1, 0.46),
    walker('cross2', -0.85, 1.02, -1.13, 1.02, -1, 0.52),
  ];
  const strollers = [
    walker('walk1', -3.4, -1.13, -5.6, -2.5, 1, 0.24),
    walker('walk2', 1.3, -1.13, -0.9, 3.6, 1, 0.2),
    walker('walk3', 4.7, -1.13, 2.2, 5.5, -1, 0.26),
    walker('walk4', 4.6, 1.22, 2.75, 5.2, -1, 0.22),
  ];
  const floats = Object.entries(FLOATS).map(([name, [x, z]]) => mover(name, x, z));
  const stack = mover('stack', 2.05, -0.04);
  const everyone = new Map(
    [...down, ...up, carriage, ...crossers, ...strollers, ...floats, stack].map((one) => [one.name, one]),
  );
  let clock = 0;
  let light: 'go' | 'stop' | 'walk' = 'go';
  let turned = 0; // when the light last changed

  // ---------- the traffic ----------
  const drive = (line: Car[], stopAt: number, dt: number) => {
    line.forEach((one, i) => {
      const nose = one.x + (one.way * one.length) / 2;
      let room = Infinity;
      const ahead = line[(i + line.length - 1) % line.length];
      const gap = (ahead.x - one.x) * one.way - (ahead.length + one.length) / 2;
      if (ahead !== one && gap > -0.5) room = gap - 0.35;
      const toLine = (stopAt - nose) * one.way;
      // it stops for the light unless it's already too close to
      if (light !== 'go' && toLine > -0.02 && toLine > (one.speed * one.speed) / 3.4 - 0.05)
        room = Math.min(room, toLine);
      const want = Math.min(one.top, Math.sqrt(Math.max(0, 2 * 0.9 * room)));
      const change = want - one.speed;
      one.speed = Math.max(0, one.speed + Math.max(-2.4 * dt, Math.min(0.7 * dt, change)));
      one.x += one.way * Math.min(one.speed * dt, Math.max(0, room));
    });
    // off one end and, once there's room, back in at the other, behind everyone else
    const first = line[0];
    if (first.x * first.way > END) {
      const last = line.at(-1)!;
      const behind = last.x - last.way * ((last.length + first.length) / 2 + 0.9);
      first.x = first.way > 0 ? Math.min(-END, behind) : Math.max(END, behind);
      first.speed = first.top;
      line.push(line.shift()!);
    }
  };
  const onCrossing = (one: Car) => one.x + one.length / 2 > -2.95 && one.x - one.length / 2 < -0.4;
  const lights = (dt: number) => {
    const since = clock - turned;
    const turn = (to: typeof light) => {
      light = to;
      turned = clock;
    };
    if (light === 'go' && since > 9) turn('stop');
    if (light === 'stop' && since > 0.8 && ![...down, ...up].some(onCrossing)) turn('walk');
    if (light !== 'walk') return;
    let over = true;
    for (const one of crossers) {
      const goal = one.way > 0 ? one.to : one.from;
      if (one.z === goal) continue;
      over = false;
      one.z += one.way * one.pace * dt;
      if ((goal - one.z) * one.way <= 0) one.z = goal;
      hop(one, one.z);
    }
    if (!over) return;
    for (const one of crossers) one.way = -one.way as 1 | -1; // back the other way next time
    turn('go');
  };
  const hop = (one: Mover, along: number) => (one.lift = Math.abs(Math.sin(along * 15)) * 0.03);

  const step = (passed: number) => {
    const dt = passed / 1000;
    clock += dt;
    lights(dt);
    drive(down, CROSSING.down, dt);
    drive(up, CROSSING.up, dt);
    for (const one of strollers) {
      one.x += one.way * one.pace * dt;
      if (one.x > one.to || one.x < one.from) {
        one.x = Math.min(one.to, Math.max(one.from, one.x));
        one.way = -one.way as 1 | -1;
      }
      hop(one, one.x);
    }
    carriage.x -= 0.34 * dt;
    if (carriage.x < -9.2) carriage.x = 6.6;
    carriage.z = 3.66 + 0.05 * Math.sin(carriage.x * 0.9);
    carriage.f = Math.floor((carriage.x + 20) / 0.17) % 2;
    // skaters go round, boats only drift
    floats.forEach((one, i) => {
      const [x, z] = FLOATS[one.name as keyof typeof FLOATS];
      const turn = (skating ? clock * 0.9 : clock * 0.22) + i * 2.4;
      one.x = x + Math.cos(turn) * (skating ? [0.3, 0.55, 0.5][i] : 0.16);
      one.z = z + Math.sin(turn * (skating ? 1 : 1.3)) * (skating ? 0.24 : 0.06);
    });
  };

  // ---------- the paint ----------
  let life: Life = winter as unknown as Life;
  let pieces: HTMLImageElement | undefined;
  let front: HTMLCanvasElement | undefined; // what's in front of each lane, cut out of the painting
  let night = 0;
  let skating = true;
  let shown = 0; // fades in with its painting
  let weather: Weather = { falling: null, amount: 0 };
  let wet = 0; // how far in the rain or snow has come
  const show = (
    name: string,
    painting: HTMLImageElement,
    lifeImage: HTMLImageElement,
    frontImage: HTMLImageElement,
  ) => {
    const [season, time] = name.split('-');
    life = LIVES[season];
    skating = season === 'winter';
    night = time === 'night' ? 1 : time === 'day' ? 0 : 0.35;
    pieces = lifeImage;
    front = document.createElement('canvas');
    front.width = frontImage.naturalWidth;
    front.height = frontImage.naturalHeight;
    const cut = front.getContext('2d')!;
    cut.drawImage(frontImage, 0, 0);
    cut.globalCompositeOperation = 'source-in';
    // each lane's piece of the painting, one under the other like the cut-outs: first all clipped to their own space
    const whole = document.createElement('canvas');
    whole.width = front.width;
    whole.height = front.height;
    const lay = whole.getContext('2d')!;
    for (const box of Object.values(life.fronts)) {
      if (!box) continue;
      const [l, t, w, h, x, y] = box;
      const k = painting.naturalWidth / life.size[0];
      lay.drawImage(painting, l * k, t * k, w * k, h * k, x, y, w, h);
    }
    cut.drawImage(whole, 0, 0);
    shown = 0;
  };
  /** Rain or snow, or neither, from now on. */
  const fall = (next: Weather) => {
    if (next.falling !== weather.falling) wet = 0;
    weather = next;
  };
  const hide = () => {
    pieces = undefined;
    clear();
  };

  let scale = 1; // canvas pixels for one of the painting's
  let width = 0; // the picture on the page
  const fit = () => {
    width = city.clientWidth;
    const height = city.clientHeight;
    const dense = Math.min(devicePixelRatio || 1, 2.5);
    canvas.width = Math.round(width * dense);
    canvas.height = Math.round(height * dense);
    scale = canvas.width / life.size[0];
    for (const [name, line] of drawn) {
      line.dataset.unit = String((width / life.size[0]) * life.unit);
      moveLine(name, line);
    }
  };
  // things fade as they come to the edge of the block
  const edge = (x: number, half: number) =>
    Math.min(1, Math.max(0, (6.35 - Math.abs(x) - half * 0.35) / 0.7));
  const reach = (one: Mover) =>
    one.name === 'carriage'
      ? edge(one.x + 1.3, 2.4)
      : 'length' in one
        ? edge(one.x, (one as Car).length / 2)
        : 1;

  const moveLine = (name: string, line: HTMLElement) => {
    const one = everyone.get(name)!;
    const unit = Number(line.dataset.unit);
    const here = place(one.x, one.z, unit);
    const home = place(Number(line.dataset.x), Number(line.dataset.z), unit);
    line.style.transform = `translate3d(${(here.x - home.x).toFixed(2)}px, ${(here.y - home.y).toFixed(2)}px, 0)`;
    line.style.opacity = reach(one).toFixed(2);
  };

  let last: number[] | undefined;
  const clear = () => {
    if (last) pen.clearRect(last[0], last[1], last[2], last[3]);
    last = undefined;
  };

  /** Draws everything as it is now. `at` is the lens's middle in percent, `radius` its size on the page. */
  const draw = (at: { x: number; y: number }, radius: number, passed: number) => {
    for (const [name, line] of drawn) moveLine(name, line);
    clear();
    if (!pieces || !front) return;
    shown = Math.min(1, shown + passed / 700);
    const r = (radius + 2) * (canvas.width / width);
    const mx = (at.x / 100) * canvas.width;
    const my = (at.y / 100) * canvas.height;
    last = [Math.floor(mx - r), Math.floor(my - r), Math.ceil(r * 2) + 2, Math.ceil(r * 2) + 2];
    pen.save();
    pen.beginPath();
    pen.rect(last[0], last[1], last[2], last[3]);
    pen.clip();
    pen.scale(scale, scale);
    for (const lane of LANES) {
      const here = life.sprites
        .filter((sprite) => laneOf(sprite) === lane && sprite.name !== 'puff')
        .map((sprite) => ({ sprite, one: everyone.get(sprite.name)! }))
        .filter(({ sprite, one }) => one && one.f === sprite.f)
        .sort((a, b) => a.one.z - a.one.x - (b.one.z - b.one.x));
      const boxes: Box[] = [];
      for (const { sprite, one } of here) {
        const alpha = reach(one) * shown;
        if (alpha <= 0) continue;
        const [sx, sy, w, h] = sprite.at;
        const spot = place(one.x, one.z, life.unit);
        const x = spot.x + sprite.off[0];
        const y = spot.y + sprite.off[1] - one.lift * TALL * life.unit;
        if ((x + w) * scale < last[0] || x * scale > last[0] + last[2]) continue;
        if ((y + h) * scale < last[1] || y * scale > last[1] + last[3]) continue;
        if (night && 'way' in one && 'length' in one) beam(one as Car, alpha);
        pen.globalAlpha = alpha;
        pen.drawImage(pieces, sx, sy, w, h, x, y, w, h);
        boxes.push([x, y, w, h]);
        if (sprite.name === 'stack') boxes.push(steam(x, y));
      }
      // what stands in front of this lane goes back over whatever just passed behind it
      const cut = life.fronts[lane];
      pen.globalAlpha = 1;
      if (!cut) continue;
      const [l, t, w, h, fx, fy] = cut;
      for (const [x, y, bw, bh] of boxes) {
        const x0 = Math.max(x, l);
        const y0 = Math.max(y, t);
        const cw = Math.min(x + bw, l + w) - x0;
        const ch = Math.min(y + bh, t + h) - y0;
        if (cw > 0 && ch > 0) pen.drawImage(front, fx + x0 - l, fy + y0 - t, cw, ch, x0, y0, cw, ch);
      }
    }
    pen.restore();
    wet = Math.min(1, wet + passed / 1200);
    drawWeather(pen, weather, last, [canvas.width, canvas.height], {
      dense: canvas.width / width,
      clock,
      dark: night,
      alpha: shown * wet,
    });
  };
  // steam comes off the stack in puffs that grow, drift and thin out
  const steam = (x: number, y: number): Box => {
    const puff = life.sprites.find((sprite) => sprite.name === 'puff')!;
    const [sx, sy, w, h] = puff.at;
    const spot = place(stack.x, stack.z, life.unit);
    for (let i = 0; i < 5; i++) {
      const t = (clock * 0.24 + i / 5) % 1;
      const size = 0.55 + t * 0.95;
      const px = spot.x + puff.off[0] + w / 2 - t * 0.34 * life.unit * ACROSS;
      const py = spot.y + puff.off[1] + h / 2 + (0.36 - t * 0.95) * TALL * life.unit;
      pen.globalAlpha = shown * 0.85 * Math.min(1, t * 6) * (1 - t) ** 0.8;
      pen.drawImage(pieces!, sx, sy, w, h, px - (w * size) / 2, py - (h * size) / 2, w * size, h * size);
    }
    return [x - 30, y - 60, 90, 100];
  };
  // headlights on the road ahead, after dark
  const beam = (one: Car, alpha: number) => {
    const spot = place(one.x + one.way * (one.length / 2 + 0.42), one.z, life.unit);
    pen.save();
    pen.globalCompositeOperation = 'lighter';
    pen.globalAlpha = alpha * night;
    pen.transform(ACROSS, -UP, ACROSS, UP, spot.x, spot.y);
    pen.scale(0.62 * life.unit, 0.24 * life.unit);
    const glow = pen.createRadialGradient(0, 0, 0, 0, 0, 1);
    glow.addColorStop(0, 'rgb(255 206 120 / 0.42)');
    glow.addColorStop(1, 'rgb(255 206 120 / 0)');
    pen.fillStyle = glow;
    pen.fillRect(-1, -1, 2, 2);
    pen.restore();
  };

  return { step, draw, show, hide, fit, fall };
}
