// Tags on /writing: a post's `tags`, shown under its title and as the chips that filter the posts. Reviews have
// their own card (App reviews), so they aren't tagged.
import type { Post } from './writing';

/** A tag as shown ("AppKit") and as matched ("appkit"). */
export type Tag = { label: string; slug: string };
/** A tag with how many posts and reviews have it, for the chip row. */
export type TagCount = Tag & { count: number };

/** "Mac apps" → "mac-apps": what the filter and the address (?tag=) use. */
export const tagSlug = (label: string) =>
  label
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

const toTag = (label: string): Tag => ({ label, slug: tagSlug(label) });

/** Removes repeats ("Swift" and "swift"), keeping the first spelling. */
const unique = (tags: Tag[]) => tags.filter((tag, index) => tags.findIndex((other) => other.slug === tag.slug) === index);

export const postTags = (post: Post): Tag[] => unique(post.data.tags.map(toTag));

/** The slugs as one attribute value for the filter script: "swift appkit". */
export const tagAttribute = (tags: Tag[]) => tags.map((tag) => tag.slug).join(' ');

/** Every tag on the posts, most used first, then A to Z. */
export function tagCounts(posts: Post[]): TagCount[] {
  const counts = new Map<string, TagCount>();
  for (const tag of posts.flatMap(postTags)) {
    const seen = counts.get(tag.slug);
    if (seen) seen.count += 1;
    else counts.set(tag.slug, { ...tag, count: 1 });
  }
  return [...counts.values()].sort((a, b) => b.count - a.count || a.label.localeCompare(b.label));
}
