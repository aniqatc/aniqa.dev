// The lens over New York on the home page (CityLens.astro): it drifts along a slow loop, follows the pointer while
// it's over the picture, and drifts on from there a moment after it leaves. What moves in the city is in city-life.ts.
// When it's raining or snowing in New York it does here too (city-weather.ts). Under reduced motion it all stays where it's put.
import { cityLife } from './city-life';
import { weatherNow, type Weather } from './city-weather';
import { onPage } from './page';

// ---------- what it's like in New York right now ----------
const SEASONS = ['winter', 'spring', 'summer', 'fall'];
const TIMES = ['dawn', 'day', 'dusk', 'night'];
const TIME_WORDS = ['at sunrise', 'by day', 'at sunset', 'at night'];

/** The season there, from the month: December to February is winter. */
function seasonNow(now: Date) {
  const month = Number(
    new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', month: 'numeric' }).format(now),
  );
  return Math.floor((month % 12) / 3);
}

/** The light there, from how high the sun is over the city, so it follows the real sunrise and sunset all year. */
function timeNow(now: Date) {
  const rad = Math.PI / 180;
  const days = now.getTime() / 86_400_000 - 10_957.5; // since noon on January 1, 2000
  const mean = (357.529 + 0.98560028 * days) * rad;
  const long = (280.459 + 0.98564736 * days + 1.915 * Math.sin(mean) + 0.02 * Math.sin(2 * mean)) * rad;
  const tilt = 23.439 * rad;
  const declination = Math.asin(Math.sin(tilt) * Math.sin(long));
  const ascension = Math.atan2(Math.cos(tilt) * Math.sin(long), Math.cos(long));
  // how far the sun is past due south, from -180 to 180 degrees: before zero is morning
  const spin = (280.46062 + 360.98564737 * days - 73.97) * rad - ascension;
  const angle = Math.atan2(Math.sin(spin), Math.cos(spin));
  const north = 40.75 * rad;
  const height =
    Math.asin(
      Math.sin(north) * Math.sin(declination) + Math.cos(north) * Math.cos(declination) * Math.cos(angle),
    ) / rad;
  if (height > 7) return 1;
  if (height < -5) return 3;
  return angle < 0 ? 0 : 2;
}

onPage(() => {
  const city = document.querySelector<HTMLButtonElement>('[data-city]');
  if (!city) return;
  const paintings = [...city.querySelectorAll<HTMLImageElement>('[data-painting]')];
  const ring = city.querySelector<HTMLElement>('[data-ring]')!;
  const life = cityLife(city);
  let radius = 0;
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  let ahead = 0; // how many taps ahead of now it is, back to now after four
  let weather: Weather = { falling: null, amount: 0 }; // there, right now

  // ---------- which painting shows: each is fetched the first time it's needed, and fades in once it's ready ----------
  const paint = () => {
    const now = new Date();
    const season = (seasonNow(now) + ahead) % 4;
    const time = (timeNow(now) + ahead) % 4;
    const name = `${SEASONS[season]}-${TIMES[time]}`;
    const falling = ahead ? null : weather.falling; // it's only now that it's raining, not next season
    life.fall(falling ? weather : { falling, amount: 0 });
    city.setAttribute(
      'aria-label',
      `New York, painted in ${SEASONS[season]} ${TIME_WORDS[time]}${falling ? ` in the ${falling}` : ''}. Show another season and time`,
    );
    if (city.dataset.showing === name) return;
    const next = paintings.find((image) => image.dataset.painting === name)!;
    if (!next.src) next.src = next.dataset.src!;
    city.dataset.showing = name;
    const extras = [next.dataset.life!, next.dataset.front!].map((src) =>
      Object.assign(new Image(), { src }),
    );
    next
      .decode()
      .catch(() => {})
      .then(() => {
        if (city.dataset.showing !== name) return;
        life.hide();
        for (const image of paintings) image.toggleAttribute('data-on', image === next);
      });
    Promise.all([next, ...extras].map((image) => image.decode()))
      .then(() => {
        if (city.dataset.showing !== name) return;
        life.show(name, next, extras[0], extras[1]);
        life.draw(at, radius, frame ? 0 : 1000);
      })
      .catch(() => {}); // without its moving pieces it's simply still
  };
  const onClick = () => {
    ahead = (ahead + 1) % 4;
    paint();
  };

  // ---------- where the lens is, in percent of the picture ----------
  const at = { x: 30, y: 45 };
  let target: { x: number; y: number } | undefined; // the pointer, while it's over the picture
  let release = 0;
  let frame = 0;
  let last = 0;
  let time = 0;
  const place = () => {
    city.style.setProperty('--x', `${at.x.toFixed(2)}%`);
    city.style.setProperty('--y', `${at.y.toFixed(2)}%`);
  };
  const step = (now: number) => {
    frame = requestAnimationFrame(step);
    const passed = Math.min(now - last, 64);
    last = now;
    if (!target) time += passed / 5200;
    const to = target ?? { x: 50 - 23 * Math.cos(time), y: 50 + 15 * Math.sin(time * 1.6) };
    // quick to the pointer, gentle on the way back to the loop
    const ease = 1 - Math.exp(-passed / (target ? 45 : 420));
    at.x += (to.x - at.x) * ease;
    at.y += (to.y - at.y) * ease;
    place();
    life.step(passed);
    life.draw(at, radius, passed);
  };
  const start = () => {
    if (frame || calm.matches) return;
    last = performance.now();
    frame = requestAnimationFrame(step);
  };
  const stop = () => {
    cancelAnimationFrame(frame);
    frame = 0;
  };

  const onPoint = (event: PointerEvent) => {
    clearTimeout(release);
    const box = city.getBoundingClientRect();
    target = {
      x: ((event.clientX - box.left) / box.width) * 100,
      y: ((event.clientY - box.top) / box.height) * 100,
    };
    if (!frame) {
      Object.assign(at, target);
      place();
      life.draw(at, radius, 1000);
    }
  };
  const onLeave = () => {
    clearTimeout(release);
    release = window.setTimeout(() => (target = undefined), 1200);
  };
  const onCalm = () => (calm.matches ? stop() : start());

  // it only moves while it's on screen
  const watcher = new IntersectionObserver(([entry]) => (entry.isIntersecting ? start() : stop()));
  watcher.observe(city);
  const sizes = new ResizeObserver(() => {
    radius = ring.offsetWidth / 2;
    life.fit();
    life.draw(at, radius, 1000);
  });
  sizes.observe(city);
  city.addEventListener('pointermove', onPoint);
  city.addEventListener('pointerdown', onPoint);
  city.addEventListener('pointerleave', onLeave);
  city.addEventListener('pointercancel', onLeave);
  city.addEventListener('click', onClick);
  calm.addEventListener('change', onCalm);
  const look = async () => {
    if (document.hidden) return;
    weather = await weatherNow();
    if (!gone) paint();
    if (!frame) life.draw(at, radius, 2000);
  };
  let gone = false;
  paint();
  void look();
  const clock = setInterval(paint, 30_000); // the light changes while the page is open
  const sky = setInterval(look, 20 * 60_000); // and so does the weather

  return () => {
    gone = true;
    stop();
    clearTimeout(release);
    watcher.disconnect();
    sizes.disconnect();
    calm.removeEventListener('change', onCalm);
    clearInterval(clock);
    clearInterval(sky);
  };
});
