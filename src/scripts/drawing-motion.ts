// The lab's drawings move: anything with data-moves (a Lab tile's link, the home page's Lab row) plays its drawing while
// the pointer is on it or keyboard focus is in it. On a phone or tablet, where nothing hovers, each one plays once, the
// first time you scroll to it. Every drawing plays all the way through, ends where it started, and only then stops, so
// leaving early never makes it jump. What moves is in src/styles/drawing-motion.css. Not with reduced motion on.
import { onPage } from './page';

const REST = 500; // ms still between two rounds, while the pointer stays
const GAP = 260; // ms between one starting and the next, when several scroll in together

onPage(() => {
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const touch = matchMedia('(hover: none)');
  const left = new AbortController();
  const { signal } = left;
  const busy = new WeakSet<HTMLElement>();

  /** One round, start to end. */
  const round = async (host: HTMLElement) => {
    host.classList.add('playing');
    const moves = host
      .getAnimations({ subtree: true })
      .filter((move) => move instanceof CSSAnimation && move.animationName.startsWith('m-'));
    await Promise.allSettled(moves.map((move) => move.finished));
    host.classList.remove('playing');
  };
  /** Round after round, for as long as `more` says so. */
  const play = async (host: HTMLElement, more: () => boolean) => {
    if (busy.has(host) || still.matches) return;
    busy.add(host);
    do {
      await round(host);
      await new Promise((done) => setTimeout(done, REST));
    } while (more() && !signal.aborted && !still.matches);
    busy.delete(host);
  };

  const hosts = document.querySelectorAll<HTMLElement>('[data-moves]');
  for (const host of hosts) {
    let over = false;
    const start = () => {
      over = true;
      void play(host, () => over);
    };
    const end = () => (over = false);
    host.addEventListener('pointerenter', ({ pointerType }) => pointerType !== 'touch' && start(), {
      signal,
    });
    host.addEventListener('pointerleave', end, { signal });
    host.addEventListener(
      'focusin',
      ({ target }) => (target as Element).matches(':focus-visible') && start(),
      { signal },
    );
    host.addEventListener('focusout', end, { signal });
  }

  // ---------- touch: once each, as they come well into view, one after another ----------
  if (!touch.matches) return () => left.abort();
  const seen = new Set<HTMLElement>();
  let next = 0; // when the next one may start
  const watcher = new IntersectionObserver(
    (entries) => {
      for (const { target, isIntersecting } of entries) {
        const host = target as HTMLElement;
        if (!isIntersecting) {
          seen.delete(host);
          continue;
        }
        seen.add(host);
        const now = performance.now();
        next = Math.max(next + GAP, now);
        setTimeout(() => {
          // scrolled past before its turn: it waits for the next time
          if (!seen.has(host) || signal.aborted) return;
          watcher.unobserve(host);
          void play(host, () => false);
        }, next - now);
      }
    },
    { rootMargin: '-10% 0px -14%', threshold: 0.7 },
  );
  for (const host of hosts) watcher.observe(host);
  return () => {
    left.abort();
    watcher.disconnect();
  };
});
