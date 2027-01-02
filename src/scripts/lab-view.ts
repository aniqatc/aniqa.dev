// The bar on the Lab: filters by kind, and pictures or a list. Both choices last for the visit (sessionStorage), so
// coming back from an entry finds the Lab the way it was left. The bar stays under the header while you scroll
// (lab.css).
import { onPage } from './page';

const KEY = 'lab-view';
type Choice = { filter: string; view: string };

const read = (): Partial<Choice> => {
  try {
    return JSON.parse(sessionStorage.getItem(KEY) ?? '{}');
  } catch {
    return {}; // storage blocked or unreadable: start from All, as pictures
  }
};
const save = (choice: Choice) => {
  try {
    sessionStorage.setItem(KEY, JSON.stringify(choice));
  } catch {
    // the choice still works on this page
  }
};

onPage(() => {
  const lab = document.querySelector<HTMLElement>('[data-lab]');
  if (!lab) return;
  const filters = [...lab.querySelectorAll<HTMLButtonElement>('[data-filter]')];
  const views = [...lab.querySelectorAll<HTMLButtonElement>('[data-view]')];
  const choice: Choice = { filter: 'all', view: 'pictures', ...read() };
  // a saved filter that no longer exists falls back to All
  if (!filters.some((button) => button.dataset.filter === choice.filter)) choice.filter = 'all';
  if (!views.some((button) => button.dataset.view === choice.view)) choice.view = 'pictures';

  const show = () => {
    lab.dataset.showing = choice.view; // the list has its own lines, so the bar drops its one (lab.css)
    for (const button of filters)
      button.setAttribute('aria-pressed', String(button.dataset.filter === choice.filter));
    for (const button of views)
      button.setAttribute('aria-pressed', String(button.dataset.view === choice.view));
    for (const panel of lab.querySelectorAll<HTMLElement>('[data-panel]'))
      panel.hidden = panel.dataset.panel !== choice.view;
    for (const entry of lab.querySelectorAll<HTMLElement>('.tiles > .tile, .row'))
      entry.hidden = choice.filter !== 'all' && entry.dataset.group !== choice.filter;
    // a year with nothing left in it goes too
    for (const year of lab.querySelectorAll<HTMLElement>('.lab-year'))
      year.hidden = !year.querySelector('.row:not([hidden])');
  };

  const onClick = (event: MouseEvent) => {
    const button = (event.target as Element).closest<HTMLButtonElement>('[data-filter], [data-view]');
    if (!button) return;
    if (button.dataset.filter) choice.filter = button.dataset.filter;
    if (button.dataset.view) choice.view = button.dataset.view;
    save(choice);
    show();
    // from further down, back to where the bar sits so what's left starts at its first one
    const bar = lab.querySelector('.lab-bar')!;
    if (lab.getBoundingClientRect().top < bar.getBoundingClientRect().top - 1)
      lab.scrollIntoView({ block: 'start', behavior: 'instant' });
    // on a phone the button just pressed gives way to the other view's, so focus goes there
    if (button.dataset.view && !button.offsetParent)
      views.find((other) => other !== button)?.focus({ preventScroll: true });
  };

  show();
  lab.addEventListener('click', onClick);
  return () => lab.removeEventListener('click', onClick);
});
