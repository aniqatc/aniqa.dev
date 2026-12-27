// The hover preview on /writing (HoverPreview.astro): what a row's card shows.
import type { ImageMetadata } from 'astro';
import { getImage } from 'astro:assets';
import { screensFor, type Review } from './reviews';
import type { Post } from './writing';

// a post's own picture: src/content/writing/<slug>/preview.png (16:10), if it has one
const pictures = import.meta.glob<{ default: ImageMetadata }>('../content/writing/*/preview.png', {
  eager: true,
});

const small = async (src: ImageMetadata) => (await getImage({ src, width: 600, format: 'webp' })).src;

/** A review's card: its app's screenshot, placed by the device it was taken on. */
export async function reviewPreview(review: Review) {
  const [screen] = screensFor(review);
  if (!screen) return {};
  const { app, type, brand, device, desktop } = review.data;
  // a Mac or phone capture is only the app, so it gets a wallpaper behind it; the rest fill the card
  const frame =
    device === 'desktop'
      ? desktop === 'notch'
        ? 'notch'
        : 'window'
      : device === 'phone'
        ? 'phone'
        : undefined;
  return {
    'data-slug': review.id,
    'data-t': app,
    'data-u': type,
    'data-preview': await small(screen),
    'data-frame': frame,
    'data-brand': brand,
  };
}

/** A post's card: its preview.png, or a launch post's app icon. A post with neither has no card. */
export async function postPreview(post: Post) {
  const { title, launch, series } = post.data;
  const picture = pictures[`../content/writing/${post.id}/preview.png`]?.default;
  const src = picture ?? launch?.logo;
  if (!src) return {};
  return {
    'data-slug': post.id,
    'data-t': title,
    'data-u': series ? `Part ${series.part}` : 'Post',
    'data-preview': await small(src),
    'data-frame': picture ? undefined : 'icon',
    'data-brand': launch?.brand,
  };
}
