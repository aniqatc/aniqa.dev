#!/usr/bin/env node
// Start a post for /writing from templates/post/, with prompts or flags. It starts as a draft, which shows on
// npm run dev and on Vercel preview links, and never on aniqa.dev until you delete `draft: true`.
// Run through `npm run new` (pick "post"), or straight away:
//
//   npm run new -- --kind post --title "Fitting the real Dock"
//   npm run new -- --kind post --title "Fitting the real Dock" --series "Building Little Doors" --part 2 --plug launching-little-doors
//
// Options:
//   --title    The post's title (required)
//   --slug     Folder name and URL slug (defaults to the title)
//   --summary  One or two sentences on what it's about
//   --date     The day it goes up, YYYY-MM-DD (defaults to today)
//   --series   The series' name, if it's part of one
//   --part     Its part number in the series
//   --plug     A launch post's or a project's slug, to end the post with a small card for it
//   --yes      Skip prompts and use defaults for anything missing
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createInterface } from 'node:readline/promises';
import { stdin, stdout, argv, exit } from 'node:process';

const DIR = 'src/content/writing';
const TEMPLATE = 'templates/post/index.md';

// --key value pairs; a bare --flag is true
const flags = {};
for (let i = 2; i < argv.length; i++) {
  const match = argv[i].match(/^--([\w-]+)$/);
  if (!match) continue;
  const next = argv[i + 1];
  flags[match[1]] = next === undefined || next.startsWith('--') ? true : (i++, next);
}

const fail = (message) => {
  console.error(`✗ ${message}`);
  exit(1);
};
const slugify = (text) =>
  text
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
const now = new Date();
const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;

const rl = stdin.isTTY && !flags.yes ? createInterface({ input: stdin, output: stdout }) : null;
// a flag if given, else a prompt, else the fallback
async function ask(key, question, fallback = '') {
  if (flags[key] !== undefined) return flags[key] === true ? '' : String(flags[key]);
  if (!rl) return fallback;
  const hint = fallback ? ` (${fallback})` : '';
  const answer = (await rl.question(`${question}${hint}: `)).trim();
  return answer || fallback;
}

// ---------- answers ----------
const title = await ask('title', 'Title');
if (!title) fail('A post needs a title: --title "…"');
const slug = await ask('slug', 'Slug', slugify(title));
if (!/^[a-z0-9-]+$/.test(slug)) fail(`The slug can only have a–z, 0–9 and dashes (got "${slug}")`);
if (existsSync(`${DIR}/${slug}`)) fail(`${DIR}/${slug} already exists`);
const summary = await ask('summary', 'One or two sentences on what it’s about', '');
const date = await ask('date', 'The day it goes up', today);
if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) fail(`--date must be YYYY-MM-DD (got "${date}")`);
const series = await ask('series', 'Series name, if it’s part of one (Enter to skip)', '');
const part = series ? await ask('part', 'Part number', '1') : '';
const plug = await ask('plug', 'A launch post’s or project’s slug to end with a card for it (Enter to skip)', '');
rl?.close();

// ---------- index.md from the template ----------
// YAML needs quotes around values with colons, quotes or a leading symbol
const quote = (value) =>
  /^[\s\-?[\]{},&*!|>'"%@`~#]|: | #|^\d+$/.test(value) ? `'${value.replace(/'/g, "''")}'` : value;
const template = readFileSync(TEMPLATE, 'utf8');
const [, frontmatter, body] = template.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
const lines = frontmatter.split('\n').map((line) => {
  if (line.startsWith('title:')) return `title: ${quote(title)}`;
  if (line.startsWith('summary:') && summary) return `summary: ${quote(summary)}`;
  if (line.startsWith('date:')) return `date: ${date}`;
  if (line.startsWith('# series:') && series) return `series: { name: ${quote(series)}, part: ${Number(part) || 1} }`;
  if (line.startsWith('# plug:') && plug) return `plug: ${plug}`;
  return line;
});
mkdirSync(`${DIR}/${slug}`, { recursive: true });
writeFileSync(`${DIR}/${slug}/index.md`, `---\n${lines.join('\n')}\n---\n${body}`);

console.log(`✓ ${DIR}/${slug}/index.md (a draft)`);
console.log('  · Write it, then delete `draft: true` when it’s ready');
console.log(`  · Preview at http://localhost:4321/writing/${slug}`);
console.log('  · Then make its link-preview card: npm run og');
