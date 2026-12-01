// New app reviews (src/lib/feed.ts).
import type { APIRoute } from 'astro';
import { rssResponse } from '../../lib/feed';

export const GET: APIRoute = () =>
  rssResponse({
    title: 'Aniqa’s app reviews',
    description: 'Reviews of apps, mostly by indie makers.',
    path: '/reviews/rss.xml',
    sections: ['reviews'],
  });
