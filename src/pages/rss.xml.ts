// Everything new on aniqa.dev: posts, lab entries and app reviews (src/lib/feed.ts).
import type { APIRoute } from 'astro';
import { rssResponse } from '../lib/feed';

export const GET: APIRoute = () =>
  rssResponse({
    title: 'Aniqa',
    description: 'New posts, lab entries and app reviews from Aniqa.',
    path: '/rss.xml',
    sections: ['writing', 'lab', 'reviews'],
  });
