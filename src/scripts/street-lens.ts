// The lens over the street on the home page (StreetLens.astro): it drifts along a slow loop, follows the pointer while
// it's over the picture, and drifts on from there a moment after it leaves. Under reduced motion it stays where it's put.
import { onPage } from './page';

const SEASONS = ['winter', 'spring', 'summer', 'fall'];
/** The season a month is in: December to February is winter. */
const seasonOf = (month: number) => Math.floor(((month + 1) % 12) / 3);

onPage(() => {
  const street = document.querySelector<HTMLButtonElement>('[data-street]');
  if (!street) return;
  const paintings = [...street.querySelectorAll<HTMLImageElement>('[data-painting]')];
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const isDay = () => document.documentElement.dataset.theme === 'day';
  let season = seasonOf(new Date().getMonth());

  // ---------- which painting shows: each is fetched the first time it's needed, and fades in once it's ready ----------
  const paint = () => {
    const name = isDay() ? SEASONS[season] : 'night';
    const next = paintings.find((image) => image.dataset.painting === name)!;
    if (!next.src) next.src = next.dataset.src!;
    street.dataset.showing = name;
    street.setAttribute(
      'aria-label',
      `Our street, painted ${isDay() ? `in ${name}. Show the next season` : 'on a winter night'}`,
    );
    next
      .decode()
      .catch(() => {})
      .then(() => {
        if (street.dataset.showing !== name) return;
        for (const image of paintings) image.toggleAttribute('data-on', image === next);
      });
  };
  const onClick = () => {
    if (!isDay()) return;
    season = (season + 1) % SEASONS.length;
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
    street.style.setProperty('--x', `${at.x.toFixed(2)}%`);
    street.style.setProperty('--y', `${at.y.toFixed(2)}%`);
  };
  const step = (now: number) => {
    frame = requestAnimationFrame(step);
    const passed = Math.min(now - last, 64);
    last = now;
    if (!target) time += passed / 5200;
    const to = target ?? { x: 50 - 22 * Math.cos(time), y: 44 + 13 * Math.sin(time * 1.6) };
    // quick to the pointer, gentle on the way back to the loop
    const ease = 1 - Math.exp(-passed / (target ? 45 : 420));
    at.x += (to.x - at.x) * ease;
    at.y += (to.y - at.y) * ease;
    place();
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
    const box = street.getBoundingClientRect();
    target = {
      x: ((event.clientX - box.left) / box.width) * 100,
      y: ((event.clientY - box.top) / box.height) * 100,
    };
    if (!frame) {
      Object.assign(at, target);
      place();
    }
  };
  const onLeave = () => {
    clearTimeout(release);
    release = window.setTimeout(() => (target = undefined), 1200);
  };
  const onCalm = () => (calm.matches ? stop() : start());

  // it only moves while it's on screen
  const watcher = new IntersectionObserver(([entry]) => (entry.isIntersecting ? start() : stop()));
  watcher.observe(street);
  street.addEventListener('pointermove', onPoint);
  street.addEventListener('pointerdown', onPoint);
  street.addEventListener('pointerleave', onLeave);
  street.addEventListener('pointercancel', onLeave);
  street.addEventListener('click', onClick);
  calm.addEventListener('change', onCalm);
  document.addEventListener('themechange', paint);
  paint();

  return () => {
    stop();
    clearTimeout(release);
    watcher.disconnect();
    calm.removeEventListener('change', onCalm);
    document.removeEventListener('themechange', paint);
  };
});
