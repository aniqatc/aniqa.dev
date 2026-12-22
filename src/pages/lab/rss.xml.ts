// New and revisited lab entries (src/lib/feed.ts).
import type { APIRoute } from 'astro';
import { rssResponse } from '../../lib/feed';

export const GET: APIRoute = () =>
  rssResponse({
    title: 'Aniqa’s lab',
    description: 'My digital sketchbook: everything I’ve made while learning.',
    path: '/lab/rss.xml',
    sections: ['lab'],
  });
