// The home page's small live parts: the time in New York after "Software engineer in New York", and the Lab row's
// squares, which swap the line above them for an entry's name while the mouse is over its square.
import { onPage } from './page';

const clock = new Intl.DateTimeFormat('en-US', {
  timeZone: 'America/New_York',
  hour: 'numeric',
  minute: '2-digit',
});

onPage(() => {
  const time = document.querySelector<HTMLElement>('[data-new-york-time]');
  if (!time) return;
  const tick = () => {
    const now = clock.format(new Date());
    if (time.textContent !== now) time.textContent = now;
  };
  tick();
  const timer = setInterval(tick, 5000);

  const squares = document.querySelector<HTMLElement>('[data-lab-squares]');
  const line = document.querySelector<HTMLElement>('[data-lab-line]');
  const words = line?.textContent ?? '';
  const onOver = (event: PointerEvent) => {
    const name = (event.target as HTMLElement).dataset.name;
    if (line && name && event.pointerType === 'mouse') line.textContent = name;
  };
  const onLeave = () => {
    if (line) line.textContent = words;
  };
  squares?.addEventListener('pointerover', onOver);
  squares?.addEventListener('pointerleave', onLeave);
  return () => clearInterval(timer);
});
