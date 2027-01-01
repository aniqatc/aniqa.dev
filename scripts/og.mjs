#!/usr/bin/env node
// Generate Open Graph images and the Apple touch icon using the site's fonts and colours.
//
//   public/og/<collection>/<slug>.png  One card per published entry, rendered from /dev/og/<collection>/<slug>
//   public/og/reviews/<slug>.png       One per published review: its scorecard at 1200 × 630, rendered from
//                                      /dev/scorecard/<theme>/<slug> (npm run scorecard makes the one for X)
//   public/og-portfolio.png            The home page's card, and for pages without their own: New York, from /dev/og/portfolio
//   public/og-lab.png                  The Lab's card: the sketchbook, from /dev/og/lab. When either changes, raise
//                                      CARDS in src/layouts/Base.astro, or X and others keep showing the old one
//   public/apple-touch-icon.png        180 × 180 home-screen icon
//
// Run `npm run og` after adding an entry or review, or changing its screenshot or scores.
// Uses Playwright's Chromium and reuses the dev server on port 4321 when available.
// Otherwise, starts a temporary server on port 4399.
import { spawn } from 'node:child_process';
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createServer } from 'node:net';
import { pathToFileURL } from 'node:url';
import { chromium } from 'playwright';

// ---------- the home-screen icon ----------
const icon = () => `<!doctype html><html><head><style>
  * { margin: 0; } body { width: 180px; height: 180px; background: #16151b; display: grid; place-items: center; }
  img { width: 128px; height: 128px; }
</style></head><body><img src="data:image/svg+xml;base64,${readFileSync('public/favicon.svg').toString('base64')}"></body></html>`;

const getAvailablePort = async () => {
  const listener = createServer();
  await new Promise((resolve, reject) => {
    listener.once('error', reject);
    listener.listen(0, '127.0.0.1', resolve);
  });
  const address = listener.address();
  if (!address || typeof address === 'string') throw new Error('Could not get an available port');
  await new Promise((resolve, reject) => {
    listener.close((error) => (error ? reject(error) : resolve()));
  });
  return address.port;
};

// ---------- pages to render ----------
const pages = [{ out: 'public/apple-touch-icon.png', size: [180, 180], html: icon() }];

// ---------- temporary directory and browser setup ----------
const dir = mkdtempSync(join(tmpdir(), 'og-'));
let browser;
let server = null;
let interrupted = false;
const onSigint = () => {
  interrupted = true;
  process.exitCode = 130;
  void browser?.close();
};
process.once('SIGINT', onSigint);

try {
  browser = await chromium.launch();
  for (const { out, size, html } of pages) {
    if (interrupted) throw new Error('Generation interrupted');
    const file = join(dir, 'page.html');
    writeFileSync(file, html);
    const page = await browser.newPage({ viewport: { width: size[0], height: size[1] } });
    await page.goto(pathToFileURL(file).href);
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: out });
    await page.close();
    console.log(`✓ ${out} (${size.join(' × ')})`);
  }
  // This section generates individual Open Graph images for each published entry.
  const entries = ['projects', 'experiments'].flatMap((collection) =>
    readdirSync(`src/content/${collection}`)
      .filter((slug) => existsSync(`src/content/${collection}/${slug}/index.md`))
      // drafts get no card: public/ files are reachable even when the page is hidden
      .filter(
        (slug) =>
          !/^draft:\s*(true|preview)/m.test(
            readFileSync(`src/content/${collection}/${slug}/index.md`, 'utf8'),
          ),
      )
      .map((slug) => ({ collection, slug, path: `/dev/og/${collection}/${slug}` })),
  );
  // reviews: the scorecard, in the review's own theme (night unless cardTheme says day)
  if (existsSync('src/content/reviews')) {
    for (const slug of readdirSync('src/content/reviews')) {
      const file = `src/content/reviews/${slug}/index.md`;
      if (!existsSync(file)) continue;
      const text = readFileSync(file, 'utf8');
      if (/^draft:\s*true/m.test(text)) continue;
      const theme = text.match(/^cardTheme:\s*['"]?(night|day)/m)?.[1] ?? 'night';
      entries.push({ collection: 'reviews', slug, path: `/dev/scorecard/${theme}/${slug}` });
    }
  }

  let base = 'http://localhost:4321';
  // a server that hangs counts as down (5s), so a stuck dev server can't freeze the script
  const up = (url) =>
    fetch(url, { signal: AbortSignal.timeout(5000) })
      .then((r) => r.ok)
      .catch(() => false);
  if (!(await up(`${base}/lab`))) {
    const port = await getAvailablePort();
    base = `http://127.0.0.1:${port}`;
    console.log(`… no dev server on 4321, starting one on ${port} (stopped again at the end)`);
    server = spawn('npx', ['astro', 'dev', '--host', '127.0.0.1', '--port', String(port), '--ignore-lock'], {
      stdio: 'ignore',
      detached: true,
    });
    let ready = false;
    for (let i = 0; i < 60 && !interrupted; i++) {
      if (server.exitCode !== null || server.signalCode !== null) {
        throw new Error(
          `Astro dev server exited before becoming ready (${server.exitCode ?? server.signalCode})`,
        );
      }
      if (await up(`${base}/lab`)) {
        ready = true;
        break;
      }
      await new Promise((r) => setTimeout(r, 1000));
    }
    if (interrupted) throw new Error('Generation interrupted');
    if (!ready) throw new Error(`Astro dev server did not become ready at ${base}`);
  }

  // ---------- clean up old cards and generate new ones ----------
  if (interrupted) throw new Error('Generation interrupted');
  // the home page's and the Lab's: the lens over midtown on a fall day, and nothing moving
  const big = await browser.newPage({ viewport: { width: 1200, height: 630 }, reducedMotion: 'reduce' });
  await big.clock.setFixedTime('2026-10-20T16:00:00Z');
  for (const name of ['portfolio', 'lab']) {
    const res = await big.goto(`${base}/dev/og/${name}`, { waitUntil: 'networkidle' });
    if (!res?.ok()) throw new Error(`/dev/og/${name} returned ${res?.status()}`);
    await big.evaluate(() => document.fonts.ready);
    await big.mouse.move(866, 306);
    await big.waitForTimeout(1500); // the painting fades in
    await big.screenshot({ path: `public/og-${name}.png` });
    console.log(`✓ public/og-${name}.png`);
  }
  await big.close();
  rmSync('public/og', { recursive: true, force: true }); // start clean, so deleted entries lose their cards
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  for (const { collection, slug, path } of entries) {
    if (interrupted) throw new Error('Generation interrupted');
    const out = `public/og/${collection}/${slug}.png`;
    mkdirSync(`public/og/${collection}`, { recursive: true });
    const res = await page.goto(`${base}${path}`, { waitUntil: 'networkidle' });
    if (!res?.ok()) {
      console.error(`✗ ${out}: card page returned ${res?.status()}`);
      process.exitCode = 1;
      continue;
    }
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: out });
    console.log(`✓ ${out}`);
  }
} catch (error) {
  if (!interrupted) throw error;
} finally {
  process.off('SIGINT', onSigint);
  try {
    await browser?.close();
  } finally {
    if (server) {
      try {
        process.kill(-server.pid);
      } catch (error) {
        if (error.code !== 'ESRCH') throw error;
      }
    }
    rmSync(dir, { recursive: true, force: true });
  }
}
