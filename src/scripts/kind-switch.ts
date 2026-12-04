// ---------- The two-card switch at the top of /writing (Posts · App reviews) and /lab (Sketches · Sites) ----------
// KindSwitch.astro draws the cards; each list on the page carries data-kind-group="<kind>". One kind always shows:
// the switch's data-default-kind first, another when the address has #<kind>. Switching fades: the list that's going
// fades out, then the other fades and rises in (Web Animations; instant under reduced motion).
import { onPage } from './page';

const FADE_OUT_MS = 140;
const FADE_IN_MS = 260;
const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Fades an element out, then hides it. */
async function fadeOut(element: HTMLElement) {
  if (!reducedMotion()) {
    await element
      .animate([{ opacity: 1 }, { opacity: 0 }], { duration: FADE_OUT_MS, easing: 'ease-in' })
      .finished.catch(() => {}); // an animation cancelled by the next tap is fine
  }
  element.hidden = true;
}

/** Shows an element, fading and rising it in. */
function fadeIn(element: HTMLElement) {
  element.hidden = false;
  if (reducedMotion()) return;
  element.animate(
    [
      { opacity: 0, transform: 'translateY(6px)' },
      { opacity: 1, transform: 'none' },
    ],
    { duration: FADE_IN_MS, easing: 'cubic-bezier(0.2, 0.7, 0.2, 1)' },
  );
}

onPage(() => {
  const switcher = document.querySelector<HTMLElement>('[data-kind-switch]');
  if (!switcher) return;
  const cards = [...switcher.querySelectorAll<HTMLAnchorElement>('[data-kind-card]')];
  const groups = [...document.querySelectorAll<HTMLElement>('[data-kind-group]')];
  const kinds = cards.map((card) => card.dataset.kindCard ?? '');
  const defaultKind = switcher.dataset.defaultKind ?? kinds[0];

  // ---------- the address: no hash for the default kind, #<kind> for the other ----------
  const kindNow = () => {
    const hash = location.hash.slice(1);
    return kinds.includes(hash) ? hash : defaultKind;
  };
  const save = (kind: string) =>
    history.replaceState(history.state, '', `${location.pathname}${location.search}${kind === defaultKind ? '' : `#${kind}`}`);

  /** Marks the picked card. */
  const mark = (kind: string) =>
    cards.forEach((card) =>
      card.dataset.kindCard === kind ? card.setAttribute('aria-current', 'true') : card.removeAttribute('aria-current'),
    );

  // each change gets a number, so a fade that finishes after a newer tap doesn't undo it
  let latestChange = 0;

  /** Shows one kind's lists: instantly on load, with a fade after a tap. */
  async function show(kind: string, animate: boolean) {
    const change = ++latestChange;
    mark(kind);
    const coming = groups.filter((group) => group.dataset.kindGroup === kind);
    const going = groups.filter((group) => group.dataset.kindGroup !== kind);
    if (!animate) {
      going.forEach((group) => (group.hidden = true));
      coming.forEach((group) => (group.hidden = false));
      return;
    }
    await Promise.all(going.filter((group) => !group.hidden).map(fadeOut));
    if (change !== latestChange) return;
    coming.filter((group) => group.hidden).forEach(fadeIn);
  }

  // ---------- taps: listened for on each card, not the document, so they run before Astro's router
  // (its own document listener treats #<kind> as a jump and scrolls, which is what the cards replace) ----------
  const onClick = (event: MouseEvent) => {
    event.preventDefault();
    const kind = (event.currentTarget as HTMLElement).dataset.kindCard ?? defaultKind;
    save(kind);
    void show(kind, true);
  };
  const onHashChange = () => void show(kindNow(), true);

  void show(kindNow(), false);
  cards.forEach((card) => card.addEventListener('click', onClick));
  window.addEventListener('hashchange', onHashChange);
  return () => {
    cards.forEach((card) => card.removeEventListener('click', onClick));
    window.removeEventListener('hashchange', onHashChange);
  };
});
