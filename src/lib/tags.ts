// Tags on /writing: the chips under the Posts / App reviews cards filter both lists by one tag.
// A post's tags are its `tags`. A review's are worked out from what it already says (the device it's on, and Games
// for a game) plus any `tags` of its own, so a review needs no tags to be findable.
import type { Post } from './writing';
import type { Review } from './reviews';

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

// ---------- a review's automatic tags, from its device and kind ----------
const DEVICE_TAGS: Record<Review['data']['device'], string | undefined> = {
  browser: 'Web',
  phone: 'iPhone',
  tablet: 'iPad',
  desktop: 'Mac',
  screen: undefined, // a PC or console game: Games covers it
};

/** Removes repeats ("Mac" from the device and "mac" from the frontmatter), keeping the first spelling. */
const unique = (tags: Tag[]) => tags.filter((tag, index) => tags.findIndex((other) => other.slug === tag.slug) === index);

export const postTags = (post: Post): Tag[] => unique(post.data.tags.map(toTag));

export function reviewTags(review: Review): Tag[] {
  const { device, kind, tags } = review.data;
  const automatic = [DEVICE_TAGS[device], kind === 'game' ? 'Games' : undefined].filter((label) => label !== undefined);
  return unique([...automatic, ...tags].map(toTag));
}

/** The slugs as one attribute value for the filter script: "swift appkit". */
export const tagAttribute = (tags: Tag[]) => tags.map((tag) => tag.slug).join(' ');

/** Every tag on the page, most used first, then A to Z. */
export function tagCounts(posts: Post[], reviews: Review[]): TagCount[] {
  const counts = new Map<string, TagCount>();
  for (const tag of [...posts.flatMap(postTags), ...reviews.flatMap(reviewTags)]) {
    const seen = counts.get(tag.slug);
    if (seen) seen.count += 1;
    else counts.set(tag.slug, { ...tag, count: 1 });
  }
  return [...counts.values()].sort((a, b) => b.count - a.count || a.label.localeCompare(b.label));
}
