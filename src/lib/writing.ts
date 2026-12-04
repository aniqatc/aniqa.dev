// Writing: posts in src/content/writing/<slug>/ → /writing/<slug>
import { getReviews, type Review } from './reviews';
import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'writing'>;

// ---------- which posts show ----------
// Drafts show while you write: on the dev server, and on Vercel's preview links for a branch (VERCEL_ENV is
// "preview" there), so you can share a draft before it's out. aniqa.dev itself only ever shows finished posts.
const onPreview = () => (import.meta.env.VERCEL_ENV ?? process.env.VERCEL_ENV) === 'preview';
export const showDrafts = () => import.meta.env.DEV || onPreview();
const visible = (post: Post) => showDrafts() || !post.data.draft;

/** Every post that shows here, newest first. */
export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection('writing', visible);
  return posts.sort((a, b) => b.data.date.localeCompare(a.data.date) || a.data.title.localeCompare(b.data.title));
}

/** The newest post, or undefined before the first one. */
export async function getLatestPost(): Promise<Post | undefined> {
  return (await getPosts())[0];
}

/**
 * The newest thing on /writing, a post or a review, for the home page's Writing row. On the same day, the post wins.
 */
export async function getLatestWriting(): Promise<{ kind: 'post'; post: Post } | { kind: 'review'; review: Review } | undefined> {
  const post = await getLatestPost();
  const review = (await getReviews()).at(-1);
  if (review && (!post || review.data.date > post.data.date)) return { kind: 'review', review };
  return post && { kind: 'post', post };
}

// ---------- the list on /writing: by year, with each series folded into one row ----------
/** A row in a year: a post on its own, or a series' parts from that year (newest part first). */
export type ListRow = { kind: 'post'; post: Post } | { kind: 'series'; name: string; parts: Post[] };
export type ListYear = { year: string; rows: ListRow[] };

/** The newest day in a row, which decides where it sits in its year. */
const rowDate = (row: ListRow) => (row.kind === 'post' ? row.post.data.date : row.parts[0].data.date);

/**
 * Posts grouped by year, newest year first. In a year, a series shows once, where its newest part that year falls,
 * holding all of that year's parts; one-off posts sit around it by date. A series spanning two years shows in both.
 */
export function listByYear(posts: Post[]): ListYear[] {
  const years = new Map<string, ListRow[]>();
  for (const post of posts) {
    const year = post.data.date.slice(0, 4);
    const rows = years.get(year) ?? [];
    years.set(year, rows);
    const series = post.data.series;
    const seriesRow = series && rows.find((row) => row.kind === 'series' && row.name === series.name);
    if (seriesRow && seriesRow.kind === 'series') seriesRow.parts.push(post);
    else rows.push(series ? { kind: 'series', name: series.name, parts: [post] } : { kind: 'post', post });
  }
  return [...years.entries()]
    .sort(([a], [b]) => b.localeCompare(a))
    .map(([year, rows]) => {
      rows.forEach((row) => row.kind === 'series' && row.parts.sort((a, b) => b.data.series!.part - a.data.series!.part));
      return { year, rows: rows.sort((a, b) => rowDate(b).localeCompare(rowDate(a))) };
    });
}

// ---------- series ----------
/** One part in a series' list: a post to open, or one announced as coming up (no link yet). */
export type SeriesPart = { post: Post; part: number; upcoming: boolean };

/**
 * The parts of a post's series, in part order: every post that shows, plus drafts marked `announce` (listed
 * with their date as coming up). Undefined for a post that isn't in a series.
 */
export async function seriesFor(post: Post): Promise<SeriesPart[] | undefined> {
  const name = post.data.series?.name;
  if (!name) return undefined;
  const all = await getCollection('writing', (entry) => entry.data.series?.name === name);
  return all
    .filter((entry) => visible(entry) || entry.data.announce)
    .map((entry) => ({ post: entry, part: entry.data.series!.part, upcoming: !visible(entry) }))
    .sort((a, b) => a.part - b.part);
}

// ---------- small things for the page ----------
/** About how long it takes to read, from the Markdown: 230 words a minute, at least 1. */
export const readingMinutes = (post: Post) =>
  Math.max(1, Math.round((post.body ?? '').split(/\s+/).filter(Boolean).length / 230));

/** "Building Little Doors · Part 1 of 5" for a post in a series, or undefined. */
export function seriesLabel(post: Post, parts: SeriesPart[] | undefined) {
  if (!post.data.series || !parts) return undefined;
  return `${post.data.series.name} · Part ${post.data.series.part} of ${parts.length}`;
}
