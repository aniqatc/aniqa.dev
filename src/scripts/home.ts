// The home page's clock: the time in New York after "Software engineer in New York".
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
  return () => clearInterval(timer);
});
