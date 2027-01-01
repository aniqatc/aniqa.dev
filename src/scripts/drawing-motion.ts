// The lab's drawings move on hover: anything with data-moves (a Lab tile's link, the home page's Lab row) plays its
// drawing while the pointer is on it or keyboard focus is in it. Every drawing plays all the way through, ends where it
// started, and only then stops, so leaving early never makes it jump. What moves is in src/styles/drawing-motion.css.
// Not on touch (a tap just opens the page), and not with reduced motion on.
import { onPage } from './page';

const REST = 500; // ms still between two rounds, while the pointer stays

onPage(() => {
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const left = new AbortController();
  const { signal } = left;

  for (const host of document.querySelectorAll<HTMLElement>('[data-moves]')) {
    let over = false;
    let playing = false;

    const play = async () => {
      if (playing || still.matches) return;
      playing = true;
      while (over && !signal.aborted && !still.matches) {
        host.classList.add('playing');
        const moves = host
          .getAnimations({ subtree: true })
          .filter((move) => move instanceof CSSAnimation && move.animationName.startsWith('m-'));
        await Promise.allSettled(moves.map((move) => move.finished));
        host.classList.remove('playing');
        await new Promise((done) => setTimeout(done, REST));
      }
      playing = false;
    };

    host.addEventListener(
      'pointerenter',
      ({ pointerType }) => {
        if (pointerType === 'touch') return;
        over = true;
        void play();
      },
      { signal },
    );
    host.addEventListener('pointerleave', () => (over = false), { signal });
    host.addEventListener(
      'focusin',
      ({ target }) => {
        if (!(target as Element).matches(':focus-visible')) return;
        over = true;
        void play();
      },
      { signal },
    );
    host.addEventListener('focusout', () => (over = false), { signal });
  }
  return () => left.abort();
});
