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
