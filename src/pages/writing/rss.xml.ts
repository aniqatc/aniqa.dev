// New posts on /writing (src/lib/feed.ts).
import type { APIRoute } from 'astro';
import { rssResponse } from '../../lib/feed';

export const GET: APIRoute = () =>
  rssResponse({
    title: 'Aniqa’s writing',
    description: 'Notes on building things: what went wrong, what fixed it, and what I learned.',
    path: '/writing/rss.xml',
    sections: ['writing'],
  });
