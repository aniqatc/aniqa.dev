// RSS feeds, written by hand (no package needed): one for each section and one for everything.
//   /rss.xml           writing, the lab and reviews together
//   /writing/rss.xml   posts and app reviews       /lab/rss.xml   lab entries
// (/reviews/rss.xml, from before reviews joined Writing, forwards to /writing/rss.xml)
// Each item is a title, a link, a day and a summary. Readers pick up new items within a day or so.
import { getLab, real } from './projects';
import { getReviews, reviewHref } from './reviews';
import { getCollection } from 'astro:content';

export type FeedItem = { title: string; path: string; day: string; summary: string; section: string };
export type Section = 'writing' | 'lab' | 'reviews';

const SITE = 'https://aniqa.dev';
const SECTION_NAMES: Record<Section, string> = { writing: 'Writing', lab: 'Lab', reviews: 'Reviews' };

// ---------- the items for each section ----------
// Feeds only ever list what's live on aniqa.dev, so drafts stay out even on preview links.
async function postsItems(): Promise<FeedItem[]> {
  const posts = await getCollection('writing', (post) => !post.data.draft);
  return posts.map((post) => ({
    title: post.data.title,
    path: `/writing/${post.id}/`,
    day: post.data.date,
    summary: post.data.summary,
    section: SECTION_NAMES.writing,
  }));
}

async function labItems(): Promise<FeedItem[]> {
  // a lab entry is dated by its month (or the day it was revisited); the 1st stands in for a month
  const lab = real(await getLab()).filter((entry) => !entry.data.draft);
  return lab.map((entry) => {
    const when = entry.data.updated ?? entry.data.released;
    return {
      title: entry.data.title,
      path: `/lab/${entry.id}/`,
      day: when.length === 7 ? `${when}-01` : when,
      summary: entry.data.summary,
      section: SECTION_NAMES.lab,
    };
  });
}

async function reviewItems(): Promise<FeedItem[]> {
  return (await getReviews())
    .filter((review) => !review.data.draft)
    .map((review) => ({
      title: `${review.data.app} review`,
      path: `${reviewHref(review)}/`,
      day: review.data.updated ?? review.data.date,
      summary: review.data.summary,
      section: SECTION_NAMES.reviews,
    }));
}

const SOURCES: Record<Section, () => Promise<FeedItem[]>> = {
  writing: postsItems,
  lab: labItems,
  reviews: reviewItems,
};

/** The items for some sections, newest first. */
export async function feedItems(sections: Section[]): Promise<FeedItem[]> {
  const lists = await Promise.all(sections.map((section) => SOURCES[section]()));
  return lists.flat().sort((a, b) => b.day.localeCompare(a.day) || a.title.localeCompare(b.title));
}

// ---------- the XML ----------
const escape = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
// RSS wants the day in RFC 822 form, e.g. "Tue, 01 Dec 2026 12:00:00 GMT" (noon, so time zones don't shift it)
const rfc822 = (day: string) => new Date(`${day}T12:00:00Z`).toUTCString();

/** An RSS feed as a response, for an endpoint in src/pages. */
export async function rssResponse(options: { title: string; description: string; path: string; sections: Section[] }) {
  const items = await feedItems(options.sections);
  const showSection = options.sections.length > 1;
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escape(options.title)}</title>
    <link>${SITE}/</link>
    <description>${escape(options.description)}</description>
    <language>en</language>
    <atom:link href="${SITE}${options.path}" rel="self" type="application/rss+xml" />
${items
  .map(
    (item) => `    <item>
      <title>${escape(showSection ? `${item.section}: ${item.title}` : item.title)}</title>
      <link>${SITE}${item.path}</link>
      <guid>${SITE}${item.path}</guid>
      <pubDate>${rfc822(item.day)}</pubDate>
      <description>${escape(item.summary)}</description>
    </item>`,
  )
  .join('\n')}
  </channel>
</rss>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
