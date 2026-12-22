// New posts and app reviews on /writing (src/lib/feed.ts).
import type { APIRoute } from 'astro';
import { rssResponse } from '../../lib/feed';

export const GET: APIRoute = () =>
  rssResponse({
    title: 'Aniqa’s writing',
    description: 'Notes on building things, and reviews of apps by other solo makers.',
    path: '/writing/rss.xml',
    sections: ['writing', 'reviews'],
  });
