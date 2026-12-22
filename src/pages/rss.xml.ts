// Everything new on aniqa.dev: posts, lab entries and app reviews (src/lib/feed.ts).
import type { APIRoute } from 'astro';
import { rssResponse } from '../lib/feed';

export const GET: APIRoute = () =>
  rssResponse({
    title: 'Aniqa',
    description: 'New writing, app reviews and lab entries from Aniqa.',
    path: '/rss.xml',
    sections: ['writing', 'lab', 'reviews'],
  });
