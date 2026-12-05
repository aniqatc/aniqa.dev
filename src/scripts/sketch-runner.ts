// Experiment pages: Fullscreen for a framed stage, Day / Night following the site's mood (themes: true), and for a JavaScript sketch
// (src/content/experiments/<slug>/sketch.ts) load it into the stage and wire up Pause / Restart. Each sketch is its own bundle, so a page only downloads its
// own sketch (and p5 or three if it uses them). Everything is torn down before the next page swaps in.
import { STAGE_PAUSE, STAGE_THEME, type Sketch, type StartSketch } from '../lib/sketch';
import { onPage } from './page';

const sketches = import.meta.glob<{ default: StartSketch }>('../content/experiments/*/sketch.ts');

onPage(() => {
  const stage = document.querySelector<HTMLElement>('.stage');
  if (!stage) return;
  const bar = document.querySelector<HTMLElement>('.stage-bar');
  const btn = (act: string) => bar?.querySelector<HTMLButtonElement>(`[data-act="${act}"]`);
  const off = new AbortController(); // removes every document listener added below
  const { signal } = off;
  let sketch: Sketch | undefined;
  let gone = false;

  // Fullscreen: real fullscreen where allowed, plus a fixed full-window stage either way (iPhone Safari has no
  // element fullscreen). Esc, the Exit button or leaving browser fullscreen all close it.
  const open = btn('fullscreen');
  const close = stage.querySelector<HTMLButtonElement>('.fs-exit');
  const exit = () => {
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    stage.classList.remove('fs');
    document.body.classList.remove('fs-lock');
  };
  if (open && close) {
    open.addEventListener('click', () => {
      stage.classList.add('fs');
      document.body.classList.add('fs-lock');
      stage.requestFullscreen?.().catch(() => {});
      close.focus({ preventScroll: true });
    });
    close.addEventListener('click', () => {
      exit();
      open.focus({ preventScroll: true });
    });
    document.addEventListener(
      'fullscreenchange',
      () => {
        if (!document.fullscreenElement && stage.classList.contains('fs')) exit();
        // fullscreen arrived after the stage was already closed (Esc pressed very quickly): back out of it
        if (document.fullscreenElement === stage && !stage.classList.contains('fs'))
          document.exitFullscreen();
      },
      { signal },
    );
    document.addEventListener(
      'keydown',
      (ev) => {
        if (ev.key === 'Escape' && stage.classList.contains('fs')) exit();
      },
      { signal },
    );
  }

  // ---------- Day / Night: a stage made for both (themes: true) follows the site's mood ----------
  // The header's sun / moon button (ThemeToggle.astro) sets the mood for the whole site; such a stage takes .night
  // (the night colours in tokens.css) whenever the page is at night. A JavaScript sketch redraws through recolor();
  // CSS art and studies follow the colours on their own, or listen for the stage:theme event. A stage without
  // themes keeps its daytime colours.
  const followsSite = stage.classList.contains('stage-with-themes');
  /** Whether the page is at night: the visitor's pick, else the page's own mood (the lab is day). */
  const siteIsNight = () => {
    const root = document.documentElement;
    if (root.dataset.theme === 'night' || root.dataset.theme === 'day') return root.dataset.theme === 'night';
    return root.dataset.mode !== 'lab';
  };
  const matchSite = () => {
    if (!followsSite) return;
    const night = siteIsNight();
    if (stage.classList.contains('night') === night) return;
    stage.classList.toggle('night', night);
    sketch?.recolor?.();
    stage.dispatchEvent(new CustomEvent(STAGE_THEME, { detail: { night } }));
  };
  matchSite();
  document.addEventListener('themechange', matchSite, { signal });

  // Pause / Play is in the caption for everything that moves on its own. A study (sketch.astro) that loops marks
  // itself with data-pausable and listens for stage:pause; a JavaScript sketch is wired below once it loads.
  const pausable = stage.querySelector('[data-pausable]');
  const studyPause = btn('pause');
  if (pausable && studyPause) {
    const set = (paused: boolean) => {
      studyPause.textContent = paused ? 'Play' : 'Pause';
      studyPause.toggleAttribute('data-paused', paused);
      stage.dispatchEvent(new CustomEvent(STAGE_PAUSE, { detail: { paused } }));
    };
    let paused = matchMedia('(prefers-reduced-motion: reduce)').matches;
    studyPause.hidden = false;
    studyPause.addEventListener('click', () => set((paused = !paused)), { signal });
    if (paused) set(true);
  }

  // the sketch itself, loaded on demand
  const load = stage.dataset.sketch && sketches[`../content/experiments/${stage.dataset.sketch}/sketch.ts`];
  if (load) {
    load().then(({ default: start }) => {
      if (gone) return; // left the page before it finished loading
      sketch = start(stage);
      const s = sketch;

      const pauseBtn = btn('pause');
      if (pauseBtn && s.pause && s.resume) {
        let paused = false;
        const set = (p: boolean) => {
          paused = p;
          if (p) s.pause!();
          else s.resume!();
          pauseBtn.textContent = p ? 'Play' : 'Pause';
          pauseBtn.toggleAttribute('data-paused', p);
        };
        pauseBtn.hidden = false;
        pauseBtn.addEventListener('click', () => set(!paused));
        // start paused for people who prefer reduced motion; a restart while paused draws a still frame
        if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
          set(true);
          s.restart?.();
        }
      }
      const restartBtn = btn('restart');
      if (restartBtn && s.restart) {
        restartBtn.hidden = false;
        restartBtn.addEventListener('click', () => s.restart!());
      }
    });
  }

  // a full reload or closing the tab
  addEventListener('pagehide', () => sketch?.stop(), { signal });

  return () => {
    gone = true;
    exit();
    sketch?.stop();
    off.abort();
  };
});
